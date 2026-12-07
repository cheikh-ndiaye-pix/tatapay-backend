// ════════════════════════════════════════════════════════════════════════
// ── ÉTAPE 2 : RECHARGE PAR WAVE CHECKOUT (remplace PayTech) ──
//
// DEUX BLOCS À COLLER DANS index.js (voir les repères ci-dessous).
// Variables Vercel à créer :
//   WAVE_API_KEY         clé API Wave Business (droit « Checkout »)
//   WAVE_WEBHOOK_SECRET  secret de signature du webhook (stratégie SIGNING_SECRET)
//   APP_URL              ex. https://ddd-tau-weld.vercel.app  (sans / à la fin)
//   WAVE_ENABLED         true pour activer, sinon la route répond 503
// Webhook à déclarer dans le portail Wave :
//   URL = APP_URL + /api/wave/webhook   |   événements : checkout.session.completed
//                                                        et checkout.session.payment_failed
//
// Règle d'or : le solde n'est crédité QUE si Wave confirme, en relisant la session
// chez Wave, que le paiement est réussi pour le bon montant. Un webhook falsifié,
// rejoué ou en double ne peut donc jamais créditer deux fois.
// ════════════════════════════════════════════════════════════════════════


// ┌──────────────────────────────────────────────────────────────────────┐
// │ BLOC A — à coller AVANT la ligne app.use(express.json(...))          │
// │ (le webhook doit lire le corps BRUT pour vérifier la signature)      │
// └──────────────────────────────────────────────────────────────────────┘
const WAVE_API = 'https://api.wave.com';

async function waveFetch(path, opts = {}) {
  const r = await fetch(WAVE_API + path, {
    ...opts,
    headers: {
      Authorization: 'Bearer ' + (process.env.WAVE_API_KEY || ''),
      'Content-Type': 'application/json',
      ...(opts.headers || {})
    }
  });
  const data = await r.json().catch(() => ({}));
  return { ok: r.ok, status: r.status, data };
}

// En-tête Wave-Signature : "t=<timestamp>,v1=<hex>"  (HMAC-SHA256 de timestamp + corps brut)
function waveSignatureValid(rawBody, header, secret) {
  if (!secret || !header || !rawBody) return false;
  const parts = {};
  String(header).split(',').forEach(p => { const i = p.indexOf('='); if (i > 0) parts[p.slice(0, i).trim()] = p.slice(i + 1).trim(); });
  if (!parts.t || !parts.v1) return false;
  if (Math.abs(Date.now() / 1000 - Number(parts.t)) > 300) return false; // anti-rejeu : 5 min max
  const expected = crypto.createHmac('sha256', secret).update(parts.t + rawBody.toString('utf8')).digest('hex');
  const a = Buffer.from(expected), b = Buffer.from(parts.v1);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

app.post('/api/wave/webhook', express.raw({ type: '*/*', limit: '100kb' }), async (req, res) => {
  const raw = req.body; // Buffer
  if (!Buffer.isBuffer(raw)) {
    console.error('❌ Wave webhook : corps brut absent (le bloc A est-il avant express.json ?)');
    return res.status(500).json({ error: 'Configuration serveur' });
  }
  if (!waveSignatureValid(raw, req.get('Wave-Signature'), process.env.WAVE_WEBHOOK_SECRET)) {
    return res.status(400).json({ error: 'Signature invalide' });
  }
  let evt;
  try { evt = JSON.parse(raw.toString('utf8')); } catch (e) { return res.status(400).json({ error: 'JSON invalide' }); }

  const sessionId = evt && evt.data && evt.data.id;
  if (!sessionId || typeof sessionId !== 'string') return res.status(200).json({ ignored: true });

  try {
    const fdb = admin.firestore();
    const FV  = admin.firestore.FieldValue;

    // Ne jamais croire le contenu du webhook : on relit la session chez Wave.
    const s = await waveFetch('/v1/checkout/sessions/' + encodeURIComponent(sessionId));
    if (!s.ok) { console.error('❌ Wave : session illisible', s.status); return res.status(500).json({ error: 'Relecture impossible' }); }
    const sess = s.data;
    const rechargeId = String(sess.client_reference || '');
    if (!/^[A-Za-z0-9_-]{8,60}$/.test(rechargeId)) return res.status(200).json({ ignored: true });

    const recRef = fdb.collection('wave_recharges').doc(rechargeId);

    if (evt.type === 'checkout.session.payment_failed' || sess.payment_status === 'cancelled') {
      await recRef.set({ status: 'failed', updatedAt: FV.serverTimestamp() }, { merge: true });
      return res.status(200).json({ ok: true, status: 'failed' });
    }
    if (sess.payment_status !== 'succeeded') return res.status(200).json({ ok: true, status: sess.payment_status || 'pending' });

    const out = await fdb.runTransaction(async (t) => {
      const snap = await t.get(recRef);
      if (!snap.exists) throw Object.assign(new Error('Recharge inconnue'), { skip: true });
      const rec = snap.data();
      if (rec.status === 'paid') return { already: true };                          // doublon : rien à faire
      if (rec.sessionId !== sess.id) throw Object.assign(new Error('Session différente'), { skip: true });
      if (String(sess.currency) !== 'XOF' || Number(sess.amount) !== Number(rec.amount)) {
        throw Object.assign(new Error('Montant ou devise différents'), { skip: true });
      }
      const userRef = fdb.collection('users').doc(rec.uid);
      const uSnap = await t.get(userRef);
      if (!uSnap.exists) throw Object.assign(new Error('Utilisateur introuvable'), { skip: true });

      const ts = FV.serverTimestamp();
      t.update(userRef, { balance: FV.increment(rec.amount) });
      t.set(userRef.collection('history').doc('wave-' + rechargeId), {
        type: 'recharge', label: 'Recharge Wave', amount: rec.amount, ref: sess.transaction_id || rechargeId, ts
      });
      t.set(fdb.collection('ledger').doc('recharge-' + rechargeId), {
        type: 'recharge', provider: 'wave', rechargeId, waveSessionId: sess.id,
        waveTransactionId: sess.transaction_id || '', uid: rec.uid,
        gross: rec.amount, currency: 'XOF', createdAt: ts
      });
      t.update(recRef, { status: 'paid', paidAt: ts, waveTransactionId: sess.transaction_id || '' });
      return { already: false };
    });
    console.log(`🌊 Recharge Wave ${rechargeId} ${out.already ? '(déjà créditée)' : 'créditée'}`);
    return res.status(200).json({ ok: true });
  } catch (e) {
    if (e.skip) { console.warn('⚠️ Wave webhook ignoré :', e.message); return res.status(200).json({ ignored: true }); }
    console.error('❌ Wave webhook :', e);
    return res.status(500).json({ error: 'Erreur serveur' }); // Wave réessaiera
  }
});


// ┌──────────────────────────────────────────────────────────────────────┐
// │ BLOC B — à coller juste avant la ligne  // ── VERCEL : on exporte…   │
// └──────────────────────────────────────────────────────────────────────┘
app.post('/api/wave/recharge/init', verifyToken, limiter, async (req, res) => {
  if (String(process.env.WAVE_ENABLED || '').trim().toLowerCase() !== 'true') {
    return res.status(503).json({ error: 'Recharge Wave non activée sur le serveur' });
  }
  if (!process.env.WAVE_API_KEY) return res.status(503).json({ error: 'Clé Wave absente sur le serveur' });

  const amount = Number((req.body || {}).amount);
  if (!Number.isInteger(amount) || amount < 100 || amount > 500000) {
    return res.status(400).json({ error: 'Montant invalide (min 100, max 500 000 FCFA)' });
  }
  const fdb = admin.firestore();
  const FV  = admin.firestore.FieldValue;
  const appUrl = (process.env.APP_URL || 'https://ddd-tau-weld.vercel.app').replace(/\/+$/, '');
  const rechargeId = 'RC' + Date.now().toString(36) + crypto.randomBytes(4).toString('hex');
  const recRef = fdb.collection('wave_recharges').doc(rechargeId);

  try {
    const uSnap = await fdb.collection('users').doc(req.uid).get();
    if (!uSnap.exists) return res.status(404).json({ error: 'Utilisateur introuvable' });
    if (['suspended', 'rejected'].includes(uSnap.data().status)) return res.status(403).json({ error: 'Compte suspendu' });

    await recRef.set({ uid: req.uid, amount, currency: 'XOF', status: 'pending', createdAt: FV.serverTimestamp() });

    const w = await waveFetch('/v1/checkout/sessions', {
      method: 'POST',
      headers: { 'Idempotency-Key': rechargeId },
      body: JSON.stringify({
        amount: String(amount), currency: 'XOF',
        client_reference: rechargeId,
        success_url: appUrl + '/?wave=success',
        error_url:   appUrl + '/?wave=error'
      })
    });
    if (!w.ok || !w.data || !w.data.wave_launch_url || !w.data.id) {
      console.error('❌ Wave init refusé', w.status, JSON.stringify(w.data).slice(0, 300));
      await recRef.set({ status: 'failed', error: 'init_' + w.status }, { merge: true });
      return res.status(502).json({ error: 'Wave a refusé la demande. Réessayez dans un instant.' });
    }
    await recRef.set({ sessionId: w.data.id }, { merge: true });
    return res.json({ success: true, id: rechargeId, wave_launch_url: w.data.wave_launch_url });
  } catch (e) {
    console.error('❌ /api/wave/recharge/init :', e);
    return res.status(500).json({ error: 'Erreur serveur, réessayez.' });
  }
});
