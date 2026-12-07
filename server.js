<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1"/>
<meta name="theme-color" content="#009A44"/>
<meta name="mobile-web-app-capable" content="yes"/>
<meta name="apple-mobile-web-app-capable" content="yes"/>
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"/>
<meta name="apple-mobile-web-app-title" content="TataPay"/>
<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate"/>
<meta http-equiv="Pragma" content="no-cache"/>
<meta http-equiv="Expires" content="0"/>
<link rel="manifest" href="/manifest.json"/>
<link rel="apple-touch-icon" href="/icons/icon-192.png"/>
<link rel="icon" type="image/png" sizes="192x192" href="/icons/icon-192.png"/>
<title>TataPay</title>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700;800;900&family=JetBrains+Mono:wght@600;700;800&display=swap" rel="stylesheet"/>
<script src="https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/qrcode@1.5.3/build/qrcode.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js"></script>
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"/>
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<style>
*{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent;}
:root{--g:#009A44;--gd:#007832;--y:#FDEF42;--bk:#06120a;--w:#fff;--r:#DF0024;--orange:#FF6B00;}
body{font-family:'Space Grotesk',sans-serif;background:var(--bk);color:var(--w);overflow-x:hidden;}
#app{max-width:430px;margin:0 auto;min-height:100vh;position:relative;}
.sn-stripe{height:4px;background:linear-gradient(90deg,#009A44 33.33%,#FDEF42 33.33% 66.66%,#DF0024 66.66%);}
@keyframes slideUp{0%{transform:translateY(100%);opacity:0}100%{transform:translateY(0);opacity:1}}
@keyframes fadeIn{0%{opacity:0;transform:translateY(8px)}100%{opacity:1;transform:translateY(0)}}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes scanMove{0%,100%{top:8%}50%{top:88%}}
@keyframes slideDown{0%{transform:translateX(-50%) translateY(-80px);opacity:0}100%{transform:translateX(-50%) translateY(0);opacity:1}}
@keyframes infoSlide{0%{transform:translateX(110%);}18%{transform:translateX(0);}55%{transform:translateX(0);}78%{transform:translateX(-110%);}100%{transform:translateX(-110%);}}
.recv-info-marquee{display:inline-block;animation:infoSlide 6s ease-in-out infinite;}
@keyframes aiFloatY{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes bellShake{0%,100%{transform:rotate(0)}20%,60%{transform:rotate(-15deg)}40%,80%{transform:rotate(15deg)}}
@keyframes notifIn{0%{transform:translateX(110%);opacity:0}100%{transform:translateX(0);opacity:1}}
@keyframes notifOut{0%{transform:translateX(0);opacity:1}100%{transform:translateX(110%);opacity:0}}
.screen{display:none;flex-direction:column;height:100vh;height:100dvh;overflow:hidden;}
.screen.active{display:flex;}
.btn{display:flex;align-items:center;justify-content:center;gap:8px;padding:14px 24px;border-radius:14px;border:none;cursor:pointer;font-weight:700;font-size:15px;font-family:'Space Grotesk',sans-serif;transition:all .18s;}
.btn:active{transform:scale(.97);}
.btn:disabled{opacity:.45;cursor:not-allowed;}
.btn-primary{background:linear-gradient(135deg,var(--g),var(--gd));color:var(--w);}
.btn-secondary{background:#ffffff15;color:var(--w);border:1px solid #ffffff22;}
.btn-yellow{background:linear-gradient(135deg,var(--y),#E6BC00);color:var(--bk);}
.btn-danger{background:linear-gradient(135deg,var(--r),#B71C1C);color:var(--w);}
.btn-orange{background:linear-gradient(135deg,var(--orange),#CC4400);color:var(--w);}
.btn-purple{background:linear-gradient(135deg,#7c3aed,#4c1d95);color:var(--w);}
.btn-cyan{background:linear-gradient(135deg,#0ea5e9,#0369a1);color:var(--w);}
.btn-full{width:100%;}
.input-wrap{margin-bottom:14px;}
.input-label{font-size:13px;font-weight:700;color:#aaa;margin-bottom:5px;display:block;}
.input-field{width:100%;padding:13px 14px;border-radius:12px;border:1.5px solid #2a3a2a;background:#ffffff0d;font-size:15px;color:var(--w);outline:none;font-family:'Space Grotesk',sans-serif;}
.input-field::placeholder{color:#444;}
.input-field:focus{border-color:var(--g);box-shadow:0 0 0 3px #009A4420;}
select.input-field option{background:#0c1f12;color:#fff;}
.bottom-nav{display:flex;background:#0a1e0d;border-top:1px solid #009A4422;padding:8px 0 18px;position:sticky;bottom:0;z-index:10;}
.nav-btn{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;background:none;border:none;cursor:pointer;font-size:10px;font-weight:600;padding:6px 0;font-family:'Space Grotesk',sans-serif;transition:color .2s;}
.nav-btn.active{color:var(--g);}
.nav-btn:not(.active){color:#555;}
.recv-nav{display:flex;background:#0a1e0d;border-top:1px solid #FF6B0022;padding:8px 0 18px;position:sticky;bottom:0;z-index:10;}
.recv-nav-btn{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;background:none;border:none;cursor:pointer;font-size:9px;font-weight:600;padding:6px 0;font-family:'Space Grotesk',sans-serif;transition:color .2s;}
.recv-nav-btn.active{color:var(--orange);}
.recv-nav-btn:not(.active){color:#555;}
.dir-nav{display:flex;background:#050d18;border-top:1px solid #0ea5e922;padding:8px 0 18px;position:sticky;bottom:0;z-index:10;}
.dir-nav-btn{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;background:none;border:none;cursor:pointer;font-size:10px;font-weight:600;padding:6px 0;font-family:'Space Grotesk',sans-serif;transition:color .2s;}
.dir-nav-btn.active{color:#0ea5e9;}
.dir-nav-btn:not(.active){color:#555;}
.modal-overlay{position:fixed;inset:0;background:#000000cc;z-index:200;display:flex;align-items:flex-end;justify-content:center;}
.modal-box{background:#0c1f12;border-radius:24px 24px 0 0;width:100%;max-width:430px;max-height:92vh;overflow-y:auto;border:1px solid #009A4422;animation:slideUp .3s ease;}
.modal-header{display:flex;justify-content:space-between;align-items:center;padding:20px 24px 0;}
.modal-body{padding:16px 24px 32px;}
.modal-close{background:#ffffff15;border:none;border-radius:10px;padding:8px;cursor:pointer;}
.full-modal{position:fixed;inset:0;background:#06120a;z-index:300;display:flex;flex-direction:column;max-width:430px;margin:0 auto;animation:slideUp .3s ease;}
.tab-content{display:none;}
.tab-content.active{display:block;}
.scroll-area{flex:1;overflow-y:auto;}
.card{background:#0f2016;border-radius:14px;padding:12px 16px;border:1px solid #009A4020;}
.tx-row{display:flex;align-items:center;gap:12px;margin-bottom:10px;}
.quick-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:12px;}
.quick-btn{background:#ffffff0d;border:1.5px solid #2a3a2a;border-radius:10px;padding:10px 4px;color:var(--w);font-weight:800;font-size:12px;cursor:pointer;font-family:'Space Grotesk',sans-serif;transition:all .2s;}
.quick-btn.sel{background:#00A65033;border-color:var(--g);color:var(--g);}
.ticket-thermal{background:#fff;color:#111;border-radius:4px;font-family:'JetBrains Mono',monospace;padding:14px 16px;font-size:12px;line-height:1.9;border:1px dashed #ccc;}
.ticket-thermal .t-header{text-align:center;font-weight:800;font-size:13px;border-bottom:1px dashed #999;padding-bottom:8px;margin-bottom:8px;}
.ticket-thermal .t-sn{text-align:center;border-top:1px dashed #999;padding-top:8px;margin-top:8px;font-size:10px;color:#444;}
.sel-tabs{display:flex;background:#ffffff0d;border-radius:12px;padding:4px;border:1px solid #ffffff12;}
.sel-tab{flex:1;padding:10px;border-radius:10px;border:none;cursor:pointer;font-weight:700;font-size:13px;font-family:'Space Grotesk',sans-serif;transition:all .2s;}
.step-dots{display:flex;gap:8px;justify-content:center;margin-bottom:20px;}
.step-dot{width:8px;height:8px;border-radius:4px;background:#ffffff20;transition:all .3s;}
.step-dot.active{width:24px;background:var(--g);}
.step-dot.done{background:var(--g);opacity:.5;}
.trajet-row{display:flex;align-items:center;gap:10px;background:#ffffff08;border:1px solid #2a3a2a;border-radius:14px;padding:12px 14px;margin-bottom:8px;}
.sygost{position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:500;width:calc(100% - 32px);max-width:400px;animation:slideDown .35s ease;display:none;}
.sygost.show{display:block;}
.sygost-inner{background:var(--w);border-radius:16px;padding:14px 16px;box-shadow:0 8px 32px #0006;display:flex;align-items:flex-start;gap:12px;border:1px solid #e5e7eb;}
#globalLoader{position:fixed;inset:0;background:#06120acc;z-index:999;display:none;align-items:center;justify-content:center;flex-direction:column;gap:14px;}
#globalLoader.show{display:flex;}
.spinner{width:44px;height:44px;border:4px solid #009A4433;border-top:4px solid var(--g);border-radius:50%;animation:spin 1s linear infinite;}
.recv-toast-stack{position:fixed;top:72px;right:12px;z-index:550;display:flex;flex-direction:column;gap:10px;max-width:300px;}
.recv-toast{background:#0c1f12;border:2px solid var(--orange);border-radius:16px;padding:12px 14px;animation:notifIn .35s ease;position:relative;}
.recv-toast.out{animation:notifOut .3s ease forwards;}
.bell-wrap{position:relative;display:inline-flex;}
.bell-badge{position:absolute;top:-4px;right:-4px;background:var(--r);color:#fff;border-radius:8px;padding:1px 5px;font-size:9px;font-weight:900;min-width:14px;text-align:center;display:none;}
.bell-badge.show{display:block;}
.bell-anim{animation:bellShake .5s ease;}
.ticket-overlay{position:fixed;inset:0;background:#000000dd;z-index:250;display:flex;align-items:center;justify-content:center;padding:20px;}
.descend-btn{position:fixed;bottom:90px;left:50%;transform:translateX(-50%);z-index:150;max-width:390px;width:calc(100% - 40px);}
.descend-inner{background:linear-gradient(135deg,#DF0024,#B71C1C);border:none;border-radius:20px;padding:16px 20px;width:100%;cursor:pointer;display:flex;align-items:center;justify-content:space-between;box-shadow:0 6px 24px #DF002466;font-family:'Space Grotesk',sans-serif;}
.notif-panel{position:fixed;inset:0;background:#000000cc;z-index:350;display:flex;align-items:flex-end;justify-content:center;}
.notif-box{background:#0c1f12;border-radius:24px 24px 0 0;width:100%;max-width:430px;max-height:80vh;overflow-y:auto;border:1px solid #FF6B0044;animation:slideUp .3s ease;}
.camera-screen{position:fixed;inset:0;background:#000;z-index:400;display:none;flex-direction:column;max-width:430px;margin:0 auto;}
.camera-screen.open{display:flex;}
#cameraVideo{width:100%;height:100%;object-fit:cover;}
.camera-overlay{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none;}
.camera-frame{width:240px;height:240px;position:relative;}
.cam-corner{position:absolute;width:34px;height:34px;}
.cam-corner.tl{top:0;left:0;border-top:4px solid #009A44;border-left:4px solid #009A44;border-radius:6px 0 0 0;}
.cam-corner.tr{top:0;right:0;border-top:4px solid #009A44;border-right:4px solid #009A44;border-radius:0 6px 0 0;}
.cam-corner.bl{bottom:0;left:0;border-bottom:4px solid #009A44;border-left:4px solid #009A44;border-radius:0 0 0 6px;}
.cam-corner.br{bottom:0;right:0;border-bottom:4px solid #009A44;border-right:4px solid #009A44;border-radius:0 0 6px 0;}
.cam-scanline{position:absolute;left:4px;right:4px;height:3px;background:linear-gradient(90deg,transparent,#009A44,#FDEF42,#DF0024,transparent);border-radius:2px;animation:scanMove 1.8s ease-in-out infinite;top:50%;}
.cam-error{background:#DF0024cc;border-radius:14px;padding:14px 20px;margin-top:20px;color:#fff;font-size:13px;font-weight:700;text-align:center;max-width:300px;line-height:1.5;}
.camera-toolbar{position:absolute;bottom:0;left:0;right:0;padding:24px 20px 40px;display:flex;justify-content:center;background:linear-gradient(0deg,#000000cc,transparent);}
.admin-nav{display:flex;background:#050f08;border-bottom:1px solid #009A4422;overflow-x:auto;position:sticky;top:0;z-index:10;}
.admin-nav::-webkit-scrollbar{display:none;}
.admin-nav-btn{flex-shrink:0;padding:12px 16px;border:none;background:none;color:#666;font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:12px;cursor:pointer;border-bottom:2px solid transparent;white-space:nowrap;transition:all .2s;}
.admin-nav-btn.active{color:var(--g);border-bottom-color:var(--g);}
.admin-tab{display:none;}
.admin-tab.active{display:block;}
.admin-stat-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px;}
.admin-stat{background:#0f2016;border:1px solid #009A4422;border-radius:14px;padding:14px;text-align:center;}
.admin-stat .val{font-size:26px;font-weight:900;color:var(--y);}
.admin-stat .lbl{font-size:10px;color:#666;text-transform:uppercase;letter-spacing:1px;margin-top:2px;}
.admin-badge{display:inline-block;padding:3px 10px;border-radius:8px;font-size:11px;font-weight:800;}
.badge-pending{background:#FFD10020;color:#FFD100;border:1px solid #FFD10044;}
.badge-approved{background:#009A4420;color:#009A44;border:1px solid #009A4444;}
.badge-rejected{background:#DF002420;color:#DF0024;border:1px solid #DF002444;}
.badge-suspended{background:#FF6B0020;color:#FF6B00;border:1px solid #FF6B0044;}
.badge-done{background:#009A4420;color:#009A44;border:1px solid #009A4444;}
.admin-user-card{background:#0f2016;border:1px solid #ffffff10;border-radius:14px;padding:14px;margin-bottom:10px;}
.admin-action-row{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px;}
.admin-action-btn{padding:7px 14px;border-radius:10px;border:none;cursor:pointer;font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:11px;transition:all .2s;}
.admin-action-btn:active{transform:scale(.97);}
.btn-approve{background:#009A4422;color:#009A44;border:1px solid #009A4444;}
.btn-reject{background:#DF002422;color:#DF0024;border:1px solid #DF002444;}
.btn-suspend{background:#FF6B0022;color:#FF6B00;border:1px solid #FF6B0044;}
.btn-delete{background:#ff000020;color:#ff4444;border:1px solid #ff444444;}
.btn-info{background:#1a56db22;color:#7ab4ff;border:1px solid #1a56db44;}
.admin-search{width:100%;padding:12px 14px;border-radius:12px;border:1.5px solid #2a3a2a;background:#ffffff0d;font-size:14px;color:var(--w);outline:none;font-family:'Space Grotesk',sans-serif;margin-bottom:14px;}
.admin-search:focus{border-color:var(--g);}
.admin-detail-overlay{position:fixed;inset:0;background:#000000dd;z-index:600;display:none;align-items:flex-end;justify-content:center;}
.admin-detail-box{background:#0c1f12;border-radius:24px 24px 0 0;width:100%;max-width:430px;max-height:90vh;overflow-y:auto;border:1px solid #009A4422;animation:slideUp .3s ease;}
.dir-stat-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px;}
.dir-stat{background:#050d18;border:1px solid #0ea5e922;border-radius:14px;padding:14px;text-align:center;}
.dir-stat .val{font-size:22px;font-weight:900;color:#7dd3fc;}
.dir-stat .lbl{font-size:10px;color:#555;text-transform:uppercase;letter-spacing:1px;margin-top:2px;}
.dir-card{background:#050d18;border:1px solid #0ea5e922;border-radius:14px;padding:14px;margin-bottom:10px;}
.dir-period-tabs{display:flex;gap:6px;margin-bottom:14px;}
.dir-ptab{padding:6px 14px;border-radius:20px;border:1px solid #0ea5e933;background:transparent;color:#555;font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:11px;cursor:pointer;transition:all .2s;}
.dir-ptab.active{background:#0ea5e922;color:#7dd3fc;border-color:#0ea5e966;}
.dir-rev-card{background:linear-gradient(135deg,#050d18,#081525);border:2px solid #0ea5e933;border-radius:20px;padding:18px;margin-bottom:16px;position:relative;overflow:hidden;}
.dir-bus-row{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid #0ea5e910;}
.dir-bus-row:last-child{border-bottom:none;}
.dir-bus-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0;}
.dot-actif{background:#009A44;}
.dot-faible{background:#FF6B00;}
.dot-inactif{background:#DF0024;}
.dir-recv-row{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid #0ea5e910;}
.dir-recv-row:last-child{border-bottom:none;}
.dir-recv-avatar{width:36px;height:36px;border-radius:18px;background:#0ea5e922;border:1px solid #0ea5e944;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;color:#7dd3fc;flex-shrink:0;}
.dir-alert-row{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid #0ea5e910;}
.dir-alert-row:last-child{border-bottom:none;}
.dir-alert-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0;}
.dir-quick-actions{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px;}
.dir-action-btn{background:#050d18;border:1px solid #0ea5e933;border-radius:14px;padding:14px 10px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:6px;font-family:'Space Grotesk',sans-serif;font-weight:800;font-size:11px;color:#7dd3fc;transition:all .2s;}
.dir-action-btn:active{transform:scale(.97);}
.dir-flux-row{display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #0ea5e910;}
.dir-flux-row:last-child{border-bottom:none;}
.dir-flux-label{font-size:13px;color:#888;}
.dir-flux-amt{font-size:14px;font-weight:800;}
.flux-in{color:#009A44;}
.flux-out{color:#DF0024;}
.dir-chart-wrap{position:relative;width:100%;height:160px;margin-top:8px;}
.dir-demand-card{background:#0a1a2a;border:1px solid #0ea5e922;border-radius:14px;padding:12px 14px;margin-bottom:10px;}
.dir-badge{display:inline-block;padding:3px 10px;border-radius:8px;font-size:11px;font-weight:800;}
.dir-badge-ok{background:#009A4420;color:#009A44;border:1px solid #009A4444;}
.dir-badge-warn{background:#FF6B0020;color:#FF6B00;border:1px solid #FF6B0044;}
.dir-badge-err{background:#DF002420;color:#DF0024;border:1px solid #DF002444;}
.dir-badge-pend{background:#FFD10020;color:#FFD100;border:1px solid #FFD10044;}
.bus-owner-card{background:#0f1a0a;border:1.5px solid #ffffff10;border-radius:16px;padding:14px;margin-bottom:12px;cursor:pointer;transition:all .25s;position:relative;overflow:hidden;}
.bus-owner-card:active{transform:scale(.98);}
.bus-owner-card.selected{border-color:#009A44;background:linear-gradient(135deg,#009A4412,#00A65008);}
.bus-owner-card.selected::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#009A44,#FDEF42);}
.bus-owner-avatar{width:44px;height:44px;border-radius:22px;background:linear-gradient(135deg,#7c3aed22,#4c1d9522);border:1.5px solid #7c3aed44;display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0;}
.bus-owner-card.selected .bus-owner-avatar{background:linear-gradient(135deg,#009A4422,#007832);border-color:#009A44;}
.check-ring{width:24px;height:24px;border-radius:12px;border:2px solid #2a3a2a;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all .2s;}
.check-ring.checked{background:var(--g);border-color:var(--g);}
.bus-badge{display:inline-block;padding:2px 8px;border-radius:6px;font-size:10px;font-weight:800;background:#7c3aed22;color:#c4b5fd;border:1px solid #7c3aed44;margin-right:4px;margin-top:4px;}
.my-bus-chip{display:flex;align-items:center;gap:8px;background:#009A4412;border:1.5px solid #009A4444;border-radius:12px;padding:10px 12px;margin-bottom:8px;}
.ch-nav{display:flex;background:#041510;border-top:1px solid #05966922;padding:8px 0 18px;position:sticky;bottom:0;z-index:10;}
.ch-nav-btn{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;background:none;border:none;cursor:pointer;font-size:8px;font-weight:600;padding:6px 0;font-family:'Space Grotesk',sans-serif;transition:color .2s;}
.ch-nav-btn.active{color:#059669;}
.ch-nav-btn:not(.active){color:#555;}
.ch-stat-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px;}
.ch-stat{background:#041510;border:1px solid #05966922;border-radius:14px;padding:14px;text-align:center;}
.ch-stat .val{font-size:22px;font-weight:900;color:#34d399;}
.ch-stat .lbl{font-size:10px;color:#555;text-transform:uppercase;letter-spacing:1px;margin-top:2px;}
.ch-card{background:#041510;border:1px solid #05966922;border-radius:14px;padding:14px;margin-bottom:10px;}
.ch-period-tabs{display:flex;gap:6px;margin-bottom:14px;}
.ch-ptab{padding:6px 14px;border-radius:20px;border:1px solid #05966933;background:transparent;color:#555;font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:11px;cursor:pointer;transition:all .2s;}
.ch-ptab.active{background:#05966922;color:#34d399;border-color:#05966966;}
.ch-rev-card{background:linear-gradient(135deg,#041510,#062018);border:2px solid #05966933;border-radius:20px;padding:18px;margin-bottom:16px;position:relative;overflow:hidden;}
.ch-badge{display:inline-block;padding:3px 10px;border-radius:8px;font-size:11px;font-weight:800;}
.ch-badge-ok{background:#05966920;color:#059669;border:1px solid #05966944;}
.ch-badge-warn{background:#FF6B0020;color:#FF6B00;border:1px solid #FF6B0044;}
.ch-badge-err{background:#DF002420;color:#DF0024;border:1px solid #DF002444;}
.ch-badge-pend{background:#FFD10020;color:#FFD100;border:1px solid #FFD10044;}
.ch-chart-wrap{position:relative;width:100%;height:160px;margin-top:8px;}
.ch-live-row{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid #05966910;}
.ch-live-row:last-child{border-bottom:none;}
.btn-emerald{background:linear-gradient(135deg,#059669,#065f46);color:var(--w);}
.ch-toast-stack{position:fixed;top:72px;left:12px;z-index:550;display:flex;flex-direction:column;gap:10px;max-width:300px;}
.ch-toast{background:#041510;border:2px solid #059669;border-radius:16px;padding:12px 14px;animation:notifIn .35s ease;position:relative;}
.ch-toast.out{animation:notifOut .3s ease forwards;}
.pass-toast-stack{position:fixed;top:72px;right:12px;z-index:550;display:flex;flex-direction:column;gap:10px;max-width:300px;}
.pass-toast{background:#0a1a22;border:2px solid #0ea5e9;border-radius:16px;padding:12px 14px;animation:notifIn .35s ease;position:relative;}
.pass-toast.out{animation:notifOut .3s ease forwards;}
.track-modal-inner{padding:0;}
.track-map-wrap{height:280px;border-radius:16px;overflow:hidden;border:1px solid #009A4444;background:#0a1e15;margin-top:12px;}
/* Feuille de QR à imprimer (4 coins du bus) */
#qrOverlay{position:fixed;inset:0;z-index:700;background:#0c1f12;overflow-y:auto;padding:16px;}
#qrSheet{display:grid;grid-template-columns:1fr 1fr;gap:10px;}
#qrSheet .qrCell{background:#fff;color:#111;border:2px dashed #999;border-radius:10px;padding:8px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:4px;}
#qrSheet .qrCell .qrT{font-weight:900;font-size:11px;}
#qrSheet .qrCell .qrS{font-size:9px;color:#444;}
#qrSheet .qrCell canvas,#qrSheet .qrCell img{width:120px!important;height:120px!important;}
@media print{
body:not(.print-qr) *{visibility:hidden!important;}
body:not(.print-qr) #ticketThermalContent,body:not(.print-qr) #ticketThermalContent *{visibility:visible!important;}
body:not(.print-qr) #app>*:not(#ticketOverlay){display:none!important;}
body:not(.print-qr) #ticketOverlay{position:absolute!important;inset:auto!important;left:0;top:0;width:58mm;background:none!important;padding:0!important;display:block!important;}
body:not(.print-qr) #ticketOverlay>div{max-width:58mm!important;}
body:not(.print-qr) #ticketOverlay>div>:not(#ticketThermalContent){display:none!important;}
body:not(.print-qr) #ticketThermalContent{width:58mm;border:none!important;border-radius:0!important;font-size:11px;}
body.print-qr{background:#fff!important;}
body.print-qr *{visibility:hidden!important;}
body.print-qr #app{display:none!important;}
body.print-qr #qrOverlay,body.print-qr #qrOverlay *{visibility:visible!important;}
body.print-qr #qrOverlay{position:absolute!important;inset:auto!important;left:0;top:0;width:100%;height:auto!important;overflow:visible!important;background:#fff!important;padding:0!important;display:block!important;}
body.print-qr #qrOverlay .qr-ui{display:none!important;}
body.print-qr #qrSheet{display:grid;grid-template-columns:1fr 1fr;gap:6mm;width:100%;}
body.print-qr #qrSheet .qrCell{height:128mm;border:1.5px dashed #666;border-radius:4mm;padding:5mm;justify-content:center;gap:3mm;}
body.print-qr #qrSheet .qrCell .qrT{font-size:15pt;}
body.print-qr #qrSheet .qrCell .qrS{font-size:10pt;}
body.print-qr #qrSheet .qrCell canvas,body.print-qr #qrSheet .qrCell img{width:80mm!important;height:80mm!important;}
}
</style>
</head>
<body>
<div id="app">
<div id="globalOfflineBar" style="display:none;position:sticky;top:0;left:0;right:0;z-index:9999;background:#DF0024;color:#fff;text-align:center;font-size:11px;font-weight:800;padding:6px 12px;letter-spacing:.3px;">🔴 Hors-ligne — vos données en cache s'affichent, la synchro reprendra au retour du réseau</div>
<div style="position:fixed;bottom:4px;right:8px;z-index:9999;font-family:'JetBrains Mono',monospace;font-size:9px;color:#ffffff30;letter-spacing:1px;pointer-events:none;user-select:none;">C.M.N</div>

<div id="globalLoader"><div class="spinner"></div><div style="color:#009A44;font-weight:800;font-size:15px;" id="loaderMsg">Chargement…</div></div>

<div id="aiFloat" style="display:none;position:fixed;right:12px;bottom:96px;width:58px;height:58px;z-index:140;">
  <div>
    <div id="aiPanel" style="position:absolute;bottom:66px;right:0;display:none;width:min(330px,calc(100vw - 24px));background:#0c1f12;border:1.5px solid #7c3aed88;border-radius:18px;padding:12px;box-shadow:0 8px 28px #000a;animation:fadeIn .3s ease;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><div style="font-weight:900;font-size:13px;color:#c4b5fd;">🤖 Assistant TataPay</div><button onclick="aiOpen(false)" style="background:#ffffff15;border:none;border-radius:8px;padding:4px 9px;color:#aaa;cursor:pointer;font-size:12px;">✕</button></div>
      <div id="aiBubble" style="background:#7c3aed22;border:1px solid #7c3aed55;border-radius:14px;padding:10px 12px;font-size:13.5px;line-height:1.5;color:#e2e8f0;margin-bottom:8px;"></div>
      <div style="display:flex;gap:8px;">
        <input class="input-field" id="aiDestInput" placeholder="Ex: Liberté 6, Pikine…" style="flex:1;padding:10px 12px;" onkeydown="if(event.key==='Enter')aiSubmit()"/>
        <button id="aiMicBtn" onclick="aiListen()" style="background:linear-gradient(135deg,#7c3aed,#4c1d95);border:none;border-radius:12px;padding:0 14px;cursor:pointer;font-size:20px;">🎤</button>
      </div>
      <button class="btn btn-purple btn-full" style="margin-top:8px;padding:11px;font-size:13px;" onclick="aiSubmit()">✅ Valider et ouvrir le scanner</button>
    </div>
    <button id="aiFab" style="position:absolute;right:0;bottom:0;touch-action:none;user-select:none;-webkit-user-select:none;width:58px;height:58px;border-radius:29px;border:2px solid #a78bfa;background:linear-gradient(135deg,#7c3aed,#4c1d95);font-size:28px;cursor:pointer;box-shadow:0 6px 20px #7c3aed88;animation:aiFloatY 3s ease-in-out infinite;">🤖</button>
  </div>
</div>
<div class="sygost" id="sygostNotif">
  <div class="sygost-inner">
    <div style="font-size:22px;" id="sygostIcon">📋</div>
    <div style="flex:1"><div style="font-weight:800;color:#111;font-size:14px;" id="sygostTitle"></div><div style="color:#555;font-size:13px;margin-top:2px;" id="sygostBody"></div></div>
    <button onclick="hideSygost()" style="background:none;border:none;cursor:pointer;padding:4px;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#aaa" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
  </div>
</div>

<div class="recv-toast-stack" id="recvToastStack"></div>
<div class="ch-toast-stack" id="chToastStack"></div>
<div class="pass-toast-stack" id="passToastStack"></div>

<div class="descend-btn" id="descendBtn" style="display:none;">
  <button class="descend-inner" onclick="demandDescendre()">
    <div style="display:flex;align-items:center;gap:12px;">
      <div style="font-size:28px;">🚪</div>
      <div style="text-align:left;"><div style="color:#fff;font-weight:900;font-size:15px;">Je veux descendre</div><div style="color:#ffaaaa;font-size:11px;" id="descendInfo">Prévenir le receveur</div></div>
    </div>
    <div style="background:#ffffff22;border-radius:12px;padding:8px 12px;color:#fff;font-weight:800;font-size:12px;">STOP 🛑</div>
  </button>
</div>

<div class="ticket-overlay" id="ticketOverlay" style="display:none">
  <div style="width:100%;max-width:360px;">
    <div class="ticket-thermal" id="ticketThermalContent"></div>
    <div id="ticketHandoffZone" style="display:none;"></div>
    <button id="ticketTripBtn" class="btn btn-purple btn-full" style="display:none;margin-top:14px;" onclick="openTripRoute()">🗺️ Voir l'itinéraire du bus</button>
    <button id="ticketLostBtn" class="btn btn-full" style="display:none;margin-top:10px;background:linear-gradient(135deg,#f59e0b,#b45309);color:#fff;" onclick="openLostGoods()">📦 Marchandise perdue</button>
    <button id="ticketPrintBtn" class="btn btn-secondary btn-full" style="margin-top:14px;" onclick="printTicket()">🖨️ Imprimer</button>
    <button class="btn btn-primary btn-full" style="margin-top:10px;" onclick="closeTicket()">✓ Fermer</button>
  </div>
</div>

<div class="modal-overlay" id="modalLost" style="display:none;z-index:300;" onclick="if(event.target===this)closeModal('modalLost')">
  <div class="modal-box">
    <div class="modal-header"><div style="font-weight:900;font-size:18px;">📦 Marchandise perdue</div><button class="modal-close" onclick="closeModal('modalLost')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#aaa" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button></div>
    <div class="modal-body" id="lostBody"></div>
  </div>
</div>

<div id="modalTripRoute" style="display:none;position:fixed;inset:0;z-index:99999;background:#06120a;flex-direction:column;">
  <div style="display:flex;align-items:center;justify-content:space-between;padding:16px 18px;color:#fff;">
    <div style="font-weight:900;font-size:17px;">🗺️ Itinéraire de mon trajet</div>
    <button onclick="closeTripRoute()" style="background:#ffffff15;border:none;border-radius:10px;padding:8px 12px;color:#fff;font-weight:800;cursor:pointer;">✕</button>
  </div>
  <div id="tripInfo" style="margin:0 16px 10px;padding:10px 14px;border-radius:12px;background:#ffffff0d;color:#ddd;font-size:12px;line-height:1.6;">Chargement…</div>
  <div id="tripDistInfo" style="display:none;margin:0 16px 10px;padding:12px 14px;border-radius:12px;font-weight:900;font-size:15px;line-height:1.4;text-align:center;"></div>
  <div style="margin:0 16px 10px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
    <div id="tripGpsStatus" style="font-size:12px;font-weight:700;color:#fbbf24;flex:1;">🔎 Recherche du signal GPS…</div>
    <button id="tripFollowBtn" onclick="tripToggleFollow()" style="background:#7c3aed;border:none;border-radius:10px;padding:8px 12px;color:#fff;font-weight:800;font-size:12px;cursor:pointer;white-space:nowrap;">🗺️ Vue d'ensemble</button>
  </div>
  <div id="tripMap" style="flex:1;margin:0 16px 16px;border-radius:16px;overflow:hidden;min-height:300px;"></div>
</div>

<div class="camera-screen" id="cameraScreen">
  <video id="cameraVideo" autoplay playsinline muted></video>
  <div style="position:absolute;top:0;left:0;right:0;padding:52px 20px 12px;background:linear-gradient(180deg,#000000cc,transparent);"><div style="color:#fff;font-weight:900;font-size:17px;" id="camTitle">Scanner QR</div></div>
  <div class="camera-overlay">
    <div class="camera-frame">
      <div class="cam-corner tl"></div><div class="cam-corner tr"></div>
      <div class="cam-corner bl"></div><div class="cam-corner br"></div>
      <div class="cam-scanline"></div>
    </div>
    <div style="color:#fff;font-weight:800;font-size:15px;margin-top:24px;text-shadow:0 2px 8px #000;" id="camLabel">Pointez vers le QR Code</div>
    <div class="cam-error" id="camError" style="display:none;"></div>
  </div>
  <button onclick="flipCamera()" style="position:absolute;top:52px;right:20px;background:#ffffff22;border:none;border-radius:12px;padding:10px;cursor:pointer;pointer-events:all;">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M1 4v6h6"/><path d="M23 20v-6h-6"/><path d="M20.49 9A9 9 0 005.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 013.51 15"/></svg>
  </button>
  <div class="camera-toolbar"><button onclick="stopCamera()" style="padding:12px 32px;border-radius:14px;border:none;cursor:pointer;background:#ffffff22;color:#fff;font-weight:800;font-size:14px;font-family:'Space Grotesk',sans-serif;pointer-events:all;">✕ Fermer</button></div>
</div>

<div class="admin-detail-overlay" id="adminDetailOverlay" onclick="if(event.target===this)closeAdminDetail()">
  <div class="admin-detail-box" onclick="event.stopPropagation()">
    <div style="height:3px;background:linear-gradient(90deg,#009A44 33%,#FDEF42 33% 66%,#DF0024 66%);border-radius:24px 24px 0 0;"></div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding:20px 24px 0;">
      <div style="font-weight:900;font-size:18px;">👤 Détail utilisateur</div>
      <button onclick="closeAdminDetail()" style="background:#ffffff15;border:none;border-radius:10px;padding:8px;cursor:pointer;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#aaa" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
    </div>
    <div style="padding:16px 24px 32px;" id="adminDetailContent"></div>
  </div>
</div>

<div id="simBadge" style="display:none;position:fixed;top:calc(env(safe-area-inset-top,0px) + 6px);right:8px;z-index:400;pointer-events:none;background:#FDEF42;color:#1f2937;font-size:10px;font-weight:800;letter-spacing:1px;padding:3px 9px;border-radius:999px;">SIMULATION</div>
<div class="screen active" id="screenSplash" style="background:#0f3d24;color:#1f2937;">
  <div style="flex:1;min-height:0;display:flex;flex-direction:column;justify-content:flex-end;background:#0f3d24;overflow:hidden;">
    <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px 28px 10px;text-align:center;">
      <div style="font-weight:800;font-size:44px;line-height:1;letter-spacing:-1.6px;color:#fff;">TataPay</div>
      <div style="font-size:13px;color:#b8d4c3;margin-top:10px;letter-spacing:.2px;">Vos tickets de bus et le suivi en direct</div>
      <div style="width:44px;height:4px;border-radius:2px;background:#FDEF42;margin:16px auto 0;"></div>
    </div>
    <div role="img" aria-label="Bus de Dakar" onclick="window._ac=(window._ac||0)+1;clearTimeout(window._act);window._act=setTimeout(function(){window._ac=0;},2500);if(window._ac>=5){window._ac=0;goAuth('login','admin');}" style="width:100%;aspect-ratio:780/614;margin-bottom:-10px;background:linear-gradient(180deg,#0f3d24 0%,rgba(15,61,36,.78) 14%,rgba(15,61,36,0) 52%),url(data:image/jpeg;base64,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) center/cover no-repeat #0f3d24;-webkit-tap-highlight-color:transparent;position:relative;">
      <style>@keyframes ddScan{0%{top:6%}50%{top:88%}100%{top:6%}}@keyframes ddOk{0%,45%{opacity:0;transform:translateY(6px)}55%,92%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-4px)}}</style>
      <div style="position:absolute;left:16px;bottom:50px;width:80px;height:138px;background:#0b1220;border-radius:18px;padding:5px;box-shadow:0 14px 28px rgba(0,0,0,.45);transform:rotate(-7deg);">
        <div style="position:relative;width:100%;height:100%;background:#fff;border-radius:13px;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;">
          <div style="font-size:8px;font-weight:800;color:#0f3d24;letter-spacing:.3px;">TATAPAY</div>
          <div style="position:relative;"><svg viewBox="0 0 21 21" width="58" height="58" shape-rendering="crispEdges"><path d="M0 0h1v1h-1zM1 0h1v1h-1zM2 0h1v1h-1zM3 0h1v1h-1zM4 0h1v1h-1zM5 0h1v1h-1zM6 0h1v1h-1zM8 0h1v1h-1zM9 0h1v1h-1zM11 0h1v1h-1zM14 0h1v1h-1zM15 0h1v1h-1zM16 0h1v1h-1zM17 0h1v1h-1zM18 0h1v1h-1zM19 0h1v1h-1zM20 0h1v1h-1zM0 1h1v1h-1zM6 1h1v1h-1zM8 1h1v1h-1zM9 1h1v1h-1zM11 1h1v1h-1zM12 1h1v1h-1zM14 1h1v1h-1zM20 1h1v1h-1zM0 2h1v1h-1zM2 2h1v1h-1zM3 2h1v1h-1zM4 2h1v1h-1zM6 2h1v1h-1zM8 2h1v1h-1zM9 2h1v1h-1zM10 2h1v1h-1zM12 2h1v1h-1zM14 2h1v1h-1zM16 2h1v1h-1zM17 2h1v1h-1zM18 2h1v1h-1zM20 2h1v1h-1zM0 3h1v1h-1zM2 3h1v1h-1zM3 3h1v1h-1zM4 3h1v1h-1zM6 3h1v1h-1zM8 3h1v1h-1zM12 3h1v1h-1zM14 3h1v1h-1zM16 3h1v1h-1zM17 3h1v1h-1zM18 3h1v1h-1zM20 3h1v1h-1zM0 4h1v1h-1zM2 4h1v1h-1zM3 4h1v1h-1zM4 4h1v1h-1zM6 4h1v1h-1zM9 4h1v1h-1zM11 4h1v1h-1zM12 4h1v1h-1zM14 4h1v1h-1zM16 4h1v1h-1zM17 4h1v1h-1zM18 4h1v1h-1zM20 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h1v1h-1zM9 5h1v1h-1zM11 5h1v1h-1zM14 5h1v1h-1zM20 5h1v1h-1zM0 6h1v1h-1zM1 6h1v1h-1zM2 6h1v1h-1zM3 6h1v1h-1zM4 6h1v1h-1zM5 6h1v1h-1zM6 6h1v1h-1zM9 6h1v1h-1zM11 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM15 6h1v1h-1zM16 6h1v1h-1zM17 6h1v1h-1zM18 6h1v1h-1zM19 6h1v1h-1zM20 6h1v1h-1zM8 7h1v1h-1zM10 7h1v1h-1zM11 7h1v1h-1zM0 8h1v1h-1zM1 8h1v1h-1zM4 8h1v1h-1zM9 8h1v1h-1zM11 8h1v1h-1zM12 8h1v1h-1zM14 8h1v1h-1zM16 8h1v1h-1zM0 9h1v1h-1zM4 9h1v1h-1zM7 9h1v1h-1zM9 9h1v1h-1zM14 9h1v1h-1zM15 9h1v1h-1zM17 9h1v1h-1zM18 9h1v1h-1zM19 9h1v1h-1zM20 9h1v1h-1zM0 10h1v1h-1zM2 10h1v1h-1zM3 10h1v1h-1zM4 10h1v1h-1zM6 10h1v1h-1zM7 10h1v1h-1zM12 10h1v1h-1zM13 10h1v1h-1zM14 10h1v1h-1zM17 10h1v1h-1zM18 10h1v1h-1zM19 10h1v1h-1zM20 10h1v1h-1zM2 11h1v1h-1zM3 11h1v1h-1zM4 11h1v1h-1zM5 11h1v1h-1zM12 11h1v1h-1zM17 11h1v1h-1zM18 11h1v1h-1zM19 11h1v1h-1zM0 12h1v1h-1zM1 12h1v1h-1zM2 12h1v1h-1zM3 12h1v1h-1zM4 12h1v1h-1zM5 12h1v1h-1zM6 12h1v1h-1zM7 12h1v1h-1zM8 12h1v1h-1zM9 12h1v1h-1zM10 12h1v1h-1zM13 12h1v1h-1zM14 12h1v1h-1zM15 12h1v1h-1zM16 12h1v1h-1zM17 12h1v1h-1zM20 12h1v1h-1zM9 13h1v1h-1zM10 13h1v1h-1zM11 13h1v1h-1zM12 13h1v1h-1zM14 13h1v1h-1zM15 13h1v1h-1zM18 13h1v1h-1zM20 13h1v1h-1zM0 14h1v1h-1zM1 14h1v1h-1zM2 14h1v1h-1zM3 14h1v1h-1zM4 14h1v1h-1zM5 14h1v1h-1zM6 14h1v1h-1zM12 14h1v1h-1zM13 14h1v1h-1zM14 14h1v1h-1zM18 14h1v1h-1zM19 14h1v1h-1zM0 15h1v1h-1zM6 15h1v1h-1zM13 15h1v1h-1zM15 15h1v1h-1zM16 15h1v1h-1zM17 15h1v1h-1zM18 15h1v1h-1zM19 15h1v1h-1zM0 16h1v1h-1zM2 16h1v1h-1zM3 16h1v1h-1zM4 16h1v1h-1zM6 16h1v1h-1zM9 16h1v1h-1zM13 16h1v1h-1zM14 16h1v1h-1zM15 16h1v1h-1zM16 16h1v1h-1zM17 16h1v1h-1zM0 17h1v1h-1zM2 17h1v1h-1zM3 17h1v1h-1zM4 17h1v1h-1zM6 17h1v1h-1zM8 17h1v1h-1zM11 17h1v1h-1zM16 17h1v1h-1zM17 17h1v1h-1zM19 17h1v1h-1zM0 18h1v1h-1zM2 18h1v1h-1zM3 18h1v1h-1zM4 18h1v1h-1zM6 18h1v1h-1zM9 18h1v1h-1zM10 18h1v1h-1zM13 18h1v1h-1zM14 18h1v1h-1zM15 18h1v1h-1zM18 18h1v1h-1zM0 19h1v1h-1zM6 19h1v1h-1zM9 19h1v1h-1zM11 19h1v1h-1zM12 19h1v1h-1zM17 19h1v1h-1zM20 19h1v1h-1zM0 20h1v1h-1zM1 20h1v1h-1zM2 20h1v1h-1zM3 20h1v1h-1zM4 20h1v1h-1zM5 20h1v1h-1zM6 20h1v1h-1zM8 20h1v1h-1zM9 20h1v1h-1zM10 20h1v1h-1zM12 20h1v1h-1zM13 20h1v1h-1zM14 20h1v1h-1zM16 20h1v1h-1zM17 20h1v1h-1zM20 20h1v1h-1z" fill="#0f3d24"/></svg></div>
          <div style="font-size:7.5px;color:#6b7280;">Scannez à bord</div>
          <div style="position:absolute;left:6%;right:6%;height:2px;background:#009A44;box-shadow:0 0 8px 2px rgba(0,154,68,.7);animation:ddScan 2.6s ease-in-out infinite;"></div>
        </div>
      </div>
      <div style="position:absolute;left:104px;bottom:132px;background:#fff;border-radius:999px;padding:7px 12px 7px 8px;display:flex;align-items:center;gap:7px;box-shadow:0 8px 20px rgba(0,0,0,.3);animation:ddOk 2.6s ease-in-out infinite;">
        <span style="width:20px;height:20px;border-radius:50%;background:#009A44;color:#fff;font-size:12px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;">&#10003;</span>
        <span style="font-size:12px;font-weight:700;color:#0f3d24;white-space:nowrap;">Ticket validé</span>
      </div>
    </div>
  </div>
  <div style="background:#fff;border-radius:28px 28px 0 0;margin-top:-26px;padding:24px 22px 26px;position:relative;box-shadow:0 -10px 30px rgba(0,0,0,.18);">
    <div id="splashMain" style="display:flex;flex-direction:column;gap:10px;">
      <button class="btn btn-full" style="background:#009A44;color:#fff;border:2px solid #009A44;border-radius:14px;padding:15px 18px;font-size:15px;font-weight:700;letter-spacing:.1px;box-shadow:none;" onclick="goAuth('register','passenger')">Créer un compte</button>
      <button class="btn btn-full" style="background:#fff;color:#0f3d24;border:2px solid #d9e2dc;border-radius:14px;padding:15px 18px;font-size:15px;font-weight:700;letter-spacing:.1px;box-shadow:none;" onclick="goAuth('login','passenger')">Se connecter</button>
      <div style="text-align:center;"><button style="background:none;border:none;color:#4b5563;font-size:14px;font-weight:600;text-decoration:underline;text-underline-offset:4px;text-decoration-color:#FDEF42;text-decoration-thickness:3px;padding:10px;cursor:pointer;font-family:inherit;" onclick="splashView('pro')">Je suis receveur</button></div>
    </div>
    <div id="splashPro" style="display:none;flex-direction:column;gap:10px;">
      <div style="text-align:center;font-weight:800;font-size:16px;color:#0f3d24;">Espace receveur</div>
      <div style="text-align:center;font-size:12px;color:#6b7280;margin-bottom:2px;">Receveur Dakar Dem Dikk</div>
      <button class="btn btn-full" style="background:#009A44;color:#fff;border:2px solid #009A44;border-radius:14px;padding:15px 18px;font-size:15px;font-weight:700;letter-spacing:.1px;box-shadow:none;" onclick="goAuth('register','receiver')">Créer un compte receveur</button>
      <button class="btn btn-full" style="background:#fff;color:#0f3d24;border:2px solid #d9e2dc;border-radius:14px;padding:15px 18px;font-size:15px;font-weight:700;letter-spacing:.1px;box-shadow:none;" onclick="goAuth('login','receiver')">Se connecter</button>
      <div style="text-align:center;"><button style="background:none;border:none;color:#4b5563;font-size:14px;font-weight:600;text-decoration:underline;text-underline-offset:4px;text-decoration-color:#FDEF42;text-decoration-thickness:3px;padding:10px;cursor:pointer;font-family:inherit;" onclick="splashView('main')">Retour</button></div>
    </div>
    <div style="display:flex;justify-content:center;gap:14px;margin-top:14px;font-size:11.5px;color:#6b7280;letter-spacing:.2px;">
      <span>Ticket numérique</span><span style="color:#cbd5d0;">•</span><span>Suivi en direct</span><span style="color:#cbd5d0;">•</span><span>Sans monnaie</span>
    </div>
  </div>
</div>

<div class="screen" id="screenAuth">
  <div class="sn-stripe"></div>
  <div style="background:#0c1f12;padding:28px 24px 20px;border-bottom:1px solid #009A4422;">
    <button onclick="goSplash()" style="background:#ffffff15;border:none;border-radius:10px;padding:8px 14px;cursor:pointer;color:var(--w);margin-bottom:16px;font-family:'Space Grotesk',sans-serif;font-size:13px;">← Retour</button>
    <div style="font-weight:900;font-size:22px;" id="authTitle">Connexion</div>
  </div>
  <div style="padding:20px 24px;flex:1;overflow-y:auto;">
        <div class="sel-tabs" id="authRoleTabs" style="margin-bottom:20px;">
      <button class="sel-tab" id="tabPassenger" onclick="setRole('passenger')" style="background:var(--g);color:var(--w);font-size:11px;">🧍 Passager</button>
      <button class="sel-tab" id="tabReceiver" onclick="setRole('receiver')" style="background:transparent;color:#888;font-size:11px;">🎫 Receveur</button>
    </div>
    <div id="fieldName" style="display:none"><div class="input-wrap"><label class="input-label">Nom complet *</label><input class="input-field" id="authName" placeholder="Moussa Diallo"/></div></div>
    <div class="input-wrap"><label class="input-label">E-mail *</label><input class="input-field" id="authEmail" type="email" placeholder="exemple@email.com"/></div>
    <div id="fieldLang" data-notr style="display:none;margin-bottom:14px;">
      <label class="input-label">Langue · Language · Làkk</label>
      <div style="display:flex;gap:6px;">
        <button type="button" class="app-lang" data-l="fr" onclick="setRegLang('fr')" style="flex:1;padding:10px 4px;border-radius:10px;border:1px solid #ffffff22;background:#ffffff0d;color:#ccc;font-weight:800;font-size:13px;cursor:pointer;font-family:'Space Grotesk',sans-serif;">🇫🇷 Français</button>
        <button type="button" class="app-lang" data-l="en" onclick="setRegLang('en')" style="flex:1;padding:10px 4px;border-radius:10px;border:1px solid #ffffff22;background:#ffffff0d;color:#ccc;font-weight:800;font-size:13px;cursor:pointer;font-family:'Space Grotesk',sans-serif;">🇬🇧 English</button>
        <button type="button" class="app-lang" data-l="wo" onclick="setRegLang('wo')" style="flex:1;padding:10px 4px;border-radius:10px;border:1px solid #ffffff22;background:#ffffff0d;color:#ccc;font-weight:800;font-size:13px;cursor:pointer;font-family:'Space Grotesk',sans-serif;">🇸🇳 Wolof</button>
      </div>
      <div class="app-lang-hint" style="font-size:11px;color:#888;margin-top:6px;line-height:1.5;"></div>
    </div>
    <div id="fieldPhone" style="display:none"><div class="input-wrap"><label class="input-label">Téléphone *</label><input class="input-field" id="authPhone" type="tel" placeholder="77 123 45 67"/></div></div>
    <div id="fieldsReceiver" style="display:none;">
      <div style="background:#FF6B0010;border:1px solid #FF6B0033;border-radius:12px;padding:10px 14px;margin-bottom:14px;font-size:12px;color:#FF6B00;line-height:1.6;">🎫 Receveur Dakar Dem Dikk : indiquez le bus sur lequel vous travaillez. Votre compte est ensuite prêt à encaisser les tickets.</div>
      <div style="background:#0ea5e912;border:1px solid #0ea5e944;border-radius:12px;padding:10px 14px;margin-bottom:14px;font-size:12px;color:#7dd3fc;line-height:1.7;">
        📋 <b>Prérequis</b><br/>
        • Âge : 18 à 55 ans<br/>
        • Niveau d'études : sait lire, écrire et compter (niveau CM2 minimum)
      </div>
      <div class="input-wrap"><label class="input-label">Adresse / Quartier *</label><input class="input-field" id="authAddress" placeholder="ex: Médina, Dakar"/></div>
      <div style="background:#009A4412;border:1px solid #009A4444;border-radius:12px;padding:10px 14px;margin-bottom:14px;font-size:12px;color:#34d399;line-height:1.6;">🚌 <b>Mon bus Dakar Dem Dikk</b></div>
      <div class="input-wrap"><label class="input-label">Numéro du bus (immatriculation) *</label><input class="input-field" id="authRecvVehicle" placeholder="ex: AA80STA" autocapitalize="characters"/></div>
      <div class="input-wrap"><label class="input-label">Ligne *</label><input class="input-field" id="authRecvLigne" placeholder="ex: 23"/></div>
      <div class="input-wrap"><label class="input-label">Trajet (départ → arrivée) *</label><input class="input-field" id="authRecvTrajet" placeholder="ex: Petersen → Guédiawaye"/></div>
      <div class="input-wrap"><label class="input-label">Dépôt *</label><input class="input-field" id="authRecvZone" placeholder="ex: Thiaroye"/></div>
      <div class="input-wrap"><label class="input-label">Photo (selfie) *</label><input class="input-field" id="authRecvPhoto" type="file" accept="image/*"/></div>
      <div class="input-wrap"><label class="input-label">Pièce d'identité (CNI) — Recto *</label><input class="input-field" id="authRecvIdDocRecto" type="file" accept="image/*,.pdf"/></div>
      <div class="input-wrap"><label class="input-label">Pièce d'identité (CNI) — Verso *</label><input class="input-field" id="authRecvIdDocVerso" type="file" accept="image/*,.pdf"/></div>
      <div class="input-wrap"><label class="input-label">Diplôme (optionnel)</label><input class="input-field" id="authRecvDiploma" type="file" accept="image/*,.pdf"/></div>
      <div class="input-wrap"><label class="input-label">CV (optionnel)</label><input class="input-field" id="authRecvCV" type="file" accept="image/*,.pdf"/></div>
      <div style="background:#009A4412;border:1px solid #009A4444;border-radius:12px;padding:10px 14px;margin-bottom:14px;font-size:12px;color:#34d399;line-height:1.6;">✅ Aucun frais d'inscription n'est demandé.</div>
      <div style="display:flex;align-items:flex-start;gap:8px;margin-bottom:6px;">
        <input type="checkbox" id="authRecvCGU" style="margin-top:3px;flex-shrink:0;"/>
        <label for="authRecvCGU" style="font-size:11px;color:#888;line-height:1.5;">J'accepte les <span onclick="openModal('modalCGU')" style="color:#0ea5e9;text-decoration:underline;cursor:pointer;">Conditions Générales</span> et la <span onclick="openModal('modalPrivacy')" style="color:#0ea5e9;text-decoration:underline;cursor:pointer;">Politique de confidentialité</span>.</label>
      </div>
    </div>
    <div class="input-wrap"><label class="input-label">Mot de passe *</label><input class="input-field" id="authPass" type="password" placeholder="••••••••"/></div>
    <div id="fieldPass2" style="display:none"><div class="input-wrap"><label class="input-label">Confirmer *</label><input class="input-field" id="authPass2" type="password" placeholder="••••••••"/></div></div>
    <button class="btn btn-primary btn-full" onclick="doAuth()" id="authSubmitBtn">Se connecter</button>
    <button class="btn btn-full" id="guestBtn" onclick="doGuest()" style="margin-top:12px;background:transparent;border:1.5px solid #888;color:inherit;">Entrer sans compte (passager invité)</button>
    <div style="text-align:center;margin-top:12px;"><span onclick="forgotPassword()" style="color:#888;font-size:13px;cursor:pointer;text-decoration:underline;">Mot de passe oublié ?</span></div>
    <div style="text-align:center;margin-top:12px;color:#666;font-size:14px;">
      <span id="authSwitchText">Pas de compte ?</span>
      <span onclick="toggleAuthMode()" style="color:var(--g);font-weight:700;cursor:pointer;margin-left:4px;" id="authSwitchLink">S'inscrire</span>
    </div>
  </div>
</div>

<div class="screen" id="screenPending" style="background:#06120a;justify-content:center;align-items:center;padding:32px 24px;text-align:center;">
  <div style="font-size:64px;margin-bottom:16px;" id="pendingIcon">⏳</div>
  <div style="font-weight:900;font-size:20px;margin-bottom:10px;" id="pendingTitle">En attente</div>
  <div style="color:#888;font-size:14px;line-height:1.7;margin-bottom:28px;" id="pendingBody">Votre demande est en cours de traitement.</div>
  <button class="btn btn-secondary" onclick="doLogout()">Se déconnecter</button>
</div>

<div class="screen" id="screenPassenger">
  <div class="scroll-area">
    <div class="tab-content active" id="passTab-home">
      <div class="sn-stripe"></div>
      <div style="padding:20px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;">
          <div style="font-weight:900;font-size:22px;">Tata<span style="color:var(--y)">Pay</span></div>
          <div style="display:flex;gap:8px;align-items:center;">
            <div style="text-align:right;"><div style="font-size:11px;color:#888;">Bonjour 👋</div><div style="font-weight:800;font-size:14px;" id="passGreet">—</div></div>
            <button onclick="openNotifPanel()" style="background:#ffffff15;border:none;border-radius:10px;padding:8px;cursor:pointer;"><div class="bell-wrap"><svg id="passBellIcon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FDEF42" stroke-width="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg><span class="bell-badge" id="passBellBadge">0</span></div></button>
            <button onclick="doLogout()" style="background:#ffffff15;border:none;border-radius:10px;padding:8px;cursor:pointer;"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#888" stroke-width="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg></button>
          </div>
        </div>
        <div style="background:linear-gradient(135deg,#061a0a,#0d2e10);border-radius:24px;padding:22px 20px 20px;margin-bottom:18px;border:1px solid #009A4433;position:relative;overflow:hidden;">
          <div style="position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#009A44 33%,#FDEF42 33% 66%,#DF0024 66%);"></div>
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:4px;">
            <div style="font-size:11px;color:#ffffff55;">Solde TataPay</div>
            <div style="background:#ffffff12;border-radius:8px;padding:4px 10px;font-family:'JetBrains Mono',monospace;font-size:10px;font-weight:900;" id="passWalletId">TP-…</div>
          </div>
          <div style="color:var(--y);font-weight:900;font-size:38px;letter-spacing:-1px;margin-bottom:14px;"><span id="passBalance">0</span> <span style="font-size:16px;font-weight:700;color:#FDEF4288;">FCFA</span></div>
          <div style="display:flex;justify-content:center;margin-bottom:18px;"><div id="passQRWrap"></div></div>
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;">
            <button onclick="openRecharge()" style="background:linear-gradient(160deg,#1a56db,#0d3a8c);border:2px solid #4d8aff66;border-radius:16px;padding:14px 6px 12px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:7px;color:#fff;font-weight:900;font-size:11px;font-family:'Space Grotesk',sans-serif;"><div style="font-size:22px;">💳</div>Recharger</button>
            <button onclick="openTicketFlow()" style="background:linear-gradient(160deg,#6d28d9,#3b0764);border:2px solid #a78bfa66;border-radius:16px;padding:14px 6px 12px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:7px;color:#fff;font-weight:900;font-size:11px;font-family:'Space Grotesk',sans-serif;"><div style="font-size:22px;">🎫</div>Acheter Ticket</button>
            <button onclick="openSend()" style="background:linear-gradient(160deg,#059669,#065f46);border:2px solid #34d39966;border-radius:16px;padding:14px 6px 12px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:7px;color:#fff;font-weight:900;font-size:11px;font-family:'Space Grotesk',sans-serif;"><div style="font-size:22px;">📷</div>Scan Ami</button>
            <button onclick="demandDescendre()" style="grid-column:1/-1;justify-self:center;width:calc((100% - 20px)/3);background:linear-gradient(160deg,#DF0024,#7f1d1d);border:2px solid #ff6b6b66;border-radius:16px;padding:14px 6px 12px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:7px;color:#fff;font-weight:900;font-size:11px;font-family:'Space Grotesk',sans-serif;"><div style="font-size:22px;">🛑</div>Descendre</button>
          </div>
        </div>
        <button onclick="openTrackBus();setTimeout(()=>document.getElementById('trackDestInput')?.focus(),400)" style="width:100%;background:linear-gradient(135deg,#7c3aed,#4c1d95);border:none;border-radius:16px;padding:14px 16px;cursor:pointer;display:flex;align-items:center;gap:12px;color:#fff;font-weight:900;font-size:13px;font-family:'Space Grotesk',sans-serif;margin-bottom:16px;">
          <div style="font-size:24px;">🧭</div>
          <div style="text-align:left;flex:1;">Trouver un bus<div style="font-size:10px;font-weight:600;color:#ddd6fe;margin-top:2px;">Écrivez votre destination, ou voyez les bus proches de vous en direct</div></div>
          <div style="font-size:18px;">→</div>
        </button>
        <button onclick="openLostSearch()" style="width:100%;background:linear-gradient(135deg,#f59e0b,#b45309);border:none;border-radius:16px;padding:14px 16px;cursor:pointer;display:flex;align-items:center;gap:12px;color:#fff;font-weight:900;font-size:13px;font-family:'Space Grotesk',sans-serif;margin-bottom:16px;">
          <div style="font-size:24px;">📦</div>
          <div style="text-align:left;flex:1;">Marchandise perdue<div style="font-size:10px;font-weight:600;color:#fde68a;margin-top:2px;">Gratuit : retrouvez le bus et le receveur avec l'immatriculation</div></div>
          <div style="font-size:18px;">→</div>
        </button>
        <div id="activeTicketBanner" style="display:none;background:#DF002415;border:2px solid #DF002466;border-radius:18px;padding:14px 16px;margin-bottom:16px;cursor:pointer;" onclick="showActiveTicket()">
          <div style="font-size:10px;color:#ff8888;letter-spacing:2px;text-transform:uppercase;margin-bottom:4px;">🚌 Ticket en cours</div>
          <div style="font-weight:900;font-size:15px;" id="activeTicketLabel">—</div>
          <div style="color:#ff8888;font-size:12px;margin-top:2px;">Appuyez pour voir votre ticket</div>
        </div>
        <div style="font-weight:800;font-size:15px;margin-bottom:12px;">Dernières transactions</div>
        <div id="passHomeTx"></div>
      </div>
    </div>
    <div class="tab-content" id="passTab-tickets">
      <div class="sn-stripe"></div>
      <div style="padding:20px;"><div style="font-weight:900;font-size:22px;margin-bottom:18px;">🎫 Mes Tickets</div><div id="passTicketsContainer"></div></div>
    </div>
    <div class="tab-content" id="passTab-history">
      <div style="padding:20px;"><div style="font-weight:900;font-size:22px;margin-bottom:18px;">Historique</div><div id="passHistory"></div></div>
    </div>
    <div class="tab-content" id="passTab-profile">
      <div class="sn-stripe"></div>
      <div style="padding:20px;text-align:center;">
        <div style="width:80px;height:80px;border-radius:40px;background:linear-gradient(135deg,var(--g),var(--gd));display:flex;align-items:center;justify-content:center;font-size:36px;margin:0 auto 12px;border:3px solid var(--y);">🧍</div>
        <div style="font-weight:900;font-size:20px;" id="profileName">—</div>
        <div style="color:#666;font-size:13px;margin-bottom:20px;" id="profileEmail">—</div>
        <div id="profileQRWrap" style="margin-bottom:8px;"></div>
        <div style="color:#666;font-size:12px;margin-bottom:24px;">QR Wallet — montrez à un ami</div>
        <div data-notr style="width:100%;margin-bottom:18px;text-align:left;">
          <div style="color:#666;font-size:12px;margin-bottom:6px;">Langue · Language · Làkk</div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="app-lang" data-l="fr" onclick="setProfileLang('fr')" style="flex:1;padding:9px 4px;border-radius:10px;border:1px solid #ffffff22;background:#ffffff0d;color:#ccc;font-weight:800;font-size:12px;cursor:pointer;font-family:'Space Grotesk',sans-serif;">🇫🇷 Français</button>
            <button type="button" class="app-lang" data-l="en" onclick="setProfileLang('en')" style="flex:1;padding:9px 4px;border-radius:10px;border:1px solid #ffffff22;background:#ffffff0d;color:#ccc;font-weight:800;font-size:12px;cursor:pointer;font-family:'Space Grotesk',sans-serif;">🇬🇧 English</button>
            <button type="button" class="app-lang" data-l="wo" onclick="setProfileLang('wo')" style="flex:1;padding:9px 4px;border-radius:10px;border:1px solid #ffffff22;background:#ffffff0d;color:#ccc;font-weight:800;font-size:12px;cursor:pointer;font-family:'Space Grotesk',sans-serif;">🇸🇳 Wolof</button>
          </div>
          <div class="app-lang-hint" style="font-size:11px;color:#888;margin-top:6px;line-height:1.5;"></div>
        </div>
        <button class="btn btn-danger btn-full" onclick="doLogout()">Se déconnecter</button>
      </div>
    </div>
  </div>
  <div class="bottom-nav">
    <div style="position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,#009A44 33%,#FDEF42 33% 66%,#DF0024 66%);"></div>
    <button class="nav-btn active" id="nav-home" onclick="switchTab('home')"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>Accueil</button>
    <button class="nav-btn" id="nav-tickets" onclick="switchTab('tickets')"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 9a2 2 0 012-2h16a2 2 0 012 2v2a2 2 0 000 4v2a2 2 0 01-2 2H4a2 2 0 01-2-2v-2a2 2 0 000-4V9z"/></svg>Tickets</button>
    <button class="nav-btn" id="nav-history" onclick="switchTab('history')"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>Historique</button>
    <button class="nav-btn" id="nav-profile" onclick="switchTab('profile')"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>Profil</button>
  </div>
</div>

<div class="screen" id="screenReceiver">
  <div class="scroll-area">
    <div class="tab-content active" id="recvTab-home">
      <div class="sn-stripe"></div>
      <div style="background:linear-gradient(135deg,#1a0500,#2e0a00);padding:18px 20px 14px;border-bottom:1px solid #FF6B0022;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div>
            <div style="font-size:10px;color:#FF6B0088;letter-spacing:2px;font-family:'JetBrains Mono',monospace;">== TATAPAY == DAKAR DEM DIKK ==</div>
            <div style="font-weight:900;font-size:18px;margin-top:4px;" id="recvGreet">—</div>
            <div style="overflow:hidden;width:160px;"><div style="color:#888;font-size:12px;font-family:'JetBrains Mono',monospace;white-space:nowrap;" class="recv-info-marquee" id="recvInfoLine">—</div></div>
            <div id="recvOnlineDot" style="margin-top:6px;font-size:10px;font-weight:800;color:#34d399;display:flex;align-items:center;gap:5px;"><span style="width:8px;height:8px;border-radius:50%;background:#34d399;display:inline-block;"></span>En ligne</div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <button id="btToggleBtn" onclick="toggleBluetooth()" title="Bluetooth" style="background:#1a56db22;border:1px solid #1a56db55;border-radius:12px;padding:8px 10px;cursor:pointer;color:#7aa7ff;font-size:12px;font-weight:800;font-family:'Space Grotesk',sans-serif;display:flex;align-items:center;gap:4px;"><span style="font-size:16px;">&#x1F535;</span><span id="btToggleLbl">BT</span></button>
            <button onclick="openNotifPanel()" style="background:#FF6B0022;border:1px solid #FF6B0044;border-radius:12px;padding:10px;cursor:pointer;">
              <div class="bell-wrap"><svg id="bellIcon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FF6B00" stroke-width="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg><span class="bell-badge" id="bellBadge">0</span></div>
            </button>
            <button onclick="doLogout()" style="background:#ffffff15;border:none;border-radius:10px;padding:8px;cursor:pointer;"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#888" stroke-width="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg></button>
          </div>
        </div>
      </div>
      <div style="padding:18px 20px;">
        <div style="background:linear-gradient(135deg,#1a0500,#2e0a00);border:2px solid #FF6B0044;border-radius:20px;padding:18px;margin-bottom:16px;position:relative;overflow:hidden;">
          <div style="position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#009A44 33%,#FDEF42 33% 66%,#DF0024 66%);"></div>
          <div style="font-size:11px;color:#FF6B0088;margin-bottom:4px;">Solde TataPay Receveur</div>
          <div style="color:var(--y);font-weight:900;font-size:32px;margin-bottom:14px;"><span id="recvBalance">0</span> <span style="font-size:14px;font-weight:700;color:#FDEF4288;">FCFA</span></div>
          <button onclick="openWithdraw()" style="background:linear-gradient(135deg,#009A44,#007832);border:none;border-radius:14px;padding:13px 20px;cursor:pointer;display:flex;align-items:center;gap:10px;color:#fff;font-weight:900;font-size:14px;font-family:'Space Grotesk',sans-serif;width:100%;justify-content:center;"><span style="font-size:20px;">💸</span> Retirer mon argent</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px;">
          <div class="card" style="text-align:center;"><div style="color:#888;font-size:10px;text-transform:uppercase;">Recettes jour</div><div style="color:var(--g);font-weight:900;font-size:22px;margin-top:4px;" id="recvTotalToday">0 F</div></div>
          <div class="card" style="text-align:center;"><div style="color:#888;font-size:10px;text-transform:uppercase;">Tickets validés</div><div style="color:var(--orange);font-weight:900;font-size:22px;margin-top:4px;" id="recvTicketCount">0</div></div>
        </div>
        <button onclick="openRecvVersement()" id="recvVerserBtn" style="width:100%;background:linear-gradient(135deg,#7c3aed,#4c1d95);border:none;border-radius:14px;padding:14px;color:#fff;font-weight:900;font-size:14px;font-family:'Space Grotesk',sans-serif;cursor:pointer;margin-bottom:16px;display:flex;align-items:center;justify-content:center;gap:10px;"><span style="font-size:20px;">📤</span> Verser à Dakar Dem Dikk</button>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px;">
          <button onclick="openCamera('recv')" style="background:linear-gradient(135deg,#009A44,#007832);border:none;border-radius:16px;padding:16px 10px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:8px;color:#fff;font-weight:900;font-size:12px;font-family:'Space Grotesk',sans-serif;"><div style="font-size:28px;">📷</div>Scanner Passager</button>
          <button onclick="openRecvCharge()" style="background:linear-gradient(135deg,#1a56db,#0d3a8c);border:none;border-radius:16px;padding:16px 10px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:8px;color:#fff;font-weight:900;font-size:12px;font-family:'Space Grotesk',sans-serif;"><div style="font-size:28px;">💳</div>Recharger Wallet</button>
        </div>
        <button onclick="openCashSale()" style="width:100%;background:linear-gradient(135deg,#FDEF42,#E6BC00);border:none;border-radius:16px;padding:16px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px;color:#06120a;font-weight:900;font-size:14px;font-family:'Space Grotesk',sans-serif;margin-bottom:16px;"><span style="font-size:24px;">💵</span> Vente espèces</button>
        <div id="recvCashToday" style="background:#FDEF4210;border:1px solid #FDEF4233;border-radius:12px;padding:10px 14px;margin-bottom:16px;font-size:12px;color:#FDEF42;font-weight:700;display:none;"></div>
        <div style="background:#ffffff08;border:1px solid #FF6B0022;border-radius:18px;padding:16px;margin-bottom:16px;">
          <div style="font-weight:800;font-size:14px;margin-bottom:12px;">🚌 QR Marchand officiel</div>
          <div id="recvBusQRWrap"></div>
          <button onclick="openBusQRSheet()" class="btn btn-secondary btn-full" style="margin-top:12px;font-size:13px;">🖨️ Imprimer les QR (4 coins du bus)</button>
        </div>
        <div style="background:#ffffff08;border:1px solid #0ea5e933;border-radius:18px;padding:16px;margin-bottom:16px;">
          <div style="font-weight:800;font-size:14px;margin-bottom:10px;">📍 Partage de position du bus</div>
          <div id="recvGeoStatus" style="font-size:12px;color:#888;margin-bottom:12px;">GPS désactivé</div>
          <button id="recvGeoBtn" class="btn btn-full" style="background:linear-gradient(135deg,#0ea5e9,#0369a1);color:#fff;" onclick="recvToggleGeo()">📡 Démarrer le partage GPS</button>
          <button class="btn btn-secondary btn-full" style="margin-top:10px;font-size:13px;" onclick="recvMarkStop()">📍 Marquer cet arrêt (je suis ici)</button>
        </div>
        <div id="recvAssignCard" style="display:none;background:linear-gradient(135deg,#009A4418,#0ea5e910);border:1.5px solid #009A4455;border-radius:16px;padding:14px 16px;margin-bottom:16px;"><div style="font-size:11px;color:#34d399;font-weight:900;letter-spacing:1.5px;margin-bottom:6px;">✅ MON BUS · DAKAR DEM DIKK</div><div id="recvAssignBody"></div></div>
        <button onclick="openMyDocs()" style="width:100%;background:#0ea5e918;border:1.5px solid #0ea5e966;border-radius:14px;padding:14px;color:#7dd3fc;font-weight:900;font-size:14px;font-family:'Space Grotesk',sans-serif;cursor:pointer;margin-bottom:16px;display:flex;align-items:center;justify-content:center;gap:10px;"><span style="font-size:20px;">📎</span> Mes documents (photo, CNI, diplôme, CV)</button>
        <div style="font-weight:800;font-size:15px;margin-bottom:10px;">⏳ Demandes en attente</div>
        <div id="recvPending"><div style="text-align:center;color:#555;padding:16px 0;font-size:13px;">Aucune demande.</div></div>
      </div>
    </div>

    <div class="tab-content" id="recvTab-trajets">
      <div style="padding:20px;">
        <div style="font-weight:900;font-size:22px;margin-bottom:4px;">📍 Zones de prix</div>
        <div style="color:#888;font-size:12px;line-height:1.6;margin-bottom:14px;">Une zone est un tronçon de la ligne avec un prix. Écrivez où elle commence, où elle finit, puis ajoutez les arrêts qui sont dedans.</div>
        <div style="background:#ffffff0a;border:1px solid #ffffff14;border-radius:14px;padding:12px;margin-bottom:16px;">
          <div class="quick-grid" style="margin-bottom:8px;"><button onclick="document.getElementById('zoneNewPrice').value=100" class="quick-btn">100</button><button onclick="document.getElementById('zoneNewPrice').value=150" class="quick-btn">150</button><button onclick="document.getElementById('zoneNewPrice').value=200" class="quick-btn">200</button><button onclick="document.getElementById('zoneNewPrice').value=250" class="quick-btn">250</button><button onclick="document.getElementById('zoneNewPrice').value=300" class="quick-btn">300</button><button onclick="document.getElementById('zoneNewPrice').value=350" class="quick-btn">350</button><button onclick="document.getElementById('zoneNewPrice').value=400" class="quick-btn">400</button></div>
          <input class="input-field" id="zoneNewPrice" type="number" min="50" placeholder="Prix de la zone (FCFA)" style="margin-bottom:8px;"/>
          <div style="display:flex;gap:8px;margin-bottom:8px;"><input class="input-field" id="zoneNewFrom" list="zoneNames" placeholder="Début de la zone" style="flex:1;min-width:0;"/><input class="input-field" id="zoneNewTo" list="zoneNames" placeholder="Fin de la zone" style="flex:1;min-width:0;"/></div>
          <button class="btn btn-primary btn-full" onclick="zoneNew()">+ Créer la zone</button>
        </div>
        <datalist id="zoneNames"></datalist>
        <div id="trajetsList"></div>
      </div>
    </div>

    <div class="tab-content" id="recvTab-tickets">
      <div style="padding:20px;"><div style="font-weight:900;font-size:22px;margin-bottom:18px;">🎫 Tickets Émis</div><div id="recvTicketsList"></div></div>
    </div>
    <div class="tab-content" id="recvTab-historique">
      <div style="padding:20px;">
        <div style="font-weight:900;font-size:22px;margin-bottom:6px;">📜 Historique</div>
        <div style="color:#888;font-size:12px;margin-bottom:14px;">Tous vos versements et actions en un coup d'œil.</div>
        <div style="display:flex;gap:6px;margin-bottom:14px;flex-wrap:wrap;">
          <button class="recv-hist-filter active" data-f="all" onclick="filterRecvHist('all')" style="flex:1;min-width:70px;background:#FF6B0022;border:1px solid #FF6B0066;color:#FF6B00;border-radius:10px;padding:8px;font-weight:800;font-size:11px;cursor:pointer;">Tout</button>
          <button class="recv-hist-filter" data-f="versement" onclick="filterRecvHist('versement')" style="flex:1;min-width:70px;background:#ffffff08;border:1px solid #ffffff20;color:#aaa;border-radius:10px;padding:8px;font-weight:800;font-size:11px;cursor:pointer;">💸 Versements</button>
          <button class="recv-hist-filter" data-f="ticket" onclick="filterRecvHist('ticket')" style="flex:1;min-width:70px;background:#ffffff08;border:1px solid #ffffff20;color:#aaa;border-radius:10px;padding:8px;font-weight:800;font-size:11px;cursor:pointer;">🎫 Tickets</button>
          <button class="recv-hist-filter" data-f="action" onclick="filterRecvHist('action')" style="flex:1;min-width:70px;background:#ffffff08;border:1px solid #ffffff20;color:#aaa;border-radius:10px;padding:8px;font-weight:800;font-size:11px;cursor:pointer;">⚡ Actions</button>
        </div>
        <div id="recvHistTotals" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:6px;">
          <div style="background:#7c3aed15;border:1px solid #7c3aed44;border-radius:12px;padding:10px;">
            <div style="font-size:10px;color:#a78bfa;letter-spacing:1px;">VERSÉ AU TOTAL</div>
            <div style="font-weight:900;font-size:18px;color:#c4b5fd;font-family:'JetBrains Mono',monospace;" id="recvHistTotVers">0 F</div>
          </div>
          <div style="background:#05966915;border:1px solid #05966944;border-radius:12px;padding:10px;">
            <div style="font-size:10px;color:#34d399;letter-spacing:1px;">ENCAISSÉ</div>
            <div style="font-weight:900;font-size:18px;color:#6ee7b7;font-family:'JetBrains Mono',monospace;" id="recvHistTotEnc">0 F</div>
          </div>
        </div>
        <div id="recvNoVersHint" onclick="openRecvVersement()" style="display:none;cursor:pointer;background:#FF6B0015;border:1px solid #FF6B0044;border-radius:10px;padding:9px 12px;font-size:11.5px;color:#FF6B00;margin-bottom:14px;">Aucun reversement effectué. Utilisez le bouton « Verser à Dakar Dem Dikk ».</div>
        <div id="recvHistoriqueList"><div style="text-align:center;color:#555;padding:32px 0;font-size:13px;">Chargement…</div></div>
      </div>
    </div>
  </div>

  <div class="recv-nav">
    <div style="position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,#009A44 33%,#FDEF42 33% 66%,#DF0024 66%);"></div>
    <button class="recv-nav-btn active" id="rnav-home" onclick="switchRecvTab('home')">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>Accueil
    </button>
    <button class="recv-nav-btn" id="rnav-trajets" onclick="switchRecvTab('trajets')">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>Trajets
    </button>
    <button class="recv-nav-btn" id="rnav-tickets" onclick="switchRecvTab('tickets')">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 9a2 2 0 012-2h16a2 2 0 012 2v2a2 2 0 000 4v2a2 2 0 01-2 2H4a2 2 0 01-2-2v-2a2 2 0 000-4V9z"/></svg>Tickets
    </button>
    <button class="recv-nav-btn" id="rnav-historique" onclick="switchRecvTab('historique')">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>Historique
    </button>
  </div>
</div>

<div class="screen" id="screenChauffeur" style="background:#030a07;">
  <div style="height:3px;background:linear-gradient(90deg,#009A44 33%,#FDEF42 33% 66%,#DF0024 66%);"></div>
  <div style="padding:14px 16px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #05966922;background:#041510;position:sticky;top:0;z-index:20;">
    <div>
      <div style="font-size:10px;color:#05966988;letter-spacing:2px;font-family:'JetBrains Mono',monospace;">CHAUFFEUR · PROPRIÉTAIRE OP.</div>
      <div style="font-weight:900;font-size:18px;" id="chGreet">—</div>
    </div>
    <div style="display:flex;gap:8px;align-items:center;">
      <button onclick="openNotifPanel()" style="background:#05966922;border:1px solid #05966944;border-radius:12px;padding:10px;cursor:pointer;">
        <div class="bell-wrap"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg><span class="bell-badge" id="chBellBadge">0</span></div>
      </button>
      <button onclick="doLogout()" style="background:#ffffff10;border:none;border-radius:10px;padding:7px 12px;color:#aaa;font-family:'Space Grotesk',sans-serif;font-size:12px;cursor:pointer;">Déco</button>
    </div>
  </div>
  <div class="scroll-area">
    <div class="tab-content active" id="chTab-home" style="padding:18px 16px;">
      <div class="ch-rev-card">
        <div style="position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#009A44 33%,#FDEF42 33% 66%,#DF0024 66%);border-radius:20px 20px 0 0;"></div>
        <div style="font-size:11px;color:#05966988;margin-bottom:2px;">Wallet chauffeur</div>
        <div style="font-family:'JetBrains Mono',monospace;font-size:12px;color:#888;margin-bottom:12px;" id="chWalletId">—</div>
        <div style="font-size:11px;color:#05966988;margin-bottom:4px;">Recettes du jour (receveur)</div>
        <div style="font-weight:900;font-size:32px;color:#34d399;margin-bottom:14px;"><span id="chTodayRev">0</span> <span style="font-size:14px;color:#05966988;">FCFA</span></div>
        <button class="btn btn-emerald btn-full" onclick="chToggleBusStatus()" id="chToggleServiceBtn">🚌 Mettre en service</button>
        <div id="chOwnerWalletBox" style="display:none;margin-top:14px;padding-top:14px;border-top:1px dashed #05966944;">
          <div style="font-size:11px;color:#05966988;margin-bottom:4px;">Solde wallet propriétaire</div>
          <div style="font-weight:900;font-size:24px;color:#FDEF42;margin-bottom:10px;"><span id="chOwnerBalance">0</span> <span style="font-size:12px;color:#05966988;">FCFA</span></div>
          <button onclick="openOwnerWithdraw()" style="width:100%;background:linear-gradient(135deg,#FDEF42,#f59e0b);border:none;border-radius:14px;padding:13px;color:#0a0a0a;font-weight:900;font-size:14px;font-family:'Space Grotesk',sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;"><span style="font-size:18px;">💸</span> Retirer mon argent via PayTech</button>
        </div>
      </div>
      <div class="ch-stat-grid">
        <div class="ch-stat"><div class="val" id="chTripCount">0</div><div class="lbl">Trajets aujourd'hui</div></div>
        <div class="ch-stat"><div class="val" id="chBusStatus" style="font-size:16px;">—</div><div class="lbl">Statut bus</div></div>
        <div class="ch-stat" title="État mécanique du bus : révision, panne ou en ordre de marche."><div class="val" id="chTechStatus" style="font-size:14px;">—</div><div class="lbl">Statut technique ⓘ</div></div>
        <div class="ch-stat" title="Argent encaissé par le receveur, pas encore reversé au GIE/propriétaire."><div class="val" id="chPendingVers" style="font-size:14px;color:#FF6B00;">0 F</div><div class="lbl">Reversement GIE en attente ⓘ</div></div>
      </div>
      <div id="chGeoReminder" style="display:none;margin-bottom:14px;padding:12px 14px;background:#FF6B0022;border:1px solid #FF6B0055;border-radius:14px;font-size:12px;color:#FF6B00;font-weight:700;">⚠️ GPS désactivé depuis plus de 15 min. Pensez à activer le partage de position (onglet Bus).</div>
      <div style="font-size:11px;font-weight:800;color:#059669;letter-spacing:2px;text-transform:uppercase;margin-bottom:10px;">⚠️ Alertes</div>
      <div class="ch-card" id="chAlertsCard"><div id="chAlertsList"><div style="color:#555;font-size:13px;text-align:center;padding:12px;">Aucune alerte.</div></div></div>
      <div id="ch-sentinel-card" style="display:none;margin-bottom:16px;"><div style="font-size:11px;font-weight:800;color:#059669;letter-spacing:2px;text-transform:uppercase;margin-bottom:10px;">🛡️ Sentinel · Alertes de mon bus</div></div>
      <div style="font-size:11px;font-weight:800;color:#059669;letter-spacing:2px;text-transform:uppercase;margin-bottom:10px;">💰 Derniers paiements</div>
      <div class="ch-card" id="chHomePayments"><div style="color:#555;font-size:13px;text-align:center;padding:12px;">En attente du receveur assigné…</div></div>
    </div>
    <div class="tab-content" id="chTab-recettes" style="padding:18px 16px;">
      <div style="font-weight:900;font-size:20px;color:#34d399;margin-bottom:6px;">💰 Suivi des recettes</div>
      <div style="color:#888;font-size:12px;margin-bottom:16px;line-height:1.5;">Paiements du receveur en temps réel et historique des versements.</div>
      <div class="ch-period-tabs">
        <button class="ch-ptab active" onclick="chSetPeriod('jour',this)">Jour</button>
        <button class="ch-ptab" onclick="chSetPeriod('semaine',this)">Semaine</button>
        <button class="ch-ptab" onclick="chSetPeriod('mois',this)">Mois</button>
      </div>
      <div class="ch-stat-grid" style="margin-bottom:16px;">
        <div class="ch-stat"><div class="val" id="chPeriodTrips">0</div><div class="lbl">Tickets</div></div>
        <div class="ch-stat"><div class="val" id="chPeriodTotal">0</div><div class="lbl">Montant total</div></div>
      </div>
      <div style="font-size:11px;font-weight:800;color:#059669;letter-spacing:2px;text-transform:uppercase;margin-bottom:10px;">🔴 Temps réel</div>
      <div class="ch-card" id="chLivePayments"><div style="color:#555;font-size:13px;text-align:center;padding:12px;">Aucun paiement récent.</div></div>
      <div style="font-size:11px;font-weight:800;color:#059669;letter-spacing:2px;text-transform:uppercase;margin-bottom:10px;margin-top:16px;">📤 Historique versements</div>
      <div id="chVersementsList"><div style="color:#555;font-size:13px;text-align:center;padding:20px;">Aucun versement enregistré.</div></div>
      <div id="chPendingVersSection" style="display:none;margin-top:18px;">
        <div style="font-size:11px;font-weight:800;color:#FF6B00;letter-spacing:2px;text-transform:uppercase;margin-bottom:10px;">⏳ Versements à confirmer <span id="chPendingVersCount" style="color:#FF6B00;">(0)</span></div>
        <div id="chPendingVersList"><div style="color:#555;font-size:13px;text-align:center;padding:12px;">Aucun versement en attente.</div></div>
      </div>
      <div class="ch-card" style="margin-top:18px;">
        <div style="font-size:12px;font-weight:800;color:#34d399;margin-bottom:8px;">📈 Performance (7 jours)</div>
        <div class="ch-chart-wrap"><canvas id="chPerfChart"></canvas></div>
      </div>
      <div class="ch-card" style="margin-top:16px;">
        <div style="font-size:12px;font-weight:800;color:#34d399;margin-bottom:8px;">📈 Recettes par période</div>
        <div class="ch-chart-wrap"><canvas id="chRevChart"></canvas></div>
      </div>
    </div>
    <div class="tab-content" id="chTab-receveur" style="padding:18px 16px;">
      <div style="font-weight:900;font-size:20px;color:#34d399;margin-bottom:16px;">🎫 Receveur affecté</div>
      <div id="chCandSection" style="display:none;margin-bottom:20px;">
        <div style="font-size:11px;font-weight:800;color:#FF6B00;letter-spacing:2px;text-transform:uppercase;margin-bottom:10px;">📥 Candidatures reçues <span id="chCandCount" style="color:#FF6B00;">(0)</span></div>
        <div id="chCandList"><div style="color:#555;font-size:13px;text-align:center;padding:12px;">Aucune candidature en attente.</div></div>
      </div>
      <div class="ch-card" id="chRecvCard">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
          <div id="chRecvAvatar" style="width:68px;height:68px;border-radius:34px;background:#05966922;border:2px solid #05966966;display:flex;align-items:center;justify-content:center;font-size:28px;overflow:hidden;flex-shrink:0;">🎫</div>
          <div style="flex:1;">
            <div style="font-weight:900;font-size:16px;" id="chRecvName">—</div>
            <div style="font-size:11px;color:#888;" id="chRecvEmail">—</div>
            <div style="margin-top:6px;" id="chRecvStatusBadge"><span class="ch-badge ch-badge-pend">Non assigné</span></div>
          </div>
        </div>
        <div style="font-size:12px;color:#888;line-height:1.8;" id="chRecvDetails">En attente d'assignation par le directeur.</div>
      </div>
      <div style="font-size:11px;font-weight:800;color:#059669;letter-spacing:2px;text-transform:uppercase;margin-bottom:10px;">📊 Performance (7 jours)</div>
      <div class="ch-card" id="chRecvPerfChartCard" style="display:none;"><div class="ch-chart-wrap"><canvas id="chRecvPerfChart"></canvas></div></div>
      <div style="font-size:11px;font-weight:800;color:#059669;letter-spacing:2px;text-transform:uppercase;margin-bottom:10px;margin-top:16px;">🕓 Activité récente</div>
      <div class="ch-card" id="chRecvPerfList"><div style="color:#555;font-size:13px;text-align:center;padding:12px;">Aucune donnée.</div></div>
    </div>
    <div class="tab-content" id="chTab-bus" style="padding:18px 16px;">
      <div style="font-weight:900;font-size:20px;color:#34d399;margin-bottom:16px;">🚌 Mon bus</div>
      <div class="ch-card">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px;">
          <div><div style="font-size:10px;color:#666;text-transform:uppercase;">GIE</div><div style="font-weight:800;font-size:14px;" id="chBusGie">—</div></div>
          <div><div style="font-size:10px;color:#666;text-transform:uppercase;">Immatriculation</div><div style="font-weight:800;font-size:14px;font-family:'JetBrains Mono',monospace;" id="chBusVehicle">—</div></div>
          <div><div style="font-size:10px;color:#666;text-transform:uppercase;">Ligne</div><div style="font-weight:800;font-size:14px;" id="chBusLigne">—</div></div>
          <div><div style="font-size:10px;color:#666;text-transform:uppercase;">Zone</div><div style="font-weight:800;font-size:14px;" id="chBusZone">—</div></div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-top:1px solid #05966915;" title="État mécanique du bus (révision, panne, ou en ordre de marche).">
          <span style="font-size:13px;color:#888;">Statut technique ⓘ<br><span style="font-size:10px;color:#555;">État mécanique du bus</span></span>
          <span id="chBusTechBadge"><span class="ch-badge ch-badge-ok">Actif</span></span>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-top:1px solid #05966915;" title="Le bus est-il actuellement disponible et en route sur sa ligne ?">
          <span style="font-size:13px;color:#888;">Statut opérationnel ⓘ<br><span style="font-size:10px;color:#555;">Disponible sur la ligne</span></span>
          <span id="chBusOpBadge"><span class="ch-badge ch-badge-warn">Hors service</span></span>
        </div>
      </div>
      <button class="btn btn-danger btn-full" style="margin-top:8px;" onclick="openModal('modalChReport')">🔧 Signaler un problème</button>
      <div id="chGeoSection" style="margin-top:16px;">
        <div style="font-size:11px;font-weight:800;color:#059669;letter-spacing:2px;text-transform:uppercase;margin-bottom:10px;">📍 Géolocalisation</div>
        <div class="ch-card">
          <div id="chGeoStatus" style="font-size:13px;color:#888;margin-bottom:10px;">GPS désactivé</div>
          <button id="chGeoBtn" class="btn btn-full" style="background:linear-gradient(135deg,#0ea5e9,#0369a1);color:#fff;font-size:15px;padding:16px;box-shadow:0 4px 14px #0ea5e955;" onclick="chToggleGeo()">📡 Démarrer le partage GPS</button>
        </div>
        <div id="chOwnerMapSection" style="display:none;margin-top:12px;">
          <div style="font-size:11px;font-weight:800;color:#059669;letter-spacing:2px;text-transform:uppercase;margin-bottom:10px;">🗺️ Position du bus en direct</div>
          <div id="chBusMap" style="height:260px;border-radius:14px;overflow:hidden;border:1px solid #05966944;background:#0a1e15;"></div>
          <div id="chBusMapInfo" style="font-size:11px;color:#888;margin-top:6px;text-align:center;">En attente de position…</div>
        </div>
      </div>
    </div>
  </div>
  <div class="ch-nav">
    <div style="position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,#009A44 33%,#FDEF42 33% 66%,#DF0024 66%);"></div>
    <button class="ch-nav-btn active" id="cnav-home" onclick="switchChauffeurTab('home')"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>Accueil</button>
    <button class="ch-nav-btn" id="cnav-recettes" onclick="switchChauffeurTab('recettes')"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>Recettes</button>
    <button class="ch-nav-btn" id="cnav-receveur" onclick="switchChauffeurTab('receveur')"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>Receveur</button>
    <button class="ch-nav-btn" id="cnav-bus" onclick="switchChauffeurTab('bus')"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8l5 3v5h-5V8z"/></svg>Bus</button>
  </div>
</div>

<div class="screen" id="screenDirecteur" style="background:#030b14;">
  <div style="height:3px;background:linear-gradient(90deg,#009A44 33%,#FDEF42 33% 66%,#DF0024 66%);"></div>
  <div style="padding:14px 16px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #0ea5e922;background:#050d18;position:sticky;top:0;z-index:20;">
    <div>
      <div style="font-size:10px;color:#0ea5e988;letter-spacing:2px;font-family:'JetBrains Mono',monospace;">DIRECTEUR GIE</div>
      <div style="font-weight:900;font-size:18px;" id="dirGreet">—</div>
    </div>
    <button onclick="doLogout()" style="background:#ffffff10;border:none;border-radius:10px;padding:7px 12px;color:#aaa;font-family:'Space Grotesk',sans-serif;font-size:12px;cursor:pointer;">Déco</button>
  </div>
  <div style="flex:1;overflow-y:auto;">
    <div class="tab-content active" id="dirTab-home" style="padding:18px 16px;">
      <div class="dir-rev-card" style="margin-bottom:16px;">
        <div style="position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#009A44 33%,#FDEF42 33% 66%,#DF0024 66%);border-radius:20px 20px 0 0;"></div>
        <div style="font-size:11px;color:#0ea5e988;margin-bottom:2px;">GIE / Organisation</div>
        <div style="font-weight:900;font-size:20px;color:#7dd3fc;margin-bottom:2px;" id="dirOrgName">—</div>
        <div style="font-size:12px;color:#555;" id="dirWalletId">—</div>
      </div>
      <div class="dir-period-tabs">
        <button class="dir-ptab active" onclick="dirSetPeriod('jour',this)">Jour</button>
        <button class="dir-ptab" onclick="dirSetPeriod('semaine',this)">Semaine</button>
        <button class="dir-ptab" onclick="dirSetPeriod('mois',this)">Mois</button>
        <button class="dir-ptab" onclick="dirSetPeriod('total',this)">Total</button>
      </div>
      <div style="font-size:11px;font-weight:800;color:#0ea5e9;letter-spacing:2px;text-transform:uppercase;margin-bottom:10px;">💰 Recettes</div>
      <div class="dir-stat-grid" style="margin-bottom:16px;">
        <div class="dir-stat"><div class="val" id="dir-enc">0</div><div class="lbl">Encaissé (FCFA)</div></div>
        <div class="dir-stat"><div class="val" id="dir-tix">0</div><div class="lbl">Tickets validés</div></div>
        <div class="dir-stat"><div class="val" id="dir-vers">0</div><div class="lbl">Versements GIE</div></div>
        <div class="dir-stat"><div class="val" id="dir-ret">0</div><div class="lbl">Retraits (FCFA)</div></div>
        <div class="dir-stat"><div class="val" id="dir-net">0</div><div class="lbl">Solde net (FCFA)</div></div>
      </div>
      <div class="dir-card" style="margin-bottom:16px;">
        <div style="font-size:12px;font-weight:800;color:#7dd3fc;margin-bottom:8px;">📈 Évolution des recettes</div>
        <div class="dir-chart-wrap"><canvas id="dirRevChart"></canvas></div>
      </div>
      <div style="font-size:11px;font-weight:800;color:#0ea5e9;letter-spacing:2px;text-transform:uppercase;margin-bottom:10px;">🚌 Activité des bus</div>
      <div class="dir-stat-grid" style="margin-bottom:10px;">
        <div class="dir-stat"><div class="val" id="dir-bus-actifs" style="color:#009A44;">0</div><div class="lbl">Actifs</div></div>
        <div class="dir-stat"><div class="val" id="dir-bus-inactifs" style="color:#DF0024;">0</div><div class="lbl">Inactifs</div></div>
      </div>
      <div class="dir-card" style="margin-bottom:16px;" id="dir-line-chart-card">
        <div style="font-size:12px;font-weight:800;color:#7dd3fc;margin-bottom:8px;">📊 Recettes par ligne</div>
        <div class="dir-chart-wrap"><canvas id="dirLineChart"></canvas></div>
      </div>
      <div style="font-size:11px;font-weight:800;color:#0ea5e9;letter-spacing:2px;text-transform:uppercase;margin-bottom:10px;">👨‍✈️ Receveurs</div>
      <div class="dir-stat-grid" style="margin-bottom:10px;">
        <div class="dir-stat"><div class="val" id="dirStatReceivers">0</div><div class="lbl">Receveurs</div></div>
        <div class="dir-stat"><div class="val" id="dirStatApproved">0</div><div class="lbl">Actifs</div></div>
      </div>
      <div class="dir-card" style="margin-bottom:16px;" id="dir-bus-list-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <div style="font-size:12px;font-weight:800;color:#7dd3fc;">🏆 Classement du jour</div>
          <div style="display:flex;gap:4px;background:#0a1a26;border-radius:10px;padding:3px;">
            <button id="dirRankTab-bus" onclick="dirSwitchRankTab('bus')" style="padding:5px 10px;font-size:11px;font-weight:700;border:none;border-radius:8px;cursor:pointer;background:#0ea5e9;color:#fff;">Par bus</button>
            <button id="dirRankTab-recv" onclick="dirSwitchRankTab('recv')" style="padding:5px 10px;font-size:11px;font-weight:700;border:none;border-radius:8px;cursor:pointer;background:transparent;color:#7dd3fc99;">Par receveur</button>
          </div>
        </div>
        <div id="dir-bus-perf-list"><div style="color:#555;font-size:13px;text-align:center;padding:16px;">Chargement…</div></div>
        <div id="dir-recv-perf-list" style="display:none;"><div style="color:#555;font-size:13px;text-align:center;padding:16px;">Chargement…</div></div>
      </div>
      <div style="font-size:11px;font-weight:800;color:#0ea5e9;letter-spacing:2px;text-transform:uppercase;margin-bottom:10px;">📥 Demandes à traiter</div>
      <div id="dirPendingList"><div style="text-align:center;color:#555;padding:20px;font-size:13px;">Aucune demande.</div></div>
      <div style="font-size:11px;font-weight:800;color:#0ea5e9;letter-spacing:2px;text-transform:uppercase;margin-bottom:10px;margin-top:16px;">⚠️ Alertes</div>
      <div class="dir-card" style="margin-bottom:16px;" id="dir-alerts-card"><div id="dir-alerts-list"><div style="color:#555;font-size:13px;text-align:center;padding:12px;">Aucune alerte active.</div></div></div>
      <div style="font-size:11px;font-weight:800;color:#0ea5e9;letter-spacing:2px;text-transform:uppercase;margin-bottom:10px;">⚙️ Actions rapides</div>
      <div class="dir-quick-actions" style="margin-bottom:12px;">
        <button class="dir-action-btn" onclick="dirGenererRapport()" title="Génère un récapitulatif des recettes, reversements et alertes du jour, à partager par WhatsApp ou SMS."><span style="font-size:24px;">📊</span>Rapport</button>
      </div>
      <div style="display:flex;justify-content:center;align-items:center;gap:10px;margin-bottom:24px;font-size:11px;color:#555;">
        <span id="dirLastUpdate">Dernière mise à jour : —</span>
        <button onclick="loadDirFullDashboard()" title="Rafraîchir les données" style="background:#0ea5e922;border:1px solid #0ea5e955;border-radius:8px;width:26px;height:26px;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#7dd3fc;padding:0;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/></svg>
        </button>
      </div>
    </div>
    <div class="tab-content" id="dirTab-owners" style="padding:18px 16px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;"><div style="font-weight:900;font-size:20px;color:#7dd3fc;">🚌 Propriétaires approuvés</div><div id="dirOwnersLiveBadge" style="display:flex;align-items:center;gap:6px;background:#05966922;border:1px solid #05966966;border-radius:20px;padding:5px 10px;font-size:10px;font-weight:800;color:#34d399;letter-spacing:1px;"><span style="width:7px;height:7px;border-radius:50%;background:#34d399;box-shadow:0 0 8px #34d399;animation:pulse 1.4s infinite;"></span>TEMPS RÉEL</div></div>
      <div style="font-size:11px;color:#7dd3fc99;margin-bottom:14px;">Mise à jour automatique des propriétaires que vous avez approuvés (bus, statut, recettes du jour, solde, position GPS).</div>
      <div class="dir-card" style="margin-bottom:16px;padding:10px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;padding:0 4px;">
          <div style="font-size:12px;font-weight:800;color:#7dd3fc;">🗺️ Position en direct des bus</div>
          <div id="dirOwnersMapCount" style="font-size:10px;color:#34d399;font-weight:800;">0 en ligne</div>
        </div>
        <div id="dirOwnersMap" style="height:220px;border-radius:12px;overflow:hidden;background:#0a1a26;"></div>
        <div id="dirOwnersMapInfo" style="font-size:10px;color:#666;padding:6px 4px 0;">📡 En attente de position GPS des propriétaires…</div>
      </div>
      <div id="dirOwnersList"><div style="text-align:center;color:#555;padding:30px;font-size:13px;">Aucun propriétaire.</div></div>
    </div>
    <div class="tab-content" id="dirTab-receivers" style="padding:18px 16px;">
      <div style="font-weight:900;font-size:20px;color:#7dd3fc;margin-bottom:16px;">🎫 Receveurs</div>
      <div id="dirReceiversList"><div style="text-align:center;color:#555;padding:30px;font-size:13px;">Aucun receveur.</div></div>
    </div>
  </div>
  <div class="dir-nav">
    <div style="position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,#009A44 33%,#FDEF42 33% 66%,#DF0024 66%);"></div>
    <button class="dir-nav-btn active" id="dnav-home" onclick="switchDirTab('home')"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>Dashboard</button>
    <button class="dir-nav-btn" id="dnav-owners" onclick="switchDirTab('owners')"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8l5 3v5h-5V8z"/></svg>Propriétaires</button>
    <button class="dir-nav-btn" id="dnav-receivers" onclick="switchDirTab('receivers')"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>Receveurs</button>
  </div>
</div>

<div class="screen" id="screenAdmin" style="background:#050f08;">
  <div style="height:3px;background:linear-gradient(90deg,#009A44 33%,#FDEF42 33% 66%,#DF0024 66%);"></div>
  <div style="padding:14px 16px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #ffffff10;background:#050f08;position:sticky;top:0;z-index:20;">
    <div style="font-weight:900;font-size:18px;">🛡️ Admin <span style="color:var(--g)">TataPay</span> <span style="font-size:11px;color:#888;font-weight:700;">Dakar Dem Dikk</span></div>
    <button onclick="doLogout()" style="background:#ffffff10;border:none;border-radius:10px;padding:7px 12px;color:#aaa;font-family:'Space Grotesk',sans-serif;font-size:12px;cursor:pointer;">Déco</button>
  </div>
  <div class="admin-nav">
    <button class="admin-nav-btn active" onclick="switchAdminTab('dashboard')">📊 Dashboard</button>
    <button class="admin-nav-btn" onclick="switchAdminTab('users')">👥 Clients et receveurs</button>
    <button class="admin-nav-btn" onclick="switchAdminTab('withdrawals')">💸 Retraits</button>
    <button class="admin-nav-btn" onclick="switchAdminTab('voix')">🎙️ Voix IA</button>
  </div>
  <div style="flex:1;overflow-y:auto;padding:16px;">
    <div class="admin-tab active" id="adminTab-dashboard">
      <div class="admin-stat-grid">
        <div class="admin-stat"><div class="val" id="aStat-total">—</div><div class="lbl">Utilisateurs</div></div>
        <div class="admin-stat"><div class="val" id="aStat-passengers">—</div><div class="lbl">Clients</div></div>
        <div class="admin-stat"><div class="val" id="aStat-receivers">—</div><div class="lbl">Receveurs</div></div>
        <div class="admin-stat" style="display:none"><div class="val" id="aStat-owners">—</div><div class="lbl">Propriétaires</div></div>
        <div class="admin-stat" style="display:none"><div class="val" id="aStat-directeurs">—</div><div class="lbl">Directeurs</div></div>
        <div class="admin-stat" style="display:none"><div class="val" id="aStat-chauffeurs">—</div><div class="lbl">Chauffeurs</div></div>
        <div class="admin-stat"><div class="val" id="aStat-pending">—</div><div class="lbl">En attente</div></div>
        <div class="admin-stat"><div class="val" id="aStat-tickets">—</div><div class="lbl">Tickets émis</div></div>
        <div class="admin-stat"><div class="val" id="aStat-withdraws">—</div><div class="lbl">Retraits</div></div>
      </div>
      <div style="font-weight:800;font-size:14px;margin-bottom:10px;color:#aaa;">⏰ Receveurs en attente</div>
      <div id="adminDashPending"></div>
      <div style="margin-top:16px;font-weight:800;font-size:14px;color:#aaa;margin-bottom:10px;">🔔 Dernières activités</div>
      <div id="adminDashActivity"></div>
    </div>
    <div class="admin-tab" id="adminTab-directeurs">
      <input type="text" class="admin-search" id="directeurSearch" placeholder="🔍 Rechercher un directeur…" oninput="filterAdminList('directeurs')"/>
      <div id="adminDirecteursList"></div>
    </div>
    <div class="admin-tab" id="adminTab-owners">
      <input type="text" class="admin-search" id="ownerSearch" placeholder="🔍 Rechercher un propriétaire…" oninput="filterAdminList('owners')"/>
      <div id="adminOwnersList"></div>
    </div>
    <div class="admin-tab" id="adminTab-users">
      <input type="text" class="admin-search" id="userSearch" placeholder="🔍 Rechercher (nom, email, wallet)…" oninput="filterAdminList('users')"/>
      <div style="display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap;">
        <button class="admin-action-btn" style="background:#FDEF4222;color:#FDEF42;border:1px solid #FDEF4244;" onclick="adminTopUpClients()">🎁 5 000 FCFA à tous les clients</button>
        <button class="admin-action-btn" style="background:#009A4422;color:#009A44;border:1px solid #009A4444;" onclick="filterByRole('all')">Tous</button>
        <button class="admin-action-btn" style="background:#ffffff10;color:#aaa;border:1px solid #ffffff20;" onclick="filterByRole('passenger')">Passagers</button>
        <button class="admin-action-btn" style="background:#ffffff10;color:#aaa;border:1px solid #ffffff20;" onclick="filterByRole('receiver')">Receveurs</button>
      </div>
      <div style="display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap;align-items:center;">
        <button class="admin-action-btn" style="background:#ffffff10;color:#ddd;border:1px solid #ffffff20;" onclick="adminToggleSelectAll()"><span id="adminSelectAllLabel">☑️ Tout cocher</span></button>
      </div>
      <div id="adminBulkBar" style="display:none;align-items:center;justify-content:space-between;gap:10px;background:#DF002418;border:1px solid #DF002444;border-radius:12px;padding:10px 14px;margin-bottom:12px;">
        <div style="font-size:13px;color:#ffb3b3;font-weight:700;"><span id="adminBulkCount">0</span> sélectionné(s)</div>
        <button class="admin-action-btn btn-delete" onclick="adminBulkDelete()">🗑️ Supprimer la sélection</button>
      </div>
      <div id="adminUsersList"></div>
    </div>
    <div class="admin-tab" id="adminTab-voix">
      <div style="font-weight:900;font-size:16px;margin-bottom:6px;">🎙️ Voix de l'assistant passager</div>
      <div style="font-size:12px;color:#888;line-height:1.6;margin-bottom:14px;">Enregistrez ici la voix de l'assistant, phrase par phrase, pour chaque langue. Seul l'admin peut modifier ces vocaux. Sans enregistrement, l'assistant utilise la voix du téléphone.</div>
      <div id="adminVoixList"><div style="color:#555;text-align:center;padding:20px;">Chargement…</div></div>
    </div>
    <div class="admin-tab" id="adminTab-withdrawals">
      <div style="display:flex;gap:8px;margin-bottom:12px;">
        <button class="admin-action-btn" style="background:#FFD10022;color:#FFD100;border:1px solid #FFD10044;" onclick="filterWithdrawals('pending')">En attente</button>
        <button class="admin-action-btn" style="background:#009A4422;color:#009A44;border:1px solid #009A4444;" onclick="filterWithdrawals('done')">Traités</button>
        <button class="admin-action-btn" style="background:#ffffff10;color:#aaa;border:1px solid #ffffff20;" onclick="filterWithdrawals('all')">Tous</button>
      </div>
      <div id="adminWithdrawList"></div>
    </div>
  </div>
</div>

<div class="notif-panel" id="notifPanel" style="display:none;" onclick="if(event.target===this)this.style.display='none'">
  <div class="notif-box" onclick="event.stopPropagation()">
    <div style="height:3px;background:linear-gradient(90deg,#009A44 33%,#FDEF42 33% 66%,#DF0024 66%);border-radius:24px 24px 0 0;"></div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding:20px 24px 0;"><div style="font-weight:900;font-size:18px;">🔔 Notifications</div><button onclick="document.getElementById('notifPanel').style.display='none'" style="background:#ffffff15;border:none;border-radius:10px;padding:8px;cursor:pointer;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#aaa" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button></div>
    <div style="padding:16px 24px 32px;"><div id="notifList"></div><button onclick="clearNotifs()" style="width:100%;background:#ffffff08;border:1px solid #ffffff15;border-radius:12px;padding:10px;cursor:pointer;color:#888;font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:13px;margin-top:12px;">🗑️ Tout effacer</button></div>
  </div>
</div>

<div class="modal-overlay" id="modalWithdraw" style="display:none;" onclick="if(event.target===this)closeModal('modalWithdraw')">
  <div class="modal-box" onclick="event.stopPropagation()">
    <div style="height:3px;background:linear-gradient(90deg,#009A44 33%,#FDEF42 33% 66%,#DF0024 66%);border-radius:24px 24px 0 0;"></div>
    <div class="modal-header"><div><div style="font-weight:900;font-size:18px;">🌊 Retour vers Wave</div></div><button class="modal-close" onclick="closeModal('modalWithdraw')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#aaa" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button></div>
    <div class="modal-body">
      <div style="background:#009A4415;border:1.5px solid #009A4444;border-radius:14px;padding:12px 16px;margin-bottom:18px;display:flex;justify-content:space-between;align-items:center;"><div style="font-size:13px;color:#aaa;">Solde disponible</div><div style="font-weight:900;font-size:20px;color:var(--y);" id="withdrawAvailable">0 FCFA</div></div>
      <div id="wdStep1">
        <div class="quick-grid"><button class="quick-btn" onclick="document.getElementById('wdAmt').value=1000">1 000</button><button class="quick-btn" onclick="document.getElementById('wdAmt').value=2000">2 000</button><button class="quick-btn" onclick="document.getElementById('wdAmt').value=5000">5 000</button><button class="quick-btn" onclick="document.getElementById('wdAmt').value=10000">10 000</button></div>
        <input class="input-field" id="wdAmt" type="number" placeholder="Montant en FCFA (min 500)" style="margin-bottom:12px;"/>
        <label class="input-label">Numéro Wave qui recevra l'argent *</label>
        <input class="input-field" id="wdPhone" type="tel" placeholder="ex: 77 123 45 67" style="margin-bottom:16px;"/>
        <button class="btn btn-primary btn-full" onclick="wdGoStep2()">Continuer →</button>
      </div>
      <div id="wdStep2" style="display:none;">
        <div style="background:#ffffff08;border-radius:18px;padding:24px;text-align:center;margin-bottom:18px;"><div style="font-size:13px;color:#888;margin-bottom:6px;">Montant à retirer</div><div style="font-weight:900;font-size:32px;color:var(--y);" id="wdAmtBig">— FCFA</div><div style="font-size:12px;color:#7dd3fc;margin-top:10px;">🌊 Wave → <span id="wdPhoneBig">—</span></div><div style="font-size:11px;color:#888;margin-top:8px;line-height:1.5;">Le montant est retiré de votre solde dès l'envoi de la demande. S'il est refusé, il vous est remboursé.</div></div>
        <button class="btn btn-full" onclick="doWithdraw()" style="background:linear-gradient(135deg,#7c3aed,#4c1d95);color:#fff;font-weight:900;font-size:15px;padding:16px;">📤 Envoyer la demande</button>
        <button onclick="resetWithdraw()" style="width:100%;background:none;border:none;color:#888;margin-top:10px;cursor:pointer;font-family:'Space Grotesk',sans-serif;font-size:13px;">← Retour</button>
      </div>
      <div id="wdStep3" style="display:none;text-align:center;padding:30px 0;"><div class="spinner" style="margin:0 auto 18px;"></div><div style="font-weight:800;font-size:15px;color:#aaa;">Envoi…</div></div>
      <div id="wdStep4" style="display:none;text-align:center;padding:20px 0 10px;"><div style="font-size:64px;margin-bottom:14px;">✅</div><div style="font-weight:900;font-size:20px;color:var(--g);margin-bottom:6px;">Demande envoyée !</div><div style="color:#888;font-size:13px;margin-bottom:6px;" id="wdSuccessDesc">—</div><div style="background:#009A4415;border:1px solid #009A4444;border-radius:12px;padding:10px 14px;margin:16px 0;font-family:'JetBrains Mono',monospace;font-size:12px;color:#aaa;" id="wdSuccessRef">Ref: —</div><button class="btn btn-primary btn-full" onclick="closeModal('modalWithdraw')">Fermer</button></div>
    </div>
  </div>
</div>

<div class="modal-overlay" id="modalAddTrajet" style="display:none;" onclick="if(event.target===this)closeModal('modalAddTrajet')">
  <div class="modal-box" onclick="event.stopPropagation()">
    <div style="height:3px;background:linear-gradient(90deg,#009A44 33%,#FDEF42 33% 66%,#DF0024 66%);border-radius:24px 24px 0 0;"></div>
    <div class="modal-header"><div style="font-weight:900;font-size:18px;">📍 Ajouter une Section</div><button class="modal-close" onclick="closeModal('modalAddTrajet')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#aaa" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button></div>
    <div class="modal-body">
      <div class="input-wrap"><label class="input-label">Départ *</label><input class="input-field" id="trajetFrom" placeholder="ex: Guedlawaye"/></div>
      <div class="input-wrap"><label class="input-label">Arrivée *</label><input class="input-field" id="trajetTo" placeholder="ex: Kounoune"/></div>
      <div class="input-wrap"><label class="input-label">N° Section *</label><input class="input-field" id="trajetSection" type="number" placeholder="1"/></div>
      <div class="input-wrap"><label class="input-label">Prix (FCFA) *</label><input class="input-field" id="trajetPrice" type="number" placeholder="150"/></div>
      <div class="quick-grid"><button class="quick-btn" onclick="document.getElementById('trajetPrice').value=150">150</button><button class="quick-btn" onclick="document.getElementById('trajetPrice').value=200">200</button><button class="quick-btn" onclick="document.getElementById('trajetPrice').value=300">300</button><button class="quick-btn" onclick="document.getElementById('trajetPrice').value=500">500</button></div>
      <button class="btn btn-primary btn-full" onclick="doAddTrajet()">Ajouter ✓</button>
    </div>
  </div>
</div>

<div class="modal-overlay" id="modalRecvCharge" style="display:none;" onclick="if(event.target===this)closeModal('modalRecvCharge')">
  <div class="modal-box" onclick="event.stopPropagation()">
    <div style="height:3px;background:linear-gradient(90deg,#009A44 33%,#FDEF42 33% 66%,#DF0024 66%);border-radius:24px 24px 0 0;"></div>
    <div class="modal-header"><div><div style="font-weight:900;font-size:18px;">💳 Recharger Wallet Passager</div></div><button class="modal-close" onclick="closeModal('modalRecvCharge')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#aaa" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button></div>
    <div class="modal-body">
      <div style="background:#009A4415;border:1.5px solid #009A4444;border-radius:14px;padding:12px 16px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:center;"><div style="font-size:13px;color:#aaa;">Votre solde</div><div style="font-weight:900;font-size:18px;color:var(--y);" id="rcRecvBalance">0 FCFA</div></div>
      <div class="input-wrap">
        <label class="input-label">ID Wallet Passager *</label>
        <div style="display:flex;gap:8px;"><input class="input-field" id="rcWalletId" placeholder="TP-XXXXXX" style="flex:1;" oninput="rcClearPreview()"/><button onclick="openCamera('wallet-scan')" style="background:linear-gradient(135deg,var(--g),var(--gd));border:none;border-radius:12px;padding:12px;cursor:pointer;flex-shrink:0;"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><rect x="3" y="3" width="5" height="5" rx="1"/><rect x="16" y="3" width="5" height="5" rx="1"/><rect x="3" y="16" width="5" height="5" rx="1"/><path d="M16 16h5v5h-5z"/></svg></button></div>
      </div>
      <div id="rcPassengerPreview" style="display:none;background:#00A65015;border:1px solid #00A65044;border-radius:12px;padding:10px 14px;margin-bottom:14px;"></div>
      <div class="input-wrap">
        <label class="input-label">Montant (FCFA) *</label>
        <div class="quick-grid"><button class="quick-btn" onclick="document.getElementById('rcAmt').value=500">500</button><button class="quick-btn" onclick="document.getElementById('rcAmt').value=1000">1 000</button><button class="quick-btn" onclick="document.getElementById('rcAmt').value=2000">2 000</button><button class="quick-btn" onclick="document.getElementById('rcAmt').value=5000">5 000</button></div>
        <input class="input-field" id="rcAmt" type="number" placeholder="Montant en FCFA"/>
      </div>
      <button class="btn btn-yellow btn-full" style="margin-top:4px;" onclick="doRecvCharge()">✅ Valider la recharge</button>
    </div>
  </div>
</div>

<div class="modal-overlay" id="modalRecharge" style="display:none;" onclick="if(event.target===this)closeModal('modalRecharge')">
  <div class="modal-box" onclick="event.stopPropagation()">
    <div style="height:3px;background:linear-gradient(90deg,#009A44 33%,#FDEF42 33% 66%,#DF0024 66%);border-radius:24px 24px 0 0;"></div>
    <div class="modal-header"><div><div style="font-weight:900;font-size:18px;">💰 Recharger mon compte</div></div><button class="modal-close" onclick="closeModal('modalRecharge')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#aaa" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button></div>
    <div class="modal-body">
      <div id="rgStep1">
        <div class="quick-grid"><button class="quick-btn" onclick="selQuickAmt(500,this)">500</button><button class="quick-btn" onclick="selQuickAmt(1000,this)">1 000</button><button class="quick-btn" onclick="selQuickAmt(2000,this)">2 000</button><button class="quick-btn" onclick="selQuickAmt(5000,this)">5 000</button></div>
        <input class="input-field" id="rechargeAmt" type="number" placeholder="Montant en FCFA" style="margin-bottom:16px;"/>
        <button class="btn btn-primary btn-full" onclick="rgGoStep2()">Continuer →</button>
      </div>
      <div id="rgStep2" style="display:none;">
        <div style="background:#ffffff08;border-radius:18px;padding:24px;text-align:center;margin-bottom:18px;"><div style="font-size:13px;color:#888;margin-bottom:6px;">Montant à recharger</div><div style="font-weight:900;font-size:32px;color:var(--y);" id="rgAmtBig">— FCFA</div></div>
        <button class="btn btn-full" onclick="rgPayWithPaytech()" style="background:linear-gradient(135deg,#7c3aed,#4c1d95);color:#fff;font-weight:900;font-size:15px;padding:16px;">💳 Payer avec PayTech</button>
        <button onclick="resetRecharge()" style="width:100%;background:none;border:none;color:#888;margin-top:10px;cursor:pointer;font-family:'Space Grotesk',sans-serif;font-size:13px;">← Retour</button>
      </div>
      <div id="rgStep3" style="display:none;text-align:center;padding:30px 0;"><div class="spinner" style="margin:0 auto 18px;"></div><div style="font-weight:800;font-size:15px;color:#aaa;margin-bottom:6px;" id="rgWaitTitle">Ouverture du paiement…</div><div style="font-size:12px;color:#666;" id="rgWaitSub">Une fenêtre PayTech s'est ouverte. Choisissez votre opérateur et terminez le paiement là-bas — cette page se mettra à jour automatiquement.</div><button onclick="rgCancelWait()" style="width:100%;background:none;border:none;color:#888;margin-top:16px;cursor:pointer;font-family:'Space Grotesk',sans-serif;font-size:13px;">Annuler l'attente</button></div>
      <div id="rgStep4" style="display:none;text-align:center;padding:20px 0 10px;"><div style="font-size:64px;margin-bottom:14px;">✅</div><div style="font-weight:900;font-size:20px;color:var(--g);margin-bottom:6px;">Recharge réussie !</div><div style="color:#888;font-size:13px;margin-bottom:6px;" id="rgSuccessDesc">—</div><button class="btn btn-primary btn-full" onclick="closeModal('modalRecharge')">Fermer</button></div>
    </div>
  </div>
</div>

<div class="modal-overlay" id="modalSend" style="display:none;" onclick="if(event.target===this)closeModal('modalSend')">
  <div class="modal-box" onclick="event.stopPropagation()">
    <div style="height:3px;background:linear-gradient(90deg,#009A44 33%,#FDEF42 33% 66%,#DF0024 66%);border-radius:24px 24px 0 0;"></div>
    <div class="modal-header"><div style="font-weight:900;font-size:18px;">↗️ Transfert</div><button class="modal-close" onclick="closeModal('modalSend')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#aaa" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button></div>
    <div class="modal-body">
      <div id="friendPreview" style="display:none;background:#00A65015;border:2px solid #00A65044;border-radius:14px;padding:12px 14px;margin-bottom:14px;align-items:center;gap:12px;">
        <div style="width:40px;height:40px;border-radius:20px;background:linear-gradient(135deg,var(--g),var(--gd));display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0;">🧍</div>
        <div style="flex:1;"><div style="font-weight:900;" id="friendName">—</div><div style="color:#888;font-size:12px;" id="friendWalletId">—</div></div>
        <button onclick="clearFriend()" style="background:#ffffff12;border:none;border-radius:8px;padding:6px 10px;cursor:pointer;color:#888;font-size:12px;">✕</button>
      </div>
      <div id="friendManualWrap">
        <div style="display:flex;gap:8px;margin-bottom:14px;"><input class="input-field" id="sendTarget" placeholder="TP-XXXXXX" style="flex:1;"/><button onclick="openCamera('friend')" style="background:linear-gradient(135deg,#059669,#065f46);border:none;border-radius:12px;padding:12px;cursor:pointer;flex-shrink:0;"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><rect x="3" y="3" width="5" height="5" rx="1"/><rect x="16" y="3" width="5" height="5" rx="1"/><rect x="3" y="16" width="5" height="5" rx="1"/><path d="M16 16h5v5h-5z"/></svg></button></div>
      </div>
      <div class="quick-grid"><button class="quick-btn" onclick="document.getElementById('sendAmt').value=500">500</button><button class="quick-btn" onclick="document.getElementById('sendAmt').value=1000">1 000</button><button class="quick-btn" onclick="document.getElementById('sendAmt').value=2000">2 000</button><button class="quick-btn" onclick="document.getElementById('sendAmt').value=5000">5 000</button></div>
      <div class="input-wrap"><label class="input-label">Montant (FCFA)</label><input class="input-field" id="sendAmt" type="number" placeholder="1000"/></div>
      <button class="btn btn-orange btn-full" onclick="doSend()">Envoyer →</button>
    </div>
  </div>
</div>

<div class="modal-overlay" id="modalColis" style="display:none;" onclick="if(event.target===this)closeModal('modalColis')">
  <div class="modal-box" onclick="event.stopPropagation()">
    <div style="height:3px;background:linear-gradient(90deg,#f59e0b,#b45309);border-radius:24px 24px 0 0;"></div>
    <div class="modal-header"><div style="font-weight:900;font-size:18px;">📦 Marchandises</div><button class="modal-close" onclick="closeModal('modalColis')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#aaa" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button></div>
    <div class="modal-body">
      <div style="background:#f59e0b15;border:1px solid #f59e0b44;border-radius:12px;padding:10px 14px;margin-bottom:16px;font-size:12px;color:#fcd34d;line-height:1.6;">🚌 Vous avez remis une marchandise au bus ? Indiquez l'immatriculation du bus et le numéro du client : il pourra suivre le bus en direct pour récupérer sa marchandise.</div>
      <div class="input-wrap"><label class="input-label">Immatriculation du bus *</label><input class="input-field" id="colisPlate" placeholder="ex: DK-1234-A" style="text-transform:uppercase;"/></div>
      <div class="input-wrap"><label class="input-label">Numéro du client (destinataire) *</label><input class="input-field" id="colisPhone" type="tel" placeholder="77 123 45 67"/></div>
      <div class="input-wrap"><label class="input-label">Description (facultatif)</label><input class="input-field" id="colisDesc" placeholder="ex: 2 sacs de riz, carton fragile"/></div>
      <button class="btn btn-full" style="background:linear-gradient(135deg,#f59e0b,#b45309);color:#fff;" onclick="submitColis()">📦 Enregistrer la marchandise</button>
      <div id="colisSendResult" style="margin-top:16px;"></div>
      <div id="colisListWrap" style="margin-top:18px;display:none;">
        <div style="font-size:11px;font-weight:800;color:#f59e0b;letter-spacing:2px;text-transform:uppercase;margin-bottom:10px;">Mes marchandises</div>
        <div id="colisList"></div>
      </div>
    </div>
  </div>
</div>
<div class="modal-overlay" id="modalTrackBus" style="display:none;" onclick="if(event.target===this)closeTrackBus()">
  <div class="modal-box track-modal-inner" onclick="event.stopPropagation()">
    <div style="height:3px;background:linear-gradient(90deg,#0ea5e9,#0369a1);border-radius:24px 24px 0 0;"></div>
    <div class="modal-header"><div style="font-weight:900;font-size:18px;">🚌 Trouver un bus</div><button class="modal-close" onclick="closeTrackBus()"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#aaa" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button></div>
    <div class="modal-body">
      <div id="trackBusStep1">
        <div style="display:flex;gap:8px;margin-bottom:10px;">
          <input class="input-field" id="trackDestInput" placeholder="🧭 Où allez-vous ? (ex: Kounoune)" onkeydown="if(event.key==='Enter')doTrackSearch()"/>
          <button class="btn btn-primary" style="padding:0 16px;" onclick="doTrackSearch()">🔍</button>
        </div>
        <div id="trackDestResults" style="display:none;margin-bottom:10px;max-height:34vh;overflow-y:auto;"></div>
        <div id="trackAllSummary" style="background:#0ea5e915;border:1px solid #0ea5e944;border-radius:12px;padding:10px 14px;margin-bottom:10px;font-size:13px;font-weight:700;color:#7dd3fc;line-height:1.5;">📡 Recherche des bus…</div>
        <div class="track-map-wrap" id="trackAllMap" style="height:46vh;min-height:280px;margin-top:0;"></div>
        <div style="font-size:11px;color:#888;margin-top:8px;text-align:center;">Touchez un bus pour voir son temps d'arrivée vers vous.</div>
      </div>
      <div id="trackBusStep2" style="display:none;">
        <div style="display:flex;align-items:center;gap:10px;background:#0ea5e915;border:1px solid #0ea5e944;border-radius:12px;padding:10px 14px;margin-bottom:12px;">
          <div style="font-size:22px;">🚌</div>
          <div style="flex:1;">
            <div style="font-weight:900;font-size:14px;" id="trackBusVehicle">—</div>
            <div style="font-size:11px;color:#888;" id="trackBusMeta">—</div>
          </div>
          <button onclick="resetTrackBus();startAllMap()" style="background:#ffffff12;border:none;border-radius:8px;padding:6px 10px;cursor:pointer;color:#888;font-size:12px;">✕</button>
        </div>
        <div class="track-map-wrap" id="trackBusMap"></div>
        <div style="font-size:11px;color:#888;margin-top:8px;text-align:center;" id="trackBusInfo">En attente de position…</div>
      </div>
    </div>
  </div>
</div>

<div class="full-modal" id="modalTicketFlow" style="display:none;">
  <div style="height:3px;background:linear-gradient(90deg,#009A44 33%,#FDEF42 33% 66%,#DF0024 66%);"></div>
  <div style="display:flex;align-items:center;gap:12px;padding:16px 20px;border-bottom:1px solid #009A4422;">
    <button onclick="closeModal('modalTicketFlow')" style="background:#ffffff15;border:none;border-radius:10px;padding:8px;cursor:pointer;"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#aaa" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
    <div style="font-weight:900;font-size:18px;">🎫 Acheter un Ticket</div>
  </div>
  <div style="flex:1;overflow-y:auto;padding:20px;">
    <div class="step-dots"><div class="step-dot active" id="tdot0"></div><div class="step-dot" id="tdot1"></div><div class="step-dot" id="tdot2"></div></div>
    <div id="ticketStepAI" style="display:none;">
      <div style="font-weight:900;font-size:20px;margin-bottom:4px;">🤖 Trajets trouvés</div>
      <div id="aiRoutesTitle" style="color:#a78bfa;font-size:13px;font-weight:700;margin-bottom:14px;">—</div>
      <div id="aiRoutesList" style="display:flex;flex-direction:column;gap:10px;margin-bottom:16px;"></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;"><button class="btn btn-secondary" onclick="aiRoutesRetry()">🎤 Autre destination</button><button class="btn btn-primary" onclick="aiRoutesSkip()">📷 Scanner un bus</button></div>
    </div>
    <div id="ticketStep0"><div id="aiPickBanner" style="display:none;background:#7c3aed22;border:1.5px solid #7c3aed88;border-radius:14px;padding:12px 14px;margin-bottom:14px;font-size:13px;color:#e2e8f0;line-height:1.6;"></div><div style="font-weight:900;font-size:20px;margin-bottom:4px;">Étape 1 · Scanner</div><div style="color:#888;font-size:13px;margin-bottom:24px;line-height:1.6;">Scannez le QR du bus pour acheter votre ticket, ou votre ticket déjà montré par le receveur pour le recevoir, même sans connexion.</div>
<button class="btn btn-primary btn-full" onclick="openCamera('bus')" style="padding:20px;font-size:16px;">📷 Scanner</button></div>
    <div id="ticketStep1" style="display:none;">
      <div style="font-weight:900;font-size:20px;margin-bottom:4px;">Étape 2 · Destination</div>
      <div style="background:#00A65015;border:2px solid #00A65044;border-radius:14px;padding:12px 14px;margin-bottom:16px;display:flex;align-items:center;gap:12px;"><div style="font-size:24px;">🚌</div><div style="font-family:'JetBrains Mono',monospace;font-size:12px;" id="detectedBusInfo">—</div></div>
      <div id="aiResult" style="display:none;border-radius:14px;padding:12px 14px;margin-bottom:12px;font-size:13px;line-height:1.5;font-weight:700;"></div>
      <div id="destList" style="display:flex;flex-direction:column;gap:10px;margin-bottom:16px;"></div>
      <div style="background:#ffffff0a;border-radius:12px;padding:12px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;"><div style="color:#888;font-size:13px;">À payer</div><div style="font-weight:900;font-size:22px;color:var(--y);" id="ticketPriceDisplay">— FCFA</div></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;"><button class="btn btn-secondary" onclick="resetFlow()">← Retour</button><button class="btn btn-primary" id="btnPayTicket" onclick="goPay()" disabled>Payer →</button></div>
    </div>
    <div id="ticketStep3" style="display:none;">
      <div style="font-weight:900;font-size:20px;margin-bottom:16px;">Étape 3 · En attente…</div>
      <div style="background:#FFD10010;border:2px dashed var(--y);border-radius:18px;padding:24px;text-align:center;margin-bottom:18px;animation:pulse 2s ease-in-out infinite;"><div style="font-size:48px;margin-bottom:8px;">⏳</div><div style="font-weight:900;font-size:16px;color:var(--y);">En attente du receveur…</div></div>
      <div class="ticket-thermal"><div class="t-header">🚌 TATAPAY</div><div style="font-size:11px;line-height:1.9;"><span id="pv_gie">—</span> = <span id="pv_vehicle">—</span> = Ligne:<span id="pv_ligne">—</span><br>Trajet: <span id="pv_trajet">—</span><br>Section: <span id="pv_section">—</span> == Prix: <span id="pv_price">—</span> FCFA</div><div class="t-sn">Zone:<span id="pv_zone">—</span></div></div>
    </div>
  </div>
</div>

<div class="modal-overlay" id="modalCGU" style="display:none;" onclick="if(event.target===this)closeModal('modalCGU')">
  <div class="modal-box" onclick="event.stopPropagation()">
    <div style="height:3px;background:linear-gradient(90deg,#009A44 33%,#FDEF42 33% 66%,#DF0024 66%);border-radius:24px 24px 0 0;"></div>
    <div class="modal-header"><div style="font-weight:900;font-size:18px;">📄 Conditions Générales</div><button class="modal-close" onclick="closeModal('modalCGU')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#aaa" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button></div>
    <div class="modal-body" style="max-height:60vh;overflow-y:auto;font-size:12px;color:#aaa;line-height:1.7;">
      <p><b>Texte à personnaliser.</b> Ceci est un texte générique de démonstration — remplacez-le par les Conditions Générales d'Utilisation réelles de TataPay avant mise en production.</p>
      <p>En utilisant TataPay en tant que receveur, vous vous engagez à : effectuer les encaissements de tickets conformément aux tarifs affichés, reverser les recettes à Dakar Dem Dikk selon les modalités fixées par l'entreprise, et signaler toute anomalie technique ou financière à votre dépôt.</p>
      <p>TataPay se réserve le droit de suspendre un compte en cas de non-respect de ces conditions, de fraude constatée, ou sur demande de Dakar Dem Dikk.</p>
    </div>
  </div>
</div>
<div class="modal-overlay" id="modalPrivacy" style="display:none;" onclick="if(event.target===this)closeModal('modalPrivacy')">
  <div class="modal-box" onclick="event.stopPropagation()">
    <div style="height:3px;background:linear-gradient(90deg,#009A44 33%,#FDEF42 33% 66%,#DF0024 66%);border-radius:24px 24px 0 0;"></div>
    <div class="modal-header"><div style="font-weight:900;font-size:18px;">🔒 Politique de confidentialité</div><button class="modal-close" onclick="closeModal('modalPrivacy')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#aaa" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button></div>
    <div class="modal-body" style="max-height:60vh;overflow-y:auto;font-size:12px;color:#aaa;line-height:1.7;">
      <p><b>Texte à personnaliser.</b> Ceci est un texte générique de démonstration — remplacez-le par la Politique de confidentialité réelle de TataPay avant mise en production.</p>
      <p>Les données collectées (nom, contact, adresse, photo, pièce d'identité, et le cas échéant diplôme/CV) sont utilisées uniquement pour vérifier votre identité et enregistrer votre compte de receveur Dakar Dem Dikk. Elles ne sont pas partagées avec des tiers en dehors de ce cadre.</p>
      <p>Vous pouvez demander la suppression de vos documents à Dakar Dem Dikk ou à l'administrateur de la plateforme.</p>
    </div>
  </div>
</div>
<div class="modal-overlay" id="modalAssignBus" style="display:none;" onclick="if(event.target===this)closeModal('modalAssignBus')">
  <div class="modal-box" onclick="event.stopPropagation()">
    <div style="height:3px;background:linear-gradient(90deg,#009A44 33%,#FDEF42 33% 66%,#DF0024 66%);border-radius:24px 24px 0 0;"></div>
    <div class="modal-header"><div style="font-weight:900;font-size:18px;">🚌 Assigner Bus au Receveur</div><button class="modal-close" onclick="closeModal('modalAssignBus')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#aaa" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button></div>
    <div class="modal-body">
      <div style="background:#009A4415;border:1px solid #009A4444;border-radius:12px;padding:10px 14px;margin-bottom:16px;font-size:13px;color:#aaa;" id="assignRecvName">Receveur: —</div>
      <div class="input-wrap"><label class="input-label">GIE *</label><input class="input-field" id="assignGIE" placeholder="ex: GIE Dakar Express"/></div>
      <div class="input-wrap"><label class="input-label">Numéro de véhicule *</label><input class="input-field" id="assignVehicle" placeholder="ex: DK-1234-A"/></div>
      <div class="input-wrap"><label class="input-label">Ligne *</label><input class="input-field" id="assignLigne" placeholder="ex: Ligne 7"/></div>
      <div class="input-wrap"><label class="input-label">Zone *</label><input class="input-field" id="assignZone" placeholder="ex: Zone A"/></div>
      <input type="hidden" id="assignRecvUid"/>
      <button class="btn btn-primary btn-full" onclick="doAssignBus()">✅ Valider et activer</button>
    </div>
  </div>
</div>

<div class="modal-overlay" id="modalAssignChauffeur" style="display:none;" onclick="if(event.target===this)closeModal('modalAssignChauffeur')">
  <div class="modal-box" onclick="event.stopPropagation()">
    <div style="height:3px;background:linear-gradient(90deg,#009A44 33%,#FDEF42 33% 66%,#DF0024 66%);border-radius:24px 24px 0 0;"></div>
    <div class="modal-header"><div style="font-weight:900;font-size:18px;">👨‍✈️ Assigner bus & receveur</div><button class="modal-close" onclick="closeModal('modalAssignChauffeur')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#aaa" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button></div>
    <div class="modal-body">
      <div style="background:#05966915;border:1px solid #05966944;border-radius:12px;padding:10px 14px;margin-bottom:16px;font-size:13px;color:#aaa;" id="assignChName">Chauffeur: —</div>
      <div class="input-wrap"><label class="input-label">Receveur affecté *</label><select class="input-field" id="assignChReceiver" onchange="chFillFromReceiver()"><option value="">— Choisir un receveur —</option></select></div>
      <div class="input-wrap"><label class="input-label">GIE *</label><input class="input-field" id="assignChGIE" placeholder="ex: GIE Dakar Express"/></div>
      <div class="input-wrap"><label class="input-label">Immatriculation *</label><input class="input-field" id="assignChVehicle" placeholder="ex: DK-1234-A"/></div>
      <div class="input-wrap"><label class="input-label">Ligne *</label><input class="input-field" id="assignChLigne" placeholder="ex: Ligne 7"/></div>
      <div class="input-wrap"><label class="input-label">Zone *</label><input class="input-field" id="assignChZone" placeholder="ex: Zone A"/></div>
      <input type="hidden" id="assignChUid"/>
      <button class="btn btn-emerald btn-full" onclick="doAssignChauffeur()">✅ Activer le chauffeur</button>
    </div>
  </div>
</div>

<div class="modal-overlay" id="modalChReport" style="display:none;" onclick="if(event.target===this)closeModal('modalChReport')">
  <div class="modal-box" onclick="event.stopPropagation()">
    <div style="height:3px;background:linear-gradient(90deg,#009A44 33%,#FDEF42 33% 66%,#DF0024 66%);border-radius:24px 24px 0 0;"></div>
    <div class="modal-header"><div style="font-weight:900;font-size:18px;">🔧 Signaler un problème</div><button class="modal-close" onclick="closeModal('modalChReport')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#aaa" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button></div>
    <div class="modal-body">
      <div class="input-wrap"><label class="input-label">Type de problème *</label><select class="input-field" id="chReportType"><option value="panne">🔧 Panne mécanique</option><option value="maintenance">🛠️ Maintenance programmée</option><option value="retard">⏱️ Retard / incident</option><option value="fraude">⚠️ Anomalie / fraude</option><option value="autre">📋 Autre</option></select></div>
      <div class="input-wrap"><label class="input-label">Description *</label><textarea class="input-field" id="chReportMsg" rows="4" placeholder="Décrivez le problème…" style="resize:vertical;"></textarea></div>
      <button class="btn btn-danger btn-full" onclick="chSubmitReport()">📤 Envoyer le signalement</button>
    </div>
  </div>
</div>

<div class="modal-overlay" id="modalDirOwnerDetail" style="display:none;" onclick="if(event.target===this)closeModal('modalDirOwnerDetail')">
  <div class="modal-box" onclick="event.stopPropagation()">
    <div style="height:3px;background:linear-gradient(90deg,#0ea5e9,#0369a1,#7dd3fc);border-radius:24px 24px 0 0;"></div>
    <div class="modal-header"><div style="font-weight:900;font-size:18px;">🚌 Détail propriétaire</div><button class="modal-close" onclick="closeModal('modalDirOwnerDetail')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#aaa" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button></div>
    <div class="modal-body" id="dirOwnerDetailBody">
      <div style="text-align:center;color:#7dd3fc;padding:24px;font-size:12px;">Chargement…</div>
    </div>
  </div>
</div>

<div class="modal-overlay" id="modalDirReceiverDetail" style="display:none;" onclick="if(event.target===this)closeModal('modalDirReceiverDetail')">
  <div class="modal-box" onclick="event.stopPropagation()">
    <div style="height:3px;background:linear-gradient(90deg,#FF6B00,#FDEF42,#FF6B00);border-radius:24px 24px 0 0;"></div>
    <div class="modal-header"><div style="font-weight:900;font-size:18px;">🎫 Détail receveur</div><button class="modal-close" onclick="closeModal('modalDirReceiverDetail')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#aaa" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button></div>
    <div class="modal-body" id="dirReceiverDetailBody">
      <div style="text-align:center;color:#FF6B00;padding:24px;font-size:12px;">Chargement…</div>
    </div>
  </div>
</div>

<div class="modal-overlay" id="modalRecvVersement" style="display:none;" onclick="if(event.target===this)closeModal('modalRecvVersement')">
  <div class="modal-box" onclick="event.stopPropagation()">
    <div style="height:3px;background:linear-gradient(90deg,#7c3aed,#a855f7,#4c1d95);border-radius:24px 24px 0 0;"></div>
    <div class="modal-header"><div style="font-weight:900;font-size:18px;">📤 Verser à Dakar Dem Dikk</div><button class="modal-close" onclick="closeModal('modalRecvVersement')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#aaa" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button></div>
    <div class="modal-body">
      <div style="background:#7c3aed15;border:1px solid #7c3aed44;border-radius:14px;padding:14px;margin-bottom:14px;">
        <div style="font-size:11px;color:#a78bfa;font-weight:800;margin-bottom:4px;">Recettes du jour</div>
        <div style="font-weight:900;font-size:24px;color:#fff;"><span id="recvVersToday">0</span> FCFA</div>
        <div id="recvVersOwnerInfo" style="font-size:12px;color:#888;margin-top:6px;">Destinataire : <span id="recvVersOwnerName">Dakar Dem Dikk</span></div>
      </div>
      <div class="input-wrap"><label class="input-label">Montant à verser (FCFA) *</label><input type="number" min="100" class="input-field" id="recvVersAmount" placeholder="ex: 25000"/></div>
      <div class="input-wrap"><label class="input-label">Référence / Note</label><input class="input-field" id="recvVersNote" placeholder="ex: REF-OM-AB12C"/></div>
      <button class="btn btn-purple btn-full" onclick="doRecvVersement()">📤 Confirmer le versement</button>
    </div>
  </div>
</div>

<div class="modal-overlay" id="modalOwnerWithdraw" style="display:none;" onclick="if(event.target===this)closeModal('modalOwnerWithdraw')">
  <div class="modal-box" onclick="event.stopPropagation()">
    <div style="height:3px;background:linear-gradient(90deg,#FDEF42,#f59e0b,#FF6B00);border-radius:24px 24px 0 0;"></div>
    <div class="modal-header"><div style="font-weight:900;font-size:18px;">💸 Retirer via PayTech</div><button class="modal-close" onclick="closeModal('modalOwnerWithdraw')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#aaa" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button></div>
    <div class="modal-body">
      <div style="background:#FDEF4215;border:1px solid #FDEF4244;border-radius:14px;padding:14px;margin-bottom:14px;">
        <div style="font-size:11px;color:#FDEF42;font-weight:800;margin-bottom:4px;">Solde disponible</div>
        <div style="font-weight:900;font-size:24px;color:#fff;"><span id="wdAvailable">0</span> FCFA</div>
      </div>
      <div class="input-wrap"><label class="input-label">Montant (FCFA) *</label><input type="number" min="500" class="input-field" id="wdAmount" placeholder="ex: 50000"/></div>
      <input type="hidden" id="wdOperator" value="wave-senegal"/>
      <input type="hidden" id="wdPhone"/>
      <button class="btn btn-full" style="background:linear-gradient(135deg,#FDEF42,#f59e0b);color:#0a0a0a;font-weight:900;" onclick="doOwnerWithdraw()">💸 Confirmer le retrait</button>
    </div>
  </div>
</div>

<div class="modal-overlay" id="modalApproveCandidature" style="display:none;" onclick="if(event.target===this)closeModal('modalApproveCandidature')">
  <div class="modal-box" onclick="event.stopPropagation()">
    <div style="height:3px;background:linear-gradient(90deg,#009A44 33%,#FDEF42 33% 66%,#DF0024 66%);border-radius:24px 24px 0 0;"></div>
    <div class="modal-header"><div style="font-weight:900;font-size:18px;">✅ Approuver le receveur</div><button class="modal-close" onclick="closeModal('modalApproveCandidature')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#aaa" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button></div>
    <div class="modal-body">
      <div style="background:#FF6B0015;border:1px solid #FF6B0044;border-radius:12px;padding:10px 14px;margin-bottom:14px;font-size:12px;color:#FFB97A;line-height:1.6;">📋 Renseignez les infos du bus que ce receveur va exploiter. Elles apparaîtront sur ses tickets.</div>
      <div style="background:#05966915;border:1px solid #05966944;border-radius:12px;padding:10px 14px;margin-bottom:14px;font-size:13px;color:#aaa;" id="approveCandName">Receveur: —</div>
      <div class="input-wrap"><label class="input-label">GIE *</label><input class="input-field" id="apprGIE" placeholder="ex: DPL"/></div>
      <div class="input-wrap"><label class="input-label">Immatriculation *</label><input class="input-field" id="apprVehicle" placeholder="ex: AA809ST"/></div>
      <div class="input-wrap"><label class="input-label">Ligne *</label><input class="input-field" id="apprLigne" placeholder="ex: 72"/></div>
      <div class="input-wrap"><label class="input-label">Trajet *</label><input class="input-field" id="apprTrajet" placeholder="ex: Guediawaye → Kounoune"/></div>
      <div class="input-wrap"><label class="input-label">Section *</label><input class="input-field" id="apprSection" type="number" placeholder="1"/></div>
      <div class="input-wrap"><label class="input-label">Zone *</label><input class="input-field" id="apprZone" placeholder="ex: B"/></div>
      <input type="hidden" id="apprNotifId"/>
      <input type="hidden" id="apprReceiverUid"/>
      <input type="hidden" id="apprReceiverName"/>
      <button class="btn btn-primary btn-full" onclick="doApproveCandidature()">✅ Valider et activer le receveur</button>
    </div>
  </div>
</div>

<script type="module">
import{initializeApp}from'https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js';
import{getAuth,createUserWithEmailAndPassword,signInWithEmailAndPassword,signOut,onAuthStateChanged,sendPasswordResetEmail,signInAnonymously}from'https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js';
import{getFirestore,doc,setDoc,getDoc,getDocFromCache,updateDoc,addDoc,collection,collectionGroup,query,where,getDocs,onSnapshot,deleteDoc,increment,serverTimestamp,orderBy,limit,getCountFromServer,arrayUnion,arrayRemove,runTransaction,writeBatch}from'https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js';
import{enableIndexedDbPersistence}from'https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js';
import{getStorage,ref as storageRef,uploadBytes,getDownloadURL,listAll,deleteObject}from'https://www.gstatic.com/firebasejs/10.12.0/firebase-storage.js';

const FC={apiKey:"AIzaSyCQVZDi7Gu57zQSseH97vzDU7oAwudnW5k",authDomain:"ddd-d7696.firebaseapp.com",projectId:"ddd-d7696",storageBucket:"ddd-d7696.firebasestorage.app",messagingSenderId:"133580601969",appId:"1:133580601969:web:0721fbcc8ee935340739d0",measurementId:"G-KGYNRC2G53"};
const BACKEND_URL=location.origin; // ce déploiement a son propre dossier /api
const WAVE_RECHARGE=false; // true = la recharge passe par Wave Checkout (serveur : /api/wave/recharge/init) ; false = ancien chemin PayTech
const SIMULATION=true; // true = recharges et retraits simulés (aucun vrai argent) ; mettre false pour le mode réel
const WITHDRAW_URL=SIMULATION?'/api/simulate?op=withdraw':'/api/withdraw';
document.addEventListener('DOMContentLoaded',()=>{if(WAVE_RECHARGE&&!SIMULATION){const pb=document.querySelector('#rgStep2 button[onclick="rgPayWithPaytech()"]');if(pb)pb.textContent='🌊 Payer avec Wave';}const b=document.getElementById('simBadge');if(b)b.style.display=SIMULATION?'block':'none';});
const fbApp=initializeApp(FC);
const auth=getAuth(fbApp);
const db=getFirestore(fbApp);
const storage=getStorage(fbApp);
if(location.protocol==='file:'){
  document.body.innerHTML='<div style="position:fixed;inset:0;z-index:99999;background:#06120a;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:32px;text-align:center;font-family:sans-serif;"><div style="font-size:56px;margin-bottom:16px;">🚫</div><div style="font-weight:900;font-size:20px;margin-bottom:12px;color:#DF0024;">Fichier ouvert directement (file://)</div><div style="max-width:420px;line-height:1.7;color:#ccc;font-size:14px;">Firebase (Auth, Firestore, Storage) bloque systématiquement les requêtes venant d\'un fichier ouvert en double-clic. Ce n\'est pas un bug de l\'app, ni des règles Firestore — c\'est une restriction de sécurité du navigateur/Firebase.<br><br><strong style="color:#FDEF42;">Pour tester, sers ce fichier via un serveur local :</strong><br><br><code style="background:#000;padding:8px 12px;border-radius:8px;display:inline-block;margin:4px 0;">npx serve .</code><br>ou<br><code style="background:#000;padding:8px 12px;border-radius:8px;display:inline-block;margin:4px 0;">python3 -m http.server 8080</code><br><br>puis ouvre <strong>http://localhost:...</strong> dans le navigateur.<br><br>Ou simplement teste directement sur ton URL Vercel déployée.</div></div>';
  throw new Error('App ouverte en file:// — Firebase bloqué. Servir via http(s) local ou utiliser l\'URL déployée.');
}
try{enableIndexedDbPersistence(db).catch(e=>console.warn('[persistence]',e.code||e.message));}catch(e){}
const ADMIN_EMAIL='papadioup11@gmail.com';

let S={role:null,uid:null,profile:null,authRole:'passenger',expectedLoginRole:null,isReg:false,camMode:null,ticketBus:null,ticketSection:null,stream:null,facing:'environment',scanning:false,friendTarget:null};
let activeTicketData=null;
let unsubPending=null,unsubNotif=null,unsubBalance=null,unsubRecvBalance=null,unsubAdmin=null,unsubPassNotif=null;
let unsubChProfile=null,unsubChReceiver=null,unsubChTickets=null,unsubChNotif=null,unsubChVersements=null;
let unsubChCandidatures=null,unsubChPendingVers=null,unsubBusLoc=null;
let chMap=null,chMapMarker=null,chGeoWatchId=null,chGeoLastWrite=0,chGeoDisabledSince=null;
let recvGeoWatchId=null,recvGeoLastWrite=0;
let dirRevChartInst=null,dirLineChartInst=null,chRevChartInst=null,chPerfChartInst=null,chRecvPerfChartInst=null;
let chCurrentPeriod='jour';
let chLastTickets=[];

let allAvailableOwners=[];
let _authFlowInProgress=false;
let recvBusSelection=new Set();
let recvBusFilter='all';

let trackMap=null,trackMapMarker=null,unsubTrackLoc=null;
let dirOwnersMap=null,dirOwnersMarkers={},dirOwnersLocUnsubs={},dirOwnersLocData={};
let unsubChOwnerBalance=null;

const withTimeout=(p,ms,label)=>Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej(Object.assign(new Error('Délai dépassé ('+label+')'),{timeout:true})),ms))]);

// Documents stockés directement dans Firestore (Firebase Storage ne répond pas) : images réduites, PDF légers
function _readAsDataURL(f){return new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>res(fr.result);fr.onerror=()=>rej(new Error('Lecture du fichier impossible.'));fr.readAsDataURL(f);});}
// Les PDF lourds (diplôme, CV…) sont convertis en image JPEG (1re page, 2 pages max pour un CV)
// afin de rester sous la limite d'un document Firestore et d'être visibles directement par le propriétaire.
let _pdfjsP=null;
function _loadPdfJs(){
  if(window.pdfjsLib)return Promise.resolve(window.pdfjsLib);
  if(_pdfjsP)return _pdfjsP;
  _pdfjsP=new Promise((res,rej)=>{
    const sc=document.createElement('script');
    sc.src='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
    sc.onload=()=>{try{window.pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';res(window.pdfjsLib);}catch(e){_pdfjsP=null;rej(e);}};
    sc.onerror=()=>{_pdfjsP=null;rej(new Error('Lecteur PDF indisponible (vérifiez la connexion).'));};
    document.head.appendChild(sc);
  });
  return _pdfjsP;
}
async function _pdfToImage(file,maxPages){
  const lib=await _loadPdfJs();
  const pdf=await lib.getDocument({data:await file.arrayBuffer()}).promise;
  const n=Math.max(1,Math.min(pdf.numPages,maxPages||1));
  const pages=[];
  for(let i=1;i<=n;i++){
    const pg=await pdf.getPage(i);
    const v0=pg.getViewport({scale:1});
    const vp=pg.getViewport({scale:900/v0.width});
    const c=document.createElement('canvas');c.width=Math.round(vp.width);c.height=Math.round(vp.height);
    const cx=c.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,c.width,c.height);
    await pg.render({canvasContext:cx,viewport:vp}).promise;
    pages.push(c);
  }
  const W=pages[0].width,H=pages.reduce((a,c)=>a+c.height,0);
  const full=document.createElement('canvas');full.width=W;full.height=H;
  const fx=full.getContext('2d');let y=0;pages.forEach(c=>{fx.drawImage(c,0,y);y+=c.height;});
  for(const [sc,q] of [[1,.62],[.85,.55],[.7,.5],[.55,.45],[.45,.4],[.35,.35]]){
    const c=document.createElement('canvas');c.width=Math.round(W*sc);c.height=Math.round(H*sc);
    c.getContext('2d').drawImage(full,0,0,c.width,c.height);
    const d=c.toDataURL('image/jpeg',q);
    if(d.length<=150000)return d;
  }
  throw new Error('PDF trop lourd.');
}
async function fileToStoredDoc(file,maxPages){
  if(!file)return null;
  if(file.type==='application/pdf'||/\.pdf$/i.test(file.name||'')){
    if(file.size<=110000)return await _readAsDataURL(file); // petit PDF : gardé tel quel
    try{return await _pdfToImage(file,maxPages||1);}
    catch(err){console.warn('[pdf->image]',err);throw new Error('PDF trop lourd et conversion impossible. Envoyez plutôt une photo du document.');}
  }
  let bmp;
  try{bmp=await createImageBitmap(file);}catch(e){throw new Error('Format d\'image non pris en charge (utilisez JPG, PNG ou PDF).');}
  for(const [dim,q] of [[900,.6],[800,.5],[640,.45],[520,.4],[420,.35]]){
    const sc=Math.min(1,dim/Math.max(bmp.width,bmp.height));
    const c=document.createElement('canvas');c.width=Math.round(bmp.width*sc);c.height=Math.round(bmp.height*sc);
    c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);
    const d=c.toDataURL('image/jpeg',q);
    if(d.length<=150000)return d;
  }
  throw new Error('Image trop lourde.');
}
async function compressImage(file,maxDim=1280,quality=0.7){
  if(!file||!file.type||!file.type.startsWith('image/'))return file;
  try{
    const bmp=await createImageBitmap(file);
    const sc=Math.min(1,maxDim/Math.max(bmp.width,bmp.height));
    const c=document.createElement('canvas');c.width=Math.round(bmp.width*sc);c.height=Math.round(bmp.height*sc);
    c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);
    const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',quality));
    return(blob&&blob.size<file.size)?new File([blob],(file.name||'photo').replace(/\.\w+$/,'')+'.jpg',{type:'image/jpeg'}):file;
  }catch(e){return file;}
}
function loader(msg='',show=true){const l=document.getElementById('globalLoader');l.className=show?'show':'';if(msg)document.getElementById('loaderMsg').textContent=msg;}
let ntTimer=null;
function notify(icon,title,body){['sygostIcon','sygostTitle','sygostBody'].forEach((id,i)=>document.getElementById(id).textContent=[icon,title,body][i]);const el=document.getElementById('sygostNotif');el.classList.add('show');if(ntTimer)clearTimeout(ntTimer);ntTimer=setTimeout(hideSygost,4500);}
window.hideSygost=()=>document.getElementById('sygostNotif').classList.remove('show');
function renderQR(id,text,size=130,ecc='H'){const el=document.getElementById(id);if(!el)return;el.innerHTML='';const canvas=document.createElement('canvas');canvas.width=size;canvas.height=size;canvas.style.cssText=`border-radius:4px;display:block;width:${size}px;height:${size}px;background:#fff;`;el.appendChild(canvas);function fallbackImg(){el.innerHTML=`<img src="https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(text)}&ecc=${ecc}&margin=10" width="${size}" height="${size}" style="border-radius:4px;display:block;" onerror="this.parentNode.innerHTML='<div style=&quot;color:#f66;font-size:11px;text-align:center;padding:20px;&quot;>QR indisponible (hors-ligne)</div>'"/>`;}if(window.QRCode&&QRCode.toCanvas){QRCode.toCanvas(canvas,text,{width:size,margin:2,errorCorrectionLevel:ecc},(err)=>{if(err){console.warn('[renderQR] local gen failed, fallback',err);fallbackImg();}});}else{console.warn('[renderQR] QRCode lib not loaded, fallback');fallbackImg();}}
function renderMerchantQR(id,p,size=160){const el=document.getElementById(id);if(!el)return;const data=`tatapay://bus/${p.walletId}?gie=${encodeURIComponent(p.gie||'')}&vehicle=${encodeURIComponent(p.vehicle||'')}&ligne=${encodeURIComponent(p.ligne||'')}&zone=${encodeURIComponent(p.zone||'')}`;el.innerHTML=`<div style="background:#fff;border-radius:14px;padding:12px;display:inline-block;"><div id="${id}_canvasWrap"></div><div style="margin-top:8px;text-align:center;font-family:'JetBrains Mono',monospace;font-size:9px;color:#333;font-weight:700;line-height:1.6;">${_escH(p.gie||'—')} · ${_escH(p.vehicle||'—')} · Ligne ${_escH(p.ligne||'—')}<br><span style="color:#009A44;">${_escH(p.walletId)}</span></div></div>`;const wrap=document.getElementById(id+'_canvasWrap');if(!wrap)return;const canvas=document.createElement('canvas');canvas.width=size;canvas.height=size;canvas.style.cssText=`display:block;border-radius:4px;width:${size}px;height:${size}px;`;wrap.appendChild(canvas);function fallbackImg(){wrap.innerHTML=`<img src="https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(data)}&ecc=H&margin=10" width="${size}" height="${size}" style="display:block;border-radius:4px;" onerror="this.parentNode.innerHTML='<div style=&quot;color:#c00;font-size:11px;padding:20px;&quot;>QR indisponible (hors-ligne)</div>'"/>`;}if(window.QRCode&&QRCode.toCanvas){QRCode.toCanvas(canvas,data,{width:size,margin:1,errorCorrectionLevel:'H'},(err)=>{if(err){console.warn('[renderMerchantQR] local gen failed, fallback',err);fallbackImg();}});}else{console.warn('[renderMerchantQR] QRCode lib not loaded, fallback');fallbackImg();}}
function show(id){document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));{const f=document.getElementById('aiFloat');if(f)f.style.display=id==='screenPassenger'?'block':'none';if(id!=='screenPassenger'){try{speechSynthesis.cancel();}catch(e){}}}document.getElementById(id)?.classList.add('active');}
function statusBadge(s){const map={pending:'badge-pending',approved:'badge-approved',active:'badge-approved',rejected:'badge-rejected',suspended:'badge-suspended',done:'badge-done'};const label={pending:'En attente',approved:'Approuvé',active:'Actif',rejected:'Refusé',suspended:'Suspendu',done:'Traité'};return`<span class="admin-badge ${map[s]||'badge-pending'}">${label[s]||s}</span>`;}
function roleBadge(r){const c={passenger:'#009A44',receiver:'#FF6B00',owner:'#7c3aed',chauffeur:'#059669',directeur:'#0ea5e9'};const ic={passenger:'🧍',receiver:'🎫',owner:'🚌',chauffeur:'👨‍✈️',directeur:'🏢'};return`<span style="font-size:11px;padding:3px 10px;border-radius:8px;background:${c[r]||'#444'}22;color:${c[r]||'#aaa'};border:1px solid ${c[r]||'#444'}44;font-weight:800;">${ic[r]||'👤'} ${r}</span>`;}
function fmt(n){return Math.round(n||0).toLocaleString('fr-FR');}

const PRO_ROLES=['receiver','admin'];
const ROLE_LABEL={passenger:'Client',receiver:'Receveur',admin:'Admin'};
window.splashView=(v)=>{
  const m=document.getElementById('splashMain'),p=document.getElementById('splashPro');
  if(m)m.style.display=v==='pro'?'none':'flex';
  if(p)p.style.display=v==='pro'?'flex':'none';
};
window.goSplash=()=>{show('screenSplash');splashView(PRO_ROLES.includes(S.authRole)?'pro':'main');};
// Liens directs : /?role=receveur  /?role=proprio  /?role=directeur  /?role=passager  (+ &mode=login pour la connexion)
const DEEP_ROLES={passager:'passenger',passenger:'passenger',client:'passenger',receveur:'receiver',receiver:'receiver',admin:'admin'};
let _deepLink=(()=>{
  try{
    const q=new URLSearchParams(location.search);
    const r=DEEP_ROLES[(q.get('role')||'').toLowerCase()];
    if(!r)return null;
    return{role:r,mode:(q.get('mode')||'').toLowerCase()==='login'?'login':'register'};
  }catch(e){return null;}
})();
function applyDeepLink(){if(!_deepLink)return;const d=_deepLink;_deepLink=null;goAuth(d.mode,d.role);}
window.goAuth=(mode,role)=>{
  // Un rôle précis (depuis l'accueil ou un lien direct) => on n'affiche que ce rôle.
  if(role){S.authRole=role;S.authTabs=[role];}
  S.isReg=mode==='register';
  document.getElementById('authTitle').textContent=S.isReg?'Inscription':'Connexion';
  document.getElementById('authSubmitBtn').textContent=S.isReg?'Créer mon compte':'Se connecter';
  document.getElementById('authSwitchText').textContent=S.isReg?'Déjà inscrit ?':'Pas de compte ?';
  document.getElementById('authSwitchLink').textContent=S.isReg?'Se connecter':"S'inscrire";
  ['fieldName','fieldPhone','fieldPass2'].forEach(id=>document.getElementById(id).style.display=S.isReg?'block':'none');
  show('screenAuth');
  // Resynchronise l'onglet de rôle actif ET les champs additionnels correspondants.
  // Avant ce correctif, goAuth() cachait les champs (fieldsReceiver, etc.) sans jamais
  // réinitialiser le style de l'onglet sélectionné : si "Receveur" était resté actif
  // visuellement d'un précédent passage, ses champs restaient cachés jusqu'à cliquer sur
  // un autre onglet puis y revenir.
  setRole(S.authRole||'passenger');
  {const sw=document.getElementById('authSwitchLink')?.parentElement;if(sw)sw.style.display=S.authRole==='admin'?'none':'block';}
};
window.toggleAuthMode=()=>window.goAuth(S.isReg?'login':'register');
// ══ LANGUE DE L'APPLICATION (choisie à l'inscription, enregistrée dans users/{uid}.lang) ══
// fr = tout en français + voix française · en = tout en anglais + voix anglaise
// wo = textes en français, mais voix de l'assistant en wolof
const _EN={
'Accueil':'Home','Tickets':'Tickets','Historique':'History','Profil':'Profile','Acheter Ticket':'Buy Ticket','Scan Ami':'Scan Friend','Descendre':'Get off',
'Recharger':'Top up','Solde TataPay':'TataPay balance','Bonjour':'Hello','Bonjour 👋':'Hello 👋','Dernières transactions':'Latest transactions','Mes Tickets':'My Tickets','Ticket en cours':'Current ticket',
'Appuyez pour voir votre ticket':'Tap to see your ticket','Trouver un bus':'Find a bus','Écrivez votre destination, ou voyez les bus proches de vous en direct':'Type your destination, or see nearby buses live',
'Marchandises (colis en bus)':'Goods (parcels by bus)','Envoyer ou récupérer une marchandise en suivant le bus en direct':'Send or collect goods while tracking the bus live',
'QR Wallet — montrez à un ami':'Wallet QR — show it to a friend','Se déconnecter':'Log out','Se connecter':'Log in',"S'inscrire":'Sign up','Connexion':'Log in','Inscription':'Sign up',
'Créer mon compte':'Create my account','Déjà inscrit ?':'Already registered?','Pas de compte ?':'No account?','Mot de passe oublié ?':'Forgot password?','Mot de passe *':'Password *','Confirmer *':'Confirm *',
'Nom complet *':'Full name *','Téléphone *':'Phone *','E-mail *':'Email *','Adresse / Quartier *':'Address / Neighbourhood *','Retour':'Back','← Retour':'← Back','Chargement…':'Loading…','Connexion…':'Signing in…',
'Espace receveur':'Conductor area','Receveur · S\'inscrire':'Conductor · Sign up','Receveur · Se connecter':'Conductor · Log in','Verser à Dakar Dem Dikk':'Pay in to Dakar Dem Dikk','Mon bus Dakar Dem Dikk':'My Dakar Dem Dikk bus','Numéro du bus (immatriculation) *':'Bus number (plate) *','Ligne *':'Line *','Trajet (départ → arrivée) *':'Route (from → to) *','Dépôt *':'Depot *','Passager':'Passenger','Receveur':'Conductor','Propriétaire':'Owner','Propriétaire / Chauffeur':'Owner / Driver','Directeur':'Director','Chauffeur':'Driver','Espace pro':'Pro area',
"Passager · S'inscrire":'Passenger · Sign up','Passager · Se connecter':'Passenger · Log in',"Déjà inscrit ? Choisissez votre rôle puis « Se connecter ».":'Already registered? Choose your role, then “Log in”.',
'Vous êtes…':'You are…','(changeable à tout moment)':'(can be changed at any time)','En attente':'Pending','Votre demande est en cours de traitement.':'Your request is being processed.',
'Scanner QR':'Scan QR','Pointez vers le QR Code':'Point at the QR code','Itinéraire de mon trajet':'My trip route',
'Recharger mon compte':'Top up my account','Continuer →':'Continue →','Montant à recharger':'Amount to top up','Payer avec PayTech':'Pay with PayTech','Ouverture du paiement…':'Opening payment…',
"Une fenêtre PayTech s'est ouverte. Choisissez votre opérateur et terminez le paiement là-bas — cette page se mettra à jour automatiquement.":'A PayTech window has opened. Choose your operator and finish the payment there — this page will update automatically.',
"Annuler l'attente":'Cancel waiting','Recharge réussie !':'Top-up successful!','Recharge réussie':'Top-up successful','Fermer':'Close','Transfert':'Transfer','Montant (FCFA)':'Amount (FCFA)','Envoyer →':'Send →','Montant en FCFA':'Amount in FCFA',
'Marchandises':'Goods',"Vous avez remis une marchandise au bus ? Indiquez l'immatriculation du bus et le numéro du client : il pourra suivre le bus en direct pour récupérer sa marchandise.":"Did you hand goods to the bus? Enter the bus plate number and the customer's number: they can follow the bus live to collect their goods.",
'Immatriculation du bus *':'Bus plate number *','Numéro du client (destinataire) *':"Customer's number (recipient) *",'Description (facultatif)':'Description (optional)','Enregistrer la marchandise':'Save the goods','Mes marchandises':'My goods',
'ex: 2 sacs de riz, carton fragile':'e.g. 2 bags of rice, fragile box','Recherche des bus…':'Searching for buses…',"Touchez un bus pour voir son temps d'arrivée vers vous.":'Tap a bus to see its arrival time.','En attente de position…':'Waiting for location…',
'Acheter un Ticket':'Buy a Ticket','Trajets trouvés':'Routes found','Autre destination':'Another destination','Scanner un bus':'Scan a bus','Étape 1 · Scanner':'Step 1 · Scan','Étape 2 · Destination':'Step 2 · Destination','Étape 3 · En attente…':'Step 3 · Waiting…',
"Scannez le QR du bus pour acheter votre ticket, ou votre ticket déjà montré par le receveur pour le recevoir, même sans connexion.":"Scan the bus QR code to buy your ticket, or the ticket shown by the conductor to receive it, even offline.",
'Scanner':'Scan','À payer':'To pay','Payer →':'Pay →','En attente du receveur…':'Waiting for the conductor…','Ligne:':'Line:','Trajet:':'Trip:','Section:':'Section:','Prix:':'Price:','Zone:':'Zone:',
'Où allez-vous ? (ex: Kounoune)':'Where are you going? (e.g. Kounoune)','Conditions Générales':'Terms & Conditions','Politique de confidentialité':'Privacy Policy',"J'accepte les":'I accept the','et la':'and the',
'Pièce d\'identité (CNI) — Recto *':'ID card (CNI) — Front *','Pièce d\'identité (CNI) — Verso *':'ID card (CNI) — Back *','Photo (selfie) *':'Photo (selfie) *','Diplôme (optionnel)':'Diploma (optional)','CV (optionnel)':'CV (optional)','Numéro CNI *':'CNI number *',
'Directeur de GIE *':'GIE Director *','GIE (Groupement) *':'GIE (Group) *','Prérequis':'Requirements',"Aucun frais d'inscription n'est demandé.":'No registration fee is required.','Choisir les propriétaires':'Choose the owners',
"Candidater chez d'autres propriétaires":'Apply to other owners','Envoyer ma candidature':'Send my application',
// notifications / chargements
'Erreur':'Error','Champs':'Fields','Email + mot de passe ≥ 6 caractères.':'Email + password of at least 6 characters.','Entrez votre nom.':'Enter your name.','Mots de passe différents.':'Passwords do not match.',
'Entrez votre adresse.':'Enter your address.','Adresse':'Address','Pas de réseau':'No network','Une première connexion nécessite internet. Si vous vous êtes déjà connecté sur cet appareil, votre session sera restaurée automatiquement.':'A first login needs internet. If you have already logged in on this device, your session will be restored automatically.',
'Email déjà utilisé':'Email already used','Ce compte existe déjà. Cliquez sur « Se connecter », ou « Mot de passe oublié » si besoin.':'This account already exists. Tap “Log in”, or “Forgot password” if needed.',
'Mot de passe faible':'Weak password','Utilisez au moins 6 caractères.':'Use at least 6 characters.','Email invalide':'Invalid email',"Vérifiez l'adresse email saisie.":'Check the email address you entered.','Trop de tentatives':'Too many attempts','Patientez quelques minutes puis réessayez.':'Wait a few minutes and try again.',
'Identifiants incorrects':'Wrong credentials','Email ou mot de passe invalide.':'Invalid email or password.','Email requis':'Email required','Entrez votre email.':'Enter your email.','Email envoyé':'Email sent','Vérifiez votre boîte mail.':'Check your inbox.',
'Compte incorrect':'Wrong account','Inscription incomplète':'Incomplete registration','Hors-ligne':'Offline','Reconnexion automatique dès que le réseau revient. Vos données en cache restent accessibles.':'Automatic reconnection as soon as the network is back. Your cached data remains available.',
'Bienvenue !':'Welcome!','Compte suspendu':'Account suspended',"Contactez l'administrateur.":'Contact the administrator.','Demande refusée':'Request refused','Demande refusée.':'Request refused.',
'Montant':'Amount','Minimum 100 FCFA.':'Minimum 100 FCFA.','Min 100 FCFA.':'Min 100 FCFA.','Minimum 50 FCFA.':'Minimum 50 FCFA.','Entrez un montant valide (min 50 FCFA).':'Enter a valid amount (min 50 FCFA).','Remplissez les champs (min 100 FCFA).':'Fill in the fields (min 100 FCFA).',
'Solde insuffisant':'Insufficient balance','Solde insuffisant.':'Insufficient balance.','Solde':'Balance','Numéro invalide.':'Invalid number.','Numéro Wave':'Wave number',
'En attente':'Pending','Si le paiement se termine, votre solde sera mis à jour automatiquement.':'If the payment completes, your balance will update automatically.',
'Impossible de vous envoyer à vous-même.':'You cannot send money to yourself.','Introuvable':'Not found','Wallet destinataire inconnu.':'Unknown recipient wallet.','Wallet':'Wallet',"Entrez ou scannez l'ID wallet.":'Enter or scan the wallet ID.','Tous les champs requis.':'All fields are required.',
'Non supporté sur cet appareil : écrivez la destination.':'Not supported on this device: please type the destination.','Bus inconnu':'Unknown bus','QR non reconnu.':'QR not recognised.','Receveur introuvable.':'Conductor not found.',
'Autre bus':'Other bus',"Ce n'est pas le bus que vous avez choisi.":'This is not the bus you chose.','Section':'Section','Choisissez une destination.':'Choose a destination.','Demande envoyée':'Request sent','En attente du receveur.':'Waiting for the conductor.',
'Ticket validé !':'Ticket validated!','Votre trajet est confirmé.':'Your trip is confirmed.','Le receveur a annulé votre demande.':'The conductor cancelled your request.','QR trop ancien':'QR too old',
"Ce QR ne contient pas de solde à jour. Demandez au passager de rouvrir son appli avec le réseau une fois.":"This QR has no up-to-date balance. Ask the passenger to reopen their app with network once.",
'Signal envoyé !':'Signal sent!','Le receveur et le chauffeur ont été prévenus.':'The conductor and the driver have been notified.','Aucun ticket actif':'No active ticket','Achetez d\'abord un ticket pour prévenir le receveur.':'Buy a ticket first to notify the conductor.',
'Numéro':"Number","Entrez le numéro d'immatriculation du bus.":"Enter the bus plate number.",'Bus introuvable':'Bus not found','Aucun bus avec cette immatriculation.':'No bus with this plate number.','Aucun bus enregistré avec cette immatriculation.':'No bus registered with this plate number.',
'Immatriculation':'Plate number',"Entrez l'immatriculation du bus.":'Enter the bus plate number.','Numéro client':'Customer number','Entrez un numéro valide (9 chiffres).':'Enter a valid number (9 digits).',
'Marchandise enregistrée':'Goods saved','Le client peut maintenant suivre le bus.':'The customer can now follow the bus.','Marchandise reçue':'Goods received',"L'expéditeur a été prévenu.":'The sender has been notified.',
'Position':'Location','Géolocalisation non supportée.':'Geolocation not supported.','Erreur GPS':'GPS error','Synchronisation des données…':'Syncing data…',
// carte et suivi
'Vous êtes ici':'You are here','Vous êtes ici (dans le bus)':'You are here (on the bus)','Fin du trajet':'End of trip','Arrive à':'Arriving at','dans':'in','Presque arrivé':'Almost there','Vous êtes arrivé':'You have arrived',
'Descendez maintenant.':'Get off now.','Jege nanu !':'Almost there','Agsi nga !':'You have arrived'
};
const _ENP={'Passager':'Passenger','Receveur':'Conductor','Propriétaire':'Owner','Directeur':'Director','Chauffeur':'Driver'};
const _EN_RE=[
 [/^(Inscription|Connexion) · (.+)$/,(m,a,b)=>(a==='Inscription'?'Sign up':'Log in')+' · '+(_ENP[b]||b)],
 [/^Arrivée : (.+)$/,(m,a)=>'Arrival: '+a],[/^Départ : (.+)$/,(m,a)=>'Departure: '+a],
 [/^(.+) restants\)$/,(m,a)=>a+' left)'],[/^(.+) parcourus$/,(m,a)=>a+' travelled'],
 [/^(\d[\d\s.,]*) FCFA débités.*$/,(m,a)=>a+' FCFA debited'],
 [/^Votre solde est de (.+) FCFA\.$/,(m,a)=>'Your balance is '+a+' FCFA.'],
 [/^Solde: (.+) FCFA\.$/,(m,a)=>'Balance: '+a+' FCFA.'],
 [/^(.+) min$/,(m,a)=>a+' min']
];
const _SKIP='#screenAdmin,#screenDirecteur,#screenReceiver,#screenChauffeur,[data-notr],script,style,textarea,input';
const _trNodes=new Map(),_trAttrs=new Map();
function _trLook(t){
  let r=_EN[t];if(r!==undefined)return r;
  for(const [re,f] of _EN_RE){const m=t.match(re);if(m)return f(...m);}
  return undefined;
}
function _trEn(s){
  if(!s)return s;const t=s.trim();if(!t)return s;
  let r=_trLook(t);
  if(r===undefined){const m=t.match(/^([^\p{L}\p{N}]*)([\p{L}\p{N}].*)$/u);if(m&&m[1]){const rr=_trLook(m[2]);if(rr!==undefined)r=m[1]+rr;}}
  if(r===undefined)return s;
  return s.replace(t,r);
}
function _trNode(n){
  if(S.lang!=='en')return;
  if(n.nodeType===3){
    const p=n.parentElement;if(!p||p.closest(_SKIP))return;
    const cur=n.nodeValue,out=_trEn(cur);
    if(out!==cur){if(!_trNodes.has(n))_trNodes.set(n,cur);n.nodeValue=out;}
  }else if(n.nodeType===1){
    if(n.closest&&n.closest(_SKIP))return;
    for(const a of ['placeholder','title']){
      if(n.hasAttribute&&n.hasAttribute(a)){const cur=n.getAttribute(a),out=_trEn(cur);if(out!==cur){if(!_trAttrs.has(n))_trAttrs.set(n,{});const o=_trAttrs.get(n);if(o[a]===undefined)o[a]=cur;n.setAttribute(a,out);}}
    }
    const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);let c;
    while((c=w.nextNode())){if(c.nodeType===3)_trNode(c);else{for(const a of ['placeholder','title']){if(c.hasAttribute(a)&&!c.closest(_SKIP)){const cur=c.getAttribute(a),out=_trEn(cur);if(out!==cur){if(!_trAttrs.has(c))_trAttrs.set(c,{});const o=_trAttrs.get(c);if(o[a]===undefined)o[a]=cur;c.setAttribute(a,out);}}}}}
  }
}
let _trObs=null;
function _trStart(){
  if(_trObs)return;
  _trNode(document.body);
  _trObs=new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')_trNode(m.target);else m.addedNodes.forEach(_trNode);}});
  _trObs.observe(document.body,{childList:true,subtree:true,characterData:true});
}
function _trStop(){
  if(_trObs){_trObs.disconnect();_trObs=null;}
  _trNodes.forEach((orig,n)=>{if(n.isConnected)n.nodeValue=orig;});_trNodes.clear();
  _trAttrs.forEach((o,el)=>{if(el.isConnected)for(const a in o)el.setAttribute(a,o[a]);});_trAttrs.clear();
}
const LANG_HINT={fr:'Tout est en français, la voix aussi.',en:'Everything is in English, the voice too.',wo:'Les textes restent en français, la voix de l\'assistant parle wolof.'};
window.setAppLang=(l,persist)=>{
  if(!['fr','en','wo'].includes(l))l='fr';
  S.lang=l;S.aiLang=l;
  try{localStorage.setItem('tp_lang',l);}catch(e){}
  document.documentElement.lang=l==='en'?'en':'fr';
  _trStop();
  if(l==='en')_trStart();
  document.querySelectorAll('.app-lang').forEach(b=>{const on=b.dataset.l===l;b.style.background=on?'var(--g)':'#ffffff0d';b.style.color=on?'#fff':'#ccc';b.style.borderColor=on?'var(--g)':'#ffffff22';});
  document.querySelectorAll('.app-lang-hint').forEach(h=>h.textContent=LANG_HINT[l]);
  try{if(typeof aiInit==='function'&&document.getElementById('aiBubble')&&document.getElementById('aiBubble').textContent)aiInit();}catch(e){}
  if(persist&&S.uid&&S.role==='passenger'){try{updateDoc(doc(db,'users',S.uid),{lang:l});if(S.profile)S.profile.lang=l;}catch(e){}}
};
window.setRegLang=(l)=>{S.regLang=l;setAppLang(l,false);};
window.setProfileLang=(l)=>setAppLang(l,true);
try{const _sl=localStorage.getItem('tp_lang');if(_sl&&['fr','en','wo'].includes(_sl))setAppLang(_sl,false);}catch(e){}

window.setRole=async(r)=>{
  S.authRole=r;
  const colors={passenger:'var(--g)',receiver:'var(--orange)',admin:'var(--g)'};
  const tabIds={passenger:'tabPassenger',receiver:'tabReceiver'};
  const tabs=S.authTabs||Object.keys(tabIds);
  Object.entries(tabIds).forEach(([role,id])=>{const btn=document.getElementById(id);if(btn)btn.style.cssText=`background:${role===r?colors[role]:'transparent'};color:${role===r?'var(--w)':'#888'};font-size:11px;`;if(btn)btn.style.display=tabs.includes(role)?'inline-block':'none';});
    const bar=document.getElementById('authRoleTabs');if(bar)bar.style.display=tabs.length>1?'flex':'none';
  {const gb=document.getElementById('guestBtn');if(gb){gb.style.display=((r==='passenger'||r==='receiver')&&!S.isReg)?'block':'none';gb.textContent=r==='receiver'?'Entrer sans compte (receveur invité)':'Entrer sans compte (passager invité)';}}
  const ttl=document.getElementById('authTitle');if(ttl)ttl.textContent=(S.isReg?'Inscription':'Connexion')+(tabs.length===1?' · '+(ROLE_LABEL[r]||''):'');
  ['fieldsReceiver'].forEach(id=>document.getElementById(id).style.display='none');
  {const fl=document.getElementById('fieldLang');if(fl){fl.style.display=(S.isReg&&r==='passenger')?'block':'none';if(S.isReg&&r==='passenger'){if(!S.regLang)S.regLang=S.lang||'fr';setAppLang(S.regLang,false);}}}
  if(S.isReg&&r==='receiver'){document.getElementById('fieldsReceiver').style.display='block';}
};
async function loadDirecteurList(){
  const sels=[document.getElementById('authDirecteurSelect'),document.getElementById('authChDirecteurSelect'),document.getElementById('authOwnerGIESelect'),document.getElementById('modalRecvGIESelect')].filter(Boolean);
  if(!sels.length)return;
  sels.forEach(sel=>sel.innerHTML='<option value="">Chargement…</option>');
  try{const snap=await getDocs(collection(db,'publicDirecteurs'));sels.forEach(sel=>{sel.innerHTML='<option value="">— Choisir un directeur —</option>';if(snap.empty){sel.innerHTML='<option value="">Aucun directeur disponible</option>';return;}snap.docs.forEach(d=>{const u=d.data();const opt=document.createElement('option');opt.value=d.id;opt.textContent=`${u.name} — ${u.org||''}`;sel.appendChild(opt);});});}catch(e){sels.forEach(sel=>sel.innerHTML='<option value="">Erreur — réessayez</option>');}
}
window.authSelectedOwners=new Set();
window.modalSelectedOwners=new Map();   // uid propriétaire -> {directeurUid,label}  (tous GIE confondus)
window.modalAlreadySent=new Set();      // propriétaires déjà contactés (candidature déjà envoyée)
window.pendingReceiverData=null;
function _escA(t){return _escH(String(t==null?'':t).replace(/[\\'"]/g,'\\$&').replace(/[\r\n]/g,' '));}
function _escH(t){return String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function _modalUpdateSummary(){
  const sel=window.modalSelectedOwners;
  const n=sel.size;
  const el=document.getElementById('modalOwnerSelCount');if(el)el.textContent='('+n+')';
  const box=document.getElementById('modalSelSummary');if(!box)return;
  if(!n){box.style.display='none';box.innerHTML='';return;}
  const gies=new Set();sel.forEach(v=>gies.add(v.directeurUid));
  let chips='';
  sel.forEach((v,uid)=>{chips+=`<span style="display:inline-flex;align-items:center;gap:6px;background:#009A4420;border:1px solid #009A4466;color:#6ee7b7;border-radius:20px;padding:5px 6px 5px 11px;font-size:11.5px;font-weight:800;">${_escH(v.label)}<button type="button" onclick="modalRemoveOwner('${uid}')" style="background:#ffffff18;border:none;border-radius:50%;width:18px;height:18px;color:#fff;font-size:10px;cursor:pointer;line-height:18px;padding:0;">✕</button></span>`;});
  box.style.display='block';
  box.innerHTML=`<div style="font-size:11px;font-weight:900;color:#34d399;letter-spacing:1px;margin-bottom:8px;">✅ ENVOI À ${n} PROPRIÉTAIRE${n>1?'S':''} · ${gies.size} GIE</div><div style="display:flex;flex-wrap:wrap;gap:6px;">${chips}</div><div style="font-size:11px;color:#888;margin-top:8px;">Changez de GIE ci-dessus pour ajouter d'autres propriétaires.</div>`;
}
window.modalRemoveOwner=(uid)=>{
  window.modalSelectedOwners.delete(uid);
  const row=document.querySelector('#modalOwnerList .modal-owner-row[data-uid="'+uid+'"]');
  if(row){row.style.background='#0a1407';row.style.borderColor='#ffffff15';const c=row.querySelector('.modal-owner-check');if(c){c.style.background='transparent';c.style.borderColor='#ffffff33';c.textContent='';}}
  _modalUpdateSummary();
};

async function loadModalOwnerList(directeurUid){
  const cont=document.getElementById('modalOwnerList');
  if(!cont)return;
  _modalUpdateSummary();
  cont.innerHTML='<div style="color:#666;font-size:12px;text-align:center;padding:14px;">Chargement des propriétaires…</div>';
  try{
    let docs=[];
    try{const s=await getDocs(query(collection(db,'users'),where('role','==','owner'),where('directeurUid','==',directeurUid)));docs=s.docs;}
    catch(e1){const s=await getDocs(collection(db,'users'));docs=s.docs.filter(d=>d.data().role==='owner'&&d.data().directeurUid===directeurUid);}
    const owners=docs.map(d=>({id:d.id,...d.data()})).filter(o=>!o.status||o.status==='approved'||o.status==='pending');
    if(!owners.length){cont.innerHTML='<div style="color:#FF6B00;font-size:12px;text-align:center;padding:14px;">Aucun propriétaire disponible pour ce GIE pour le moment.</div>';return;}
    const byId={};owners.forEach(o=>byId[o.id]=o);
    cont.innerHTML=owners.map(o=>{
      const initials=(o.name||o.company||'?').split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
      const sent=window.modalAlreadySent.has(o.id);
      const on=window.modalSelectedOwners.has(o.id);
      const bg=sent?'#ffffff06':on?'#009A4415':'#0a1407';
      const bd=sent?'#ffffff10':on?'#009A44':'#ffffff15';
      const chk=sent?'✓':on?'✓':'';
      const chkBg=sent?'#555':on?'#009A44':'transparent';
      return`<div class="modal-owner-row" data-uid="${o.id}" data-sent="${sent?1:0}" style="display:flex;align-items:center;gap:10px;padding:10px;background:${bg};border:1.5px solid ${bd};border-radius:12px;cursor:${sent?'default':'pointer'};opacity:${sent?.6:1};transition:all .2s;"><div style="width:38px;height:38px;border-radius:19px;background:linear-gradient(135deg,#7c3aed33,#4c1d9533);border:1px solid #7c3aed55;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;color:#c4b5fd;flex-shrink:0;">${_escH(initials)}</div><div style="flex:1;min-width:0;"><div style="font-weight:800;font-size:13px;color:#e2e8f0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${_escH(o.company||o.name||'—')}</div><div style="font-size:11px;color:#888;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${_escH(o.name||'')}${sent?' · ✅ candidature déjà envoyée':o.status==='pending'?' · ⏳ en attente':''}</div></div><div class="modal-owner-check" style="width:24px;height:24px;border-radius:12px;border:2px solid ${chkBg==='transparent'?'#ffffff33':chkBg};background:${chkBg};display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:14px;color:#fff;font-weight:900;">${chk}</div></div>`;
    }).join('');
    cont.querySelectorAll('.modal-owner-row').forEach(row=>{row.addEventListener('click',()=>{
      if(row.dataset.sent==='1')return;
      const uid=row.dataset.uid;const check=row.querySelector('.modal-owner-check');
      if(window.modalSelectedOwners.has(uid)){window.modalRemoveOwner(uid);}
      else{
        const o=byId[uid]||{};
        window.modalSelectedOwners.set(uid,{directeurUid,label:o.company||o.name||'Propriétaire'});
        row.style.background='#009A4415';row.style.borderColor='#009A44';check.style.background='#009A44';check.style.borderColor='#009A44';check.textContent='✓';
        _modalUpdateSummary();
      }
    });});
  }catch(e){console.error('[loadModalOwnerList]',e);cont.innerHTML='<div style="color:#DF0024;font-size:12px;text-align:center;padding:14px;">Erreur de chargement. <button onclick="loadModalOwnerList(document.getElementById(\'modalRecvGIESelect\')?.value)" style="background:#009A44;border:none;border-radius:8px;padding:6px 12px;color:#fff;font-weight:700;cursor:pointer;margin-left:6px;">🔄 Réessayer</button></div>';}
}
window.onModalRecvGIEChange=async()=>{
  const uid=document.getElementById('modalRecvGIESelect')?.value||'';
  const wrap=document.getElementById('modalOwnerListWrap');
  // la sélection est conservée quand on change de GIE : on peut candidater dans plusieurs GIE d'un coup
  if(!uid){if(wrap)wrap.style.display='none';return;}
  if(wrap)wrap.style.display='block';
  await loadModalOwnerList(uid);
};
window.reopenRecvOwners=async()=>{
  const p=S.profile;if(!p||p.role!=='receiver')return;
  window.pendingReceiverData={uid:S.uid,name:p.name,email:p.email,phone:p.phone||'',address:p.address||'',fromPending:true};
  window.modalSelectedOwners=new Map();
  window.modalAlreadySent=new Set(p.pendingOwnerUids||[]);
  const g=document.getElementById('modalRecvGIESelect');if(g)g.value='';
  const w=document.getElementById('modalOwnerListWrap');if(w)w.style.display='none';
  _modalUpdateSummary();
  await loadDirecteurList();
  openModal('modalRecvOwners');
};
// Écran d'attente du receveur : dès qu'un propriétaire l'admet, on l'envoie directement sur son tableau de bord
function watchReceiverApproval(uid){
  try{if(unsubPending){unsubPending();unsubPending=null;}}catch(e){}
  if(!uid)return;
  unsubPending=onSnapshot(doc(db,'users',uid),snap=>{
    if(!snap.exists())return;
    const d=snap.data();
    if(d.role==='receiver'&&d.status==='approved'){S.uid=uid;S.role='receiver';S.profile=d;loginUI();}
    else if(S.profile&&S.uid===uid){S.profile={...S.profile,...d};}
  },e=>console.warn('[watchReceiverApproval]',e));
}
window.doAuth=async()=>{
  const email=document.getElementById('authEmail').value.trim().toLowerCase();
  const pass=document.getElementById('authPass').value;
  if(!email||pass.length<6){notify('⚠️','Erreur','Email + mot de passe ≥ 6 caractères.');return;}
  loader('Connexion…');
  try{
    if(S.isReg){
      const name=document.getElementById('authName').value.trim();
      if(!name){loader('',false);notify('⚠️','Champs','Entrez votre nom.');return;}
      if(document.getElementById('authPass2').value!==pass){loader('',false);notify('⚠️','Erreur','Mots de passe différents.');return;}
      if(S.authRole==='receiver'){
        if(!document.getElementById('authRecvCGU')?.checked){loader('',false);notify('⚠️','CGU','Veuillez accepter les CGU et la politique de confidentialité.');return;}
        if(!document.getElementById('authRecvPhoto')?.files[0]){loader('',false);notify('⚠️','Photo','Ajoutez votre photo (selfie).');return;}
        if(!document.getElementById('authRecvIdDocRecto')?.files[0]){loader('',false);notify('⚠️','Pièce d\'identité','Ajoutez la photo recto de votre pièce d\'identité.');return;}
        if(!document.getElementById('authRecvIdDocVerso')?.files[0]){loader('',false);notify('⚠️','Pièce d\'identité','Ajoutez la photo verso de votre pièce d\'identité.');return;}
      }
      if(S.authRole==='receiver'&&!(document.getElementById('authAddress')?.value.trim())){loader('',false);notify('⚠️','Adresse','Entrez votre adresse.');return;}
      if(S.authRole==='receiver'){
        const _g=id=>(document.getElementById(id)?.value||'').trim();
        if(!_g('authRecvVehicle')){loader('',false);notify('⚠️','Bus','Entrez le numéro de votre bus.');return;}
        if(!_g('authRecvLigne')){loader('',false);notify('⚠️','Ligne','Entrez votre ligne.');return;}
        if(!_g('authRecvTrajet')){loader('',false);notify('⚠️','Trajet','Entrez le trajet (départ → arrivée).');return;}
        if(!_g('authRecvZone')){loader('',false);notify('⚠️','Dépôt','Entrez votre dépôt.');return;}
      }
      if(S.authRole!=='passenger'&&S.authRole!=='receiver'){loader('',false);notify('⚠️','Compte','Ce type de compte n\'est pas disponible.');return;}
      _authFlowInProgress=true;
      let cred;
      try{cred=await createUserWithEmailAndPassword(auth,email,pass);}
      catch(eCreate){
        if(eCreate.code!=='auth/email-already-in-use')throw eCreate;
        // Compte créé lors d'une tentative précédente interrompue (sans profil) : on le reprend
        let c2=null;
        try{c2=await signInWithEmailAndPassword(auth,email,pass);}catch(_){}
        if(!c2)throw eCreate;
        const ex=await getDoc(doc(db,'users',c2.user.uid));
        if(ex.exists()){await signOut(auth);throw eCreate;}
        cred=c2;
      }
      const uid=cred.user.uid;
      const phone=document.getElementById('authPhone').value.trim();
      try{
      if(S.authRole==='passenger'){
        const walletId='TP-'+uid.slice(0,6).toUpperCase();
        await setDoc(doc(db,'users',uid),{walletId,name,email,phone,role:'passenger',status:'approved',balance:WELCOME_BALANCE,lang:S.regLang||S.lang||'fr',createdAt:serverTimestamp()});
        await setDoc(doc(db,'wallets',walletId),{uid,role:'passenger'});
      }else if(S.authRole==='receiver'){
        const address=document.getElementById('authAddress')?.value.trim()||'';
        if(!address){loader('',false);notify('⚠️','Adresse','Entrez votre adresse.');return;}
        loader('Préparation des documents…');
        const docUrls={};
        try{
          const failed=[];
          const specs=[['photoUrl','Photo','authRecvPhoto'],['idDocRectoUrl','CNI recto','authRecvIdDocRecto'],['idDocVersoUrl','CNI verso','authRecvIdDocVerso'],['diplomaUrl','Diplôme','authRecvDiploma'],['cvUrl','CV','authRecvCV']];
          for(const [key,label,inputId] of specs){
            const f=document.getElementById(inputId)?.files[0];if(!f)continue;
            try{docUrls[key]=await fileToStoredDoc(f,key==='cvUrl'?2:1);}
            catch(err){console.warn('[receiver doc]',label,err);failed.push(label+' ('+(err.message||'erreur')+')');}
          }
          if(failed.length)notify('⚠️','Documents','Compte créé, mais : '+failed.join(', ')+'. Renvoyez-les depuis « Mes documents ».');
        }catch(e){console.warn('[receiver docs]',e);notify('⚠️','Documents','Certains documents n\'ont pas pu être préparés. Renvoyez-les depuis « Mes documents ».');}
        loader('Finalisation…');
        const walletId='RV-'+uid.slice(0,6).toUpperCase();
        const _g2=id=>(document.getElementById(id)?.value||'').trim();
        const busInfo={gie:'Dakar Dem Dikk',vehicle:_g2('authRecvVehicle').toUpperCase().replace(/\s+/g,''),ligne:_g2('authRecvLigne'),trajet:_g2('authRecvTrajet'),section:1,zone:_g2('authRecvZone')};
        const recvDoc={walletId,name,email,phone,role:'receiver',status:'approved',directeurUid:'',address,...docUrls,...busInfo,today:0,count:0,balance:0,linkedOwnerUids:[],pendingOwnerUids:[],approvedOwnerUids:[],createdAt:serverTimestamp()};
        try{await setDoc(doc(db,'users',uid),recvDoc);}
        catch(eAct){
          // Les règles du serveur peuvent refuser l'activation automatique : on crée alors le compte « en attente » de validation Dakar Dem Dikk
          console.warn('[receveur] activation directe refusée, repli en attente',eAct);
          await setDoc(doc(db,'users',uid),{...recvDoc,status:'pending'});
        }
        await setDoc(doc(db,'wallets',walletId),{uid,role:'receiver'});
      }
      }finally{_authFlowInProgress=false;}
      // Le receveur a déjà navigué lui-même (return plus haut) ; pour les autres rôles,
      // on déclenche nous-mêmes la navigation vers le bon écran (attemptSessionRestore
      // n'est plus appelé automatiquement pendant l'inscription, voir _authFlowInProgress).
      await attemptSessionRestore(cred.user);
    }else{S.expectedLoginRole=S.authRole;await signInWithEmailAndPassword(auth,email,pass);}
    loader('',false);
  }catch(e){
    _authFlowInProgress=false;
    loader('',false);
    if(e.code==='auth/network-request-failed'||!navigator.onLine){
      notify('🔴','Pas de réseau','Une première connexion nécessite internet. Si vous vous êtes déjà connecté sur cet appareil, votre session sera restaurée automatiquement.');
    }else if(e.code==='auth/email-already-in-use'){
      notify('❌','Email déjà utilisé','Ce compte existe déjà. Cliquez sur « Se connecter », ou « Mot de passe oublié » si besoin.');
    }else if(e.code==='auth/weak-password'){
      notify('❌','Mot de passe faible','Utilisez au moins 6 caractères.');
    }else if(e.code==='auth/invalid-email'){
      notify('❌','Email invalide','Vérifiez l\'adresse email saisie.');
    }else if(e.code==='auth/operation-not-allowed'){
      notify('❌','Inscription désactivée','La connexion par email/mot de passe n\'est pas activée dans Firebase (Authentication > Sign-in method).');
    }else if(e.code==='auth/unauthorized-domain'){
      notify('❌','Domaine non autorisé','Ajoutez ce site dans Firebase > Authentication > Settings > Domaines autorisés.');
    }else if(e.code==='auth/too-many-requests'){
      notify('⏳','Trop de tentatives','Patientez quelques minutes puis réessayez.');
    }else if(e.code==='auth/invalid-credential'||e.code==='auth/wrong-password'||e.code==='auth/user-not-found'){
      notify('❌','Identifiants incorrects','Email ou mot de passe invalide.');
    }else{
      notify('❌','Erreur',e.message);
    }
  }
};
window.doSubmitReceiverCandidature=async()=>{
  const data=window.pendingReceiverData;
  if(!data){notify('⚠️','Erreur','Aucune inscription en cours.');return;}
  const sel=window.modalSelectedOwners instanceof Map?window.modalSelectedOwners:new Map();
  if(!sel.size){notify('⚠️','Propriétaires','Sélectionnez au moins un propriétaire de bus (dans un ou plusieurs GIE).');return;}
  const {uid,name,email,phone,address}=data;
  const ownerUids=Array.from(sel.keys());
  const dirUids=Array.from(new Set(Array.from(sel.values()).map(v=>v.directeurUid).filter(Boolean)));
  loader('Envoi de votre candidature…');
  try{
    const T=15000;
    const notifBase={type:'receiver_candidature',receiverUid:uid,receiverName:name,receiverEmail:email,phone,address,read:false};
    const profUpd={pendingOwnerUids:arrayUnion(...ownerUids)};
    if(!data.fromPending)profUpd.directeurUid=dirUids[0]||'';
    const jobs=[withTimeout(updateDoc(doc(db,'users',uid),profUpd),T,'profil')];
    for(const ouid of ownerUids)jobs.push(withTimeout(addDoc(collection(db,'notifications'),{...notifBase,toUid:ouid,ts:serverTimestamp()}),T,'notif propriétaire'));
    for(const duid of dirUids)jobs.push(withTimeout(addDoc(collection(db,'notifications'),{...notifBase,toUid:duid,ts:serverTimestamp()}),T,'notif directeur'));
    const results=await Promise.allSettled(jobs);
    results.forEach((r,i)=>{if(r.status==='rejected')console.warn('[candidature]',i,r.reason);});
    if(results[0].status==='rejected'&&!results[0].reason?.timeout){throw results[0].reason;}
    if(results.some(r=>r.status==='rejected'&&r.reason?.timeout)){notify('⏳','Connexion lente','Votre candidature sera envoyée dès que la connexion sera meilleure.');}
    if(S.profile&&(data.fromPending||S.uid===uid)){S.profile.pendingOwnerUids=Array.from(new Set([...(S.profile.pendingOwnerUids||[]),...ownerUids]));}
    window.pendingReceiverData=null;
    window.modalSelectedOwners=new Map();
    closeModal('modalRecvOwners');
    loader('',false);
    const nTot=ownerUids.length,nGie=dirUids.length;
    show('screenPending');
    document.getElementById('pendingIcon').textContent='📨';
    document.getElementById('pendingTitle').textContent='Candidature envoyée';
    document.getElementById('pendingBody').innerHTML=`Votre candidature a été déposée auprès de <b>${nTot} propriétaire${nTot>1?'s':''}</b> (${nGie} GIE).<br><br>📧 Dès qu'un propriétaire de bus l'aura validée, le service <b>TataPay</b> vous enverra un <b>email</b> à <b>${_escH(email)}</b> pour vous le confirmer.<br><br><span style="font-size:12px;color:#666;">Vous pouvez aussi candidater chez d'autres propriétaires ci-dessous.</span>`;
    const mb=document.getElementById('pendingMoreBtn');if(mb)mb.style.display='inline-block';
    watchReceiverApproval(uid);
  }catch(e){loader('',false);notify('❌','Erreur',e.message);}
};
// ====== MODE DÉMO (jury) : remplir les vrais comptes déjà créés, puis RETIRER après la soutenance ======
const DEMO_ACCOUNTS={};
window.doDemo=async(role)=>{
  const a=DEMO_ACCOUNTS[role];
  if(!a||a.pass==='REMPLIR'){notify('⚠️','Démo','Renseignez le compte « '+role+' » dans DEMO_ACCOUNTS.');return;}
  loader('Entrée en mode démo…');
  try{
    S.expectedLoginRole=null; // démo : pas de vérification d'onglet, l'appli ouvre l'espace réel du compte
    const passes=Array.isArray(a.pass)?a.pass:[a.pass];
    let lastErr=null,ok=false;
    for(const pw of passes){
      try{await signInWithEmailAndPassword(auth,a.email,pw);ok=true;break;}
      catch(er){lastErr=er;if(er.code!=='auth/invalid-credential'&&er.code!=='auth/wrong-password')throw er;}
    }
    if(!ok)throw lastErr;
    loader('',false);
  }catch(e){
    loader('',false);S.expectedLoginRole=null;
    notify('❌','Démo',e.code==='auth/network-request-failed'?'Pas de réseau.':'Compte démo invalide : '+(e.code||e.message));
  }
};
window.doGuest=async()=>{
  loader('Entrée…');
  _authFlowInProgress=true;
  try{
    const cred=await signInAnonymously(auth);
    const uid=cred.user.uid;
    const ex=await getDoc(doc(db,'users',uid));
    const gRole=S.authRole==='receiver'?'receiver':'passenger';
    if(!ex.exists()){
      if(gRole==='receiver'){
        const walletId='RV-'+uid.slice(0,6).toUpperCase();
        const gDoc={walletId,name:'Receveur invité',email:'',phone:'',role:'receiver',status:'approved',guest:true,directeurUid:'',address:'',gie:'Dakar Dem Dikk',vehicle:'',ligne:'',trajet:'',section:1,zone:'',today:0,count:0,balance:0,linkedOwnerUids:[],pendingOwnerUids:[],approvedOwnerUids:[],createdAt:serverTimestamp()};
        try{await setDoc(doc(db,'users',uid),gDoc);}
        catch(eAct){console.warn('[receveur invité] activation refusée, repli en attente',eAct);await setDoc(doc(db,'users',uid),{...gDoc,status:'pending'});}
        await setDoc(doc(db,'wallets',walletId),{uid,role:'receiver'});
      }else{
        const walletId='TP-'+uid.slice(0,6).toUpperCase();
        await setDoc(doc(db,'users',uid),{walletId,name:'Invité',email:'',phone:'',role:'passenger',status:'approved',balance:WELCOME_BALANCE,guest:true,lang:S.regLang||S.lang||'fr',createdAt:serverTimestamp()});
        await setDoc(doc(db,'wallets',walletId),{uid,role:'passenger'});
      }
    }
    S.expectedLoginRole=gRole;
    _authFlowInProgress=false;
    await attemptSessionRestore(cred.user);
  }catch(e){
    _authFlowInProgress=false;loader('',false);
    if(e.code==='auth/operation-not-allowed')notify('❌','Mode invité désactivé','Activez « Anonyme » dans Firebase > Authentication > Sign-in method.');
    else notify('❌','Erreur',e.message);
  }
};
window.forgotPassword=async()=>{const email=document.getElementById('authEmail').value.trim().toLowerCase();if(!email){notify('⚠️','Email requis','Entrez votre email.');return;}try{await sendPasswordResetEmail(auth,email);notify('✅','Email envoyé','Vérifiez votre boîte mail.');}catch(e){notify('❌','Erreur',e.message);}};
window.doLogout=async()=>{detachListeners();try{clearCachedActiveTicket();}catch(e){}await signOut(auth);S={...S,role:null,uid:null,profile:null,expectedLoginRole:null};activeTicketData=null;hideDescendBtn();goAuth('login','passenger');};

let _pendingAuthUser=null;
async function attemptSessionRestore(user){
  loader('Chargement…');
  try{
    let snap;
    try{snap=await getDoc(doc(db,'users',user.uid));}
    catch(networkErr){
      // Pas de réseau (ou serveur injoignable) : on tente les données mises en cache localement
      try{snap=await getDocFromCache(doc(db,'users',user.uid));}
      catch(cacheErr){throw networkErr;}
    }
    if(snap.exists()){
      const actualRoleForCheck=snap.data().role;
      const roleCompatible=actualRoleForCheck===S.expectedLoginRole||(actualRoleForCheck==='chauffeur'&&S.expectedLoginRole==='owner');
      if(user.email!==ADMIN_EMAIL&&S.expectedLoginRole&&!roleCompatible){
        const expected=S.expectedLoginRole;S.expectedLoginRole=null;
        const roleLabels={passenger:'Client',receiver:'Receveur',admin:'Admin',owner:'Propriétaire',directeur:'Directeur',chauffeur:'Chauffeur'};
        const actualRole=snap.data().role;
        loader('',false);
        await signOut(auth);
        notify('❌','Compte incorrect',`Ce compte est inscrit comme ${roleLabels[actualRole]||actualRole}. Reconnectez-vous depuis l'onglet ${roleLabels[expected]||expected}.`);
        return;
      }
      S.expectedLoginRole=null;_pendingAuthUser=null;
      S.uid=user.uid;S.profile=snap.data();S.role=S.profile.role;if(user.email===ADMIN_EMAIL){show('screenAdmin');loader('',false);loadAdminDashboard();startAdminRealtime();return;}loginUI();
    }else{
      // Compte Firebase sans profil (inscription interrompue, souvent réseau lent) : on le dit au lieu de revenir en silence à l'accueil
      loader('',false);await signOut(auth);show('screenSplash');
      notify('⚠️','Inscription incomplète','Votre compte existe mais son profil n\'a pas été créé. Cliquez sur « S\'inscrire » et refaites l\'inscription avec le même e-mail et le même mot de passe pour la terminer.');
    }
  }catch(e){
    loader('',false);
    if(!navigator.onLine||e.code==='unavailable'){
      _pendingAuthUser=user;
      notify('🔴','Hors-ligne','Reconnexion automatique dès que le réseau revient. Vos données en cache restent accessibles.');
      show('screenSplash');
    }else{
      console.error('[attemptSessionRestore] échec lecture users/'+user.uid,'code=',e.code,'message=',e.message,e);
      if(e.code==='permission-denied'){
        // Session persistée mais lecture refusée (compte/doc incohérent, ex: créé puis jamais finalisé) :
        // on déconnecte proprement pour éviter que l'erreur ne réapparaisse en boucle à chaque ouverture de l'app.
        try{await signOut(auth);}catch(e2){}
        show('screenSplash');
      }
      notify('❌','Erreur',e.message);
    }
  }
}

onAuthStateChanged(auth,user=>{
  if(_authFlowInProgress)return; // inscription en cours : doAuth() gère déjà tout, ne pas interférer (évite un signOut prématuré si le doc users/{uid} n'existe pas encore)
  if(user){_deepLink=null;attemptSessionRestore(user);}
  else{loader('',false);if(_deepLink){applyDeepLink();}else{goAuth('login','passenger');}}
});

function detachListeners(){[unsubPending,unsubNotif,unsubBalance,unsubRecvBalance,unsubAdmin,unsubChProfile,unsubChReceiver,unsubChTickets,unsubChNotif,unsubChVersements,unsubChCandidatures,unsubChPendingVers,unsubBusLoc,unsubChOwnerBalance,unsubDirOwnersA,unsubPassNotif].forEach(u=>{if(u){try{u();}catch(e){}}});unsubPending=unsubNotif=unsubBalance=unsubRecvBalance=unsubAdmin=unsubChProfile=unsubChReceiver=unsubChTickets=unsubChNotif=unsubChVersements=unsubChCandidatures=unsubChPendingVers=unsubBusLoc=unsubChOwnerBalance=unsubDirOwnersA=unsubPassNotif=null;Object.keys(dirOwnersLocUnsubs).forEach(uid=>{try{dirOwnersLocUnsubs[uid]();}catch(e){}delete dirOwnersLocUnsubs[uid];});if(S.rgUnsub){try{S.rgUnsub();}catch(e){}S.rgUnsub=null;}if(S.rgTimeout){clearTimeout(S.rgTimeout);S.rgTimeout=null;}if(chRevChartInst){chRevChartInst.destroy();chRevChartInst=null;}if(chPerfChartInst){chPerfChartInst.destroy();chPerfChartInst=null;}if(chRecvPerfChartInst){chRecvPerfChartInst.destroy();chRecvPerfChartInst=null;}if(chGeoWatchId!=null){try{navigator.geolocation.clearWatch(chGeoWatchId);}catch(e){}chGeoWatchId=null;}if(recvGeoWatchId!=null){try{navigator.geolocation.clearWatch(recvGeoWatchId);}catch(e){}recvGeoWatchId=null;}if(chMap){try{chMap.remove();}catch(e){}chMap=null;chMapMarker=null;}resetTrackBus();}

// QR wallet du passager avec solde + horodatage intégrés : permet à N'IMPORTE QUEL
// receveur (même hors-ligne et même s'il n'a jamais vu ce passager) de lire un solde
// directement depuis le QR, sans avoir besoin de Firestore.
function refreshPassWalletQR(){
  const p=S.profile;if(!p||!S.uid)return;
  const data=`tatapay://wallet/${p.walletId}?uid=${S.uid}&bal=${Math.round(p.balance||0)}&t=${Date.now()}`;
  renderQR('passQRWrap',data,130);
  renderQR('profileQRWrap',data,200);
}
function loginUI(){
  const p=S.profile;detachListeners();
  if(p&&p.role!=='passenger'&&p.role!=='receiver'){loader('',false);try{signOut(auth);}catch(e){}show('screenSplash');notify('⚠️','Compte non disponible','Seuls les comptes client et receveur sont disponibles.');return;}
  if(p&&p.role==='passenger'&&p.lang)setAppLang(p.lang,false);
    if(p.status==='pending'){
    const icons={receiver:'🎫'};
    const titles={receiver:'Inscription en attente'};
    const bodies={receiver:'Dakar Dem Dikk va valider votre compte receveur.'};
    document.getElementById('pendingIcon').textContent=icons[p.role]||'⏳';
    document.getElementById('pendingTitle').textContent=titles[p.role]||'En attente';
    document.getElementById('pendingBody').textContent=bodies[p.role]||'En attente de validation.';
    if(p.role==='receiver'){document.getElementById('pendingBody').innerHTML=`Votre inscription est en cours de validation par Dakar Dem Dikk.<br><br>Dès qu'elle est validée, cet écran s'ouvre tout seul sur votre espace receveur.`;watchReceiverApproval(S.uid);}
    show('screenPending');loader('',false);return;
  }
  if(p.status==='rejected'){document.getElementById('pendingIcon').textContent='❌';document.getElementById('pendingTitle').textContent='Demande refusée';document.getElementById('pendingBody').textContent='Contactez l\'administrateur.';show('screenPending');loader('',false);return;}
  if(p.status==='suspended'){document.getElementById('pendingIcon').textContent='⚠️';document.getElementById('pendingTitle').textContent='Compte suspendu';document.getElementById('pendingBody').textContent='Contactez l\'administrateur.';show('screenPending');loader('',false);return;}
  if(S.role==='passenger'){
    document.getElementById('passGreet').textContent=p.name.split(' ')[0];
    document.getElementById('passWalletId').textContent=p.walletId;
    document.getElementById('profileName').textContent=p.name;
    document.getElementById('profileEmail').textContent=p.email;
    refreshPassWalletQR();
    updateBalanceUI();clearFriend();
    unsubBalance=onSnapshot(doc(db,'users',S.uid),snap=>{if(snap.exists()){S.profile.balance=snap.data().balance||0;updateBalanceUI();refreshPassWalletQR();}});
    attachPassNotifListener();
    loadPassHomeTx();loadPassTickets();show('screenPassenger');loadAiVoices();notify('✅','Bienvenue !',p.name);
    // Restaure le dernier ticket actif depuis le cache (utile hors-ligne)
    const _cachedActive=getCachedActiveTicket();if(_cachedActive)showDescendBtn(_cachedActive);
  }else if(S.role==='receiver'&&p.status==='approved'){
    document.getElementById('recvGreet').textContent=p.name;
    document.getElementById('recvInfoLine').textContent=`${p.gie||'Dakar Dem Dikk'} = ${p.vehicle||'—'} = Ligne:${p.ligne||'—'} · ${p.trajet||''} · Dépôt:${p.zone||'—'}`;
    const verserBtn=document.getElementById('recvVerserBtn');
    if(verserBtn){
      verserBtn.disabled=false;
      verserBtn.style.opacity='1';
      verserBtn.style.cursor='pointer';
      verserBtn.title='';
      verserBtn.innerHTML='<span style="font-size:20px;">📤</span> Verser à Dakar Dem Dikk';
    }
    renderMerchantQR('recvBusQRWrap',p,160);
    renderRecvAssignment(p);
    getAdminUid();
    refreshRecvStats();loadTrajets();loadRecvTickets();
    attachPendingListener();attachNotifListener();
    recvBusSelection=new Set(p.linkedOwnerUids||[]);
    unsubRecvBalance=onSnapshot(doc(db,'users',S.uid),snap=>{if(snap.exists()){S.profile.balance=snap.data().balance||0;S.profile.cashDue=snap.data().cashDue||0;S.profile.cashPending=snap.data().cashPending||0;const el=document.getElementById('recvBalance');if(el)el.textContent=fmt(S.profile.balance);renderCashBox();}});
    show('screenReceiver');notify('✅','Connecté',p.name);
    // Le GPS démarre tout seul à l'ouverture (sans toucher le bouton) ; si déjà actif, on ne fait rien
    setTimeout(()=>{try{if(recvGeoWatchId==null&&typeof window.recvToggleGeo==='function')window.recvToggleGeo();}catch(e){console.warn('[auto gps]',e);}},1200);
  }else if(S.role==='directeur'&&p.status==='approved'){
    document.getElementById('dirGreet').textContent=p.name;
    document.getElementById('dirOrgName').textContent=p.org||'—';
    document.getElementById('dirWalletId').textContent=p.walletId||'—';
    show('screenDirecteur');
    loadDirFullDashboard();
    notify('✅','Bienvenue Directeur',p.name);
  }else if((S.role==='chauffeur'||S.role==='owner')&&p.status==='approved'){
    document.getElementById('chGreet').textContent=p.name;
    document.getElementById('chWalletId').textContent=p.walletId||'—';
    show('screenChauffeur');
    initChauffeurDashboard();
    chSentinelRun();
    const wb=document.getElementById('chOwnerWalletBox');
    if(wb){wb.style.display='block';}
    if(unsubChOwnerBalance){try{unsubChOwnerBalance();}catch(e){}unsubChOwnerBalance=null;}
    try{unsubChOwnerBalance=onSnapshot(doc(db,'users',S.uid),snap=>{if(snap.exists()){const b=snap.data().balance||0;S.profile.balance=b;const el=document.getElementById('chOwnerBalance');if(el)el.textContent=fmt(b);}});}catch(e){}
    notify('✅',S.role==='owner'?'Bienvenue Propriétaire':'Bienvenue Chauffeur',p.name);
  }else{
    console.warn('[loginUI] combinaison rôle/statut non gérée',S.role,p.status);
    notify('⚠️','Connexion impossible',`Rôle « ${S.role||'?'} » · statut « ${p.status||'?'} ». Contactez l'administrateur.`);
    show('screenSplash');
  }
  loader('',false);
}

async function renderRecvAssignment(p){
  const box=document.getElementById('recvAssignCard'),body=document.getElementById('recvAssignBody');
  if(!box||!body)return;
  if(!(p.gie||p.vehicle||p.ligne)){box.style.display='none';return;}
  const row=(ic,l,v)=>`<div style="display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px solid #ffffff0d;font-size:13px;"><span style="color:#888;white-space:nowrap;">${ic} ${l}</span><span style="font-weight:800;color:#e2e8f0;text-align:right;">${_escH(v||'—')}</span></div>`;
  const draw=(ownerName,ownerPhone)=>{
    body.innerHTML=row('🏢','Société',p.gie||'Dakar Dem Dikk')+row('🚌','Bus',p.vehicle)+row('🔢','Ligne',p.ligne)+row('🛣️','Trajet',p.trajet)+row('🗺️','Dépôt',p.zone);
    box.style.display='block';
  };
  draw(p.approvedOwnerName||'',p.approvedOwnerPhone||'');
  const ouid=p.approvedOwnerUid||(p.approvedOwnerUids||[])[0]||'';
  if(!p.approvedOwnerName&&ouid){try{const sn=await getDoc(doc(db,'users',ouid));if(sn.exists()){const o=sn.data();draw(o.name||'',o.phone||'');}}catch(e){}}
}
async function loadRecvDirecteurInfo(){
  const p=S.profile;if(!p.directeurUid)return;
  try{const snap=await getDoc(doc(db,'users',p.directeurUid));if(snap.exists()){const d=snap.data();document.getElementById('recvDirecteurName').textContent=d.name||'—';document.getElementById('recvDirecteurOrg').textContent=d.org||'—';document.getElementById('recvDirecteurInfo').style.display='block';}}catch(e){}
}

/* ═══════════════════ SUIVI D'UN BUS PAR NUMÉRO (PASSAGER) ═══════════════════ */
window.openTrackBus=()=>{
  resetTrackBus();
  openModal('modalTrackBus');
  startAllMap();
};
function _haversineKm(lat1,lng1,lat2,lng2){const R=6371;const toRad=v=>v*Math.PI/180;const dLat=toRad(lat2-lat1);const dLng=toRad(lng2-lng1);const a=Math.sin(dLat/2)**2+Math.cos(toRad(lat1))*Math.cos(toRad(lat2))*Math.sin(dLng/2)**2;return 2*R*Math.asin(Math.sqrt(a));}
function _fmtDist(km){if(km==null||isNaN(km))return '';if(km<1)return `${Math.round(km*1000)} m`;return `${km.toFixed(km<10?1:0)} km`;}
function _getPassengerPos(){return new Promise(resolve=>{if(!navigator.geolocation)return resolve(null);navigator.geolocation.getCurrentPosition(p=>resolve({lat:p.coords.latitude,lng:p.coords.longitude}),()=>resolve(null),{enableHighAccuracy:false,maximumAge:60000,timeout:8000});});}
async function loadActiveTrackedBuses(){
  const cont=document.getElementById('trackBusActiveList');
  if(!cont)return;
  cont.innerHTML='<div style="text-align:center;color:#555;padding:16px;font-size:12px;">Chargement…</div>';
  try{
    const [snap,myPos]=await Promise.all([getDocs(collection(db,'bus_locations')),_getPassengerPos()]);
    const now=Date.now();
    let buses=snap.docs.map(d=>{const data=d.data();const t=data.updatedAt?.toDate?.()?.getTime()||0;return{id:d.id,...data,t,live:t&&(now-t)<10*60*1000};});
    await Promise.all(buses.filter(b=>!b.vehicle).map(async b=>{try{const u=await getDoc(doc(db,'users',b.id));if(u.exists())b.vehicle=u.data().vehicle||'';}catch(e){}}));
    buses=buses.filter(b=>b.vehicle);
    if(!buses.length){cont.innerHTML='<div style="text-align:center;color:#555;padding:16px;font-size:12px;background:#ffffff08;border-radius:12px;">Aucun bus pour le moment.</div>';return;}
    buses.forEach(b=>{b.distKm=(myPos&&b.live&&b.lat!=null&&b.lng!=null)?_haversineKm(myPos.lat,myPos.lng,b.lat,b.lng):null;});
    buses.sort((a,b)=>((b.live?1:0)-(a.live?1:0))||((a.distKm??1e9)-(b.distKm??1e9))||(b.t-a.t));
    cont.innerHTML=buses.map(b=>{
      const badge=b.live?(b.distKm!=null?`<div style="background:#0ea5e922;color:#7dd3fc;font-weight:900;font-size:11px;padding:4px 8px;border-radius:8px;font-family:'JetBrains Mono',monospace;">${_fmtDist(b.distKm)}</div>`:'<div style="width:10px;height:10px;border-radius:50%;background:#34d399;"></div>'):'<div style="color:#666;font-size:10px;font-weight:700;">hors ligne</div>';
      return`<div onclick="selectTrackedBus('${_esc(b.id)}','${_esc(String(b.vehicle).replace(/'/g,''))}','${_esc(String(b.ligne||'').replace(/'/g,''))}')" style="display:flex;align-items:center;gap:12px;background:#0ea5e912;border:1.5px solid #0ea5e944;border-radius:14px;padding:12px 14px;margin-bottom:10px;cursor:pointer;${b.live?'':'opacity:.6;'}">
        <div style="width:40px;height:40px;border-radius:20px;background:#0ea5e922;display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0;">🚌</div>
        <div style="flex:1;min-width:0;font-weight:900;font-size:16px;font-family:'JetBrains Mono',monospace;color:#e2e8f0;">${_esc(b.vehicle)}</div>
        ${badge}
      </div>`;}).join('');
  }catch(e){console.error('[loadActiveTrackedBuses]',e);cont.innerHTML='<div style="text-align:center;color:#DF0024;padding:16px;font-size:12px;">Erreur de chargement.</div>';}
}
window.selectTrackedBus=(chauffeurUid,vehicle,ligne)=>{
  stopAllMap();
  document.getElementById('trackBusVehicle').textContent=`${vehicle||'—'} · Ligne ${ligne||'—'}`;
  document.getElementById('trackBusMeta').textContent='Chargement des détails…';
  document.getElementById('trackBusStep1').style.display='none';
  document.getElementById('trackBusStep2').style.display='block';
  getDoc(doc(db,'users',chauffeurUid)).then(snap=>{
    if(snap.exists()){const u=snap.data();document.getElementById('trackBusMeta').textContent=`${u.gie||'—'} · Dépôt ${u.zone||'—'} · Receveur: ${u.name||'—'}`;}
  }).catch(()=>{});
  setTimeout(()=>{
    const el=document.getElementById('trackBusMap');if(!el||typeof L==='undefined')return;
    if(!trackMap){trackMap=L.map(el,{zoomControl:true,attributionControl:false}).setView([14.6928,-17.4467],12);L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19}).addTo(trackMap);}
    else{trackMap.invalidateSize();}
    attachTrackBusLocationListener(chauffeurUid,vehicle||'Bus');
  },150);
};
window.closeTrackBus=()=>{closeModal('modalTrackBus');resetTrackBus();};
window.resetTrackBus=function(){
  if(unsubTrackLoc){unsubTrackLoc();unsubTrackLoc=null;}
  trackMapMarker=null;window._trackMyPos=null;stopAllMap();
  const s1=document.getElementById('trackBusStep1'),s2=document.getElementById('trackBusStep2');
  if(s1)s1.style.display='block';
  if(s2)s2.style.display='none';
  const inp=document.getElementById('trackBusInput');if(inp)inp.value='';
};
window.doTrackBus=async()=>{
  const raw=(document.getElementById('trackBusInput')?.value||'').trim().toUpperCase();
  if(!raw){notify('⚠️','Numéro','Entrez le numéro d\'immatriculation du bus.');return;}
  loader('Recherche du bus…');
  try{
    let target=null;
    try{
      const chSnap=await getDocs(query(collection(db,'users'),where('role','==','chauffeur'),where('vehicle','==',raw)));
      if(!chSnap.empty)target={id:chSnap.docs[0].id,...chSnap.docs[0].data()};
    }catch(e){console.warn('[track chauffeur query]',e);}
    if(!target){
      try{
        const rSnap=await getDocs(query(collection(db,'users'),where('role','==','receiver'),where('vehicle','==',raw)));
        if(!rSnap.empty){
          const recv={id:rSnap.docs[0].id,...rSnap.docs[0].data()};
          if(recv.chauffeurUid){const cSnap=await getDoc(doc(db,'users',recv.chauffeurUid));if(cSnap.exists())target={id:recv.chauffeurUid,...cSnap.data()};}
          else{target=recv;}
        }
      }catch(e){console.warn('[track receiver query]',e);}
    }
    loader('',false);
    if(!target){notify('❌','Bus introuvable','Aucun bus avec cette immatriculation.');return;}
    document.getElementById('trackBusVehicle').textContent=`${target.vehicle||raw} · Ligne ${target.ligne||'—'}`;
    document.getElementById('trackBusMeta').textContent=`${target.gie||'—'} · Dépôt ${target.zone||'—'} · Receveur: ${target.name||'—'}`;
    document.getElementById('trackBusStep1').style.display='none';
    document.getElementById('trackBusStep2').style.display='block';
    setTimeout(()=>{
      const el=document.getElementById('trackBusMap');if(!el||typeof L==='undefined')return;
      if(!trackMap){trackMap=L.map(el,{zoomControl:true,attributionControl:false}).setView([14.6928,-17.4467],12);L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19}).addTo(trackMap);}
      else{trackMap.invalidateSize();}
      attachTrackBusLocationListener(target.id,target.vehicle||raw);
    },150);
  }catch(e){loader('',false);notify('❌','Erreur',e.message);}
};
function attachTrackBusLocationListener(chauffeurUid,vehicleLabel){
  if(unsubTrackLoc)unsubTrackLoc();
  unsubTrackLoc=onSnapshot(doc(db,'bus_locations',chauffeurUid),snap=>{
    const info=document.getElementById('trackBusInfo');
    if(!snap.exists()){if(info)info.textContent='📡 Ce bus n\'a pas encore activé le partage GPS.';return;}
    const d=snap.data();const t=d.updatedAt?.toDate?.()?.toLocaleTimeString('fr-FR')||'—';
    const _dMe=(window._trackMyPos&&d.lat!=null&&d.lng!=null)?` · à ${_fmtDist(_haversineKm(window._trackMyPos.lat,window._trackMyPos.lng,d.lat,d.lng))} de vous`:'';
    if(info)info.textContent=`🛰️ Position mise à jour à ${t} · précision ±${Math.round(d.accuracy||0)}m${_dMe}`;
    if(trackMap){
      const ll=[d.lat,d.lng];
      if(!trackMapMarker){trackMapMarker=L.marker(ll).addTo(trackMap).bindPopup(`🚌 ${vehicleLabel}`).openPopup();}
      else{trackMapMarker.setLatLng(ll);}
      trackMap.setView(ll,15);
    }
  },err=>{
    console.error('[attachTrackBusLocationListener]',err);
    const info=document.getElementById('trackBusInfo');
    if(info)info.textContent='⚠️ Impossible de lire la position (permissions Firestore ?).';
    notify('❌','Erreur GPS','Lecture refusée: '+(err.message||err.code||'permission'));
  });
}

/* ═══════════════════ MARCHANDISES / COLIS EN BUS ═══════════════════ */
const _esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const _normPhone=p=>{let d=String(p||'').replace(/\D/g,'');if(d.startsWith('221')&&d.length>9)d=d.slice(3);return d.slice(-9);};
const _colisCode=()=>{const a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let c='';for(let i=0;i<6;i++)c+=a[Math.floor(Math.random()*a.length)];return c;};
window._colisMap={};
window.openColis=()=>{openModal('modalColis');loadColisList();};
window.setColisTab=()=>{};
async function _findBusByPlate(raw){
  const variants=[...new Set([raw,raw.replace(/[\s-]/g,'')])];
  for(const v of variants){
    for(const role of ['chauffeur','receiver']){
      try{
        const sn=await getDocs(query(collection(db,'users'),where('role','==',role),where('vehicle','==',v)));
        if(!sn.empty){
          const u={id:sn.docs[0].id,...sn.docs[0].data()};
          if(role==='receiver'&&u.chauffeurUid){const c=await getDoc(doc(db,'users',u.chauffeurUid));if(c.exists())return{id:c.id,...c.data()};}
          return u;
        }
      }catch(e){console.warn('[findBus]',role,e);}
    }
  }
  return null;
}
window.submitColis=async()=>{
  const plate=(document.getElementById('colisPlate')?.value||'').trim().toUpperCase();
  const phoneRaw=(document.getElementById('colisPhone')?.value||'').trim();
  const desc=(document.getElementById('colisDesc')?.value||'').trim();
  if(!plate){notify('⚠️','Immatriculation','Entrez l\'immatriculation du bus.');return;}
  const phone=_normPhone(phoneRaw);
  if(phone.length<9){notify('⚠️','Numéro client','Entrez un numéro valide (9 chiffres).');return;}
  loader('Recherche du bus…');
  try{
    const bus=await _findBusByPlate(plate);
    if(!bus){loader('',false);notify('❌','Bus introuvable','Aucun bus enregistré avec cette immatriculation.');return;}
    await addDoc(collection(db,'shipments'),{senderUid:S.uid,senderName:S.profile?.name||'',senderPhone:S.profile?.phone||'',clientPhone:phone,clientPhoneRaw:phoneRaw,plate:bus.vehicle||plate,busUid:bus.id,ligne:bus.ligne||'',gie:bus.gie||'',description:desc,status:'en_route',createdAt:serverTimestamp()});
    loader('',false);
    const wa=_colisWaLink({senderName:S.profile?.name||'',plate:bus.vehicle||plate,description:desc,clientPhone:phone});
    document.getElementById('colisSendResult').innerHTML=`<div style="background:#34d39915;border:1.5px solid #34d39966;border-radius:16px;padding:16px;text-align:center;">
      <div style="font-size:28px;">✅</div>
      <div style="font-weight:900;font-size:15px;margin:4px 0 12px;">Marchandise enregistrée</div>
      <a href="${wa}" target="_blank" rel="noopener" class="btn btn-full" style="background:#25D366;color:#fff;text-decoration:none;">💬 Prévenir le client sur WhatsApp</a>
    </div>`;
    ['colisPlate','colisPhone','colisDesc'].forEach(id=>{const e=document.getElementById(id);if(e)e.value='';});
    notify('📦','Marchandise enregistrée','Le client peut maintenant suivre le bus.');loadColisList();
  }catch(e){loader('',false);console.error('[submitColis]',e);notify('❌','Erreur',e.message||'Enregistrement impossible.');}
};
function _colisWaLink(c){
  const msg=`📦 TataPay : ${c.senderName||'Un expéditeur'} a mis une marchandise pour vous dans le bus ${c.plate}${c.description?' ('+c.description+')':''}. Ouvrez TataPay > Marchandises pour suivre le bus en direct : ${location.origin}`;
  return `https://wa.me/221${c.clientPhone}?text=${encodeURIComponent(msg)}`;
}
function _colisCard(c,mode){
  window._colisMap[c.id]=c;
  const done=c.status==='recue';
  const when=c.createdAt?.toDate?.()?.toLocaleString('fr-FR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})||'';
  const who=mode==='sent'?`Pour : ${_esc(c.clientPhoneRaw||c.clientPhone)}`:`De : ${_esc(c.senderName||'—')}${c.senderPhone?' · '+_esc(c.senderPhone):''}`;
  const badge=done?'<span style="background:#34d39922;color:#34d399;border-radius:8px;padding:3px 8px;font-size:10px;font-weight:800;">✅ Reçue par le client</span>':'<span style="background:#f59e0b22;color:#fcd34d;border-radius:8px;padding:3px 8px;font-size:10px;font-weight:800;">🚌 En route</span>';
  return `<div style="background:#ffffff08;border:1.5px solid #f59e0b44;border-radius:16px;padding:14px;margin-bottom:10px;">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
      <div style="font-weight:900;font-size:14px;">🚌 ${_esc(c.plate)}${c.ligne?' · Ligne '+_esc(c.ligne):''}</div>${badge}
    </div>
    ${c.description?`<div style="font-size:13px;color:#e2e8f0;margin-bottom:4px;">📦 ${_esc(c.description)}</div>`:''}
    <div style="font-size:11px;color:#888;">${who}${when?' · '+when:''}</div>
    ${done?'':(mode==='sent'?`<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;">
      <button class="btn" style="background:linear-gradient(135deg,#0ea5e9,#0369a1);color:#fff;padding:10px;font-size:12px;" onclick="trackColis('${_esc(c.id)}')">📍 Suivre le bus</button>
      <a href="${_colisWaLink(c)}" target="_blank" rel="noopener" class="btn" style="background:#25D366;color:#fff;padding:10px;font-size:12px;text-decoration:none;">💬 Prévenir le client</a>
    </div>`:`<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;">
      <button class="btn" style="background:linear-gradient(135deg,#0ea5e9,#0369a1);color:#fff;padding:10px;font-size:12px;" onclick="trackColis('${_esc(c.id)}')">📍 Suivre le bus</button>
      <button class="btn" style="background:linear-gradient(135deg,#059669,#065f46);color:#fff;padding:10px;font-size:12px;" onclick="colisMarkReceived('${_esc(c.id)}')">✅ Reçu</button>
    </div>`)}
  </div>`;
}
async function loadColisList(){
  const wrap=document.getElementById('colisListWrap'),cont=document.getElementById('colisList');
  if(!cont)return;
  try{
    const me=_normPhone(S.profile?.phone);
    const jobs=[getDocs(query(collection(db,'shipments'),where('senderUid','==',S.uid)))];
    if(me.length===9)jobs.push(getDocs(query(collection(db,'shipments'),where('clientPhone','==',me))));
    const res=await Promise.allSettled(jobs);
    const map={};
    res.forEach(r=>{if(r.status==='fulfilled')r.value.docs.forEach(d=>{map[d.id]={id:d.id,...d.data()};});else console.warn('[loadColisList]',r.reason);});
    const recent=c=>{const t=c.receivedAt?.toMillis?.()||0;return c.senderUid===S.uid&&(Date.now()-t)<3*24*3600*1000;};
    const list=Object.values(map).filter(c=>c.status!=='recue'||recent(c)).sort((a,b)=>(b.createdAt?.toMillis?.()||0)-(a.createdAt?.toMillis?.()||0));
    if(!list.length){wrap.style.display='none';return;}
    wrap.style.display='block';
    cont.innerHTML=list.map(c=>_colisCard(c,c.senderUid===S.uid?'sent':'recv')).join('');
  }catch(e){console.error('[loadColisList]',e);}
}
window.trackColis=(id)=>{
  const c=window._colisMap[id];if(!c)return;
  closeModal('modalColis');
  openModal('modalTrackBus');
  resetTrackBus();
  selectTrackedBus(c.busUid,c.plate,c.ligne);
  _getPassengerPos().then(p=>{window._trackMyPos=p;});
};
window.colisMarkReceived=async(id)=>{
  if(!confirm('Le bus est arrivé et la marchandise est bien reçue ?'))return;
  try{
    const c=window._colisMap[id]||{};
    await updateDoc(doc(db,'shipments',id),{status:'recue',receivedAt:serverTimestamp()});
    if(c.senderUid){
      try{await addDoc(collection(db,'notifications'),{toUid:c.senderUid,type:'colis_recu',shipmentId:id,plate:c.plate||'',description:c.description||'',clientName:S.profile?.name||'',clientPhone:c.clientPhone||'',read:false,ts:serverTimestamp()});}
      catch(e){console.warn('[colis notif]',e);}
    }
    notify('✅','Marchandise reçue','L\'expéditeur a été prévenu.');
    loadColisList();
  }catch(e){notify('❌','Erreur',e.message||'Mise à jour impossible.');}
};

/* ═══════════════════ CARTE LIVE : TOUS LES BUS + TEMPS D'ARRIVÉE ═══════════════════ */
let allFilter=null,allRoutes=null,allWant='';
const _pl=v=>String(v||'').toUpperCase().replace(/[\s-]/g,'');
let allMap=null,allMeMarker=null,allMarkers={},unsubAllBuses=null,allFitted=false,allMyPos=null,allLastBuses=[],allRenderId=0;
const _etaCache={};
let allRouteLayer=null,allSelPlate=null;
// Trace sur la carte le chemin que le bus va suivre jusqu'au passager (le bus choisi, ou le plus proche par défaut)
function drawBusRoute(e,b,me){
  try{
    if(allRouteLayer&&allMap){allMap.removeLayer(allRouteLayer);allRouteLayer=null;}
    if(!allMap||!e||!b||!me)return;
    const real=e.geo&&e.geo.length>1,pts=real?e.geo:[[b.lat,b.lng],[me.lat,me.lng]];
    allRouteLayer=L.polyline(pts,{color:'#2563eb',weight:real?6:4,opacity:.85,dashArray:real?null:'8 8'}).addTo(allMap);
    allRouteLayer.bindTooltip(real?`🚌 ${b.plate} → vous · ${_fmtMin(e.min)}`:`🚌 ${b.plate} → vous (trajet approximatif)`,{sticky:true});
  }catch(err){console.warn('[route]',err);}
}
function stopAllMap(){if(unsubAllBuses){unsubAllBuses();unsubAllBuses=null;}allRenderId++;}
function _fmtMin(m){if(m==null||isNaN(m))return '';if(m<1)return '< 1 min';if(m<60)return `${Math.round(m)} min`;const h=Math.floor(m/60),r=Math.round(m%60);return `${h} h ${String(r).padStart(2,'0')}`;}
// ══ PREDICTOR — IA qui prévoit l'arrivée du bus à partir des trajets enregistrés (bus_traces) ══
// Apprend la vitesse RÉELLE de chaque bus (arrêts compris) selon l'heure et le type de jour, puis l'applique à la distance restante.
// Tant qu'il n'a pas assez de trajets, on garde l'estimation simple ; il s'affine à chaque tour enregistré.
const PRED={MIN_KM:8,FULL_KM:60,VMIN:6,VMAX:40,STILL_KM:0.02,PARK_S:300,TTL:30*60*1000};
const _predCache={};
function predKey(d){const h=d.getHours(),b=(h>=6&&h<9)?'matin':(h>=9&&h<16)?'jour':(h>=16&&h<20)?'soir':'nuit',w=(d.getDay()===0||d.getDay()===6)?'we':'sem';return b+'_'+w;}
// docs : liste de listes de points {a,o,t} (un tableau par jour). Renvoie le modèle appris.
function predLearn(docs){
  const M={all:{km:0,h:0},b:{},days:0};
  docs.forEach(pts=>{
    const p=pts.filter(x=>x&&x.t&&x.a!=null&&x.o!=null).sort((x,y)=>x.t-y.t);if(p.length<3)return;
    const seg=[];
    for(let i=1;i<p.length;i++){
      const dt=(p[i].t-p[i-1].t)/1000;if(dt<5||dt>180)continue;
      const d=_haversineKm(p[i-1].a,p[i-1].o,p[i].a,p[i].o),v=d/dt*3600;if(v>80)continue;
      seg.push({d,dt,t:p[i].t,still:d<PRED.STILL_KM});
    }
    // on retire les longues immobilisations (bus garé, terminus) : elles ne disent rien sur la route
    for(let i=0;i<seg.length;){
      if(!seg[i].still){i++;continue;}
      let j=i,dur=0;while(j<seg.length&&seg[j].still){dur+=seg[j].dt;j++;}
      if(dur>PRED.PARK_S)for(let k=i;k<j;k++)seg[k].skip=true;
      i=j;
    }
    let used=0;
    seg.forEach(g=>{if(g.skip)return;used++;const k=predKey(new Date(g.t));(M.b[k]=M.b[k]||{km:0,h:0});M.b[k].km+=g.d;M.b[k].h+=g.dt/3600;M.all.km+=g.d;M.all.h+=g.dt/3600;});
    if(used>5)M.days++;
  });
  return M;
}
// Combine l'apprentissage et l'estimation simple. Renvoie null si rien n'a encore été appris.
function predPick(M,roadKm,baseMin,when){
  if(!M||!(roadKm>0))return null;
  const k=predKey(when||new Date()),src=(M.b[k]&&M.b[k].km>=PRED.MIN_KM)?M.b[k]:(M.all.km>=PRED.MIN_KM?M.all:null);
  if(!src||!(src.h>0))return null;
  const v=Math.min(PRED.VMAX,Math.max(PRED.VMIN,src.km/src.h)),learned=roadKm/v*60;
  const w=Math.min(1,src.km/PRED.FULL_KM);
  return {min:w*learned+(1-w)*baseMin,conf:w,v,km:src.km,days:M.days,exact:src===M.b[k]};
}
async function predModel(raw){
  const key=_pl(raw);if(!key)return null;
  const c=_predCache[key];if(c&&Date.now()-c.at<PRED.TTL)return c.m;
  let m=null;
  try{
    const snap=await getDocs(query(collection(db,'bus_traces'),where('vehicle','==',raw),limit(40)));
    const docs=snap.docs.map(d=>d.data()).sort((a,b)=>String(b.day).localeCompare(String(a.day))).slice(0,30).map(x=>x.points||[]);
    m=predLearn(docs);
  }catch(e){console.warn('[predictor]',e&&e.code||e);}
  _predCache[key]={at:Date.now(),m};return m;
}
async function predictorAdjust(raw,roadKm,baseMin){
  const m=await predModel(raw);return predPick(m,roadKm,baseMin,new Date());
}
async function _busEta(b,me){
  const c=_etaCache[b.plate];
  if(c&&Date.now()-c.at<45000&&_haversineKm(c.lat,c.lng,b.lat,b.lng)<0.2&&_haversineKm(c.mlat,c.mlng,me.lat,me.lng)<0.2)return c;
  let min=null,km=null,geo=null;
  try{
    const ctl=new AbortController();const to=setTimeout(()=>ctl.abort(),5000);
    const r=await fetch(`https://router.project-osrm.org/route/v1/driving/${b.lng},${b.lat};${me.lng},${me.lat}?overview=full&geometries=geojson`,{signal:ctl.signal});
    clearTimeout(to);
    const j=await r.json();
    if(j.routes&&j.routes[0]){km=j.routes[0].distance/1000;min=(j.routes[0].duration/60)*1.4;const gc=j.routes[0].geometry&&j.routes[0].geometry.coordinates;if(gc&&gc.length>1)geo=gc.map(c=>[c[1],c[0]]);}
  }catch(e){}
  if(min==null){km=_haversineKm(me.lat,me.lng,b.lat,b.lng)*1.4;min=km/18*60;}
  const base=min;let mode='simple',conf=0,days=0;
  try{const p=await predictorAdjust(b.vehicleRaw||b.plate,km,base);if(p){min=p.min;mode='ia';conf=p.conf;days=p.days;}}catch(e){}
  return _etaCache[b.plate]={at:Date.now(),lat:b.lat,lng:b.lng,mlat:me.lat,mlng:me.lng,min,km,base,mode,conf,days,geo};
}
function _busIcon(plate,eta){
  return L.divIcon({className:'',iconSize:[0,0],html:`<div style="transform:translate(-50%,-100%);background:#0369a1;color:#fff;border:2px solid #fff;border-radius:12px;padding:3px 8px;font:800 11px 'JetBrains Mono',monospace;white-space:nowrap;text-align:center;box-shadow:0 2px 8px #0009;">🚌 ${_esc(plate)}${eta?`<br><span style="color:#fde68a;">${_esc(eta)}</span>`:''}</div>`});
}
async function renderAllBuses(){
  if(!allMap)return;
  const buses=allFilter?allLastBuses.filter(b=>allFilter.has(_pl(b.plate))):allLastBuses;
  const rid=++allRenderId;
  const me=allMyPos;
  const sum=document.getElementById('trackAllSummary');
  const etas=await Promise.all(buses.map(b=>me?_busEta(b,me):Promise.resolve(null)));
  if(rid!==allRenderId)return;
  const seen=new Set();
  buses.forEach((b,i)=>{
    const e=etas[i];seen.add(b.plate);
    const label=e?`~${_fmtMin(e.min)}${e.mode==='ia'?' 🤖':''}`:'';
    const ll=[b.lat,b.lng];
    const pop=`<div style="font-family:'Space Grotesk',sans-serif;color:#111;min-width:150px;"><div style="font-weight:900;font-size:14px;">🚌 ${_esc(b.plate)}${b.ligne?' · Ligne '+_esc(b.ligne):''}</div>${e?`<div style="margin:4px 0;font-size:13px;">⏱️ Arrive dans <b>~${_fmtMin(e.min)}</b><br>📏 ${_fmtDist(e.km)} par la route<br><span style=\"font-size:11px;color:#6d28d9;\">${e.mode==='ia'?'🤖 Predictor · appris sur '+e.days+' jour'+(e.days>1?'s':'')+' de trajets (fiabilité '+Math.round(e.conf*100)+' %)':'Estimation simple · Predictor apprend encore'}</span></div>`:'<div style="margin:4px 0;font-size:12px;">Activez votre localisation pour voir le temps d\'arrivée.</div>'}<a href="https://www.google.com/maps/search/?api=1&query=${b.lat},${b.lng}" target="_blank" rel="noopener" style="display:inline-block;margin-top:4px;font-size:12px;font-weight:800;color:#0369a1;">🗺️ Ouvrir dans Google Maps</a></div>`;
    if(!allMarkers[b.plate]){allMarkers[b.plate]=L.marker(ll,{icon:_busIcon(b.plate,label)}).addTo(allMap).bindPopup(pop).on('click',()=>{allSelPlate=b.plate;const bb=allLastBuses.find(x=>x.plate===b.plate)||b;drawBusRoute(_etaCache[b.plate],bb,allMyPos);});}
    else{const m=allMarkers[b.plate];m.setLatLng(ll);m.setIcon(_busIcon(b.plate,label));m.setPopupContent(pop);}
  });
  Object.keys(allMarkers).forEach(k=>{if(!seen.has(k)){allMap.removeLayer(allMarkers[k]);delete allMarkers[k];}});
  if(!buses.length){sum.textContent=allFilter?'😕 Aucun bus de cette destination ne partage sa position pour le moment.':'😕 Aucun bus ne partage sa position pour le moment.';}
  else if(me){
    let bi=-1;etas.forEach((e,i)=>{if(e&&(bi<0||e.min<etas[bi].min))bi=i;});
    sum.innerHTML=bi>=0?`🚌 Le plus proche : <b>${_esc(buses[bi].plate)}</b> · arrive dans <b>~${_fmtMin(etas[bi].min)}</b> (${_fmtDist(etas[bi].km)})${etas[bi].mode==='ia'?' · 🤖 Predictor':''}`:'';
  }else sum.textContent=`🚌 ${buses.length} bus en direct · activez la localisation pour voir le temps d'arrivée.`;
  {
    let ei=allSelPlate?buses.findIndex(b=>b.plate===allSelPlate):-1;
    if(ei<0&&me){etas.forEach((e,i)=>{if(e&&(ei<0||e.min<etas[ei].min))ei=i;});}
    if(ei>=0&&me)drawBusRoute(etas[ei],buses[ei],me);else drawBusRoute(null);
  }
  if(!allFitted&&(buses.length||me)){
    const pts=buses.map(b=>[b.lat,b.lng]);if(me)pts.push([me.lat,me.lng]);
    if(pts.length>1)allMap.fitBounds(pts,{padding:[40,40],maxZoom:15});else allMap.setView(pts[0],14);
    allFitted=true;
  }
  renderTrackResults();
}

function renderTrackResults(){
  const box=document.getElementById('trackDestResults');
  if(!box||!allRoutes)return;
  box.style.display='block';
  const head=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><div style="font-size:12px;color:#a78bfa;font-weight:700;">${allRoutes.length} trajet${allRoutes.length>1?'s':''} pour « ${_esc(allWant)} »</div><button onclick="clearTrackSearch()" style="background:#ffffff12;border:none;border-radius:8px;padding:4px 10px;cursor:pointer;color:#aaa;font-size:11px;font-weight:700;">✕ Effacer</button></div>`;
  if(!allRoutes.length){box.innerHTML=head+`<div style="text-align:center;color:#888;padding:16px;font-size:12px;background:#ffffff08;border-radius:12px;">😕 Aucun bus n'a enregistré de trajet vers « ${_esc(allWant)} ».<br>Essayez un autre nom (quartier, arrêt connu).</div>`;return;}
  box.innerHTML=head+allRoutes.map(r=>{
    const plate=_pl(r.recv.vehicle);
    const bus=allLastBuses.find(b=>_pl(b.plate)===plate);
    const eta=_etaCache[bus?bus.plate:''];
    const badge=bus?`<span style="background:#34d39922;color:#34d399;border-radius:8px;padding:3px 8px;font-size:10px;font-weight:800;">🟢 ${eta?'~'+_fmtMin(eta.min):'en direct'}</span>`:'<span style="background:#ffffff10;color:#888;border-radius:8px;padding:3px 8px;font-size:10px;font-weight:700;">⚪ position non partagée</span>';
    return `<div ${bus?`onclick="focusTrackBus('${_esc(plate)}')"`:''} style="background:#ffffff08;border:1.5px solid ${r.sim?'#FF6B0066':'#7c3aed66'};border-radius:14px;padding:10px 12px;margin-bottom:8px;${bus?'cursor:pointer;':'opacity:.7;'}">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
        <div style="min-width:0;"><div style="font-weight:900;font-size:13px;">🚌 Ligne ${_esc(r.recv.ligne||'—')} · ${_esc(r.recv.vehicle||'—')}</div>
        <div style="font-family:'JetBrains Mono',monospace;font-size:11px;font-weight:700;margin-top:2px;">${_esc(r.from||'—')} → ${_esc(r.to)}${r.sim?' <span style="color:#FF6B00;">(proche)</span>':''}</div></div>
        <div style="font-weight:900;font-size:16px;color:var(--y);white-space:nowrap;">${_esc(r.price)} F</div>
      </div>
      <div style="margin-top:6px;">${badge}</div>
    </div>`;}).join('');
}
window.doTrackSearch=async()=>{
  const want=(document.getElementById('trackDestInput')?.value||'').trim();
  if(!want){clearTrackSearch();return;}
  const box=document.getElementById('trackDestResults');
  box.style.display='block';
  box.innerHTML='<div style="text-align:center;color:#888;padding:16px;font-size:12px;">Recherche des bus…</div>';
  try{
    const routes=await aiFindRoutes(want);
    allWant=want;
    allRoutes=routes.slice().sort((a,b)=>((a.sim?1:0)-(b.sim?1:0))||((a.price||0)-(b.price||0)));
    allFilter=new Set(allRoutes.map(r=>_pl(r.recv.vehicle)).filter(Boolean));
    allFitted=false;
    await renderAllBuses();
  }catch(e){console.error('[doTrackSearch]',e);box.innerHTML='<div style="text-align:center;color:#DF0024;padding:16px;font-size:12px;">Erreur de recherche. Réessayez.</div>';}
};
window.clearTrackSearch=()=>{
  allFilter=null;allRoutes=null;allFitted=false;
  const i=document.getElementById('trackDestInput');if(i)i.value='';
  const r=document.getElementById('trackDestResults');if(r){r.style.display='none';r.innerHTML='';}
  renderAllBuses();
};
window.focusTrackBus=(plate)=>{
  const bus=allLastBuses.find(b=>_pl(b.plate)===plate);
  const m=bus&&allMarkers[bus.plate];
  if(m&&allMap){allSelPlate=bus.plate;drawBusRoute(_etaCache[bus.plate],bus,allMyPos);allMap.setView(m.getLatLng(),15);m.openPopup();}
};

window.startAllMap=()=>{
  stopAllMap();
  allFilter=null;allRoutes=null;
  {const i=document.getElementById('trackDestInput');if(i)i.value='';const r=document.getElementById('trackDestResults');if(r){r.style.display='none';r.innerHTML='';}}
  const sum=document.getElementById('trackAllSummary');if(sum)sum.textContent='📡 Recherche des bus…';
  setTimeout(()=>{
    const el=document.getElementById('trackAllMap');if(!el||typeof L==='undefined')return;
    if(!allMap){allMap=L.map(el,{zoomControl:true,attributionControl:false}).setView([14.6928,-17.4467],12);L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19}).addTo(allMap);}
    else{allMap.invalidateSize();}
    Object.values(allMarkers).forEach(m=>allMap.removeLayer(m));allMarkers={};allFitted=false;allLastBuses=[];if(allRouteLayer){allMap.removeLayer(allRouteLayer);allRouteLayer=null;}allSelPlate=null;
    if(navigator.geolocation){
      navigator.geolocation.getCurrentPosition(pos=>{
        allMyPos={lat:pos.coords.latitude,lng:pos.coords.longitude};
        if(allMeMarker)allMeMarker.setLatLng([allMyPos.lat,allMyPos.lng]);
        else allMeMarker=L.circleMarker([allMyPos.lat,allMyPos.lng],{radius:9,color:'#fff',weight:3,fillColor:'#2563eb',fillOpacity:1}).addTo(allMap).bindPopup('📍 Vous êtes ici');
        renderAllBuses();
      },()=>{allMyPos=null;renderAllBuses();},{enableHighAccuracy:true,maximumAge:30000,timeout:10000});
    }
    unsubAllBuses=onSnapshot(collection(db,'bus_locations'),snap=>{
      const now=Date.now(),byPlate={};
      snap.docs.forEach(d=>{
        const x=d.data(),t=x.updatedAt?.toDate?.()?.getTime()||0;
        if(!t||(now-t)>=10*60*1000||x.lat==null||x.lng==null||!x.vehicle)return;
        const plate=String(x.vehicle).toUpperCase();
        if(!byPlate[plate]||t>byPlate[plate].t)byPlate[plate]={id:d.id,plate,vehicleRaw:String(x.vehicle),lat:x.lat,lng:x.lng,ligne:x.ligne||'',t};
      });
      allLastBuses=Object.values(byPlate);
      renderAllBuses();
    },err=>{console.error('[allBuses]',err);const sm=document.getElementById('trackAllSummary');if(sm)sm.textContent='⚠️ Impossible de lire la position des bus.';});
  },200);
};

async function loadRecvAvailableBus(){
  const cont=document.getElementById('recvAvailableBusList');
  if(!cont)return;
  cont.innerHTML=`<div style="text-align:center;padding:40px 20px;"><div class="spinner" style="margin:0 auto 14px;"></div><div style="color:#555;font-size:13px;">Chargement…</div></div>`;
  try{
    let owners=[];
    try{
      const snap=await getDocs(query(collection(db,'users'),where('role','==','owner')));
      owners=snap.docs.map(d=>({id:d.id,...d.data()}));
    }catch(err1){
      console.warn('[loadRecvAvailableBus] fallback full scan:',err1);
      const snapAll=await getDocs(collection(db,'users'));
      owners=snapAll.docs.map(d=>({id:d.id,...d.data()})).filter(u=>u.role==='owner');
    }
    allAvailableOwners=owners.filter(o=>!o.status||o.status==='approved');

    try{
      const mySnap=await getDoc(doc(db,'users',S.uid));
      if(mySnap.exists()){recvBusSelection=new Set(mySnap.data().linkedOwnerUids||[]);}
    }catch(err2){console.warn('[loadRecvAvailableBus] my profile:',err2);}

    renderRecvBusList();
    renderMyBusSection();
  }catch(e){
    console.error('[loadRecvAvailableBus]',e);
    cont.innerHTML=`<div style="padding:30px 20px;text-align:center;">
      <div style="font-size:42px;margin-bottom:10px;">⚠️</div>
      <div style="color:#DF0024;font-weight:800;margin-bottom:6px;">Impossible de charger les propriétaires</div>
      <div style="color:#888;font-size:12px;margin-bottom:14px;">${(e&&e.message)||'Erreur inconnue'}</div>
      <button onclick="loadRecvAvailableBus()" style="background:#009A44;border:none;border-radius:12px;padding:10px 18px;color:#fff;font-weight:800;font-family:'Space Grotesk',sans-serif;cursor:pointer;">🔄 Réessayer</button>
    </div>`;
  }
}

function renderRecvBusList(){
  const cont=document.getElementById('recvAvailableBusList');
  const q=(document.getElementById('recvBusSearch')?.value||'').toLowerCase();
  let filtered=allAvailableOwners;

  if(recvBusFilter==='gieDir'){
    filtered=filtered.filter(o=>o.approvedByDir===S.profile.directeurUid);
  }else if(recvBusFilter==='autres'){
    filtered=filtered.filter(o=>o.approvedByDir!==S.profile.directeurUid);
  }

  if(q){filtered=filtered.filter(o=>(o.name+o.company+o.email).toLowerCase().includes(q));}

  if(!filtered.length){
    cont.innerHTML=`<div style="text-align:center;padding:40px 20px;"><div style="font-size:48px;opacity:.3;margin-bottom:12px;">🚌</div><div style="color:#555;font-size:13px;line-height:1.7;">${allAvailableOwners.length?'Aucun résultat pour ce filtre.':'Aucun propriétaire approuvé disponible pour l\'instant.'}</div></div>`;
    return;
  }

  filtered.sort((a,b)=>{
    const aDir=a.approvedByDir===S.profile.directeurUid?0:1;
    const bDir=b.approvedByDir===S.profile.directeurUid?0:1;
    const aSel=recvBusSelection.has(a.id)?0:1;
    const bSel=recvBusSelection.has(b.id)?0:1;
    return (aDir+aSel)-(bDir+bSel);
  });

  cont.innerHTML=filtered.map(owner=>{
    const sel=recvBusSelection.has(owner.id);
    const isMyDir=owner.approvedByDir===S.profile.directeurUid;
    const initials=(owner.name||'??').split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
    return`<div class="bus-owner-card${sel?' selected':''}" onclick="toggleRecvBusOwner('${owner.id}')" id="boc-${owner.id}">
      <div style="display:flex;align-items:flex-start;gap:12px;">
        <div class="bus-owner-avatar">${sel?'✅':initials}</div>
        <div style="flex:1;min-width:0;">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
            <div style="font-weight:900;font-size:15px;color:#e2e8f0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${_escH(owner.name||'—')}</div>
            ${isMyDir?`<span style="padding:2px 8px;border-radius:6px;font-size:9px;font-weight:800;background:#009A4422;color:#009A44;border:1px solid #009A4444;flex-shrink:0;">⭐ Mon GIE</span>`:''}
          </div>
          <div style="font-size:12px;color:#7c3aed;font-weight:800;margin-bottom:6px;">🏢 ${owner.company||'—'}</div>
          <div style="font-size:11px;color:#888;margin-bottom:6px;">${_escH(owner.email||'—')}</div>
          <div style="display:flex;flex-wrap:wrap;gap:4px;">
            <span style="padding:2px 8px;border-radius:6px;font-size:10px;font-weight:700;background:#ffffff08;color:#aaa;border:1px solid #ffffff12;">📞 ${_escH(owner.phone||'—')}</span>
          </div>
        </div>
        <div class="check-ring${sel?' checked':''}">
          ${sel?`<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>`:''}
        </div>
      </div>
    </div>`;
  }).join('');

  updateRecvBusCounter();
}

function renderMyBusSection(){
  const section=document.getElementById('recvMyBusSection');
  const list=document.getElementById('recvMyBusList');
  const selected=allAvailableOwners.filter(o=>recvBusSelection.has(o.id));
  if(!selected.length){section.style.display='none';return;}
  section.style.display='block';
  list.innerHTML=selected.map(o=>`<div class="my-bus-chip">
    <div style="font-size:20px;">🚌</div>
    <div style="flex:1;">
      <div style="font-weight:800;font-size:13px;color:#009A44;">${_escH(o.name||'—')}</div>
      <div style="font-size:11px;color:#888;">${o.company||'—'}</div>
    </div>
    <button onclick="event.stopPropagation();quickDeselect('${o.id}')" style="background:#DF002420;border:1px solid #DF002444;border-radius:8px;padding:5px 10px;cursor:pointer;color:#DF0024;font-family:'Space Grotesk',sans-serif;font-size:11px;font-weight:700;">Retirer</button>
  </div>`).join('');
}

function updateRecvBusCounter(){
  const count=recvBusSelection.size;
  const el=document.getElementById('recvBusSelectedCount');
  if(el)el.textContent=`${count} sélectionné${count>1?'s':''}`;
  const saveBtn=document.getElementById('recvBusSaveBtn');
  if(saveBtn)saveBtn.style.display=count>0?'block':'none';
}

window.toggleRecvBusOwner=(ownerId)=>{
  if(recvBusSelection.has(ownerId)){
    recvBusSelection.delete(ownerId);
  }else{
    recvBusSelection.add(ownerId);
  }
  const card=document.getElementById('boc-'+ownerId);
  if(card){
    const sel=recvBusSelection.has(ownerId);
    card.className='bus-owner-card'+(sel?' selected':'');
    const ring=card.querySelector('.check-ring');
    if(ring){ring.className='check-ring'+(sel?' checked':'');ring.innerHTML=sel?`<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>`:'';}
    const avatar=card.querySelector('.bus-owner-avatar');
    if(avatar){const owner=allAvailableOwners.find(o=>o.id===ownerId);const initials=(owner?.name||'??').split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();avatar.textContent=sel?'✅':initials;}
  }
  updateRecvBusCounter();
  renderMyBusSection();
};

window.quickDeselect=(ownerId)=>{
  recvBusSelection.delete(ownerId);
  const card=document.getElementById('boc-'+ownerId);
  if(card){
    card.className='bus-owner-card';
    const ring=card.querySelector('.check-ring');
    if(ring){ring.className='check-ring';ring.innerHTML='';}
    const avatar=card.querySelector('.bus-owner-avatar');
    if(avatar){const owner=allAvailableOwners.find(o=>o.id===ownerId);const initials=(owner?.name||'??').split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();avatar.textContent=initials;}
  }
  updateRecvBusCounter();
  renderMyBusSection();
};

window.saveRecvBusSelection=async()=>{
  const uids=Array.from(recvBusSelection);
  if(!uids.length){notify('⚠️','Sélection vide','Sélectionnez au moins un propriétaire.');return;}
  loader('Enregistrement…');
  try{
    await updateDoc(doc(db,'users',S.uid),{linkedOwnerUids:uids});
    S.profile.linkedOwnerUids=uids;
    loader('',false);
    notify('✅','Bus enregistrés',`${uids.length} propriétaire${uids.length>1?'s':''} lié${uids.length>1?'s':''} à votre compte.`);
  }catch(e){loader('',false);notify('❌','Erreur',e.message);}
};

window.filterRecvBus=(filter,btn)=>{
  recvBusFilter=filter;
  document.querySelectorAll('.recv-bus-filter').forEach(b=>{b.style.background='transparent';b.style.color='#555';b.style.borderColor='#ffffff20';});
  btn.style.background='#FF6B0015';btn.style.color='#FF6B00';btn.style.borderColor='#FF6B0044';
  renderRecvBusList();
};

window.searchRecvBus=()=>renderRecvBusList();

window.switchDirTab=(tab)=>{
  document.querySelectorAll('#screenDirecteur .tab-content').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.dir-nav-btn').forEach(b=>b.classList.remove('active'));
  document.getElementById('dirTab-'+tab)?.classList.add('active');
  document.getElementById('dnav-'+tab)?.classList.add('active');
  if(tab==='owners'){loadDirOwners();setTimeout(()=>dirOwnersMap?.invalidateSize(),150);}
  if(tab==='receivers')loadDirReceivers();
};

/* ════════════════════════════════════════════════════════
   DIRECTEUR — AGRÉGATIONS RÉELLES (remplace DIR_PERIODS)
   ════════════════════════════════════════════════════════ */
let dirCurrentPeriod='jour';

function getPeriodBounds(period){
  const now=new Date();
  // Journée métier transport (convention GIE sénégalais) : de 4h à 4h,
  // pas de minuit à minuit. Avant 4h du matin, on est encore rattaché
  // à la "tournée" de la veille (bus interurbains partis tard la veille).
  const biz=new Date(now);
  if(now.getHours()<4)biz.setDate(biz.getDate()-1);
  let start;
  if(period==='jour'){start=new Date(biz.getFullYear(),biz.getMonth(),biz.getDate(),4,0,0);}
  else if(period==='semaine'){start=new Date(biz.getFullYear(),biz.getMonth(),biz.getDate()-6,4,0,0);}
  else if(period==='mois'){start=new Date(biz.getFullYear(),biz.getMonth(),1,4,0,0);}
  else{start=new Date(2000,0,1);}
  return {start,end:now};
}

function buildChartBuckets(period,tickets){
  let labels=[],buckets=[];
  if(period==='jour'){
    labels=['8h','10h','12h','14h','16h','18h','20h'];
    buckets=labels.map(()=>0);
    tickets.forEach(t=>{
      const dt=t.ts?.toDate?.();if(!dt)return;
      const h=dt.getHours();
      const idx=Math.min(Math.max(Math.floor((h-8)/2),0),6);
      buckets[idx]+=t.price||0;
    });
  }else if(period==='semaine'){
    labels=['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'];
    buckets=labels.map(()=>0);
    tickets.forEach(t=>{
      const dt=t.ts?.toDate?.();if(!dt)return;
      const day=(dt.getDay()+6)%7;
      buckets[day]+=t.price||0;
    });
  }else if(period==='mois'){
    labels=['S1','S2','S3','S4'];
    buckets=[0,0,0,0];
    tickets.forEach(t=>{
      const dt=t.ts?.toDate?.();if(!dt)return;
      const week=Math.min(Math.floor((dt.getDate()-1)/7),3);
      buckets[week]+=t.price||0;
    });
  }else{
    const now=new Date();
    labels=[];buckets=[];
    for(let i=5;i>=0;i--){
      const d=new Date(now.getFullYear(),now.getMonth()-i,1);
      labels.push(d.toLocaleDateString('fr-FR',{month:'short'}));
      buckets.push(0);
    }
    tickets.forEach(t=>{
      const dt=t.ts?.toDate?.();if(!dt)return;
      const monthsAgo=(now.getFullYear()-dt.getFullYear())*12+(now.getMonth()-dt.getMonth());
      const idx=5-monthsAgo;
      if(idx>=0&&idx<6)buckets[idx]+=t.price||0;
    });
  }
  return{labels,data:buckets};
}

function chunkArray(arr,size){
  const out=[];
  for(let i=0;i<arr.length;i+=size)out.push(arr.slice(i,i+size));
  return out;
}

async function computeDirPeriodData(period){
  const {start}=getPeriodBounds(period);

  const recvSnap=await getDocs(query(collection(db,'users'),where('role','==','receiver'),where('directeurUid','==',S.uid)));
  const receivers=recvSnap.docs.map(d=>({id:d.id,...d.data()}));
  const receiverUids=receivers.map(r=>r.id);

  if(!receiverUids.length){
    return{enc:0,tix:0,vers:0,net:0,retraits:0,labels:[],data:[]};
  }

  const chunks=chunkArray(receiverUids,30);

  let allTickets=[];
  for(const chunk of chunks){
    try{
      const tkSnap=await getDocs(query(collection(db,'tickets'),where('busUid','in',chunk)));
      allTickets.push(...tkSnap.docs.map(d=>d.data()));
    }catch(e){console.warn('[computeDirPeriodData] tickets chunk error',e);}
  }
  const periodTickets=allTickets.filter(t=>{const dt=t.ts?.toDate?.();return dt&&dt>=start;});
  const enc=periodTickets.reduce((s,t)=>s+(t.price||0),0);
  const tix=periodTickets.length;

  let allVersements=[];
  for(const chunk of chunks){
    try{
      const vSnap=await getDocs(query(collection(db,'versements'),where('receiverUid','in',chunk)));
      allVersements.push(...vSnap.docs.map(d=>d.data()));
    }catch(e){console.warn('[computeDirPeriodData] versements chunk error',e);}
  }
  const periodVersements=allVersements.filter(v=>{const dt=v.ts?.toDate?.();return dt&&dt>=start&&v.status==='confirmed';});
  const vers=periodVersements.reduce((s,v)=>s+(v.amount||0),0);

  let allWithdrawals=[];
  for(const chunk of chunks){
    try{
      const wSnap=await getDocs(query(collection(db,'withdrawal_requests'),where('uid','in',chunk)));
      allWithdrawals.push(...wSnap.docs.map(d=>d.data()));
    }catch(e){console.warn('[computeDirPeriodData] withdrawals chunk error',e);}
  }
  const periodWithdrawals=allWithdrawals.filter(w=>{const dt=w.requestedAt?.toDate?.();return dt&&dt>=start&&w.status==='done';});
  const retraits=periodWithdrawals.reduce((s,w)=>s+(w.amount||0),0);

  const net=enc-vers-retraits;

  const{labels,data}=buildChartBuckets(period,periodTickets);

  return{enc,tix,vers,net,retraits,labels,data};
}

window.dirSetPeriod=async(k,btn)=>{
  dirCurrentPeriod=k;
  document.querySelectorAll('.dir-ptab').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  loader('Calcul des données…');
  try{
    const d=await computeDirPeriodData(k);
    document.getElementById('dir-enc').textContent=fmt(d.enc);
    document.getElementById('dir-tix').textContent=fmt(d.tix);
    document.getElementById('dir-vers').textContent=fmt(d.vers);
    document.getElementById('dir-ret').textContent=fmt(d.retraits);
    document.getElementById('dir-net').textContent=fmt(d.net);
    if(dirRevChartInst){dirRevChartInst.data.labels=d.labels;dirRevChartInst.data.datasets[0].data=d.data;dirRevChartInst.update();{const rc=document.getElementById('dirRevChart')?.closest('.dir-card');if(rc)rc.style.display=(d.data||[]).some(v=>v>0)?'block':'none';}}
  }catch(e){notify('❌','Erreur',e.message);}
  loader('',false);
};

window.dirSwitchRankTab=(which)=>{
  const busList=document.getElementById('dir-bus-perf-list');
  const recvList=document.getElementById('dir-recv-perf-list');
  const busTab=document.getElementById('dirRankTab-bus');
  const recvTab=document.getElementById('dirRankTab-recv');
  if(!busList||!recvList||!busTab||!recvTab)return;
  if(which==='bus'){
    busList.style.display='block';recvList.style.display='none';
    busTab.style.background='#0ea5e9';busTab.style.color='#fff';
    recvTab.style.background='transparent';recvTab.style.color='#7dd3fc99';
  }else{
    busList.style.display='none';recvList.style.display='block';
    recvTab.style.background='#0ea5e9';recvTab.style.color='#fff';
    busTab.style.background='transparent';busTab.style.color='#7dd3fc99';
  }
};
// ══ SENTINEL — détection d'anomalies adaptative (tableau de bord du directeur) ══
// Compare chaque bus à sa propre habitude (médiane/MAD robustes, corrigée du jour de la semaine).
// Les alertes disent « à vérifier », jamais « fraude ». Évalué sur données simulées (voir rapport).
const SENT={WARM:10,WIN:28,BACK:21,MINBASE:5000};
function _sMed(a){if(!a.length)return NaN;const s=[...a].sort((x,y)=>x-y),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2;}
function _sMad(a){const m=_sMed(a);return 1.4826*_sMed(a.map(x=>Math.abs(x-m)));}
function sentinelDow(buses,dows){
  const r=[[],[],[],[],[],[],[]];
  buses.forEach(b=>{const act=b.rev.filter(x=>x>0);if(act.length<7)return;const m=_sMed(act);b.rev.forEach((x,i)=>{if(x>0)r[dows[i]].push(x/m);});});
  return r.map(a=>a.length>=4?Math.min(1.6,Math.max(0.4,_sMed(a))):1);
}
// buses:[{label,rev[],due[],paid[]}], dows[i]=jour de semaine du jour i, labels[i]=date lisible. Dernier indice = dernier jour COMPLET.
function sentinelAnalyze(buses,dows,labels){
  // Relit TOUT l'historique : chaque jour des BACK derniers jours est jugé avec les seuls jours qui le précèdent.
  // Niveaux par bus : « complet » (>=10 jours), « provisoire » (3 à 9), « indicatif » (1 à 2 : comparaison aux autres bus, chute seulement).
  const N=dows.length,f=sentinelDow(buses,dows),all=[],t1=Math.max(1,N-1-SENT.BACK);
  let full=0,prov=0,ind=0,maxDays=0;
  for(let t=N-1;t>=t1;t--){
    const u=t-1,last=t===N-1,idxs=[],modes=[];
    buses.forEach(b=>{const idx=[];for(let i=Math.max(0,t-SENT.WIN);i<t;i++)if(b.rev[i]>0)idx.push(i);
      const m=idx.length>=SENT.WARM?'full':idx.length>=3?'prov':idx.length>=1?'ind':null;
      idxs.push(idx);modes.push(m);
      if(last){maxDays=Math.max(maxDays,idx.length);if(m==='full')full++;else if(m==='prov')prov++;else if(m)ind++;}});
    const rt=buses.map((b,i)=>{if(!(b.rev[t]>0))return null;const l=idxs[i].slice(-2);if(!l.length)return null;
      const base=l.reduce((a,k)=>a+b.rev[k],0)/l.length;return base>=SENT.MINBASE?b.rev[t]/base:null;});
    buses.forEach((b,i)=>{
      const mode=modes[i],idx=idxs[i];if(!mode)return;
      if(mode==='ind'){
        const o=rt.filter((v,j)=>j!==i&&v!==null);
        if(rt[i]!==null&&o.length>=3){const m=_sMed(o);
          if(m>0.5&&rt[i]<0.4*m)all.push({bus:b.label,type:'drop',ti:t,day:labels[t]+' · indicatif',z:m/rt[i],msg:`Recettes ${fmt(b.rev[t])} F, très en dessous de ses derniers jours alors que les autres bus restent stables (très peu d’historique : indication faible)`});}
        return;
      }
      const P=mode==='full'?{sf:0.08,zt:3.5,sk:0.01,zs:4,rm:0.04}:{sf:0.20,zt:4.0,sk:0.02,zs:5,rm:0.06};
      const tag=mode==='prov'?' · provisoire':'';
      if(b.rev[t]>0){
        const h=idx.map(i=>Math.log(b.rev[i])-Math.log(f[dows[i]]));
        const med=_sMed(h),s=Math.max(_sMad(h),P.sf),x=Math.log(b.rev[t])-Math.log(f[dows[t]]),z=(med-x)/s;
        if(z>P.zt){const ex=Math.exp(med)*f[dows[t]];
          all.push({bus:b.label,type:'drop',ti:t,day:labels[t]+tag,z,msg:`Recettes ${fmt(b.rev[t])} F pour environ ${fmt(ex)} F attendus ce jour-là pour ce bus (écart ${z.toFixed(1)} σ)`});}
      }
      const r2=k=>{const d=b.due[k-1]+b.due[k];return d>0?(d-(b.paid[k-1]+b.paid[k]))/d:null;};
      const hist=[];for(let k=Math.max(1,t-SENT.WIN);k<t;k++){const v=r2(k);if(v!==null)hist.push(v);}
      const rk=r2(t);
      if(hist.length>=(mode==='full'?SENT.WARM:3)&&rk!==null){
        const med=_sMed(hist),s=Math.max(_sMad(hist),P.sk),gu=b.due[u]-b.paid[u],gv=b.due[t]-b.paid[t];
        if(rk>P.rm&&(rk-med)/s>P.zs&&gu>=gv&&gu>1000)
          all.push({bus:b.label,type:'skim',ti:u,day:labels[u]+tag,z:(rk-med)/s,msg:`${Math.round(rk*100)} % des espèces dues sur 2 jours non versées (habituel ~${(med*100).toFixed(1)} %), non rattrapé le lendemain`});
      }
    });
  }
  // Baisse PROGRESSIVE (mode complet) : moyenne des 7 derniers jours vs habitude plus ancienne, corrigée du jour de la semaine.
  // Attrape ce qu'une chute brutale ne montre pas : un bus qui rapporte un peu moins chaque jour.
  buses.forEach(b=>{const act=[];for(let i=Math.max(0,N-1-SENT.WIN);i<N;i++)if(b.rev[i]>0)act.push(i);
    if(act.length<14)return;
    const lg=act.map(i=>Math.log(b.rev[i])-Math.log(f[dows[i]])),rec=lg.slice(-7),base=lg.slice(0,-7);
    const mb=_sMed(base),sd=Math.max(_sMad(base),0.08),mr=rec.reduce((a,v)=>a+v,0)/7,z=(mb-mr)/(sd/Math.sqrt(7)),pct=1-Math.exp(mr-mb);
    if(pct>=0.2&&z>4&&!all.some(a=>a.bus===b.label&&a.type==='drop'&&a.ti>=N-3))
      all.push({bus:b.label,type:'trend',ti:N-1,day:labels[N-1],z,msg:`Recettes environ ${Math.round(pct*100)} % sous son habitude en moyenne sur les 7 derniers jours (baisse persistante)`});});
  all.sort((a,b)=>b.z-a.z);const alerts=[];
  all.forEach(a=>{if(!alerts.some(k=>k.bus===a.bus&&k.type===a.type&&Math.abs(k.ti-a.ti)<=1))alerts.push(a);});
  alerts.sort((a,b)=>b.ti-a.ti||b.z-a.z);
  const p0=Math.max(0,N-14),inP=alerts.filter(a=>a.ti>=p0);
  const per={from:labels[p0],to:labels[N-1],n:inP.length,drop:inP.filter(a=>a.type==='drop').length,skim:inP.filter(a=>a.type==='skim').length,trend:inP.filter(a=>a.type==='trend').length,act:buses.filter(b=>b.rev.slice(p0).some(v=>v>0)).length};
  return{alerts,enough:(full+prov+ind)>0,ready:full+prov+ind,full,prov,ind,total:buses.length,maxDays,span:N-t1,per};
}
async function sentinelLoadReal(receivers){
  const DAYS=35,t0=new Date();t0.setHours(0,0,0,0);const start=new Date(t0.getFullYear(),t0.getMonth(),t0.getDate()-DAYS);
  const dows=[],labels=[];for(let i=0;i<DAYS;i++){const d=new Date(start.getFullYear(),start.getMonth(),start.getDate()+i);dows.push(d.getDay());labels.push(d.toLocaleDateString('fr-FR',{day:'2-digit',month:'2-digit'}));}
  const idxOf=dt=>Math.round((new Date(dt.getFullYear(),dt.getMonth(),dt.getDate())-start)/864e5);
  const map={};const buses=receivers.map(r=>{const b={label:r.vehicle||r.name||'Bus',rev:new Array(DAYS).fill(0),due:new Array(DAYS).fill(0),paid:new Array(DAYS).fill(0)};map[r.id]=b;return b;});
  const chunks=chunkArray(receivers.map(r=>r.id),30);
  for(const ch of chunks){
    const tk=await getDocs(query(collection(db,'tickets'),where('busUid','in',ch)));
    tk.docs.forEach(d=>{const t=d.data(),dt=t.ts?.toDate?.(),b=map[t.busUid];if(!dt||!b)return;const i=idxOf(dt);if(i<0||i>=DAYS)return;b.rev[i]+=t.price||0;if(t.payMode==='especes')b.due[i]+=t.price||0;});
    const vs=await getDocs(query(collection(db,'versements'),where('receiverUid','in',ch)));
    vs.docs.forEach(d=>{const v=d.data(),dt=v.ts?.toDate?.(),b=map[v.receiverUid];if(!dt||!b||v.status!=='confirmed'||v.mode!=='especes')return;const i=idxOf(dt);if(i<0||i>=DAYS)return;b.paid[i]+=v.amount||0;});
  }
  return{buses,dows,labels};
}
function sentinelDemoData(){
  let s=7;const rnd=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
  const gauss=()=>Math.sqrt(-2*Math.log(rnd()+1e-12))*Math.cos(2*Math.PI*rnd());
  const DOWS=[0.6,1,1.02,1,1.03,1.12,0.85],N=35,t0=new Date();t0.setHours(0,0,0,0);
  const dows=[],labels=[];for(let i=0;i<N;i++){const d=new Date(t0.getFullYear(),t0.getMonth(),t0.getDate()-N+i);dows.push(d.getDay());labels.push(d.toLocaleDateString('fr-FR',{day:'2-digit',month:'2-digit'}));}
  const buses=[];
  for(let b=0;b<8;b++){
    const base=[110000,45000,90000,70000,130000,38000,85000,60000][b],share=0.6;let carry=0;
    const B={label:'Bus démo '+(b+1)+' (simulé)',rev:[],due:[],paid:[]};
    for(let i=0;i<N;i++){
      let r=base*DOWS[dows[i]]*Math.exp(0.10*gauss());
      if(b===1&&i===N-1)r*=0.5;           // anomalie injectée : chute de recettes
      const dd=r*share,owed=dd+carry;let p;
      if(b===4&&i===N-2){p=owed*0.78;carry=0;}                 // anomalie injectée : versement incomplet
      else if(b===2&&i===N-2){p=0;carry=owed;}                // retard LÉGITIME (ne doit pas alerter)
      else{p=owed*(1-Math.abs(0.01*gauss()));carry=0;}
      B.rev.push(r);B.due.push(dd);B.paid.push(p);
    }
    buses.push(B);
  }
  return{buses,dows,labels};
}
function sentinelRender(box,res,simulated){
  const head=`<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;"><div style="font-size:12px;font-weight:800;color:#c4b5fd;">🛡️ Sentinel · IA ${simulated?'<span style="color:#FF6B00;">(données SIMULÉES)</span>':''}</div>${simulated?'<button class="dir-action-btn" onclick="dirSentinelReload()" style="font-size:11px;padding:6px 10px;">← Données réelles</button>':((typeof location!=='undefined'&&/[?&]demo=1/.test(location.search))?'<button class=\"dir-action-btn\" onclick=\"sentinelDemo()\" style=\"font-size:11px;padding:6px 10px;\">Voir la démo</button>':'')}</div>`;
  window._sentAlerts=res.alerts;
  let body;
  if(!res.enough)body='<div style="color:#888;font-size:12px;padding:6px 0;">Sentinel relit les ventes déjà enregistrées. Il lui faut au moins 1 jour de ventes d’un bus (idéalement 2 semaines) ; il s’affinera tout seul au fil des jours.</div>';
  else if(!res.alerts.length)body='<div style="color:#6ee7b7;font-size:12px;padding:6px 0;">✅ Aucun comportement inhabituel détecté ('+res.span+' derniers jours relus).</div>';
  else body=res.alerts.slice(0,8).map((a,i)=>`<div class="dir-alert-row"><div class="dir-alert-dot" style="background:${a.type==='skim'?'#FF6B00':a.type==='trend'?'#f59e0b':'#a78bfa'};"></div><div style="flex:1;font-size:12px;color:#ccc;"><b>${_escH(a.bus)}</b> · ${_escH(a.day)} · <i>à vérifier</i><br>${_escH(a.type==='skim'?'Versement manquant : ':a.type==='trend'?'Baisse progressive : ':'Recettes inhabituelles : ')}${_escH(a.msg)}${`<br><button class=\"dir-action-btn\" onclick=\"sentinelExplain(${i})\" style=\"font-size:11px;padding:4px 10px;margin-top:6px;\">🤖 Expliquer</button><div id=\"sent-exp-${i}\" style=\"display:none;margin-top:6px;padding:8px 10px;border-radius:10px;background:#7c3aed22;border:1px solid #a78bfa55;color:#ddd6fe;font-size:12px;line-height:1.5;\"></div>`}</div></div>`).join('')+(res.alerts.length>8?`<div style="font-size:11px;color:#888;">+ ${res.alerts.length-8} alertes plus anciennes</div>`:'');
  const prog=(!simulated&&res.enough)?`<div style="font-size:11px;color:#a78bfa;margin-top:6px;">Apprentissage : ${Math.min(res.maxDays,14)}/14 jours d’historique · ${res.full} bus analysés en mode complet${res.prov?`, ${res.prov} en mode provisoire (seuils prudents)`:''}${res.ind?`, ${res.ind} en mode indicatif (1 à 2 jours)`:''} sur ${res.total}.</div>`:'';
  const bil=(!simulated&&res.enough&&res.per)?`<div style=\"font-size:11px;color:#c4b5fd;margin-top:6px;\">📋 Bilan des 14 derniers jours (${res.per.from} → ${res.per.to}) : ${res.per.n} alerte(s) à vérifier${res.per.n?` (${res.per.drop} chute(s) de recettes, ${res.per.skim} versement(s) manquant(s), ${res.per.trend} baisse(s) progressive(s))`:''} · ${res.per.act} bus avec des ventes. Mis à jour à chaque ouverture, en tenant compte de tout l’historique déjà enregistré.</div>`:'';
  box.innerHTML=head+body+prog+bil+'<div style="font-size:10px;color:#666;margin-top:6px;">Compare chaque bus à sa propre habitude. Indication à vérifier sur le terrain, pas une accusation.</div>';
}
// IA : explique une alerte en langage simple (wolof/français) via le serveur ; les chiffres viennent de Sentinel, pas du modèle.
window.sentinelExplain=async(i)=>{
  const a=(window._sentAlerts||[])[i],out=document.getElementById('sent-exp-'+i);if(!a||!out)return;
  out.style.display='block';out.textContent='🤖 …';
  try{
    const token=await auth.currentUser.getIdToken();
    const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),15000);
    const r=await fetch(BACKEND_URL+'/api/ai-explain',{method:'POST',signal:ctl.signal,headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({type:a.type,bus:a.bus,day:a.day,msg:a.msg,lang:(typeof S!=='undefined'&&S.aiLang==='wo')?'wo':'fr'})});
    clearTimeout(to);if(!r.ok)throw new Error('HTTP '+r.status);
    const j=await r.json();out.textContent='🤖 '+j.answer;
  }catch(e){console.warn('[sentinelExplain]',e);out.textContent='Explication indisponible pour le moment. Réessayez dans un instant. (Détail technique : '+(e&&e.name==='AbortError'?'délai dépassé':(e&&e.message)||'inconnu')+')';}
};
function _sentinelBox(){const chb=document.getElementById('ch-sentinel-box');if(chb&&chb.offsetParent!==null)return chb;const card=document.getElementById('dir-alerts-card');if(!card)return null;let box=document.getElementById('dir-sentinel-box');if(!box){box=document.createElement('div');box.id='dir-sentinel-box';box.style.cssText='margin-top:12px;padding-top:12px;border-top:1px solid #ffffff14;';card.appendChild(box);}return box;}
window.sentinelDemo=()=>{const box=_sentinelBox();if(!box)return;const d=sentinelDemoData();sentinelRender(box,sentinelAnalyze(d.buses,d.dows,d.labels),true);};
let _sentRecv=[];
window.dirSentinelReload=()=>{const chb=document.getElementById('ch-sentinel-box');if(chb&&chb.offsetParent!==null)chSentinelRun();else dirSentinelRun(_sentRecv);};
// Sentinel côté chauffeur / propriétaire : analyse le(s) receveur(s) qui lui sont reliés (chauffeurUid ou ownerUid)
async function chSentinelRun(){
  const card=document.getElementById('ch-sentinel-card');if(!card)return;
  card.style.display='block';
  let box=document.getElementById('ch-sentinel-box');
  if(!box){box=document.createElement('div');box.id='ch-sentinel-box';box.className='ch-card';card.appendChild(box);}
  box.innerHTML='<div style="color:#888;font-size:12px;">🛡️ Sentinel analyse…</div>';
  try{
    const qs=['chauffeurUid','ownerUid'].map(f=>getDocs(query(collection(db,'users'),where('role','==','receiver'),where(f,'==',S.uid)))).concat(['approvedOwnerUids','linkedOwnerUids'].map(f=>getDocs(query(collection(db,'users'),where('role','==','receiver'),where(f,'array-contains',S.uid)))));
    const rs=await Promise.allSettled(qs),seen={},recv=[];
    rs.forEach(x=>{if(x.status!=='fulfilled')return;x.value.docs.forEach(d=>{const r={id:d.id,...d.data()};if(!seen[d.id]&&['approved','active'].includes(r.status)){seen[d.id]=1;recv.push(r);}});});
    if(!recv.length){sentinelRender(box,{enough:false,alerts:[]},false);return;}
    const d=await sentinelLoadReal(recv);
    sentinelRender(box,sentinelAnalyze(d.buses,d.dows,d.labels),false);
  }catch(e){console.warn('[sentinel chauffeur]',e);box.innerHTML='<div style="color:#888;font-size:12px;">Sentinel indisponible pour le moment.</div>';}
}
async function dirSentinelRun(approvedRecv){
  _sentRecv=approvedRecv;const box=_sentinelBox();if(!box)return;
  box.innerHTML='<div style="color:#888;font-size:12px;">🛡️ Sentinel analyse…</div>';
  try{
    if(!approvedRecv.length){sentinelRender(box,{enough:false,alerts:[]},false);return;}
    const d=await sentinelLoadReal(approvedRecv);
    sentinelRender(box,sentinelAnalyze(d.buses,d.dows,d.labels),false);
  }catch(e){console.warn('[sentinel]',e);box.innerHTML='<div style="color:#888;font-size:12px;">🛡️ Sentinel indisponible pour le moment.</div>';}
}

async function loadDirFullDashboard(){
  loader('Chargement dashboard…');
  try{
    const recvSnap=await getDocs(query(collection(db,'users'),where('role','==','receiver'),where('directeurUid','==',S.uid)));
    const receivers=recvSnap.docs.map(d=>({id:d.id,...d.data()}));
    const chSnap=await getDocs(query(collection(db,'users'),where('role','==','chauffeur'),where('directeurUid','==',S.uid)));
    const chauffeurs=chSnap.docs.map(d=>({id:d.id,...d.data()}));
    const ownersSnap=await getDocs(query(collection(db,'users'),where('role','==','owner'),where('status','==','approved'),where('directeurUid','==',S.uid)));
    const owners=ownersSnap.docs.map(d=>({id:d.id,...d.data()}));
    const notifSnap=await getDocs(query(collection(db,'notifications'),where('toUid','==',S.uid),where('type','==','owner_request')));
    const ownerReqs=notifSnap.docs.map(d=>({notifId:d.id,...d.data()})).filter(n=>!n.processed);
    const pendingRecv=receivers.filter(r=>r.status==='pending');
    const pendingCh=chauffeurs.filter(c=>c.status==='pending');
    const approvedRecv=receivers.filter(r=>r.status==='approved');
    document.getElementById('dirStatReceivers').textContent=receivers.length;
    document.getElementById('dirStatApproved').textContent=approvedRecv.length;
    const busActifs=approvedRecv.filter(r=>r.vehicle&&(r.today||0)>0).length;
    const busInactifs=approvedRecv.filter(r=>r.vehicle&&(r.today||0)===0).length;
    document.getElementById('dir-bus-actifs').textContent=busActifs;
    document.getElementById('dir-bus-inactifs').textContent=busInactifs;
    const busPerfCont=document.getElementById('dir-bus-perf-list');
    if(!approvedRecv.length){busPerfCont.innerHTML='<div style="color:#555;font-size:13px;text-align:center;padding:12px;">Aucun bus actif.</div>';}
    else{busPerfCont.innerHTML=approvedRecv.map(r=>{const today=r.today||0;const dot=today>100000?'dot-actif':today>0?'dot-faible':'dot-inactif';const badge=today>100000?'<span class="dir-badge dir-badge-ok">Actif</span>':today>0?'<span class="dir-badge dir-badge-warn">Faible</span>':'<span class="dir-badge dir-badge-err">Inactif</span>';return`<div class="dir-bus-row"><div class="dir-bus-dot ${dot}"></div><div style="flex:1;"><div style="font-weight:800;font-size:13px;color:#e2e8f0;">${_escH(r.vehicle||'—')} · ${_escH(r.ligne||'—')}</div><div style="font-size:11px;color:#555;">${_escH(r.gie||'—')} · Zone ${_escH(r.zone||'—')} · Recv: ${_escH(r.name)}</div></div><div style="text-align:right;">${badge}<div style="font-size:12px;color:#FDEF42;font-weight:800;margin-top:3px;">${fmt(today)} F/j</div></div></div>`;}).join('');}
    const recvPerfCont=document.getElementById('dir-recv-perf-list');
    if(!receivers.length){recvPerfCont.innerHTML='<div style="color:#555;font-size:13px;text-align:center;padding:12px;">Aucun receveur.</div>';}
    else{recvPerfCont.innerHTML=receivers.map(r=>{const initials=(r.name||'??').split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();const badge=r.status==='approved'?'<span class="dir-badge dir-badge-ok">Actif</span>':r.status==='suspended'?'<span class="dir-badge dir-badge-err">Suspendu</span>':'<span class="dir-badge dir-badge-pend">En attente</span>';return`<div class="dir-recv-row"><div class="dir-recv-avatar">${initials}</div><div style="flex:1;"><div style="font-weight:800;font-size:13px;color:#e2e8f0;">${_escH(r.name||'—')}</div><div style="font-size:11px;color:#555;">${_escH(r.vehicle||'—')} · ${_escH(r.ligne||'—')}</div></div><div style="text-align:right;">${badge}<div style="font-size:12px;color:#FDEF42;font-weight:800;margin-top:3px;">${fmt(r.today||0)} F/j</div><div style="display:flex;gap:4px;margin-top:4px;justify-content:flex-end;">${r.status==='approved'?`<button class="admin-action-btn btn-suspend" style="padding:4px 8px;font-size:10px;" onclick="dirSuspendUser('${r.id}')">Susp.</button>`:''} ${r.status==='suspended'?`<button class="admin-action-btn btn-approve" style="padding:4px 8px;font-size:10px;" onclick="dirReactivateUser('${r.id}')">Réact.</button>`:''}<button class="admin-action-btn btn-info" style="padding:4px 8px;font-size:10px;" onclick="openAssignBusDir('${r.id}','${_escA(r.name||'')}')">Bus</button></div></div></div>`;}).join('');}
    const cont=document.getElementById('dirPendingList');
    let html='';
    pendingRecv.forEach(r=>{html+=`<div class="dir-demand-card"><div style="display:flex;align-items:flex-start;gap:10px;margin-bottom:10px;"><div style="font-size:26px;">🎫</div><div style="flex:1;"><div style="font-weight:900;font-size:14px;color:#e2e8f0;">${_escH(r.name||'—')}</div><div style="font-size:11px;color:#888;">${_escH(r.email||'—')}</div><div style="font-size:11px;color:#888;">CNI: ${r.cni||'—'} · ${_escH(r.address||'—')}</div></div><span class="dir-badge dir-badge-pend">En attente</span></div><div style="display:flex;gap:8px;flex-wrap:wrap;"><button class="admin-action-btn btn-approve" onclick="dirApproveReceiver('${r.id}','${_escA(r.name||'')}')">✅ Approuver + Bus</button><button class="admin-action-btn btn-reject" onclick="dirRejectUser('${r.id}','receiver')">❌ Refuser</button></div></div>`;});
    pendingCh.forEach(c=>{html+=`<div class="dir-demand-card"><div style="display:flex;align-items:flex-start;gap:10px;margin-bottom:10px;"><div style="font-size:26px;">👨‍✈️</div><div style="flex:1;"><div style="font-weight:900;font-size:14px;color:#e2e8f0;">${_escH(c.name||'—')}</div><div style="font-size:11px;color:#888;">${_escH(c.email||'—')}</div><div style="font-size:11px;color:#888;">CNI: ${c.cni||'—'} · ${_escH(c.address||'—')}</div></div><span class="dir-badge dir-badge-pend">Chauffeur</span></div><div style="display:flex;gap:8px;flex-wrap:wrap;"><button class="admin-action-btn btn-approve" onclick="dirApproveChauffeur('${c.id}','${(c.name||'').replace(/'/g,'')}')">✅ Approuver + Assigner</button><button class="admin-action-btn btn-reject" onclick="dirRejectUser('${c.id}','chauffeur')">❌ Refuser</button></div></div>`;});
    ownerReqs.forEach(n=>{html+=`<div class="dir-demand-card"><div style="display:flex;align-items:flex-start;gap:10px;margin-bottom:10px;"><div style="font-size:26px;">🚌</div><div style="flex:1;"><div style="font-weight:900;font-size:14px;color:#e2e8f0;">${_escH(n.ownerName||'—')}</div><div style="font-size:11px;color:#888;">${n.ownerEmail||'—'} · GIE: ${n.company||'—'}</div></div><span class="dir-badge dir-badge-pend">Proprio</span></div><div style="display:flex;gap:8px;"><button class="admin-action-btn btn-approve" onclick="dirApproveOwner('${n.ownerUid}','${n.notifId}','${(n.ownerName||'').replace(/'/g,'')}')">✅ Approuver</button><button class="admin-action-btn btn-reject" onclick="dirRejectOwner('${n.ownerUid}','${n.notifId}')">❌ Refuser</button></div></div>`;});
    if(!html)html='<div style="text-align:center;color:#555;padding:24px;font-size:13px;">✅ Aucune demande en attente.</div>';
    cont.innerHTML=html;
    const alerts=[];
    approvedRecv.filter(r=>r.vehicle&&(r.today||0)===0).forEach(r=>alerts.push({color:'#DF0024',msg:`${r.vehicle} inactif aujourd'hui — ${r.name}`}));
    approvedRecv.filter(r=>(r.today||0)>0&&(r.today||0)<50000).forEach(r=>alerts.push({color:'#FF6B00',msg:`Recettes faibles: ${r.vehicle} · ${fmt(r.today)} FCFA`}));
    const alertsCont=document.getElementById('dir-alerts-list');
    if(!alerts.length){alertsCont.innerHTML='<div style="color:#555;font-size:13px;text-align:center;padding:12px;">✅ Aucune alerte active.</div>';}
    else{alertsCont.innerHTML=alerts.map(a=>`<div class="dir-alert-row"><div class="dir-alert-dot" style="background:${a.color};"></div><div style="flex:1;font-size:12px;color:#ccc;">${_escH(a.msg)}</div></div>`).join('');}
    dirSentinelRun(approvedRecv);
    const ligneLabels=approvedRecv.map(r=>r.ligne||'—');const ligneData=approvedRecv.map(r=>r.today||0);
    const uniqueLignes=new Set(approvedRecv.map(r=>r.ligne).filter(Boolean));
    const lineCard=document.getElementById('dir-line-chart-card');
    if(lineCard)lineCard.style.display=uniqueLignes.size>1?'block':'none';
    if(dirLineChartInst)dirLineChartInst.destroy();
    const lCtx=document.getElementById('dirLineChart');
    if(lCtx&&uniqueLignes.size>1&&ligneLabels.length){dirLineChartInst=new Chart(lCtx,{type:'bar',indexAxis:'y',data:{labels:ligneLabels,datasets:[{label:'FCFA',data:ligneData,backgroundColor:ligneData.map(v=>v>100000?'#009A44':v>0?'#FF6B00':'#DF0024'),borderRadius:4,borderSkipped:false}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{ticks:{color:'#666',font:{size:10},callback:v=>(typeof v==='number'?fmt(v/1000)+'k':v)},grid:{color:'#0ea5e910'},border:{display:false}},y:{ticks:{color:'#7dd3fc',font:{size:11}},grid:{display:false},border:{display:false}}}}});}

    const pd=await computeDirPeriodData('jour');
    document.getElementById('dir-enc').textContent=fmt(pd.enc);
    document.getElementById('dir-tix').textContent=fmt(pd.tix);
    document.getElementById('dir-vers').textContent=fmt(pd.vers);
    document.getElementById('dir-ret').textContent=fmt(pd.retraits);
    document.getElementById('dir-net').textContent=fmt(pd.net);
    if(dirRevChartInst)dirRevChartInst.destroy();
    const rCtx=document.getElementById('dirRevChart');
    if(rCtx){dirRevChartInst=new Chart(rCtx,{type:'bar',data:{labels:pd.labels,datasets:[{label:'Recettes (F)',data:pd.data,backgroundColor:'#0ea5e9',borderRadius:4,borderSkipped:false}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{ticks:{color:'#666',font:{size:10}},grid:{color:'#0ea5e910'},border:{display:false}},y:{ticks:{color:'#666',font:{size:10},callback:v=>fmt(v/1000)+'k'},grid:{color:'#0ea5e910'},border:{display:false}}}}});{const rc=rCtx.closest('.dir-card');if(rc)rc.style.display=(pd.data||[]).some(v=>v>0)?'block':'none';}}
    const upd=document.getElementById('dirLastUpdate');
    if(upd)upd.textContent='Dernière mise à jour : '+new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
    loader('',false);
  }catch(e){loader('',false);notify('❌','Erreur dashboard',e.message);console.error('loadDirFullDashboard:',e);}
}

window.dirGenererRapport=async()=>{
  loader('Génération du rapport…');
  try{
    const p=await computeDirPeriodData(dirCurrentPeriod);
    const txt=`RAPPORT GIE — ${(S.profile.org||'').toUpperCase()}\nPériode : ${dirCurrentPeriod}\nEncaissements : ${fmt(p.enc)} FCFA\nTickets : ${fmt(p.tix)}\nVersements : ${fmt(p.vers)} FCFA\nRetraits : ${fmt(p.retraits)} FCFA\nSolde net : ${fmt(p.net)} FCFA\n---\nGénéré par TataPay`;
    loader('',false);
    notify('📊','Rapport généré',`${fmt(p.enc)} FCFA · ${fmt(p.tix)} tickets`);
    if(navigator.share){navigator.share({title:'Rapport GIE TataPay',text:txt}).catch(()=>{});}
  }catch(e){loader('',false);notify('❌','Erreur',e.message);}
};

let unsubDirOwners=null;
function renderDirOwnersList(all){
  const cont=document.getElementById('dirOwnersList');if(!cont)return;
  const badge=document.getElementById('dirOwnersLiveBadge');
  if(!all.length){cont.innerHTML='<div style="text-align:center;color:#555;padding:30px;font-size:13px;">Aucun propriétaire approuvé pour le moment.</div>';if(badge)badge.querySelector('span:last-child')?.remove();return;}
  cont.innerHTML=all.map(u=>{
    const initials=(u.name||'??').split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
    const busInfo=u.gie||u.vehicle||u.ligne?`<div style="font-size:11px;color:#0ea5e9;margin-top:4px;">🚌 ${_escH(u.gie||'—')} · ${_escH(u.vehicle||'—')} · Ligne ${_escH(u.ligne||'—')} · Zone ${_escH(u.zone||'—')}</div>`:'<div style="font-size:11px;color:#FF6B00;margin-top:4px;">⚠️ Aucun bus assigné</div>';
    const loc=dirOwnersLocData[u.id];
    const locIsFresh=loc&&loc.updatedAt&&(Date.now()-(loc.updatedAt?.toDate?.()?.getTime()||0))<10*60*1000;
    const locInfo=locIsFresh?`<div style="font-size:11px;color:#34d399;margin-top:4px;">🛰️ En ligne · ${loc.updatedAt?.toDate?.()?.toLocaleTimeString('fr-FR')||''} · ±${Math.round(loc.accuracy||0)}m</div>`:`<div style="font-size:11px;color:#555;margin-top:4px;">📡 Position GPS non partagée</div>`;
    return `<div class="dir-card" style="animation:fadeIn .3s ease;cursor:pointer;" onclick="openDirOwnerDetail('${u.id}')">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
        <div class="dir-recv-avatar" style="background:linear-gradient(135deg,#0ea5e922,#0369a122);border:1.5px solid #0ea5e966;">${initials}</div>
        <div style="flex:1;min-width:0;">
          <div style="display:flex;align-items:center;gap:6px;"><div style="font-weight:800;color:#e2e8f0;">${_escH(u.name||'—')}</div><span style="width:6px;height:6px;border-radius:50%;background:${u.status==='approved'?'#34d399':u.status==='suspended'?'#DF0024':'#FF6B00'};box-shadow:0 0 6px ${u.status==='approved'?'#34d399':u.status==='suspended'?'#DF0024':'#FF6B00'};"></span></div>
          <div style="font-size:11px;color:#888;">GIE: ${u.company||u.org||'—'}</div>
          <div style="font-size:11px;color:#888;">${_escH(u.email||'—')} · ${_escH(u.phone||'—')}</div>
          ${busInfo}
          ${locInfo}
          <div style="font-size:11px;color:#888;margin-top:4px;">💳 ${_escH(u.walletId||'—')} · Jour: <strong style="color:#34d399;">${fmt(u.today||0)} F</strong> · Solde: <strong style="color:#FDEF42;">${fmt(u.balance||0)} F</strong></div>
        </div>
        <div>${statusBadge(u.status)}</div>
      </div>
      <div style="font-size:10px;color:#0ea5e988;text-align:center;margin:2px 0 8px;">👆 Touchez pour voir le détail + receveur(s)</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;" onclick="event.stopPropagation()">
        ${locIsFresh?`<button class="admin-action-btn btn-info" onclick="focusDirOwnerOnMap('${u.id}')">📍 Localiser</button>`:''}
        ${u.status==='approved'?`<button class="admin-action-btn btn-suspend" onclick="dirSuspendUser('${u.id}')">⚠️ Suspendre</button>`:''}
        ${u.status==='suspended'?`<button class="admin-action-btn btn-approve" onclick="dirReactivateUser('${u.id}')">♻️ Réactiver</button>`:''}
      </div>
    </div>`;}).join('');
}
function initDirOwnersMap(){
  const el=document.getElementById('dirOwnersMap');
  if(!el||typeof L==='undefined')return;
  if(!dirOwnersMap){dirOwnersMap=L.map(el,{zoomControl:true,attributionControl:false}).setView([14.6928,-17.4467],11);L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19}).addTo(dirOwnersMap);}
  else{dirOwnersMap.invalidateSize();}
}
function syncDirOwnersLocations(owners){
  initDirOwnersMap();
  const currentIds=new Set(owners.map(o=>o.id));
  // arrêter le suivi des propriétaires qui ne sont plus dans la liste
  Object.keys(dirOwnersLocUnsubs).forEach(uid=>{
    if(!currentIds.has(uid)){
      try{dirOwnersLocUnsubs[uid]();}catch(e){}
      delete dirOwnersLocUnsubs[uid];
      if(dirOwnersMarkers[uid]){try{dirOwnersMap?.removeLayer(dirOwnersMarkers[uid]);}catch(e){}delete dirOwnersMarkers[uid];}
      delete dirOwnersLocData[uid];
    }
  });
  // démarrer le suivi des nouveaux propriétaires
  owners.forEach(u=>{
    if(dirOwnersLocUnsubs[u.id])return;
    dirOwnersLocUnsubs[u.id]=onSnapshot(doc(db,'bus_locations',u.id),snap=>{
      if(!snap.exists()){delete dirOwnersLocData[u.id];if(dirOwnersMarkers[u.id]){try{dirOwnersMap?.removeLayer(dirOwnersMarkers[u.id]);}catch(e){}delete dirOwnersMarkers[u.id];}_updateDirOwnersMapUI();return;}
      const d=snap.data();dirOwnersLocData[u.id]=d;
      if(dirOwnersMap&&d.lat!=null&&d.lng!=null){
        const ll=[d.lat,d.lng];
        const label=`🚌 ${u.name||'Propriétaire'} · ${d.vehicle||u.vehicle||'—'}`;
        if(!dirOwnersMarkers[u.id]){dirOwnersMarkers[u.id]=L.marker(ll).addTo(dirOwnersMap).bindPopup(label);}
        else{dirOwnersMarkers[u.id].setLatLng(ll).setPopupContent(label);}
      }
      _updateDirOwnersMapUI();
    },err=>{console.warn('[dirOwnersLoc]',u.id,err);});
  });
  _updateDirOwnersMapUI();
}
function _updateDirOwnersMapUI(){
  const countEl=document.getElementById('dirOwnersMapCount');
  const infoEl=document.getElementById('dirOwnersMapInfo');
  const n=Object.keys(dirOwnersMarkers).length;
  if(countEl)countEl.textContent=n+' en ligne';
  if(infoEl)infoEl.textContent=n?`🛰️ ${n} bus localisé${n>1?'s':''} en temps réel.`:'📡 En attente de position GPS des propriétaires…';
  if(dirOwnersMap&&n){
    const pts=Object.values(dirOwnersMarkers).map(m=>m.getLatLng());
    if(pts.length===1)dirOwnersMap.setView(pts[0],14);
    else dirOwnersMap.fitBounds(L.latLngBounds(pts),{padding:[24,24]});
  }
  // rafraîchit les cartes propriétaires pour mettre à jour le badge "En ligne"
  renderDirOwnersList([..._dirOwnersA,..._dirOwnersB].filter((u,i,a)=>a.findIndex(x=>x.id===u.id)===i).sort((a,b)=>(b.today||0)-(a.today||0)));
}
window.focusDirOwnerOnMap=(uid)=>{
  const m=dirOwnersMarkers[uid];
  if(!m||!dirOwnersMap){notify('📡','Position','Ce propriétaire ne partage pas sa position pour le moment.');return;}
  dirOwnersMap.setView(m.getLatLng(),16);
  m.openPopup();
  document.getElementById('dirOwnersMap')?.scrollIntoView({behavior:'smooth',block:'center'});
};
let _dirOwnersA=[],_dirOwnersB=[];
function _mergeAndRenderDirOwners(){
  const seen=new Set();const all=[];
  [..._dirOwnersA,..._dirOwnersB].forEach(u=>{if(!seen.has(u.id)){seen.add(u.id);all.push(u);}});
  all.sort((a,b)=>(b.today||0)-(a.today||0));
  renderDirOwnersList(all);
  syncDirOwnersLocations(all);
}
let unsubDirOwnersA=null,unsubDirOwnersB=null;
function _dirOwnersErrHtml(err,label){
  const code=err&&err.code||'';
  let hint='';
  if(code==='permission-denied')hint='Les règles Firestore bloquent la lecture de la collection users pour ce compte. Vérifie les Firestore Rules (le directeur doit pouvoir lire role==owner).';
  else if(code==='failed-precondition')hint='Un index composite Firestore est requis. Ouvre la Console du navigateur (F12) : le message d\'erreur contient un lien direct pour le créer en 1 clic.';
  else hint=err&&err.message||'Erreur inconnue.';
  return `<div style="color:#DF0024;padding:16px;background:#DF002411;border:1px solid #DF002444;border-radius:12px;font-size:12px;line-height:1.6;"><strong>⚠️ Erreur (${label}) :</strong> ${code||err&&err.message||'—'}<br>${hint}</div>`;
}
async function loadDirOwners(){
  const cont=document.getElementById('dirOwnersList');if(!cont)return;
  if(unsubDirOwners){try{unsubDirOwners();}catch(e){}unsubDirOwners=null;}
  if(unsubDirOwnersA){try{unsubDirOwnersA();}catch(e){}unsubDirOwnersA=null;}
  if(unsubDirOwnersB){try{unsubDirOwnersB();}catch(e){}unsubDirOwnersB=null;}
  _dirOwnersA=[];_dirOwnersB=[];
  cont.innerHTML='<div style="text-align:center;color:#7dd3fc;padding:20px;font-size:12px;">🛰️ Connexion en temps réel…</div>';
  if(!S.uid){cont.innerHTML='<div style="color:#DF0024;padding:16px;">Session invalide — reconnectez-vous.</div>';return;}
  try{
    // Requête unique sur role=='owner' (index simple, toujours dispo) + filtrage côté client
    // pour éviter toute dépendance à un index composite Firestore manquant.
    const qOwners=query(collection(db,'users'),where('role','==','owner'),where('directeurUid','==',S.uid));
    unsubDirOwnersA=onSnapshot(qOwners,snap=>{
      const dirOrg=(S.profile&&(S.profile.org||S.profile.company))||'';
      const all=snap.docs.map(d=>({id:d.id,...d.data()}));
      _dirOwnersA=all.filter(u=>u.approvedByDir===S.uid);
      _dirOwnersB=all.filter(u=>u.status==='approved'&&(!u.approvedByDir||u.approvedByDir===S.uid||(dirOrg&&(u.company===dirOrg||u.org===dirOrg||u.gie===dirOrg))));
      _mergeAndRenderDirOwners();
    },err=>{console.warn('dirOwners',err);cont.innerHTML=_dirOwnersErrHtml(err,'lecture propriétaires');});
  }catch(e){cont.innerHTML=_dirOwnersErrHtml(e,'init');}
}

function _dirDetailField(label,value){
  return `<div style="margin-bottom:10px;"><div style="font-size:10px;color:#666;text-transform:uppercase;letter-spacing:1px;">${label}</div><div style="font-size:14px;color:#e2e8f0;font-weight:700;">${value||'—'}</div></div>`;
}

// Galerie de documents (photo, CNI, diplôme, CV) : miniatures visibles directement, clic = plein écran

// Si les liens ne sont pas dans le profil, on cherche directement les fichiers envoyés dans Storage (receivers/<uid>/)
async function _fillDocsFromStorage(uid,obj){
  return obj; // les documents sont maintenant dans le profil (Firestore)
}
async function _fillDocsFromStorage_old(uid,obj){
  const keys=['photoUrl','idDocRectoUrl','idDocVersoUrl','diplomaUrl','cvUrl'];
  if(!uid||keys.every(k=>obj[k]))return obj;
  const pref={photo_:'photoUrl',cni_recto_:'idDocRectoUrl',cni_verso_:'idDocVersoUrl',diplome_:'diplomaUrl',cv_:'cvUrl'};
  try{
    const res=await withTimeout(listAll(storageRef(storage,'receivers/'+uid)),12000,'liste fichiers');
    if(!res.items.length){obj._docErr='Aucun fichier n\'a été envoyé à l\'inscription (envoi échoué).';return obj;}
    const latest={};
    res.items.forEach(it=>{for(const pf in pref){if(it.name.startsWith(pf)){const k=pref[pf];const t=parseInt(it.name.slice(pf.length).split('_')[0],10)||0;if(!latest[k]||t>latest[k].t)latest[k]={it,t};}}});
    await Promise.all(Object.keys(latest).map(async k=>{if(obj[k])return;try{obj[k]=await getDownloadURL(latest[k].it);}catch(e){obj._docErr='Lecture refusée ('+(e.code||e.message)+')';}}));
  }catch(e){obj._docErr='Impossible de lire les fichiers ('+(e.code||e.message)+')';}
  return obj;
}

window.openMyDocs=()=>{
  document.getElementById('myDocsEl')?.remove();
  const rows=[['photoUrl','Photo (selfie)'],['idDocRectoUrl','CNI recto'],['idDocVersoUrl','CNI verso'],['diplomaUrl','Diplôme (optionnel)'],['cvUrl','CV (optionnel)']];
  const div=document.createElement('div');div.id='myDocsEl';
  div.style.cssText='position:fixed;inset:0;z-index:700;background:#000000cc;display:flex;align-items:flex-end;justify-content:center;';
  div.innerHTML=`<div style="background:#0c1f12;border-radius:24px 24px 0 0;width:100%;max-width:430px;max-height:92vh;overflow-y:auto;padding:20px 22px 30px;border:1px solid #009A4422;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;"><div style="font-weight:900;font-size:18px;">📎 Mes documents</div><button onclick="document.getElementById('myDocsEl').remove()" style="background:#ffffff15;border:none;border-radius:10px;padding:8px 12px;color:#aaa;cursor:pointer;">✕</button></div><div style="font-size:12px;color:#aaa;margin-bottom:14px;line-height:1.6;">Choisissez seulement ceux à envoyer ou remplacer. Photos réduites automatiquement ; les PDF lourds (diplôme, CV) sont convertis en image automatiquement.</div>`+rows.map(([k,l])=>`<div class="input-wrap"><label class="input-label">${l} ${S.profile?.[k]?'<span style="color:#34d399;">✅ déjà envoyé</span>':''}</label><input class="input-field" id="md_${k}" type="file" accept="image/*,.pdf"/></div>`).join('')+`<button id="myDocsSave" class="btn btn-primary btn-full" onclick="saveMyDocs()">📤 Envoyer</button></div>`;
  document.body.appendChild(div);
};
window.saveMyDocs=async()=>{
  const btn=document.getElementById('myDocsSave');if(btn?.disabled)return;
  const keys=['photoUrl','idDocRectoUrl','idDocVersoUrl','diplomaUrl','cvUrl'];
  const upd={};const failed=[];
  if(btn)btn.disabled=true;loader('Préparation…');
  for(const k of keys){const f=document.getElementById('md_'+k)?.files[0];if(!f)continue;try{upd[k]=await fileToStoredDoc(f,k==='cvUrl'?2:1);}catch(e){failed.push(k+': '+(e.message||'erreur'));}}
  try{
    if(!Object.keys(upd).length){loader('',false);if(btn)btn.disabled=false;notify('⚠️','Documents',failed.length?failed.join(' · '):'Choisissez au moins un fichier.');return;}
    await updateDoc(doc(db,'users',S.uid),upd);
    Object.assign(S.profile,upd);
    loader('',false);document.getElementById('myDocsEl')?.remove();
    notify('✅','Documents envoyés',Object.keys(upd).length+' fichier(s) enregistré(s).'+(failed.length?' ⚠️ '+failed.join(' · '):''));
  }catch(e){loader('',false);if(btn)btn.disabled=false;notify('❌','Erreur',(e.code||'')+' '+(e.message||''));}
};
function _isPdfUrl(u){return /\.pdf(\?|$|%3F)/i.test(String(u||''));}
window._docStore={};let _docSeq=0;
window.viewDoc=async(url,label)=>{
  url=window._docStore[url]||url;
  const _pdf=String(url).startsWith('data:application/pdf')||_isPdfUrl(url);
  if(String(url).startsWith('data:')){try{url=URL.createObjectURL(await (await fetch(url)).blob());}catch(e){}}
  document.getElementById('docViewerEl')?.remove();
  const ov=document.createElement('div');ov.id='docViewerEl';
  ov.style.cssText='position:fixed;inset:0;z-index:900;background:#000000f2;display:flex;flex-direction:column;';
  const body=_pdf?`<iframe src="${url}" style="flex:1;width:100%;border:none;background:#fff;"></iframe>`:`<div style="flex:1;overflow:auto;display:flex;align-items:center;justify-content:center;padding:10px;"><img src="${url}" style="max-width:100%;max-height:100%;object-fit:contain;" onerror="this.outerHTML='<div style=&quot;color:#fff;text-align:center;font-size:13px;&quot;>Aperçu impossible.<br>Utilisez « Ouvrir ».</div>'"/></div>`;
  ov.innerHTML=`<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 16px;background:#0c1f12;"><div style="font-weight:900;font-size:15px;color:#fff;">${label||'Document'}</div><div style="display:flex;gap:8px;"><a href="${url}" target="_blank" rel="noopener" style="background:#0ea5e922;border:1px solid #0ea5e966;color:#7dd3fc;border-radius:10px;padding:8px 12px;font-size:12px;font-weight:800;text-decoration:none;">↗ Ouvrir</a><button onclick="document.getElementById('docViewerEl').remove()" style="background:#ffffff18;border:none;border-radius:10px;padding:8px 14px;color:#fff;font-weight:800;cursor:pointer;font-size:13px;">✕ Fermer</button></div></div>${body}`;
  document.body.appendChild(ov);
};
function _docGallery(r){
  const items=[['photoUrl','🪪','Photo'],['idDocRectoUrl','🆔','CNI recto'],['idDocVersoUrl','🆔','CNI verso'],['diplomaUrl','🎓','Diplôme'],['cvUrl','📄','CV']];
  const none=!items.some(([k])=>r[k]);
  const errLine=none?`<div style="background:#FF6B0015;border:1px solid #FF6B0044;border-radius:10px;padding:9px 12px;font-size:12px;color:#FFB97A;line-height:1.5;">⚠️ ${r._docErr||'Aucun document envoyé. Le receveur doit les envoyer depuis « Mes documents » sur son accueil.'}</div>`:'';
  return `<div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px;">${errLine}`+items.map(([k,ic,lb])=>{
    const u=r[k];
    if(!u)return `<div style="display:flex;align-items:center;gap:10px;background:#ffffff06;border:1px dashed #ffffff22;border-radius:12px;padding:11px 14px;color:#555;font-size:13px;font-weight:700;"><span style="font-size:18px;opacity:.5;">${ic}</span>${lb} <span style="margin-left:auto;font-size:11px;font-weight:600;">non fourni</span></div>`;
    const id='d'+(++_docSeq);window._docStore[id]=u;
    return `<button onclick="event.stopPropagation();viewDoc('${id}','${lb}')" style="display:flex;align-items:center;gap:10px;width:100%;background:#0ea5e918;border:1.5px solid #0ea5e966;border-radius:12px;padding:12px 14px;color:#7dd3fc;font-family:'Space Grotesk',sans-serif;font-weight:800;font-size:14px;cursor:pointer;text-align:left;"><span style="font-size:20px;">${ic}</span>Voir ${lb}<span style="margin-left:auto;font-size:16px;">›</span></button>`;
  }).join('')+`</div>`;
}
function _dirDocChip(url,icon,label){
  return url?`<a href="${url}" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:4px;background:#0ea5e922;border:1px solid #0ea5e955;color:#7dd3fc;border-radius:8px;padding:5px 10px;font-size:11px;font-weight:800;text-decoration:none;">${icon} ${label}</a>`:`<span style="display:inline-flex;align-items:center;gap:4px;background:#ffffff08;border:1px solid #ffffff15;color:#555;border-radius:8px;padding:5px 10px;font-size:11px;">${icon} ${label} non fourni</span>`;
}
window.openDirOwnerDetail=async(ownerUid)=>{
  openModal('modalDirOwnerDetail');
  const body=document.getElementById('dirOwnerDetailBody');
  body.innerHTML='<div style="text-align:center;color:#7dd3fc;padding:24px;font-size:12px;">Chargement…</div>';
  try{
    const oSnap=await getDoc(doc(db,'users',ownerUid));
    if(!oSnap.exists()){body.innerHTML='<div style="text-align:center;color:#DF0024;padding:24px;">Propriétaire introuvable.</div>';return;}
    const u={id:ownerUid,...oSnap.data()};
    const loc=dirOwnersLocData[ownerUid];
    const locIsFresh=loc&&loc.updatedAt&&(Date.now()-(loc.updatedAt?.toDate?.()?.getTime()||0))<10*60*1000;
    let recvHtml='<div style="text-align:center;color:#555;padding:16px;font-size:12px;">Chargement des receveurs…</div>';
    body.innerHTML=`
      <div style="text-align:center;margin-bottom:16px;">
        <div style="width:60px;height:60px;border-radius:30px;background:#0ea5e922;display:flex;align-items:center;justify-content:center;font-size:28px;margin:0 auto 8px;">🚌</div>
        <div style="font-weight:900;font-size:18px;">${_escH(u.name||'—')}</div>
        <div style="color:#888;font-size:13px;">${_escH(u.email||'—')}</div>
        <div style="margin-top:8px;">${statusBadge(u.status)}</div>
      </div>
      <div style="background:#0f2016;border-radius:14px;padding:14px;margin-bottom:16px;display:grid;grid-template-columns:1fr 1fr;gap:4px 12px;">
        ${_dirDetailField('GIE / Organisation',u.company||u.org||'—')}
        ${_dirDetailField('Téléphone',u.phone||'—')}
        ${_dirDetailField('Wallet',u.walletId||'—')}
        ${_dirDetailField('Solde',fmt(u.balance||0)+' F')}
        ${_dirDetailField('Bus',u.vehicle||'—')}
        ${_dirDetailField('Ligne / Zone',(u.ligne||'—')+' · '+(u.zone||'—'))}
        ${_dirDetailField('Recettes du jour',fmt(u.today||0)+' F')}
        ${_dirDetailField('Position GPS',locIsFresh?'🛰️ En ligne · '+(loc.updatedAt?.toDate?.()?.toLocaleTimeString('fr-FR')||''):'📡 Non partagée')}
      </div>
      ${locIsFresh?`<button class="admin-action-btn btn-info" style="width:100%;margin-bottom:16px;" onclick="closeModal('modalDirOwnerDetail');focusDirOwnerOnMap('${ownerUid}')">📍 Voir sur la carte</button>`:''}
      <div style="font-size:11px;font-weight:800;color:#7dd3fc;letter-spacing:1px;text-transform:uppercase;margin-bottom:10px;">🎫 Receveur(s) lié(s)</div>
      <div id="dirOwnerDetailReceivers">${recvHtml}</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px;">
        ${u.status==='approved'?`<button class="admin-action-btn btn-suspend" onclick="dirSuspendUser('${ownerUid}');closeModal('modalDirOwnerDetail')">⚠️ Suspendre</button>`:''}
        ${u.status==='suspended'?`<button class="admin-action-btn btn-approve" onclick="dirReactivateUser('${ownerUid}');closeModal('modalDirOwnerDetail')">♻️ Réactiver</button>`:''}
      </div>`;
    // Charge les receveurs liés à ce propriétaire (approuvés ou en attente)
    const recvCont=document.getElementById('dirOwnerDetailReceivers');
    try{
      const rSnap=await getDocs(query(collection(db,'users'),where('role','==','receiver'),where('approvedOwnerUids','array-contains',ownerUid)));
      let receivers=rSnap.docs.map(d=>({id:d.id,...d.data()}));
      if(!receivers.length){
        // fallback: candidatures en attente (pas encore approuvées) liées à ce propriétaire
        try{const pSnap=await getDocs(query(collection(db,'users'),where('role','==','receiver'),where('pendingOwnerUids','array-contains',ownerUid)));receivers=pSnap.docs.map(d=>({id:d.id,...d.data()}));}catch(e2){}
      }
      if(!receivers.length){recvCont.innerHTML='<div style="text-align:center;color:#555;padding:16px;font-size:12px;background:#ffffff08;border-radius:12px;">Aucun receveur lié à ce propriétaire.</div>';return;}
      recvCont.innerHTML=receivers.map(r=>{
        const initials=(r.name||'??').split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
        return `<div class="dir-recv-row" style="cursor:pointer;" onclick="openDirReceiverDetail('${r.id}','${ownerUid}')">
          <div class="dir-recv-avatar">${initials}</div>
          <div style="flex:1;min-width:0;">
            <div style="font-weight:800;font-size:13px;color:#e2e8f0;">${_escH(r.name||'—')}</div>
            <div style="font-size:11px;color:#555;">${_escH(r.vehicle||'—')} · ${_escH(r.ligne||'—')}</div>
          </div>
          <div style="text-align:right;">${statusBadge(r.status)}<div style="font-size:11px;color:#0ea5e9;margin-top:2px;">👆 Voir</div></div>
        </div>`;
      }).join('');
    }catch(e){console.warn('[dirOwnerDetail receivers]',e);recvCont.innerHTML='<div style="text-align:center;color:#DF0024;padding:16px;font-size:12px;">Erreur de chargement des receveurs.</div>';}
  }catch(e){body.innerHTML='<div style="text-align:center;color:#DF0024;padding:24px;">Erreur: '+e.message+'</div>';}
};
window.openDirReceiverDetail=async(receiverUid,backOwnerUid)=>{
  closeModal('modalDirOwnerDetail');
  openModal('modalDirReceiverDetail');
  const body=document.getElementById('dirReceiverDetailBody');
  body.innerHTML='<div style="text-align:center;color:#FF6B00;padding:24px;font-size:12px;">Chargement…</div>';
  try{
    const rSnap=await getDoc(doc(db,'users',receiverUid));
    if(!rSnap.exists()){body.innerHTML='<div style="text-align:center;color:#DF0024;padding:24px;">Receveur introuvable.</div>';return;}
    const r={id:receiverUid,...rSnap.data()};
    body.innerHTML=`
      <div style="text-align:center;margin-bottom:16px;">
        <div style="width:60px;height:60px;border-radius:30px;background:#FF6B0022;display:flex;align-items:center;justify-content:center;font-size:28px;margin:0 auto 8px;">🎫</div>
        <div style="font-weight:900;font-size:18px;">${_escH(r.name||'—')}</div>
        <div style="color:#888;font-size:13px;">${_escH(r.email||'—')}</div>
        <div style="margin-top:8px;">${statusBadge(r.status)}</div>
      </div>
      <div style="background:#0f2016;border-radius:14px;padding:14px;margin-bottom:16px;display:grid;grid-template-columns:1fr 1fr;gap:4px 12px;">
        ${_dirDetailField('Téléphone',r.phone||'—')}
        ${_dirDetailField('CNI',r.cni||'—')}
        ${_dirDetailField('Adresse',r.address||'—')}
        ${_dirDetailField('Wallet',r.walletId||'—')}
        ${_dirDetailField('Solde',fmt(r.balance||0)+' F')}
        ${_dirDetailField('GIE',r.gie||'—')}
        ${_dirDetailField('Bus',r.vehicle||'—')}
        ${_dirDetailField('Ligne / Zone',(r.ligne||'—')+' · '+(r.zone||'—'))}
        ${_dirDetailField('Recettes du jour',fmt(r.today||0)+' F')}
        ${_dirDetailField('Tickets émis',r.count||0)}
      </div>
      <div style="font-size:11px;font-weight:800;color:#7dd3fc;letter-spacing:1px;text-transform:uppercase;margin-bottom:8px;">📎 Documents</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:16px;">
        ${_dirDocChip(r.cvUrl,'📄','CV')}
        ${_dirDocChip(r.diplomaUrl,'🎓','Diplôme')}
        ${_dirDocChip(r.photoUrl,'🪪','Photo')}
        ${_dirDocChip(r.idDocRectoUrl,'🆔','CNI recto')}
        ${_dirDocChip(r.idDocVersoUrl,'🆔','CNI verso')}
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="admin-action-btn btn-info" onclick="openAssignBusDir('${receiverUid}','${_escA(r.name||'')}');closeModal('modalDirReceiverDetail')">🚌 ${r.gie?'Modifier Bus':'Assigner Bus'}</button>
        ${r.status==='approved'?`<button class="admin-action-btn btn-suspend" onclick="dirSuspendUser('${receiverUid}');closeModal('modalDirReceiverDetail')">⚠️ Suspendre</button>`:''}
        ${r.status==='suspended'?`<button class="admin-action-btn btn-approve" onclick="dirReactivateUser('${receiverUid}');closeModal('modalDirReceiverDetail')">♻️ Réactiver</button>`:''}
      </div>
      ${backOwnerUid?`<button class="btn btn-secondary btn-full" style="margin-top:14px;" onclick="openDirReceiverBack('${backOwnerUid}')">← Retour au propriétaire</button>`:''}
    `;
  }catch(e){body.innerHTML='<div style="text-align:center;color:#DF0024;padding:24px;">Erreur: '+e.message+'</div>';}
};
window.openDirReceiverBack=(ownerUid)=>{closeModal('modalDirReceiverDetail');openDirOwnerDetail(ownerUid);};

async function loadDirReceivers(){
  const cont=document.getElementById('dirReceiversList');
  try{
    const snap=await getDocs(query(collection(db,'users'),where('role','==','receiver'),where('directeurUid','==',S.uid)));
    if(snap.empty){cont.innerHTML='<div style="text-align:center;color:#555;padding:30px;font-size:13px;">Aucun receveur.</div>';return;}
    cont.innerHTML=snap.docs.map(d=>{const u={id:d.id,...d.data()};const initials=(u.name||'??').split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();const linkedCount=(u.linkedOwnerUids||[]).length;const approvedByOwner=!!u.approvedOwnerUid;const isActive=u.status==='approved';let candStatusLabel,candStatusColor;if(isActive&&approvedByOwner){candStatusLabel='✅ Approuvé par propriétaire';candStatusColor='#34d399';}else if(isActive&&!approvedByOwner){candStatusLabel='✅ Activé par le Directeur';candStatusColor='#34d399';}else if(!isActive&&(u.pendingOwnerUids||[]).length){candStatusLabel='📥 Candidature en attente';candStatusColor='#FF6B00';}else{candStatusLabel='⏳ En attente d\'approbation';candStatusColor='#FF6B00';}return`<div class="dir-card"><div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;"><div class="dir-recv-avatar">${initials}</div><div style="flex:1;min-width:0;"><div style="font-weight:800;color:#e2e8f0;">${_escH(u.name||'—')}</div><div style="font-size:11px;color:#888;">${_escH(u.email||'—')} · ${_escH(u.phone||'—')}</div><div style="font-size:11px;color:#888;">🪪 ${u.cni||'—'} · 📍 ${_escH(u.address||'—')}</div>${u.gie?`<div style="font-size:11px;color:#0ea5e9;margin-top:2px;">🚌 ${_escH(u.gie)} · ${_escH(u.vehicle)} · Ligne ${_escH(u.ligne)} · Zone ${_escH(u.zone||'—')}</div><div style="font-size:11px;color:#7dd3fc;">🛣️ ${u.trajet||'—'} · Section ${u.section||'—'} · ${fmt(u.prix||0)} F</div>`:'<div style="font-size:11px;color:#FF6B00;">⚠️ Aucun bus assigné</div>'}<div style="font-size:11px;color:${candStatusColor};margin-top:2px;">${candStatusLabel} · 🔗 ${linkedCount} proprio${linkedCount>1?'s':''}</div><div style="font-size:11px;color:#888;margin-top:2px;">💳 ${_escH(u.walletId||'—')} · Recettes jour: <strong style="color:#34d399;">${fmt(u.today||0)} F</strong> · Solde: <strong style="color:#FDEF42;">${fmt(u.balance||0)} F</strong></div></div><div>${statusBadge(u.status)}</div></div><div style="display:flex;gap:8px;flex-wrap:wrap;"><button class="admin-action-btn btn-info" onclick="openAssignBusDir('${u.id}','${_escA(u.name||'')}')">🚌 ${u.gie?'Modifier Bus':'Assigner Bus'}</button>${u.status==='approved'?`<button class="admin-action-btn btn-suspend" onclick="dirSuspendUser('${u.id}')">⚠️ Suspendre</button>`:''} ${u.status==='suspended'?`<button class="admin-action-btn btn-approve" onclick="dirReactivateUser('${u.id}')">♻️ Réactiver</button>`:''}</div></div>`;}).join('');
  }catch(e){cont.innerHTML='<div style="color:#DF0024;padding:16px;">Erreur chargement receveurs.</div>';}
}

window.dirApproveReceiver=async(recvUid,recvName)=>{document.getElementById('assignRecvName').textContent='Receveur: '+recvName;document.getElementById('assignRecvUid').value=recvUid;try{const snap=await getDoc(doc(db,'users',recvUid));const d=snap.data();document.getElementById('assignGIE').value=d.gie||S.profile.org||'';document.getElementById('assignVehicle').value=d.vehicle||'';document.getElementById('assignLigne').value=d.ligne||'';document.getElementById('assignZone').value=d.zone||'';}catch(e){}openModal('modalAssignBus');};
window.openAssignBusDir=async(recvUid,recvName)=>{document.getElementById('assignRecvName').textContent='Receveur: '+recvName;document.getElementById('assignRecvUid').value=recvUid;try{const snap=await getDoc(doc(db,'users',recvUid));const d=snap.data();document.getElementById('assignGIE').value=d.gie||'';document.getElementById('assignVehicle').value=d.vehicle||'';document.getElementById('assignLigne').value=d.ligne||'';document.getElementById('assignZone').value=d.zone||'';}catch(e){}openModal('modalAssignBus');};
window.doAssignBus=async()=>{
  const uid=document.getElementById('assignRecvUid').value;const gie=document.getElementById('assignGIE').value.trim();const vehicle=document.getElementById('assignVehicle').value.trim();const ligne=document.getElementById('assignLigne').value.trim();const zone=document.getElementById('assignZone').value.trim();
  if(!gie||!vehicle||!ligne||!zone){notify('⚠️','Champs','Tous les champs sont requis.');return;}
  loader('Assignation…');
  try{await updateDoc(doc(db,'users',uid),{gie,vehicle,ligne,zone,status:'approved',approvedByDir:S.uid});loader('',false);closeModal('modalAssignBus');notify('✅','Bus assigné','Receveur activé.');if(S.role==='directeur'){loadDirFullDashboard();loadDirReceivers();}else loadAdminDashboard();}
  catch(e){loader('',false);notify('❌','Erreur',e.message);}
};
window.dirApproveOwner=async(ownerUid,notifId,ownerName)=>{loader('Approbation…');try{await updateDoc(doc(db,'users',ownerUid),{status:'approved',approvedByDir:S.uid});await updateDoc(doc(db,'notifications',notifId),{processed:true,read:true});loader('',false);notify('✅','Propriétaire approuvé',ownerName);loadDirFullDashboard();}catch(e){loader('',false);notify('❌','Erreur',e.message);}};
window.dirRejectOwner=async(ownerUid,notifId)=>{loader('Refus…');try{await updateDoc(doc(db,'users',ownerUid),{status:'rejected'});await updateDoc(doc(db,'notifications',notifId),{processed:true,read:true});loader('',false);notify('❌','Refusé','Propriétaire refusé.');loadDirFullDashboard();}catch(e){loader('',false);notify('❌','Erreur',e.message);}};
window.dirRejectUser=async(uid,role)=>{loader('Refus…');try{await updateDoc(doc(db,'users',uid),{status:'rejected'});loader('',false);notify('❌','Refusé','Compte refusé.');loadDirFullDashboard();}catch(e){loader('',false);notify('❌','Erreur',e.message);}};
window.dirSuspendUser=async(uid)=>{try{await updateDoc(doc(db,'users',uid),{status:'suspended'});notify('⚠️','Suspendu','Compte suspendu.');loadDirFullDashboard();loadDirOwners();loadDirReceivers();}catch(e){notify('❌','Erreur',e.message);}};
window.dirReactivateUser=async(uid)=>{try{await updateDoc(doc(db,'users',uid),{status:'approved'});notify('♻️','Réactivé','Compte réactivé.');loadDirFullDashboard();loadDirOwners();loadDirReceivers();}catch(e){notify('❌','Erreur',e.message);}};

window.dirApproveChauffeur=async(chUid,chName)=>{document.getElementById('assignChName').textContent='Chauffeur: '+chName;document.getElementById('assignChUid').value=chUid;['assignChGIE','assignChVehicle','assignChLigne','assignChZone'].forEach(id=>document.getElementById(id).value='');await loadAssignChReceivers();openModal('modalAssignChauffeur');};
async function loadAssignChReceivers(){
  const sel=document.getElementById('assignChReceiver');if(!sel)return;
  sel.innerHTML='<option value="">Chargement…</option>';
  try{const snap=await getDocs(query(collection(db,'users'),where('role','==','receiver'),where('directeurUid','==',S.uid),where('status','==','approved')));sel.innerHTML='<option value="">— Choisir un receveur —</option>';if(snap.empty){sel.innerHTML='<option value="">Aucun receveur approuvé</option>';return;}snap.docs.forEach(d=>{const u=d.data();const opt=document.createElement('option');opt.value=d.id;opt.textContent=`${u.name} · ${u.vehicle||'sans bus'} · ${u.ligne||'—'}`;opt.dataset.gie=u.gie||'';opt.dataset.vehicle=u.vehicle||'';opt.dataset.ligne=u.ligne||'';opt.dataset.zone=u.zone||'';sel.appendChild(opt);});}catch(e){sel.innerHTML='<option value="">Erreur</option>';}
}
window.chFillFromReceiver=()=>{const sel=document.getElementById('assignChReceiver');const opt=sel?.selectedOptions?.[0];if(!opt||!opt.value)return;document.getElementById('assignChGIE').value=opt.dataset.gie||'';document.getElementById('assignChVehicle').value=opt.dataset.vehicle||'';document.getElementById('assignChLigne').value=opt.dataset.ligne||'';document.getElementById('assignChZone').value=opt.dataset.zone||'';};
window.doAssignChauffeur=async()=>{
  const chUid=document.getElementById('assignChUid').value;const recvUid=document.getElementById('assignChReceiver').value;
  const gie=document.getElementById('assignChGIE').value.trim();const vehicle=document.getElementById('assignChVehicle').value.trim();
  const ligne=document.getElementById('assignChLigne').value.trim();const zone=document.getElementById('assignChZone').value.trim();
  if(!recvUid||!gie||!vehicle||!ligne||!zone){notify('⚠️','Champs','Receveur et infos bus requis.');return;}
  loader('Assignation chauffeur…');
  try{
    await updateDoc(doc(db,'users',chUid),{receiverUid:recvUid,gie,vehicle,ligne,zone,status:'approved',busStatus:'en_service',techStatus:'actif',receiverStatus:'actif',approvedByDir:S.uid});
    await updateDoc(doc(db,'users',recvUid),{chauffeurUid:chUid});
    loader('',false);closeModal('modalAssignChauffeur');notify('✅','Chauffeur activé',vehicle+' · '+ligne);
    if(S.role==='directeur')loadDirFullDashboard();else loadAdminDashboard();
  }catch(e){loader('',false);notify('❌','Erreur',e.message);}
};

window.switchChauffeurTab=(tab)=>{
  document.querySelectorAll('#screenChauffeur .tab-content').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.ch-nav-btn').forEach(b=>b.classList.remove('active'));
  document.getElementById('chTab-'+tab)?.classList.add('active');
  document.getElementById('cnav-'+tab)?.classList.add('active');
  if(tab==='recettes')loadChRecettes();
  if(tab==='receveur')loadChReceveur();
  if(tab==='bus'){loadChBusPanel();if(S.role==='owner')initChBusMap();}
};
function initChauffeurDashboard(){
  updateChHomeUI(S.profile);
  loadChBusPanel();
  loadChVersements();
  loadChAlerts();
  attachChListeners();
  if(S.role==='owner'){attachChCandidaturesListener();attachChPendingVersListener();}
}
function updateChHomeUI(p){
  const bs=p.busStatus||'hors_service';const ts=p.techStatus||'actif';const rs=p.receiverStatus||'absent';
  const bsEl=document.getElementById('chBusStatus');if(bsEl){bsEl.textContent=bs==='en_service'?'En service':'Hors service';bsEl.style.color=bs==='en_service'?'#059669':'#DF0024';}
  const tsEl=document.getElementById('chTechStatus');if(tsEl){tsEl.textContent=ts==='actif'?'Actif':ts==='panne'?'Panne':'Maintenance';tsEl.style.color=ts==='actif'?'#059669':'#DF0024';}
  const btn=document.getElementById('chToggleServiceBtn');if(btn)btn.textContent=bs==='en_service'?'⏸️ Mettre hors service':'🚌 Mettre en service';
}
function attachChListeners(){
  if(unsubChProfile)unsubChProfile();
  unsubChProfile=onSnapshot(doc(db,'users',S.uid),snap=>{if(!snap.exists())return;S.profile={...S.profile,...snap.data()};updateChHomeUI(S.profile);loadChBusPanel();if(document.getElementById('chTab-receveur')?.classList.contains('active'))loadChReceveur();});
  attachChReceiverListener();
  attachChTicketsListener();
  attachChNotifListener();
  attachChVersementsListener();
}
function attachChReceiverListener(){
  if(unsubChReceiver)unsubChReceiver();
  const recvUid=S.profile?.receiverUid;if(!recvUid)return;
  unsubChReceiver=onSnapshot(doc(db,'users',recvUid),snap=>{
    if(!snap.exists())return;
    const r=snap.data();
    document.getElementById('chTodayRev').textContent=fmt(r.today||0)+' F';
    document.getElementById('chTripCount').textContent=r.count||0;
    const sdEl=document.getElementById('chStatDay');if(sdEl)sdEl.textContent=fmt(r.today||0);
    loadChAlerts(r);
  });
}
function attachChTicketsListener(){
  if(unsubChTickets)unsubChTickets();
  const recvUid=S.profile?.receiverUid;if(!recvUid){renderChPayments([],'chHomePayments');renderChPayments([],'chLivePayments');return;}
  const q=query(collection(db,'tickets'),where('busUid','==',recvUid),orderBy('ts','desc'),limit(25));
  unsubChTickets=onSnapshot(q,snap=>{const tickets=snap.docs.map(d=>({id:d.id,...d.data()}));chLastTickets=tickets;renderChPayments(tickets.slice(0,5),'chHomePayments');renderChPayments(tickets,'chLivePayments');updateChPeriodTotals(tickets);});
}
function attachChVersementsListener(){
  if(unsubChVersements)unsubChVersements();
  const q=query(collection(db,'users',S.uid,'versements'),orderBy('ts','desc'),limit(30));
  unsubChVersements=onSnapshot(q,snap=>renderChVersements(snap.docs.map(d=>({id:d.id,...d.data()}))));
}
const _chSeenNotif=new Set(),_chSeenKey=new Set();
function attachChNotifListener(){
  if(unsubChNotif)unsubChNotif();
  const q=query(collection(db,'notifications'),where('toUid','==',S.uid),where('read','==',false));
  let first=true;
  unsubChNotif=onSnapshot(q,snap=>{
    const badge=document.getElementById('chBellBadge');
    if(badge){badge.textContent=snap.size;badge.className='bell-badge'+(snap.size>0?' show':'');}
    const now=Date.now(),FRESH=2*60*1000;let shown=0,old=0;
    snap.docChanges().forEach(ch=>{
      if(ch.type!=='added')return;
      const id=ch.doc.id;if(_chSeenNotif.has(id))return;_chSeenNotif.add(id);
      const d=ch.doc.data();
      const t=d.ts?.toMillis?.();
      const fresh=!first&&t&&(now-t)<FRESH;
      // Les candidatures restent visibles dans l'onglet Receveur : on ne les marque jamais comme lues.
      const isCand=d.type==='receiver_candidature';
      const dupKey=d.type+'|'+(d.receiverUid||d.passenger||'');if(isCand||_chSeenKey.has(dupKey)){old+=0;}else if(fresh&&shown<3){_chSeenKey.add(dupKey);setTimeout(()=>_chSeenKey.delete(dupKey),30000);shown++;showChToast(d.type,d);playNotifSound();pushNative('TataPay — '+(d.type||'Notification'),d.message||d.receiverName||'');}
      else old++;
      if(!isCand)updateDoc(doc(db,'notifications',id),{read:true}).catch(()=>{});
    });
    if(first&&old>0){const c=old;setTimeout(()=>{try{notify('🔔','Notifications',c+' ancienne'+(c>1?'s':'')+' notification'+(c>1?'s':'')+' (voir la cloche).');}catch(e){}},800);}
    first=false;
  });
}
function renderChPayments(tickets,contId){
  const cont=document.getElementById(contId);if(!cont)return;
  if(!tickets.length){cont.innerHTML='<div style="color:#555;font-size:13px;text-align:center;padding:12px;">Aucun paiement récent.</div>';return;}
  cont.innerHTML=tickets.map(t=>`<div class="ch-live-row"><div style="width:36px;height:36px;border-radius:12px;background:#05966922;display:flex;align-items:center;justify-content:center;font-size:16px;">🎫</div><div style="flex:1;"><div style="font-weight:800;font-size:13px;">${_escH(t.passenger||'Passager')}</div><div style="font-size:11px;color:#888;font-family:'JetBrains Mono',monospace;">${_escH(t.from||'—')}→${_escH(t.to||'—')} · ${t.time||''}</div></div><div style="font-weight:900;color:#34d399;font-size:14px;">+${fmt(t.price)} F</div></div>`).join('');
}
function renderChVersements(items){
  const cont=document.getElementById('chVersementsList');if(!cont)return;
  if(!items.length){cont.innerHTML='<div style="color:#555;font-size:13px;text-align:center;padding:20px;">Aucun versement enregistré.</div>';return;}
  cont.innerHTML=items.map(v=>{const d=v.ts?.toDate?.()?.toLocaleDateString('fr-FR')||'—';return`<div class="ch-card"><div style="display:flex;justify-content:space-between;align-items:center;"><div><div style="font-weight:800;font-size:14px;">Versement receveur</div><div style="font-size:11px;color:#888;">${d} · Ref: ${_escH(v.ref||'—')}</div></div><div style="font-weight:900;color:#34d399;font-size:16px;">${fmt(v.amount)} F</div></div></div>`;}).join('');
}
async function loadChVersements(){try{const snap=await getDocs(query(collection(db,'users',S.uid,'versements'),orderBy('ts','desc'),limit(30)));renderChVersements(snap.docs.map(d=>({id:d.id,...d.data()})));}catch(e){}}
function updateChPeriodTotals(tickets){
  const now=new Date();const startDay=new Date(now.getFullYear(),now.getMonth(),now.getDate());
  const startWeek=new Date(startDay);startWeek.setDate(startWeek.getDate()-6);
  const startMonth=new Date(now.getFullYear(),now.getMonth(),1);
  const starts={jour:startDay,semaine:startWeek,mois:startMonth};
  const start=starts[chCurrentPeriod]||startDay;
  let total=0,count=0;tickets.forEach(t=>{const dt=t.ts?.toDate?.();if(!dt||dt<start)return;total+=t.price||0;count++;});
  document.getElementById('chPeriodTotal').textContent=fmt(total);
  document.getElementById('chPeriodTrips').textContent=count;
  const smEl=document.getElementById('chStatMonth');if(smEl)smEl.textContent=fmt(tickets.filter(t=>{const dt=t.ts?.toDate?.();return dt&&dt>=startMonth;}).reduce((s,t)=>s+(t.price||0),0));
}
window.chSetPeriod=(p,btn)=>{chCurrentPeriod=p;document.querySelectorAll('.ch-ptab').forEach(b=>b.classList.remove('active'));btn.classList.add('active');updateChPeriodTotals(chLastTickets);};
function loadChRecettes(){loadChVersements();loadChStats();}
async function loadChReceveur(){
  const p=S.profile;const cont=document.getElementById('chRecvPerfList');
  if(S.role==='owner')loadChCandidatures();
  if(!p.receiverUid){document.getElementById('chRecvName').textContent='—';document.getElementById('chRecvEmail').textContent='Non assigné';document.getElementById('chRecvStatusBadge').innerHTML='<span class="ch-badge ch-badge-pend">Non assigné</span>';document.getElementById('chRecvDetails').textContent='En attente d\'assignation par le directeur.';if(cont)cont.innerHTML='<div style="color:#555;font-size:13px;text-align:center;padding:12px;">Aucune donnée.</div>';return;}
  try{
    const snap=await getDoc(doc(db,'users',p.receiverUid));if(!snap.exists())return;
    const r=snap.data();const rs=p.receiverStatus||'actif';
    await _fillDocsFromStorage(p.receiverUid,r);
    document.getElementById('chRecvName').textContent=r.name||'—';
    {const av=document.getElementById('chRecvAvatar');if(av){av.innerHTML='🎫';}}
    document.getElementById('chRecvEmail').textContent=r.email||'—';
    const badgeMap={actif:['ch-badge-ok','Actif'],absent:['ch-badge-warn','Absent'],remplace:['ch-badge-err','Remplacé']};
    const [cls,lbl]=badgeMap[rs]||badgeMap.actif;
    document.getElementById('chRecvStatusBadge').innerHTML=`<span class="ch-badge ${cls}">${lbl}</span>`;
    document.getElementById('chRecvDetails').innerHTML=`
      📞 ${_escH(r.phone||'—')}<br>
      📍 ${_escH(r.address||'—')}<br>
      💳 Wallet: <code style="color:#FF6B00;">${_escH(r.walletId||'—')}</code><br>
      🚌 ${r.gie||p.gie||'—'} · ${r.vehicle||p.vehicle||'—'} · Ligne ${r.ligne||p.ligne||'—'} · Zone ${r.zone||p.zone||'—'}<br>
      🛣️ Trajet: ${r.trajet||p.trajet||'—'} · Section ${r.section||p.section||'—'}<br>
      📊 Recettes jour: <strong style="color:#34d399;">${fmt(r.today||0)} FCFA</strong> · Tickets: <strong>${r.count||0}</strong> · Solde: <strong style="color:#FDEF42;">${fmt(r.balance||0)} F</strong>
      <div style="margin-top:12px;">${_docGallery(r)}</div>
      <div style="margin-top:6px;">
        <button class="admin-action-btn btn-delete" onclick="ownerDeleteReceiver('${p.receiverUid}','${_escA(r.name||'')}')">🗑️ Supprimer ce receveur</button>
      </div>`;
    const tkSnap=await getDocs(query(collection(db,'tickets'),where('busUid','==',p.receiverUid),orderBy('ts','desc'),limit(7)));
    if(cont){if(!tkSnap.size){cont.innerHTML='<div style="color:#555;font-size:13px;text-align:center;padding:12px;">Aucune activité récente.</div>';}else{cont.innerHTML=tkSnap.docs.map(d=>{const t=d.data();const dt=t.ts?.toDate?.()?.toLocaleDateString('fr-FR')||'—';return`<div class="ch-live-row"><div style="flex:1;"><div style="font-weight:700;font-size:13px;">${dt} · ${_escH(t.from||'—')}→${_escH(t.to||'—')}</div></div><div style="font-weight:800;color:#34d399;">${fmt(t.price)} F</div></div>`;}).join('');}}
    try{
      const perfSnap=await getDocs(query(collection(db,'tickets'),where('busUid','==',p.receiverUid),orderBy('ts','desc'),limit(200)));
      const perfTickets=perfSnap.docs.map(d=>d.data());
      const now=new Date();const dayStart=new Date(now.getFullYear(),now.getMonth(),now.getDate());
      const labels=[];const data=[];
      for(let i=6;i>=0;i--){const d=new Date(dayStart);d.setDate(d.getDate()-i);const ds=d.toLocaleDateString('fr-FR');labels.push(d.toLocaleDateString('fr-FR',{weekday:'short'}));data.push(perfTickets.filter(t=>t.ts?.toDate?.()?.toLocaleDateString('fr-FR')===ds).reduce((s,t)=>s+(t.price||0),0));}
      const chartCard=document.getElementById('chRecvPerfChartCard');
      if(perfTickets.length&&chartCard){
        chartCard.style.display='block';
        if(chRecvPerfChartInst)chRecvPerfChartInst.destroy();
        const rpCtx=document.getElementById('chRecvPerfChart');
        if(rpCtx)chRecvPerfChartInst=new Chart(rpCtx,{type:'bar',data:{labels,datasets:[{label:'FCFA',data,backgroundColor:'#34d399',borderRadius:6,borderSkipped:false}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{ticks:{color:'#666',font:{size:10}},grid:{display:false}},y:{ticks:{color:'#666',font:{size:10},callback:v=>fmt(v/1000)+'k'},grid:{color:'#05966910'}}}}});
      }else if(chartCard){chartCard.style.display='none';}
    }catch(e){console.warn('[chRecvPerfChart]',e);}
  }catch(e){if(cont)cont.innerHTML='<div style="color:#DF0024;padding:12px;">Erreur chargement.</div>';}
}
window.ownerDeleteReceiver=async(receiverUid,name='')=>{
  if(!confirm(`Supprimer définitivement ${name||'ce receveur'} ? Il perdra son accès et devra se réinscrire.`))return;
  loader('Suppression…');
  try{
    const p=S.profile;
    await updateDoc(doc(db,'users',S.uid),{receiverUid:''});
    try{await deleteDoc(doc(db,'users',receiverUid));}catch(e){console.warn('[ownerDeleteReceiver] delete receiver doc',e);}
    S.profile.receiverUid='';
    loader('',false);
    notify('✅','Receveur supprimé',`${name||'Le receveur'} a été retiré de votre bus.`);
    await loadChReceveur();
  }catch(e){loader('',false);notify('❌','Erreur',e.message);}
};
function loadChBusPanel(){
  const p=S.profile;
  document.getElementById('chBusGie').textContent=p.gie||'—';
  document.getElementById('chBusVehicle').textContent=p.vehicle||'—';
  document.getElementById('chBusLigne').textContent=p.ligne||'—';
  document.getElementById('chBusZone').textContent=p.zone||'—';
  const ts=p.techStatus||'actif';const bs=p.busStatus||'hors_service';
  const techMap={actif:['ch-badge-ok','Actif'],panne:['ch-badge-err','Panne'],maintenance:['ch-badge-warn','Maintenance']};
  const [tCls,tLbl]=(techMap[ts]||techMap.actif);
  document.getElementById('chBusTechBadge').innerHTML=`<span class="ch-badge ${tCls}">${tLbl}</span>`;
  document.getElementById('chBusOpBadge').innerHTML=`<span class="ch-badge ${bs==='en_service'?'ch-badge-ok':'ch-badge-warn'}">${bs==='en_service'?'En service':'Hors service'}</span>`;
  const geoCard=document.getElementById('chGeoBtn')?.closest('.ch-card');
  if(geoCard)geoCard.style.display=(S.role==='chauffeur'||S.role==='owner')?'block':'none';
  const mapSec=document.getElementById('chOwnerMapSection');
  if(mapSec)mapSec.style.display=S.role==='owner'?'block':'none';
}
function attachChCandidaturesListener(){
  if(unsubChCandidatures)unsubChCandidatures();
  try{
    const q=query(collection(db,'notifications'),where('toUid','==',S.uid),where('type','==','receiver_candidature'));
    unsubChCandidatures=onSnapshot(q,snap=>{
      const items=snap.docs.map(d=>({id:d.id,...d.data()})).filter(n=>!n.accepted&&!n.rejected);
      renderChCandidatures(items);
    });
  }catch(e){console.warn('[cand listener]',e);}
}
async function loadChCandidatures(){
  try{
    const snap=await getDocs(query(collection(db,'notifications'),where('toUid','==',S.uid),where('type','==','receiver_candidature')));
    const items=snap.docs.map(d=>({id:d.id,...d.data()})).filter(n=>!n.accepted&&!n.rejected);
    renderChCandidatures(items);
  }catch(e){console.warn('[cand load]',e);}
}
let _candRenderTok=0;
async function renderChCandidatures(rawItems){
  const tok=++_candRenderTok;
  let items=rawItems;
  try{
    const checks=await Promise.all(rawItems.map(async n=>{
      if(!n.receiverUid)return{n,ok:false,ghost:true};
      try{const sn=await getDoc(doc(db,'users',n.receiverUid));return{n,ok:sn.exists()&&sn.data().status==='pending',ghost:!sn.exists(),doc:sn.exists()?sn.data():null};}
      catch(e){return{n,ok:true,ghost:false,doc:null};}
    }));
    if(tok!==_candRenderTok)return;
    // compte supprimé : la candidature est orpheline, on la retire pour de bon
    checks.filter(c=>c.ghost).forEach(c=>{deleteDoc(doc(db,'notifications',c.n.id)).catch(()=>{});});
    // on complète chaque candidature avec les documents (CV, diplôme, photo, CNI) du profil receveur,
    // que la notification elle-même ne contient pas — ils ont été uploadés à l'inscription.
    items=checks.filter(c=>c.ok).map(c=>({...c.n,...(c.doc?{photoUrl:c.doc.photoUrl,idDocRectoUrl:c.doc.idDocRectoUrl,idDocVersoUrl:c.doc.idDocVersoUrl,diplomaUrl:c.doc.diplomaUrl,cvUrl:c.doc.cvUrl}:{})}));
    await Promise.all(items.map(it=>_fillDocsFromStorage(it.receiverUid,it)));
  }catch(e){console.warn('[renderChCandidatures] vérification',e);}
  if(tok!==_candRenderTok)return;
  const sec=document.getElementById('chCandSection');
  const list=document.getElementById('chCandList');
  const cnt=document.getElementById('chCandCount');
  if(!sec||!list)return;
  if(S.role!=='owner'){sec.style.display='none';return;}
  sec.style.display='block';
  if(cnt)cnt.textContent=`(${items.length})`;
  if(!items.length){list.innerHTML='<div style="color:#555;font-size:13px;text-align:center;padding:12px;">Aucune candidature en attente.</div>';return;}
  list.innerHTML=items.map(n=>{
    const initials=(n.receiverName||'?').split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
    const docChip=(url,icon,label)=>url?`<a href="${url}" target="_blank" rel="noopener" onclick="event.stopPropagation()" style="display:inline-flex;align-items:center;gap:4px;background:#0ea5e922;border:1px solid #0ea5e955;color:#7dd3fc;border-radius:8px;padding:5px 10px;font-size:11px;font-weight:800;text-decoration:none;">${icon} ${label}</a>`:`<span style="display:inline-flex;align-items:center;gap:4px;background:#ffffff08;border:1px solid #ffffff15;color:#555;border-radius:8px;padding:5px 10px;font-size:11px;">${icon} ${label} non fourni</span>`;
    const docsRow=_docGallery(n);
    return `<div class="ch-card" style="border:1.5px solid #FF6B0033;">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
        ${false?'':`<div style="width:46px;height:46px;border-radius:23px;background:#FF6B0022;border:1.5px solid #FF6B0055;display:flex;align-items:center;justify-content:center;font-weight:900;color:#FF6B00;">${initials}</div>`}
        <div style="flex:1;min-width:0;">
          <div style="font-weight:900;font-size:15px;color:#e2e8f0;">${_escH(n.receiverName||'—')}</div>
          <div style="font-size:11px;color:#888;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${n.receiverEmail||'—'}</div>
        </div>
      </div>
      <div style="font-size:12px;color:#aaa;line-height:1.7;margin-bottom:12px;">
        📞 ${_escH(n.phone||'—')}<br>
        📍 ${_escH(n.address||'—')}
      </div>
      ${docsRow}
      <div style="display:flex;gap:8px;">
        <button class="btn btn-primary" style="flex:1;font-size:13px;padding:10px;" onclick="acceptChCandidature('${n.id}','${n.receiverUid}','${(n.receiverName||'').replace(/'/g,"\\'")}')">✅ Accepter</button>
        <button class="btn btn-danger" style="flex:1;font-size:13px;padding:10px;" onclick="rejectChCandidature('${n.id}','${n.receiverUid}')">❌ Refuser</button>
      </div>
    </div>`;
  }).join('');
}
window.acceptChCandidature=async(notifId,receiverUid,receiverName)=>{
  try{
    const chk=await getDoc(doc(db,'users',receiverUid));
    if(!chk.exists()){
      deleteDoc(doc(db,'notifications',notifId)).catch(()=>{});
      notify('⚠️','Compte introuvable',`${receiverName||'Ce receveur'} n'existe plus (compte supprimé). La candidature a été retirée.`);
      return;
    }
  }catch(e){console.warn('[acceptChCandidature] vérification',e);}
  document.getElementById('approveCandName').textContent='Receveur: '+receiverName;
  document.getElementById('apprNotifId').value=notifId;
  document.getElementById('apprReceiverUid').value=receiverUid;
  document.getElementById('apprReceiverName').value=receiverName;
  const p=S.profile||{};
  document.getElementById('apprGIE').value=p.gie||p.company||'';
  document.getElementById('apprVehicle').value=p.vehicle||'';
  document.getElementById('apprLigne').value=p.ligne||'';
  document.getElementById('apprTrajet').value=p.trajet||'';
  document.getElementById('apprSection').value=p.section||'1';
  document.getElementById('apprZone').value=p.zone||'';
  openModal('modalApproveCandidature');
};
window.doApproveCandidature=async()=>{
  const notifId=document.getElementById('apprNotifId').value;
  const receiverUid=document.getElementById('apprReceiverUid').value;
  const receiverName=document.getElementById('apprReceiverName').value;
  const gie=document.getElementById('apprGIE').value.trim();
  const vehicle=document.getElementById('apprVehicle').value.trim();
  const ligne=document.getElementById('apprLigne').value.trim();
  const trajet=document.getElementById('apprTrajet').value.trim();
  const section=parseInt(document.getElementById('apprSection').value||'1',10);
  const zone=document.getElementById('apprZone').value.trim();
  if(!gie||!vehicle||!ligne||!trajet||!zone){notify('⚠️','Champs','Renseignez tous les champs du bus.');return;}
  loader('Validation de la candidature…');
  let step='activation du receveur';
  let rEmail='';
  try{rEmail=(await getDoc(doc(db,'users',receiverUid))).data()?.email||'';}catch(e){}
  try{
    await updateDoc(doc(db,'users',receiverUid),{status:'approved',approvedOwnerUid:S.uid,approvedAt:serverTimestamp(),gie,vehicle,ligne,trajet,section,zone,linkedOwnerUids:arrayUnion(S.uid),approvedOwnerUids:arrayUnion(S.uid)});
    // Le receveur est activé : les étapes suivantes sont secondaires, une erreur ici ne doit pas annuler l'approbation
    const warns=[];
    step='mise à jour de votre compte';
    try{await updateDoc(doc(db,'users',S.uid),{receiverUid,receiverStatus:'actif',gie,vehicle,ligne,trajet,section,zone});}catch(e){console.warn('[approve] '+step,e);warns.push(step+' ('+(e.code||e.message)+')');}
    S.profile.gie=gie;S.profile.vehicle=vehicle;S.profile.ligne=ligne;S.profile.trajet=trajet;S.profile.section=section;S.profile.zone=zone;S.profile.receiverUid=receiverUid;
    // infos du propriétaire (et de son GIE) enregistrées pour que le receveur admis les voie sur son accueil
    try{await updateDoc(doc(db,'users',receiverUid),{approvedOwnerName:S.profile?.name||'',approvedOwnerPhone:S.profile?.phone||'',...(S.profile?.directeurUid?{directeurUid:S.profile.directeurUid}:{})});}catch(e){console.warn('[approve] infos propriétaire',e);}
    // email de confirmation « service TataPay » : envoyé par le serveur Vercel (vérifie que vous venez bien d'accepter ce receveur)
    try{
      const _tok=await auth.currentUser.getIdToken();
      fetch(BACKEND_URL+'/api/notify-approved',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+_tok},body:JSON.stringify({receiverUid})}).then(r=>{if(!r.ok)console.warn('[approve] email HTTP',r.status);}).catch(e=>console.warn('[approve] email',e));
    }catch(e){console.warn('[approve] email',e);}
    step='clôture de la candidature';
    try{await updateDoc(doc(db,'notifications',notifId),{accepted:true,read:true,acceptedAt:serverTimestamp()});}catch(e){console.warn('[approve] '+step,e);warns.push(step+' ('+(e.code||e.message)+')');}
    step='notification au receveur';
    try{await addDoc(collection(db,'notifications'),{toUid:receiverUid,type:'candidature_accepted',ownerUid:S.uid,ownerName:S.profile?.name||'Propriétaire',gie,vehicle,ligne,trajet,section,zone,read:false,ts:serverTimestamp()});}catch(e){console.warn('[approve] '+step,e);warns.push(step+' ('+(e.code||e.message)+')');}
    loader('',false);closeModal('modalApproveCandidature');
    notify('✅','Candidature acceptée',`${receiverName} est activé sur ${vehicle} · Ligne ${ligne}.`+(warns.length?' ⚠️ '+warns.join(', '):''));
    try{loadChReceveur();attachChReceiverListener();attachChTicketsListener();}catch(e){console.warn('[approve] rafraîchissement',e);}
  }catch(e){
    console.error('[doApproveCandidature] échec à l\'étape : '+step,e);
    // Diagnostic : on relit le vrai profil du propriétaire et celui du receveur tels que le serveur les voit
    let diag='';
    try{const [m,r]=await Promise.all([getDoc(doc(db,'users',S.uid)),getDoc(doc(db,'users',receiverUid))]);const md=m.exists()?m.data():{},rd=r.exists()?r.data():{};diag=` [vous: rôle=${md.role||'?'} statut=${md.status||'?'} · receveur: rôle=${rd.role||'?'} statut=${rd.status||'?'}]`;}catch(e2){diag=' [diagnostic impossible: '+(e2.code||e2.message)+']';}
    loader('',false);notify('⚠️','Échec : '+step,(e.code||'')+' — '+(e.message||'Impossible d\'accepter.')+diag);
  }
};
window.rejectChCandidature=async(notifId,receiverUid)=>{
  if(!confirm('Refuser cette candidature ?'))return;
  loader('Refus en cours…');
  try{
    await updateDoc(doc(db,'notifications',notifId),{rejected:true,read:true,rejectedAt:serverTimestamp()});
    try{await addDoc(collection(db,'notifications'),{toUid:receiverUid,type:'candidature_rejected',ownerUid:S.uid,ownerName:S.profile?.name||'Propriétaire',read:false,ts:serverTimestamp()});}catch(e){}
    loader('',false);notify('❌','Candidature refusée','Le receveur a été notifié.');
  }catch(e){loader('',false);notify('⚠️','Erreur',e.message||'Impossible de refuser.');}
};
async function loadChAlerts(recvData){
  const p=S.profile;const cont=document.getElementById('chAlertsList');if(!cont)return;
  const alerts=[];const recv=recvData||{};
  const enc=recv.today||0;
  let versToday=0;
  try{const vs=await getDocs(query(collection(db,'users',S.uid,'versements'),orderBy('ts','desc'),limit(20)));const todayStr=new Date().toLocaleDateString('fr-FR');vs.docs.forEach(d=>{const v=d.data();if(v.date===todayStr||(v.ts?.toDate?.()?.toLocaleDateString('fr-FR')===todayStr))versToday+=v.amount||0;});}catch(e){}
  const pending=Math.max(0,enc-versToday);
  document.getElementById('chPendingVers').textContent=fmt(pending)+' F';
  if(p.receiverUid&&enc>0&&pending>5000)alerts.push({color:'#DF0024',msg:`Versement manquant: ${fmt(pending)} FCFA non versés par le receveur.`});
  if(p.techStatus==='panne')alerts.push({color:'#DF0024',msg:'Panne signalée sur votre bus.'});
  if(p.techStatus==='maintenance')alerts.push({color:'#FF6B00',msg:'Bus en maintenance.'});
  if(p.receiverStatus==='absent')alerts.push({color:'#FF6B00',msg:'Receveur marqué absent.'});
  if(!alerts.length){cont.innerHTML='<div style="color:#555;font-size:13px;text-align:center;padding:12px;">✅ Aucune alerte active.</div>';return;}
  cont.innerHTML=alerts.map(a=>`<div class="ch-live-row"><div style="width:8px;height:8px;border-radius:50%;background:${a.color};flex-shrink:0;"></div><div style="flex:1;font-size:12px;color:#ccc;">${_escH(a.msg)}</div></div>`).join('');
}
async function loadChStats(){
  const recvUid=S.profile?.receiverUid;if(!recvUid)return;
  try{
    const snap=await getDocs(query(collection(db,'tickets'),where('busUid','==',recvUid),orderBy('ts','desc'),limit(200)));
    const tickets=snap.docs.map(d=>d.data());
    const now=new Date();const dayStart=new Date(now.getFullYear(),now.getMonth(),now.getDate());
    const monthStart=new Date(now.getFullYear(),now.getMonth(),1);
    const dayTotal=tickets.filter(t=>{const dt=t.ts?.toDate?.();return dt&&dt>=dayStart;}).reduce((s,t)=>s+(t.price||0),0);
    const monthTotal=tickets.filter(t=>{const dt=t.ts?.toDate?.();return dt&&dt>=monthStart;}).reduce((s,t)=>s+(t.price||0),0);
    const sd2=document.getElementById('chStatDay');if(sd2)sd2.textContent=fmt(dayTotal);
    const sm2=document.getElementById('chStatMonth');if(sm2)sm2.textContent=fmt(monthTotal);
    const labels=[];const data=[];for(let i=6;i>=0;i--){const d=new Date(dayStart);d.setDate(d.getDate()-i);const ds=d.toLocaleDateString('fr-FR');labels.push(d.toLocaleDateString('fr-FR',{weekday:'short'}));data.push(tickets.filter(t=>t.ts?.toDate?.()?.toLocaleDateString('fr-FR')===ds).reduce((s,t)=>s+(t.price||0),0));}
    if(chPerfChartInst)chPerfChartInst.destroy();
    const pCtx=document.getElementById('chPerfChart');
    if(pCtx){chPerfChartInst=new Chart(pCtx,{type:'line',data:{labels,datasets:[{label:'FCFA',data,borderColor:'#059669',backgroundColor:'#05966933',fill:true,tension:.35}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{ticks:{color:'#666',font:{size:10}},grid:{display:false}},y:{ticks:{color:'#666',font:{size:10},callback:v=>fmt(v/1000)+'k'},grid:{color:'#05966910'}}}}});}
    const periods=[{l:'Jour',v:dayTotal},{l:'Sem.',v:tickets.filter(t=>{const dt=t.ts?.toDate?.();const w=new Date(dayStart);w.setDate(w.getDate()-6);return dt&&dt>=w;}).reduce((s,t)=>s+(t.price||0),0)},{l:'Mois',v:monthTotal}];
    if(chRevChartInst)chRevChartInst.destroy();
    const rCtx=document.getElementById('chRevChart');
    if(rCtx){chRevChartInst=new Chart(rCtx,{type:'bar',data:{labels:periods.map(p=>p.l),datasets:[{label:'Recettes',data:periods.map(p=>p.v),backgroundColor:['#059669','#34d399','#065f46'],borderRadius:6,borderSkipped:false}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{ticks:{color:'#666'},grid:{display:false}},y:{ticks:{color:'#666',callback:v=>fmt(v/1000)+'k'},grid:{color:'#05966910'}}}}});}
  }catch(e){console.error('loadChStats',e);}
}
window.chToggleBusStatus=async()=>{
  const cur=S.profile?.busStatus||'hors_service';const next=cur==='en_service'?'hors_service':'en_service';
  try{await updateDoc(doc(db,'users',S.uid),{busStatus:next});notify('✅','Statut bus',next==='en_service'?'Bus en service':'Bus hors service');}catch(e){notify('❌','Erreur',e.message);}
};
window.chSubmitReport=async()=>{
  const type=document.getElementById('chReportType').value;const msg=(document.getElementById('chReportMsg').value||'').trim();
  if(!msg){notify('⚠️','Description','Décrivez le problème.');return;}
  loader('Envoi…');
  try{
    const techMap={panne:'panne',maintenance:'maintenance',retard:'actif',fraude:'actif',autre:'actif'};
    const notifType=type==='panne'?'bus_panne':type==='fraude'?'fraud_alert':'bus_report';
    await updateDoc(doc(db,'users',S.uid),{techStatus:techMap[type]||'actif'});
    if(S.profile.directeurUid){await addDoc(collection(db,'notifications'),{toUid:S.profile.directeurUid,type:notifType,fromUid:S.uid,chauffeurName:S.profile.name,vehicle:S.profile.vehicle||'—',message:msg,read:false,ts:serverTimestamp()});}
    loader('',false);closeModal('modalChReport');document.getElementById('chReportMsg').value='';
    notify('✅','Signalement envoyé','Le directeur a été prévenu.');
  }catch(e){loader('',false);notify('❌','Erreur',e.message);}
};

// ── Enregistrement des trajets du bus : matière première de l'IA qui prévoit l'arrivée ──
// Points regroupés (1 écriture toutes les ~3 min, pas à chaque position) pour ménager le quota Firebase.
const _trace={buf:[],last:0,off:false};
function _traceDbg(msg){try{let e=document.getElementById('traceDbg');if(!e){const st=document.getElementById(S.role==='receiver'?'recvGeoStatus':'chGeoStatus');if(!st)return;e=document.createElement('div');e.id='traceDbg';e.style.cssText='font-size:11px;color:#888;margin:-6px 0 10px;';st.parentNode.insertBefore(e,st.nextSibling);}e.textContent=msg;}catch(x){}}
function busTraceAdd(lat,lng,acc){
  try{
    const now=Date.now();
    if(!S.uid)return;
    if(_trace.off){_traceDbg('❌ Enregistrement du trajet désactivé (accès refusé par Firebase)');return;}
    if(!(acc<=80)){_traceDbg('⚠️ Précision GPS trop faible (±'+Math.round(acc)+' m) : position ignorée');return;}
    if(now-_trace.last<30000)return;
    _trace.last=now;_trace.buf.push({a:+lat.toFixed(5),o:+lng.toFixed(5),t:now});
    _traceDbg('Trajet : '+_trace.buf.length+'/6 positions en attente · '+(_trace.sent||0)+' envoyées');
    if(_trace.buf.length>=6)busTraceFlush();
  }catch(e){}
}
async function busTraceFlush(){
  if(_trace.off||!_trace.buf.length||!S.uid)return;
  const pts=_trace.buf.splice(0,_trace.buf.length),d=new Date(),day=d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0');
  try{await setDoc(doc(db,'bus_traces',S.uid+'_'+day),{busUid:S.uid,day,plate:_pl(S.profile?.vehicle),vehicle:S.profile?.vehicle||'',ligne:S.profile?.ligne||'',updatedAt:serverTimestamp(),points:arrayUnion(...pts)},{merge:true});_trace.sent=(_trace.sent||0)+pts.length;_traceDbg('✅ '+_trace.sent+' positions envoyées à Firebase');}
  catch(e){console.warn('[trace]',e);_traceDbg('❌ Envoi refusé : '+((e&&(e.code||e.message))||'erreur'));if(e&&e.code==='permission-denied')_trace.off=true;}
}
// Garde l'écran allumé pendant le partage GPS (le navigateur coupe sinon le GPS à la mise en veille)
let _wl=null,_wlWant=false;
async function _wlOn(){_wlWant=true;try{if('wakeLock' in navigator&&!_wl){_wl=await navigator.wakeLock.request('screen');_wl.addEventListener('release',()=>{_wl=null;});}}catch(e){_wl=null;}}
function _wlOff(){_wlWant=false;try{if(_wl)_wl.release();}catch(e){}_wl=null;}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&_wlWant)_wlOn();});
window.chToggleGeo=()=>{
  const btn=document.getElementById('chGeoBtn');const st=document.getElementById('chGeoStatus');
  if(chGeoWatchId!=null){
    navigator.geolocation.clearWatch(chGeoWatchId);chGeoWatchId=null;busTraceFlush();_wlOff();
    btn.textContent='📡 Démarrer le partage GPS';btn.style.background='linear-gradient(135deg,#0ea5e9,#0369a1)';
    st.textContent='GPS désactivé';st.style.color='#888';
    chGeoDisabledSince=Date.now();
    notify('🛰️','GPS','Partage de position arrêté.');
    return;
  }
  if(!navigator.geolocation){notify('⚠️','GPS','Géolocalisation non supportée.');return;}
  st.textContent='Activation…';st.style.color='#FF6B00';
  chGeoDisabledSince=null;_wlOn();
  const reminder=document.getElementById('chGeoReminder');if(reminder)reminder.style.display='none';
  chGeoWatchId=navigator.geolocation.watchPosition(async pos=>{
    const now=Date.now();if(now-chGeoLastWrite<15000)return;chGeoLastWrite=now;
    const {latitude:lat,longitude:lng,accuracy}=pos.coords;
    st.innerHTML=`🟢 Actif · ${lat.toFixed(4)}, ${lng.toFixed(4)} <span style="color:#555;">(±${Math.round(accuracy)}m)</span>`;st.style.color='#34d399';
    try{await setDoc(doc(db,'bus_locations',S.uid),{lat,lng,accuracy,updatedAt:serverTimestamp(),ownerUid:S.uid,vehicle:S.profile?.vehicle||'',ligne:S.profile?.ligne||''});}catch(e){console.warn('[geo write]',e);}busTraceAdd(lat,lng,accuracy);
  },err=>{st.textContent='Erreur GPS: '+err.message;st.style.color='#DF0024';chGeoWatchId=null;btn.textContent='📡 Réessayer';chGeoDisabledSince=Date.now();},{enableHighAccuracy:true,maximumAge:10000,timeout:15000});
  btn.textContent='🛑 Arrêter le partage GPS';btn.style.background='linear-gradient(135deg,#DF0024,#B71C1C)';
  notify('📡','GPS','Partage de position démarré.');
};
setInterval(()=>{
  if((S.role!=='chauffeur'&&S.role!=='owner')||!S.profile)return;
  const reminder=document.getElementById('chGeoReminder');if(!reminder)return;
  const busActive=(S.profile.busStatus||'hors_service')==='en_service';
  if(busActive&&chGeoWatchId==null){
    if(!chGeoDisabledSince)chGeoDisabledSince=Date.now();
    reminder.style.display=(Date.now()-chGeoDisabledSince>15*60*1000)?'block':'none';
  }else{reminder.style.display='none';}
},60000);
function initChBusMap(){
  const sec=document.getElementById('chOwnerMapSection');if(!sec)return;
  if(S.role!=='owner'){sec.style.display='none';return;}
  sec.style.display='block';
  setTimeout(()=>{
    const el=document.getElementById('chBusMap');if(!el||typeof L==='undefined')return;
    if(!chMap){chMap=L.map(el,{zoomControl:true,attributionControl:false}).setView([14.6928,-17.4467],12);L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19}).addTo(chMap);}
    else{chMap.invalidateSize();}
    attachBusLocationListener();
  },120);
}
function attachBusLocationListener(){
  if(unsubBusLoc)unsubBusLoc();
  const targetUid=S.uid;
  unsubBusLoc=onSnapshot(doc(db,'bus_locations',targetUid),snap=>{
    const info=document.getElementById('chBusMapInfo');
    if(!snap.exists()){if(info)info.textContent='Aucune position partagée par le chauffeur.';return;}
    const d=snap.data();const t=d.updatedAt?.toDate?.()?.toLocaleTimeString('fr-FR')||'—';
    if(info)info.textContent=`🛰️ Dernière position: ${t} · ±${Math.round(d.accuracy||0)}m`;
    if(chMap){
      const ll=[d.lat,d.lng];
      if(!chMapMarker){chMapMarker=L.marker(ll).addTo(chMap).bindPopup(`🚌 ${d.vehicle||'Bus'}`);}
      else{chMapMarker.setLatLng(ll);}
      chMap.setView(ll,15);
    }
  });
}

window.openRecvVersement=async()=>{
  // Les espèces ne passent pas par le solde TataPay : on propose seulement la part numérique.
  let cash=S.cashTodayTotal||0;
  try{cash=(await getCashToday()).tot;}catch(e){}
  const today=Math.max(0,(S.profile?.today||0)-cash);
  const p=S.profile||{};
  const ownerUid=p.approvedOwnerUid||(p.linkedOwnerUids||[])[0]||'';
  document.getElementById('recvVersToday').textContent=fmt(today);
  document.getElementById('recvVersAmount').value=today>0?today:'';
  document.getElementById('recvVersNote').value='';
  let ownerName='Dakar Dem Dikk';
  if(ownerUid){try{const o=await getDoc(doc(db,'users',ownerUid));if(o.exists()){const od=o.data();ownerName=`${od.name||'—'} · ${od.company||od.gie||''}`;}}catch(e){}}
  document.getElementById('recvVersOwnerName').textContent=ownerName;
  openModal('modalRecvVersement');
};
window.doRecvVersement=async()=>{
  const amount=parseInt(document.getElementById('recvVersAmount').value||'0',10);
  const mode='wallet';
  const note=(document.getElementById('recvVersNote').value||'').trim();
  if(!amount||amount<100){notify('⚠️','Montant','Minimum 100 FCFA.');return;}
  const ownerUid=S.profile?.approvedOwnerUid||(S.profile?.linkedOwnerUids||[])[0]||'';
  const bal=S.profile?.balance||0;
  if(amount>bal){notify('⚠️','Solde insuffisant',`Votre solde est de ${fmt(bal)} FCFA.`);return;}
  loader('Versement en cours…');
  try{
    const ref='VRS-'+Date.now().toString(36).toUpperCase();
    const date=new Date().toLocaleDateString('fr-FR');
    // Transaction : débit receveur (+ crédit propriétaire si lié) + trace dans
    // /versements, tout ou rien. Le document /versements sert d'ancrage pour
    // que les règles vérifient que le montant versé == montant débité == montant
    // crédité au propriétaire (cf. firestore.rules).
    const vRef=doc(collection(db,'versements'));
    await runTransaction(db,async(tx)=>{
      const meSnap=await tx.get(doc(db,'users',S.uid));
      const me=meSnap.data();
      if((me.balance||0)<amount)throw new Error('Solde insuffisant.');
      tx.update(doc(db,'users',S.uid),{balance:increment(-amount),opCol:'versements',opId:vRef.id});
      tx.set(doc(collection(db,'users',S.uid,'history')),{type:'versement_out',label:'Versement Dakar Dem Dikk — '+ref,amount:-amount,ref,ts:serverTimestamp()});
      if(ownerUid){
        tx.update(doc(db,'users',ownerUid),{balance:increment(amount),opCol:'versements',opId:vRef.id});
        tx.set(doc(collection(db,'users',ownerUid,'history')),{type:'versement_in',label:'Versement reçu de '+(S.profile?.name||'receveur'),amount,ref,ts:serverTimestamp()});
        tx.set(doc(collection(db,'notifications')),{toUid:ownerUid,type:'versement_confirmed',fromUid:S.uid,receiverName:S.profile?.name||'',amount,ref,mode,read:false,ts:serverTimestamp()});
      }
      tx.set(vRef,{amount,mode,note,ref,date,receiverUid:S.uid,receiverName:S.profile?.name||'',ownerUid:ownerUid||'',status:'confirmed',ts:serverTimestamp()});
    });
    loader('',false);closeModal('modalRecvVersement');
    notify('✅','Versement effectué',`${fmt(amount)} FCFA débités${ownerUid?' et crédités au chauffeur':''}.`);
  }catch(e){loader('',false);notify('❌','Erreur',e.message);}
};

window.openOwnerWithdraw=()=>{
  const bal=S.profile?.balance||0;
  document.getElementById('wdAvailable').textContent=fmt(bal);
  document.getElementById('wdAmount').value=bal>0?Math.min(bal,50000):'';
  document.getElementById('wdPhone').value=S.profile?.phone||'';
  openModal('modalOwnerWithdraw');
};
window.doOwnerWithdraw=async()=>{
  const amount=parseInt(document.getElementById('wdAmount').value||'0',10);
  const operator=document.getElementById('wdOperator').value;
  const phone=(document.getElementById('wdPhone').value||'').replace(/\s+/g,'');
  const bal=S.profile?.balance||0;
  if(!amount||amount<500){notify('⚠️','Montant','Minimum 500 FCFA.');return;}
  if(amount>bal){notify('⚠️','Solde insuffisant',`Solde: ${fmt(bal)} FCFA.`);return;}
  if(!/^\+?\d{8,15}$/.test(phone)){notify('⚠️','Numéro','Numéro mobile invalide.');return;}
  loader('Retrait via PayTech…');
  try{
    // Le serveur vérifie l'identité, réserve le solde, puis paie (rembourse si PayTech refuse).
    const token=await auth.currentUser.getIdToken();
    const res=await fetch(BACKEND_URL+WITHDRAW_URL,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({amount,phone,method:operator})});
    const data=await res.json().catch(()=>({}));
    if(!res.ok||!data.success){loader('',false);notify('❌','Retrait refusé',data?.error||'Retrait refusé.');return;}
    loader('',false);closeModal('modalOwnerWithdraw');
    notify('✅','Retrait envoyé',`${fmt(amount)} FCFA → ${phone}`);
  }catch(e){loader('',false);notify('❌','Erreur',e.message);}
};


function attachChPendingVersListener(){
  if(unsubChPendingVers)unsubChPendingVers();
  if(S.role!=='owner')return;
  try{
    const q=query(collection(db,'versements'),where('ownerUid','==',S.uid),where('status','==','pending'));
    unsubChPendingVers=onSnapshot(q,snap=>{
      const items=snap.docs.map(d=>({id:d.id,...d.data()}));renderChPendingVers(items);
    });
  }catch(e){console.warn('[pending vers]',e);}
}
function renderChPendingVers(items){
  const sec=document.getElementById('chPendingVersSection');const list=document.getElementById('chPendingVersList');const cnt=document.getElementById('chPendingVersCount');
  if(!sec||!list)return;
  if(S.role!=='owner'){sec.style.display='none';return;}
  sec.style.display='block';if(cnt)cnt.textContent=`(${items.length})`;
  if(!items.length){list.innerHTML='<div style="color:#555;font-size:13px;text-align:center;padding:12px;">Aucun versement en attente.</div>';return;}
  list.innerHTML=items.map(v=>{
    const t=v.ts?.toDate?.()?.toLocaleString('fr-FR')||'—';
    return `<div class="ch-card" style="border:1.5px solid #FF6B0044;">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:10px;">
        <div><div style="font-weight:900;font-size:14px;">${_escH(v.receiverName||'Receveur')}</div><div style="font-size:11px;color:#888;">${t} · Ref: ${_escH(v.ref||'—')}${v.mode==='especes'?' · <span style=\"color:#FDEF42;font-weight:800;\">💵 ESPÈCES en main propre</span>':''}</div>${v.note?`<div style="font-size:11px;color:#aaa;margin-top:3px;">📝 ${_escH(v.note)}</div>`:''}</div>
        <div style="font-weight:900;font-size:18px;color:#FF6B00;">${fmt(v.amount)} F</div>
      </div>
      <div style="display:flex;gap:8px;">
        <button class="btn btn-primary" style="flex:1;font-size:13px;padding:10px;" onclick="confirmChVers('${v.id}','${v.receiverUid}',${v.amount},'${v.mode||''}')">✅ Confirmer</button>
        <button class="btn btn-danger" style="flex:1;font-size:13px;padding:10px;" onclick="disputeChVers('${v.id}','${v.receiverUid}',${v.amount},'${v.mode||''}')">❌ Contester</button>
      </div>
    </div>`;
  }).join('');
}
window.confirmChVers=async(id,receiverUid,amount,mode)=>{
  if(!confirm(`Confirmer la réception de ${fmt(amount)} FCFA ?`))return;
  loader('Confirmation…');
  try{
    await updateDoc(doc(db,'versements',id),{status:'confirmed',confirmedAt:serverTimestamp()});
    // Espèces : l'argent a été remis en main propre -> on diminue ce que le receveur doit encore remettre
    if(mode==='especes')await updateDoc(doc(db,'users',receiverUid),{cashDue:increment(-amount),cashPending:increment(-amount)});
    await addDoc(collection(db,'notifications'),{toUid:receiverUid,type:'versement_confirmed',amount,ownerUid:S.uid,read:false,ts:serverTimestamp()});
    loader('',false);notify('✅','Versement confirmé',`${fmt(amount)} FCFA reçus.`);
  }catch(e){loader('',false);notify('❌','Erreur',e.message);}
};
window.disputeChVers=async(id,receiverUid,amount,mode)=>{
  const reason=prompt('Raison de la contestation ?');if(!reason)return;
  loader('Contestation…');
  try{
    await updateDoc(doc(db,'versements',id),{status:'disputed',disputeReason:reason,disputedAt:serverTimestamp()});
    // Contesté : la somme redevient à remettre (plus « en attente »)
    if(mode==='especes')await updateDoc(doc(db,'users',receiverUid),{cashPending:increment(-amount)});
    await addDoc(collection(db,'notifications'),{toUid:receiverUid,type:'versement_disputed',amount,reason,ownerUid:S.uid,read:false,ts:serverTimestamp()});
    loader('',false);notify('⚠️','Versement contesté','Le receveur a été notifié.');
  }catch(e){loader('',false);notify('❌','Erreur',e.message);}
};

function playNotifSound(){
  try{
    const ctx=new (window.AudioContext||window.webkitAudioContext)();
    const o=ctx.createOscillator();const g=ctx.createGain();
    o.type='sine';o.frequency.setValueAtTime(880,ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(440,ctx.currentTime+.22);
    g.gain.setValueAtTime(.18,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.3);
    o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+.3);
  }catch(e){}
}
function pushNative(title,body){
  try{if('Notification' in window && Notification.permission==='granted' && document.visibilityState!=='visible'){new Notification(title,{body,icon:'/icon-192.png'});}}catch(e){}
}
try{if('Notification' in window && Notification.permission==='default')Notification.requestPermission();}catch(e){}

function setOnlineIndicator(on){
  ['recvOnlineDot'].forEach(id=>{const el=document.getElementById(id);if(!el)return;el.innerHTML=on?'<span style="width:8px;height:8px;border-radius:50%;background:#34d399;display:inline-block;"></span>En ligne':'<span style="width:8px;height:8px;border-radius:50%;background:#DF0024;display:inline-block;"></span>Hors-ligne (sync en attente)';el.style.color=on?'#34d399':'#DF0024';});
  const bar=document.getElementById('globalOfflineBar');if(bar)bar.style.display=on?'none':'block';
}
setOnlineIndicator(navigator.onLine);
window.addEventListener('online',()=>{setOnlineIndicator(true);notify('🟢','En ligne','Synchronisation des données…');if(_pendingAuthUser){const u=_pendingAuthUser;attemptSessionRestore(u);}});
window.addEventListener('offline',()=>{setOnlineIndicator(false);notify('🔴','Hors-ligne','Les paiements seront synchronisés au retour du réseau.');});

function playChauffeurAlarm(){try{const ctx=_getCtx();const seq=[[0,1200,.22],[.28,900,.22],[.56,1200,.22],[.84,900,.22],[1.12,1500,.35]];seq.forEach(([s,f,d])=>{const o=ctx.createOscillator(),g=ctx.createGain();o.connect(g);g.connect(ctx.destination);o.frequency.value=f;o.type='square';g.gain.setValueAtTime(0,ctx.currentTime+s);g.gain.linearRampToValueAtTime(.6,ctx.currentTime+s+.02);g.gain.linearRampToValueAtTime(0,ctx.currentTime+s+d);o.start(ctx.currentTime+s);o.stop(ctx.currentTime+s+d+.05);});if(navigator.vibrate)navigator.vibrate([200,100,200,100,400]);}catch(e){}}
function showChToast(type,data){
  const stack=document.getElementById('chToastStack');if(!stack)return;
  const div=document.createElement('div');div.className='ch-toast';
  let icon='🔔',title='Alerte',body='',color='#059669';
  if(type==='descendre'){
    icon='🛑';title='🚨 ARRÊT DEMANDÉ !';body=`${data.passenger||'Passager'} veut descendre — ${data.from||''}→${data.to||''}`;color='#DF0024';
    playChauffeurAlarm();
    const ov=document.createElement('div');
    ov.style.cssText='position:fixed;top:0;left:0;right:0;z-index:9999;background:linear-gradient(135deg,#DF0024,#7f1d1d);color:#fff;padding:22px 18px;text-align:center;animation:slideDown .35s ease;box-shadow:0 8px 24px rgba(223,0,36,.6);border-bottom:4px solid #FDEF42;';
    ov.innerHTML=`<div style="font-size:42px;margin-bottom:6px;animation:bellShake .5s ease infinite;">🛑</div><div style="font-weight:900;font-size:20px;letter-spacing:1px;">ARRÊT DEMANDÉ</div><div style="font-size:14px;margin-top:4px;font-weight:700;">${_escH(data.passenger||'Passager')}</div><div style="font-size:12px;margin-top:2px;opacity:.9;">${_escH(data.from||'')} → ${_escH(data.to||'')}</div><button onclick="this.parentElement.remove()" style="margin-top:12px;background:#fff;color:#DF0024;border:none;border-radius:10px;padding:10px 22px;font-weight:900;font-size:13px;cursor:pointer;font-family:'Space Grotesk',sans-serif;">✓ COMPRIS</button>`;
    document.body.appendChild(ov);
    setTimeout(()=>ov.remove(),12000);
  }
  else if(type==='versement_alert'){icon='💸';title='Versement manquant';body=data.message||'Recettes non versées.';color='#DF0024';}
  else if(type==='fraud_alert'){icon='⚠️';title='Anomalie';body=data.message||'Activité suspecte.';color='#FF6B00';}
  else if(type==='bus_panne'){icon='🔧';title='Panne';body=data.message||'Problème bus.';color='#DF0024';}
  else if(type==='bus_report'){icon='📋';title='Signalement';body=data.message||'—';}
  else if(type==='versement_received'){icon='💰';title='Nouveau versement';body=`${data.receiverName||'Receveur'} a versé ${fmt(data.amount||0)} FCFA.`;color='#7c3aed';}
  else if(type==='versement_confirmed'){icon='✅';title='Versement confirmé';body=`${fmt(data.amount||0)} FCFA confirmés par le propriétaire.`;color='#34d399';}
  else if(type==='versement_disputed'){icon='⚠️';title='Versement contesté';body=data.reason||'Le propriétaire a contesté ce versement.';color='#DF0024';}
  else if(type==='receiver_candidature'){icon='📥';title='Nouvelle candidature';body=`${data.receiverName||'Receveur'} souhaite rejoindre votre bus.`;color='#FF6B00';}
  div.innerHTML=`<button onclick="this.closest('.ch-toast').remove()" style="position:absolute;top:8px;right:8px;background:none;border:none;cursor:pointer;color:#888;font-size:14px;">✕</button><div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;"><span style="font-size:18px;">${icon}</span><div style="font-weight:900;font-size:13px;color:${color};">${title}</div></div><div style="font-size:12px;color:#ccc;line-height:1.5;">${body}</div>`;
  stack.appendChild(div);setTimeout(()=>{div.classList.add('out');setTimeout(()=>div.remove(),300);},6000);
}
// Notifications temps réel côté passager (résa acceptée/refusée/expirée, etc.)
// Utilise la même collection 'notifications' que les autres rôles ; se déclenche
// même si l'app est en arrière-plan grâce à pushNative().
function attachPassNotifListener(){
  if(unsubPassNotif)unsubPassNotif();
  const q=query(collection(db,'notifications'),where('toUid','==',S.uid),where('read','==',false));
  unsubPassNotif=onSnapshot(q,snap=>{
    const badge=document.getElementById('passBellBadge');
    if(badge){badge.textContent=snap.size;badge.className='bell-badge'+(snap.size>0?' show':'');}
    snap.docChanges().forEach(ch=>{
      if(ch.type!=='added')return;
      const d=ch.doc.data();
      playNotifSound();
      if(d.type==='colis_recu'){
        const txt=`${d.clientName||'Votre client'} a bien reçu la marchandise${d.plate?' (bus '+d.plate+')':''}.`;
        notify('✅','Marchandise reçue',txt);
        pushNative('TataPay – Marchandise reçue',txt);
        if(document.getElementById('modalColis')?.style.display==='flex')loadColisList();
      }else pushNative('TataPay','Nouvelle notification');
      updateDoc(doc(db,'notifications',ch.doc.id),{read:true}).catch(()=>{});
    });
  });
}

let adminAllUsers=[],adminAllWithdrawals=[];
let adminCurrentRoleFilter='all',adminCurrentWdFilter='pending';
window.switchAdminTab=(tab)=>{if(tab==='voix')renderAdminVoices();document.querySelectorAll('.admin-tab').forEach(t=>t.classList.remove('active'));document.querySelectorAll('.admin-nav-btn').forEach(b=>b.classList.remove('active'));document.getElementById('adminTab-'+tab)?.classList.add('active');document.querySelectorAll('.admin-nav-btn').forEach(b=>{const oc=b.getAttribute('onclick')||'';if(oc.includes("switchAdminTab('"+tab+"'"))b.classList.add('active');});};
// Annuaire public : uniquement nom + organisation des directeurs approuvés
async function syncPublicDirecteurs(){
  try{
    const wanted=new Map(adminAllUsers.filter(u=>u.role==='directeur'&&(u.status==='approved'||u.status==='active')).map(u=>[u.id,{name:u.name||'',org:u.org||''}]));
    const cur=await getDocs(collection(db,'publicDirecteurs'));
    const batch=writeBatch(db);let n=0;
    cur.docs.forEach(d=>{if(!wanted.has(d.id)){batch.delete(d.ref);n++;}});
    wanted.forEach((v,id)=>{const c=cur.docs.find(d=>d.id===id)?.data();if(!c||c.name!==v.name||c.org!==v.org){batch.set(doc(db,'publicDirecteurs',id),v);n++;}});
    if(n)await batch.commit();
  }catch(e){console.warn('syncPublicDirecteurs',e);}
}
const WELCOME_BALANCE=5000; // FCFA offerts à chaque client
// Admin : complète le solde de tous les clients existants à 5 000 FCFA
window.adminTopUpClients=async()=>{
  try{
    const todo=adminAllUsers.filter(u=>u.role==='passenger'&&(u.balance||0)<WELCOME_BALANCE);
    if(!todo.length){notify('ℹ️','Rien à faire','Tous les clients ont déjà 5 000 FCFA ou plus.');return;}
    if(!confirm('Compléter le solde de '+todo.length+' client(s) à 5 000 FCFA ?'))return;
    loader('Crédit en cours…');
    for(let i=0;i<todo.length;i+=200){
      const b=writeBatch(db);
      todo.slice(i,i+200).forEach(u=>{
        const add=WELCOME_BALANCE-(u.balance||0);
        b.update(doc(db,'users',u.id),{balance:increment(add)});
        b.set(doc(collection(db,'users',u.id,'history')),{type:'bonus',label:'Bonus de bienvenue TataPay',amount:add,ts:serverTimestamp()});
      });
      await b.commit();
    }
    loader('',false);
    notify('✅','Terminé',todo.length+' client(s) crédité(s).');
    await loadAdminDashboard();
  }catch(e){loader('',false);notify('❌','Erreur',e.message);}
};
async function loadAdminDashboard(){
  try{
    let _uDocs;
    try{_uDocs=(await getDocs(collection(db,'users'))).docs;}
    catch(e1){
      console.warn('[admin] lecture globale refusée, lecture par rôle',e1);
      const _roles=['passenger','receiver','owner','directeur','chauffeur'];
      const _parts=await Promise.allSettled(_roles.map(r=>getDocs(query(collection(db,'users'),where('role','==',r)))));
      _uDocs=_parts.flatMap(x=>x.status==='fulfilled'?x.value.docs:[]);
      const _bad=_roles.filter((r,i)=>_parts[i].status==='rejected');
      if(_bad.length)notify('⚠️','Droits Firestore','Lecture refusée pour : '+_bad.join(', ')+' ('+(e1.code||e1.message)+')');
    }
    adminAllUsers=_uDocs.map(d=>({id:d.id,...d.data()}));
    syncPublicDirecteurs();
    const total=adminAllUsers.length,passengers=adminAllUsers.filter(u=>u.role==='passenger').length,receivers=adminAllUsers.filter(u=>u.role==='receiver').length,owners=adminAllUsers.filter(u=>u.role==='owner').length,directeurs=adminAllUsers.filter(u=>u.role==='directeur').length,chauffeurs=adminAllUsers.filter(u=>u.role==='chauffeur').length,pending=adminAllUsers.filter(u=>u.status==='pending').length;
    document.getElementById('aStat-total').textContent=total;document.getElementById('aStat-passengers').textContent=passengers;document.getElementById('aStat-receivers').textContent=receivers;document.getElementById('aStat-owners').textContent=owners;document.getElementById('aStat-directeurs').textContent=directeurs;document.getElementById('aStat-chauffeurs').textContent=chauffeurs;document.getElementById('aStat-pending').textContent=pending;
    try{const tc=await getCountFromServer(collection(db,'tickets'));document.getElementById('aStat-tickets').textContent=tc.data().count;}catch(e){document.getElementById('aStat-tickets').textContent='—';}
    try{const wdSnap=await getDocs(collection(db,'withdrawal_requests'));adminAllWithdrawals=wdSnap.docs.map(d=>({id:d.id,...d.data()}));}catch(e){console.warn('[admin] withdrawal_requests',e);adminAllWithdrawals=[];}
    adminAllWithdrawals.push(...await loadServerPayouts());document.getElementById('aStat-withdraws').textContent=adminAllWithdrawals.filter(w=>w.status==='pending').length;
    renderDashPending();renderOwnersList();renderDirecteursList();renderUsersList();renderWithdrawalsList();
  }catch(e){console.error('Admin dashboard error:',e);notify('❌','Erreur admin',e.code||e.message);}
}
function renderDashPending(){const pendingDirs=adminAllUsers.filter(u=>u.status==='pending'&&u.role==='receiver');const cont=document.getElementById('adminDashPending');if(!pendingDirs.length){cont.innerHTML='<div style="text-align:center;color:#555;padding:16px;font-size:13px;">Aucun receveur en attente ✅</div>';return;}cont.innerHTML=pendingDirs.map(u=>renderAdminUserCard(u,true)).join('');}
function renderAdminUserCard(u,compact=false,selectable=false){
  const date=u.createdAt?.toDate?.()?.toLocaleDateString('fr-FR')||'—';
  const extraInfo=u.role==='owner'?`<div style="font-size:11px;color:#888;">GIE: ${u.company||'—'}</div>`:u.role==='receiver'?`<div style="font-size:11px;color:#888;">CNI: ${u.cni||'—'} · ${_escH(u.address||'—')}</div>`:u.role==='chauffeur'?`<div style="font-size:11px;color:#888;">CNI: ${u.cni||'—'} · Bus: ${_escH(u.vehicle||'—')}</div>`:u.role==='directeur'?`<div style="font-size:11px;color:#888;">Org: ${u.org||'—'}</div>`:'';
  const busInfo=(u.role==='receiver'||u.role==='chauffeur')&&u.gie?`<div style="font-size:11px;color:#009A44;margin-top:2px;">🚌 ${_escH(u.gie)} · ${_escH(u.vehicle)} · Ligne ${_escH(u.ligne)}</div>`:'';
  const linkedInfo=u.role==='receiver'&&(u.linkedOwnerUids||[]).length?`<div style="font-size:11px;color:#FF6B00;margin-top:2px;">🔗 ${(u.linkedOwnerUids||[]).length} propriétaire(s) lié(s)</div>`:'';
  const actions=buildAdminActions(u);
  const checkbox=selectable?`<input type="checkbox" class="admin-select-cb" data-uid="${u.id}" ${adminSelectedUsers.has(u.id)?'checked':''} onchange="adminToggleUserCheck('${u.id}')" style="width:18px;height:18px;margin-right:10px;margin-top:2px;cursor:pointer;flex-shrink:0;"/>`:'';
  return`<div class="admin-user-card"><div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:6px;"><div style="display:flex;flex:1;min-width:0;">${checkbox}<div style="flex:1;min-width:0;"><div style="font-weight:800;font-size:14px;">${_escH(u.name||'—')}</div><div style="font-size:11px;color:#888;">${_escH(u.email||'—')}</div>${extraInfo}${busInfo}${linkedInfo}<div style="font-size:11px;color:#666;margin-top:2px;">📅 ${date}${u.role==='directeur'?'':` · Solde: ${fmt(u.balance)} FCFA`}</div></div></div><div style="display:flex;flex-direction:column;gap:4px;align-items:flex-end;">${statusBadge(u.status)}${roleBadge(u.role)}</div></div>${!compact?`<div style="font-family:'JetBrains Mono',monospace;font-size:10px;color:#666;margin-bottom:8px;">${_escH(u.walletId||'—')} · ${_escH(u.phone||'—')}</div>`:''}<div class="admin-action-row">${actions}</div></div>`;
}
function buildAdminActions(u){
  let btns='';
  if(u.status==='pending'){btns+=`<button class="admin-action-btn btn-approve" onclick="adminAction('approve','${u.id}','${u.role}')">✅ Approuver</button>`;btns+=`<button class="admin-action-btn btn-reject" onclick="adminAction('reject','${u.id}','${u.role}')">❌ Refuser</button>`;if(u.role==='receiver'){btns+=`<button class="admin-action-btn btn-info" onclick="openAssignBusAdmin('${u.id}','${_escH(u.name||'')}')">🚌 Assigner Bus</button>`;}}
  if(u.status==='approved'||u.status==='active'){btns+=`<button class="admin-action-btn btn-suspend" onclick="adminAction('suspend','${u.id}','${u.role}')">⚠️ Suspendre</button>`;if(u.role==='receiver'){btns+=`<button class="admin-action-btn btn-info" onclick="openAssignBusAdmin('${u.id}','${_escH(u.name||'')}')">🚌 Modifier Bus</button>`;}}
  if(u.status==='suspended'){btns+=`<button class="admin-action-btn btn-approve" onclick="adminAction('reactivate','${u.id}','${u.role}')">♻️ Réactiver</button>`;}
  btns+=`<button class="admin-action-btn btn-info" onclick="showAdminUserDetail('${u.id}')">👁️ Détail</button>`;
  btns+=`<button class="admin-action-btn btn-delete" onclick="adminAction('delete','${u.id}','${u.role}','${_escH(u.name||'')}')">🗑️ Supprimer</button>`;
  return btns;
}
window.adminAction=async(action,uid,role,name='')=>{
  const labels={approve:'Approuver',reject:'Refuser',suspend:'Suspendre',reactivate:'Réactiver',delete:'Supprimer'};
  if(action==='delete'){if(!confirm(`Supprimer définitivement ${name} ?`))return;}
  loader(labels[action]+'…');
  try{
    if(action==='approve')await updateDoc(doc(db,'users',uid),{status:'approved'});
    else if(action==='reject')await updateDoc(doc(db,'users',uid),{status:'rejected'});
    else if(action==='suspend')await updateDoc(doc(db,'users',uid),{status:'suspended'});
    else if(action==='reactivate')await updateDoc(doc(db,'users',uid),{status:'approved'});
    else if(action==='delete')await deleteDoc(doc(db,'users',uid));
    loader('',false);notify({approve:'✅',reject:'❌',suspend:'⚠️',reactivate:'♻️',delete:'🗑️'}[action]||'✅',labels[action],'Effectué.');
    await loadAdminDashboard();
  }catch(e){loader('',false);notify('❌','Erreur',e.message);}
};
window.openAssignBusAdmin=async(recvUid,recvName)=>{document.getElementById('assignRecvName').textContent='Receveur: '+recvName;document.getElementById('assignRecvUid').value=recvUid;try{const snap=await getDoc(doc(db,'users',recvUid));const d=snap.data();document.getElementById('assignGIE').value=d.gie||'';document.getElementById('assignVehicle').value=d.vehicle||'';document.getElementById('assignLigne').value=d.ligne||'';document.getElementById('assignZone').value=d.zone||'';}catch(e){}openModal('modalAssignBus');};
window.showAdminUserDetail=async(uid,withFinance=false)=>{
  loader('Chargement…');
  try{
    const snap=await getDoc(doc(db,'users',uid));const u={id:uid,...snap.data()};
    const showFinance=u.role!=='directeur';
    let hist=[];
    if(showFinance){const histSnap=await getDocs(query(collection(db,'users',uid,'history'),orderBy('ts','desc'),limit(10)));hist=histSnap.docs.map(d=>d.data());}
    const date=u.createdAt?.toDate?.()?.toLocaleDateString('fr-FR')||'—';
    let html=`<div style="text-align:center;margin-bottom:16px;"><div style="width:60px;height:60px;border-radius:30px;background:#009A4422;display:flex;align-items:center;justify-content:center;font-size:28px;margin:0 auto 8px;">${{passenger:'🧍',receiver:'🎫',owner:'🚌',chauffeur:'👨‍✈️',directeur:'🏢'}[u.role]||'👤'}</div><div style="font-weight:900;font-size:18px;">${_escH(u.name||'—')}</div><div style="color:#888;font-size:13px;">${_escH(u.email||'—')}</div><div style="margin-top:8px;display:flex;gap:8px;justify-content:center;">${statusBadge(u.status)}${roleBadge(u.role)}</div></div><div style="background:#0f2016;border-radius:14px;padding:14px;margin-bottom:14px;"><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><div><div style="font-size:10px;color:#666;text-transform:uppercase;">Wallet</div><div style="font-family:'JetBrains Mono',monospace;font-size:12px;font-weight:700;">${_escH(u.walletId||'—')}</div></div>${u.role==='directeur'?'':`<div><div style="font-size:10px;color:#666;text-transform:uppercase;">Solde</div><div style="font-weight:900;font-size:16px;color:#FDEF42;">${fmt(u.balance)+' F'}</div></div>`}<div><div style="font-size:10px;color:#666;text-transform:uppercase;">Tél.</div><div style="font-size:12px;">${_escH(u.phone||'—')}</div></div><div><div style="font-size:10px;color:#666;text-transform:uppercase;">Inscrit</div><div style="font-size:12px;">${date}</div></div>${u.role==='receiver'||u.role==='chauffeur'?`<div><div style="font-size:10px;color:#666;text-transform:uppercase;">Bus</div><div style="font-size:12px;">${_escH(u.vehicle||'—')} · ${_escH(u.gie||'—')}</div></div><div><div style="font-size:10px;color:#666;text-transform:uppercase;">${u.role==='receiver'?'Proprios liés':'Receveur'}</div><div style="font-size:12px;color:#FF6B00;font-weight:700;">${u.role==='receiver'?(u.linkedOwnerUids||[]).length:(u.receiverUid?'Assigné':'—')}</div></div>`:''}</div></div>`;
    if(hist.length){html+=`<div style="font-weight:800;font-size:13px;margin-bottom:8px;color:#aaa;">Dernières transactions</div>`;hist.forEach(h=>{const pos=h.amount>0;html+=`<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #ffffff08;"><div style="font-size:12px;color:#aaa;">${_escH(h.label||'—')}</div><div style="font-weight:800;font-size:13px;color:${pos?'#009A44':'#DF0024'};">${pos?'+':''}${fmt(h.amount)} F</div></div>`;});}
    html+=`<div class="admin-action-row" style="margin-top:16px;">${buildAdminActions(u)}</div>`;
    document.getElementById('adminDetailContent').innerHTML=html;
    document.getElementById('adminDetailOverlay').style.display='flex';
    loader('',false);
  }catch(e){loader('',false);notify('❌','Erreur',e.message);}
};
window.adminFinancialControl=async(uid)=>{
  const motif=prompt('Contrôle financier : indiquez le motif (obligatoire, il sera enregistré) :');
  if(!motif||motif.trim().length<5){notify('⚠️','Motif requis',"Saisissez un motif d'au moins 5 caractères.");return;}
  try{
    await addDoc(collection(db,'auditLogs'),{type:'financial_view',targetUid:uid,adminUid:S.uid,adminEmail:S.profile?.email||'',motif:motif.trim(),ts:serverTimestamp()});
  }catch(e){notify('❌','Journalisation impossible',e.message);return;}
  await showAdminUserDetail(uid,true);
};
window.closeAdminDetail=()=>document.getElementById('adminDetailOverlay').style.display='none';
function renderOwnersList(){const owners=adminAllUsers.filter(u=>u.role==='owner');const q=(document.getElementById('ownerSearch')?.value||'').toLowerCase();const filtered=q?owners.filter(u=>(u.name+u.email+(u.company||'')).toLowerCase().includes(q)):owners;const cont=document.getElementById('adminOwnersList');if(!filtered.length){cont.innerHTML='<div style="text-align:center;color:#555;padding:30px;font-size:13px;">Aucun propriétaire</div>';return;}cont.innerHTML=filtered.map(u=>renderAdminUserCard(u)).join('');}
function renderDirecteursList(){const dirs=adminAllUsers.filter(u=>u.role==='directeur');const q=(document.getElementById('directeurSearch')?.value||'').toLowerCase();const filtered=q?dirs.filter(u=>(u.name+u.email+(u.org||'')).toLowerCase().includes(q)):dirs;const cont=document.getElementById('adminDirecteursList');if(!filtered.length){cont.innerHTML='<div style="text-align:center;color:#555;padding:30px;font-size:13px;">Aucun directeur</div>';return;}cont.innerHTML=filtered.map(u=>renderAdminUserCard(u)).join('');}
let adminSelectedUsers=new Set();
function adminGetVisibleFilteredUsers(){let users=adminAllUsers;if(adminCurrentRoleFilter!=='all')users=users.filter(u=>u.role===adminCurrentRoleFilter);const q=(document.getElementById('userSearch')?.value||'').toLowerCase();if(q)users=users.filter(u=>(u.name+u.email+(u.walletId||'')).toLowerCase().includes(q));return users;}
function renderUsersList(){const users=adminGetVisibleFilteredUsers();const cont=document.getElementById('adminUsersList');cont.innerHTML=`<div style="color:#888;font-size:12px;margin-bottom:12px;">${users.length} utilisateur(s)</div>`;if(!users.length){cont.innerHTML+='<div style="text-align:center;color:#555;padding:30px;font-size:13px;">Aucun utilisateur</div>';updateAdminBulkBar();updateAdminSelectAllLabel();return;}cont.innerHTML+=users.map(u=>renderAdminUserCard(u,false,true)).join('');updateAdminBulkBar();updateAdminSelectAllLabel();}
window.adminToggleUserCheck=(uid)=>{if(adminSelectedUsers.has(uid))adminSelectedUsers.delete(uid);else adminSelectedUsers.add(uid);updateAdminBulkBar();updateAdminSelectAllLabel();};
window.adminToggleSelectAll=()=>{
  const users=adminGetVisibleFilteredUsers();
  const allSelected=users.length>0&&users.every(u=>adminSelectedUsers.has(u.id));
  if(allSelected){users.forEach(u=>adminSelectedUsers.delete(u.id));}
  else{users.forEach(u=>adminSelectedUsers.add(u.id));}
  renderUsersList();
};
function updateAdminSelectAllLabel(){
  const users=adminGetVisibleFilteredUsers();
  const allSelected=users.length>0&&users.every(u=>adminSelectedUsers.has(u.id));
  const lbl=document.getElementById('adminSelectAllLabel');
  if(lbl)lbl.textContent=allSelected?'☑️ Tout décocher':'☑️ Tout cocher';
}
function updateAdminBulkBar(){
  const bar=document.getElementById('adminBulkBar');if(!bar)return;
  const n=adminSelectedUsers.size;
  bar.style.display=n>0?'flex':'none';
  const cnt=document.getElementById('adminBulkCount');if(cnt)cnt.textContent=n;
}
window.adminBulkDelete=async()=>{
  const uids=[...adminSelectedUsers];
  if(!uids.length)return;
  if(!confirm(`Supprimer définitivement ${uids.length} utilisateur(s) ? Cette action est irréversible.`))return;
  loader('Suppression de '+uids.length+' utilisateur(s)…');
  try{
    for(const uid of uids){
      try{await deleteDoc(doc(db,'users',uid));}
      catch(e){console.error('Erreur suppression',uid,e.message);}
    }
    adminSelectedUsers.clear();
    loader('',false);
    notify('🗑️','Suppression terminée',uids.length+' utilisateur(s) supprimé(s).');
    await loadAdminDashboard();
  }catch(e){loader('',false);notify('❌','Erreur',e.message);}
};
function renderWithdrawalsList(){let wds=adminAllWithdrawals;if(adminCurrentWdFilter!=='all')wds=wds.filter(w=>w.status===adminCurrentWdFilter);wds.sort((a,b)=>(b.requestedAt?.seconds||0)-(a.requestedAt?.seconds||0));const cont=document.getElementById('adminWithdrawList');cont.innerHTML=`<div style="color:#888;font-size:12px;margin-bottom:12px;">${wds.length} demande(s)</div>`;if(!wds.length){cont.innerHTML+='<div style="text-align:center;color:#555;padding:30px;font-size:13px;">Aucune demande</div>';return;}cont.innerHTML+=wds.map(w=>{const date=w.requestedAt?.toDate?.()?.toLocaleDateString('fr-FR')||'—';return`<div class="admin-user-card"><div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px;"><div><div style="font-weight:800;">${_escH(w.name||'—')}</div><div style="font-size:11px;color:#888;">${_escH(w.walletId||'—')}</div>${w.phone?`<div style="font-size:12px;color:#7dd3fc;font-weight:700;">🌊 ${w.operator||'Wave'} → ${_escH(w.phone)}</div>`:''}<div style="font-size:11px;color:#888;">Ref: ${_escH(w.ref||'—')} · ${date}</div></div><div style="text-align:right;"><div style="font-weight:900;font-size:18px;color:#FDEF42;">${fmt(w.amount)} F</div>${statusBadge(w.status)}</div></div>${w.status==='pending'?`<div class="admin-action-row"><button class="admin-action-btn btn-approve" onclick="markWithdrawDone('${w.id}')">✅ Marquer traité</button><button class="admin-action-btn btn-reject" onclick="rejectWithdraw('${w.id}')">❌ Refuser</button></div>`:''}</div>`;}).join('');}
window.comFillAll=()=>{document.getElementById('comAmt').value=S.adminBal||0;};
window.loadAdminCommission=async()=>{
  try{
    const me=await getDoc(doc(db,'users',S.uid));
    S.adminBal=me.exists()?(me.data().balance||0):0;
    document.getElementById('comBalance').textContent=fmt(S.adminBal);
    const sn=await getDocs(collection(db,'commissions'));
    const all=sn.docs.map(d=>d.data()).filter(c=>(c.commission||0)>0);
    const now=new Date();
    const d0=new Date(now.getFullYear(),now.getMonth(),now.getDate());
    const m0=new Date(now.getFullYear(),now.getMonth(),1);
    const sum=a=>a.reduce((x,c)=>x+(c.commission||0),0);
    const inP=(c,s)=>{const t=c.ts?.toDate?.();return t&&t>=s;};
    document.getElementById('comToday').textContent=fmt(sum(all.filter(c=>inP(c,d0))));
    document.getElementById('comMonth').textContent=fmt(sum(all.filter(c=>inP(c,m0))));
    document.getElementById('comTotalAll').textContent=fmt(sum(all));
    document.getElementById('comCount').textContent=all.length;
    const last=all.sort((a,b)=>(b.ts?.seconds||0)-(a.ts?.seconds||0)).slice(0,15);
    document.getElementById('comList').innerHTML=last.length?last.map(c=>{const d=c.ts?.toDate?.()?.toLocaleString('fr-FR')||'—';return`<div style="display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-bottom:1px solid #ffffff08;"><div><div style="font-size:12px;color:#ccc;">Ticket ${fmt(c.amount||0)} F · ${_escH(c.gie||'—')} ${_escH(c.vehicle||'')}</div><div style="font-size:10px;color:#666;">${d}</div></div><div style="font-weight:900;color:#FDEF42;">+${fmt(c.commission)} F</div></div>`;}).join(''):'<div style="color:#555;text-align:center;padding:16px;font-size:13px;">Aucune commission pour l\'instant.</div>';
  }catch(e){notify('❌','Commission',e.code||e.message);}
};
window.adminWithdrawCommission=async()=>{
  const amt=parseInt(document.getElementById('comAmt').value||'0',10);
  const phone=(document.getElementById('comPhone').value||'').replace(/\s+/g,'');
  const method=document.getElementById('comMethod').value;
  if(!amt||amt<100){notify('⚠️','Montant','Minimum 100 FCFA.');return;}
  if(amt>(S.adminBal||0)){notify('❌','Solde','Solde commission insuffisant ('+fmt(S.adminBal||0)+' FCFA).');return;}
  if(!/^\+?\d{8,15}$/.test(phone)){notify('⚠️','Numéro','Numéro de réception invalide.');return;}
  if(!confirm('Retirer '+fmt(amt)+' FCFA vers '+phone+' ('+method+') via PayTech ?'))return;
  if(!S.comReqId)S.comReqId=(crypto.randomUUID?crypto.randomUUID().replace(/-/g,''):(Date.now().toString(36)+Math.random().toString(36).slice(2,12)));
  loader('Retrait PayTech…');
  for(let attempt=1;attempt<=3;attempt++){
    try{
      const token=await auth.currentUser.getIdToken();
      const res=await fetch(BACKEND_URL+WITHDRAW_URL,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({amount:amt,phone,method,requestId:S.comReqId})});
      const data=await res.json().catch(()=>({}));
      loader('',false);
      if(!res.ok){S.comReqId=null;notify('❌','Échec',data.error||'Retrait refusé.');return;}
      S.comReqId=null;
      notify('✅','Retrait envoyé',fmt(amt)+' FCFA → '+phone);
      document.getElementById('comAmt').value='';
      loadAdminCommission();
      return;
    }catch(e){
      if(attempt<3){await new Promise(r=>setTimeout(r,attempt===1?4000:8000));continue;}
      loader('',false);
      notify('❌','Serveur injoignable','Vérifiez le solde avant de réessayer.');
    }
  }
};
window.filterAdminList=(type)=>{if(type==='owners')renderOwnersList();else if(type==='directeurs')renderDirecteursList();else if(type==='users')renderUsersList();};
window.filterByRole=(role)=>{adminCurrentRoleFilter=role;renderUsersList();};
const PAYOUT_STATUS_MAP={pending_manual:'pending',success:'done',refunded:'rejected'};
async function loadServerPayouts(){
  try{
    const token=await auth.currentUser.getIdToken();
    const res=await fetch(BACKEND_URL+'/api/admin/payouts?status=all',{headers:{Authorization:'Bearer '+token}});
    if(!res.ok)return [];
    const data=await res.json();
    return (data.payouts||[]).map(p=>({id:p.id,isPayout:true,name:p.name,walletId:p.walletId||'',amount:p.amount,operator:'Wave',phone:p.phone,status:PAYOUT_STATUS_MAP[p.status]||p.status,ref:p.id,requestedAt:p.createdAt?{seconds:p.createdAt/1000,toDate:()=>new Date(p.createdAt)}:null}));
  }catch(e){console.warn('payouts',e);return [];}
}
async function payoutAction(id,action){
  const token=await auth.currentUser.getIdToken();
  const res=await fetch(BACKEND_URL+'/api/admin/payouts/'+encodeURIComponent(id)+'/'+action,{method:'POST',headers:{Authorization:'Bearer '+token}});
  const data=await res.json().catch(()=>({}));
  if(!res.ok)throw new Error(data.error||'Erreur serveur');
  return data;
}
window.filterWithdrawals=(f)=>{adminCurrentWdFilter=f;renderWithdrawalsList();};
window.markWithdrawDone=async(docId)=>{try{const _p=adminAllWithdrawals.find(x=>x.id===docId);if(_p&&_p.isPayout){const r=await payoutAction(docId,'done');notify('✅','Traité',r.message);await loadAdminDashboard();return;}await updateDoc(doc(db,'withdrawal_requests',docId),{status:'done',treatedAt:serverTimestamp()});notify('✅','Traité','Demande marquée comme traitée.');await loadAdminDashboard();}catch(e){notify('❌','Erreur',e.message);}};
window.rejectWithdraw=async(docId)=>{
  try{
    if(!confirm('Refuser cette demande ? Le montant sera remboursé au solde du client.'))return;
    const w=adminAllWithdrawals.find(x=>x.id===docId);
    if(w&&w.isPayout){const r=await payoutAction(docId,'reject');notify('❌','Rejeté',r.message);await loadAdminDashboard();return;}
    const b=writeBatch(db);
    b.update(doc(db,'withdrawal_requests',docId),{status:'rejected',treatedAt:serverTimestamp()});
    // Remboursement : le montant avait été retiré du solde à la demande
    if(w&&w.uid&&w.status==='pending'&&w.operator==='Wave'){ // anciennes demandes (sans retrait de solde) : pas de remboursement
      b.update(doc(db,'users',w.uid),{balance:increment(w.amount)});
      b.set(doc(collection(db,'users',w.uid,'history')),{type:'withdraw_refund',label:'Retour Wave refusé — remboursé ('+(w.ref||'')+')',amount:w.amount,ts:serverTimestamp()});
    }
    await b.commit();
    notify('❌','Rejeté','Demande rejetée et montant remboursé.');await loadAdminDashboard();
  }catch(e){notify('❌','Erreur',e.message);}
};
function startAdminRealtime(){if(unsubAdmin)unsubAdmin();unsubAdmin=onSnapshot(query(collection(db,'users'),where('status','==','pending'),where('role','==','receiver')),snap=>{const n=snap.size;document.querySelectorAll('.admin-nav-btn').forEach(b=>{if(b.textContent.includes('Dashboard'))b.textContent=n>0?`📊 Dashboard (${n})`:'📊 Dashboard';});});}

window.switchTab=(tab)=>{document.querySelectorAll('#screenPassenger .tab-content').forEach(t=>t.classList.remove('active'));document.querySelectorAll('.nav-btn').forEach(b=>b.classList.remove('active'));document.getElementById('passTab-'+tab)?.classList.add('active');document.getElementById('nav-'+tab)?.classList.add('active');if(tab==='tickets')loadPassTickets();if(tab==='history')loadPassHistory();};

window.switchRecvTab=(tab)=>{
  document.querySelectorAll('#screenReceiver .tab-content').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.recv-nav-btn').forEach(b=>b.classList.remove('active'));
  document.getElementById('recvTab-'+tab)?.classList.add('active');
  document.getElementById('rnav-'+tab)?.classList.add('active');
  if(tab==='trajets')loadTrajets();
  if(tab==='tickets')loadRecvTickets();
  if(tab==='bus')loadRecvAvailableBus();
  if(tab==='historique')loadRecvHistorique();
};
let _recvHistAll=[],_recvHistFilter='all';
window.filterRecvHist=(f)=>{_recvHistFilter=f;document.querySelectorAll('.recv-hist-filter').forEach(b=>{const on=b.dataset.f===f;b.style.background=on?'#FF6B0022':'#ffffff08';b.style.borderColor=on?'#FF6B0066':'#ffffff20';b.style.color=on?'#FF6B00':'#aaa';b.classList.toggle('active',on);});renderRecvHistorique();};
async function loadRecvHistorique(){
  const cont=document.getElementById('recvHistoriqueList');
  if(!cont)return;
  cont.innerHTML='<div style="text-align:center;color:#555;padding:32px 0;font-size:13px;">Chargement…</div>';
  try{
    const items=[];
    let totVers=0,totEnc=0;
    try{
      const tkSnap=await getDocs(query(collection(db,'tickets'),where('busUid','==',S.uid),orderBy('ts','desc'),limit(200)));
      tkSnap.docs.forEach(d=>{const t=d.data();totEnc+=t.price||0;const trajet=(t.from&&t.to)?`${t.from}→${t.to}`:'Trajet non renseigné';items.push({cat:'ticket',ts:t.ts,icon:'🎫',color:'#34d399',title:`Ticket vendu — ${t.passenger||'—'}`,sub:trajet,amt:`+${fmt(t.price||0)} F`});});
    }catch(e){console.warn('hist tickets',e);}
    try{
      const vSnap=await getDocs(query(collection(db,'versements'),where('receiverUid','==',S.uid),orderBy('ts','desc'),limit(100)));
      vSnap.docs.forEach(d=>{const v=d.data();totVers+=v.amount||0;const st=v.status||'pending';const stCol=st==='confirmed'?'#34d399':st==='disputed'?'#DF0024':'#FF6B00';const stLbl=st==='confirmed'?'✅ Confirmé':st==='disputed'?'⚠️ Contesté':'⏳ En attente';items.push({cat:'versement',ts:v.ts,icon:'💸',color:'#c4b5fd',title:`Reversement au propriétaire — ${v.ownerName||'Propriétaire'}`,sub:`<span style="color:${stCol};font-weight:800;">${stLbl}</span>`,amt:`-${fmt(v.amount||0)} F`});});
    }catch(e){console.warn('hist versements',e);}
    try{
      const nSnap=await getDocs(query(collection(db,'notifications'),where('toUid','==',S.uid),orderBy('ts','desc'),limit(80)));
      nSnap.docs.forEach(d=>{const n=d.data();let icon='🔔',title='Notification',sub='';if(n.type==='descendre'){icon='🛑';title=`Passager veut descendre — ${n.passenger||'—'}`;sub=`${n.from||''}→${n.to||''}`;}else if(n.type==='ticket_request'){icon='📩';title=`Demande ticket — ${n.passenger||'—'}`;sub=`${n.price||0} FCFA`;}else if(n.type==='versement_confirmed'){icon='✅';title='Versement confirmé';sub=`${fmt(n.amount||0)} FCFA`;}else if(n.type==='versement_disputed'){icon='⚠️';title='Versement contesté';sub=n.reason||'—';}else if(n.type==='versement_alert'){icon='💸';title='Rappel versement';sub=n.message||'—';}else{return;}items.push({cat:'action',ts:n.ts,icon,color:'#fbbf24',title,sub,amt:''});});
    }catch(e){console.warn('hist notifs',e);}
    items.sort((a,b)=>(b.ts?.toMillis?.()||0)-(a.ts?.toMillis?.()||0));
    let tkCount=0;
    _recvHistAll=items.filter(i=>{if(i.cat==='ticket'){tkCount++;return tkCount<=10;}return true;});
    document.getElementById('recvHistTotVers').textContent=fmt(totVers)+' F';
    document.getElementById('recvHistTotEnc').textContent=fmt(totEnc)+' F';
    const hint=document.getElementById('recvNoVersHint');if(hint)hint.style.display=totVers===0?'block':'none';
    renderRecvHistorique();
  }catch(e){cont.innerHTML='<div style="text-align:center;color:#DF0024;padding:20px;font-size:12px;">Erreur de chargement.</div>';console.error(e);}
}
function renderRecvHistorique(){
  const cont=document.getElementById('recvHistoriqueList');if(!cont)return;
  const list=_recvHistFilter==='all'?_recvHistAll:_recvHistAll.filter(i=>i.cat===_recvHistFilter);
  if(!list.length){cont.innerHTML='<div style="text-align:center;color:#555;padding:32px 0;font-size:13px;">Aucune entrée.</div>';return;}
  const today0=new Date();today0.setHours(0,0,0,0);
  const yest0=new Date(today0);yest0.setDate(yest0.getDate()-1);
  cont.innerHTML=list.map(i=>{const d=i.ts?.toDate?.();const dt=d?d.toLocaleDateString('fr-FR')+' '+d.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}):'—';let dayBadge='';if(d){const d0=new Date(d);d0.setHours(0,0,0,0);if(d0.getTime()===today0.getTime())dayBadge='<span style="background:#05966922;color:#34d399;font-size:9px;font-weight:800;padding:2px 6px;border-radius:6px;margin-left:6px;">Aujourd\'hui</span>';else if(d0.getTime()===yest0.getTime())dayBadge='<span style="background:#ffffff14;color:#aaa;font-size:9px;font-weight:800;padding:2px 6px;border-radius:6px;margin-left:6px;">Hier</span>';}const amtCol=i.amt.startsWith('+')?'#34d399':i.amt.startsWith('-')?'#f87171':'#888';return`<div style="background:#ffffff06;border:1px solid #ffffff14;border-left:3px solid ${i.color};border-radius:12px;padding:12px 14px;margin-bottom:8px;display:flex;align-items:center;gap:12px;"><div style="font-size:22px;">${i.icon}</div><div style="flex:1;min-width:0;"><div style="font-weight:800;font-size:13px;color:#fff;">${_escH(i.title)}</div><div style="font-size:11px;color:#aaa;margin-top:2px;">${i.sub}</div><div style="font-size:10px;color:#666;margin-top:3px;font-family:'JetBrains Mono',monospace;">${dt}${dayBadge}</div></div>${i.amt?`<div style="font-weight:900;font-size:14px;color:${amtCol};font-family:'JetBrains Mono',monospace;white-space:nowrap;">${i.amt}</div>`:''}</div>`;}).join('');
}

window.openModal=(id)=>document.getElementById(id).style.display='flex';
window.closeModal=(id)=>{document.getElementById(id).style.display='none';if(id==='modalTicketFlow')resetFlow();if(id==='modalWithdraw')resetWithdraw();if(id==='modalRecharge')resetRecharge();};
function updateBalanceUI(){document.getElementById('passBalance').textContent=fmt(S.profile?.balance||0);}

// ══ ALERTE « PRESQUE ARRIVÉ » : une voix prévient le passager quand il approche de sa destination ══
// La destination du ticket est un nom (ex : Kounoune) : on la convertit en coordonnées (OpenStreetMap), puis on suit le GPS du passager.
const ARR={NEAR_KM:0.3,AT_KM:0.1,MAXAGE:4*3600*1000,CENTER:[14.69,-17.45],MAXDIST:90};
let _arr={sn:null,id:null,dest:null,stage:0};
// Arrêt marqué par le receveur (position GPS exacte) : seuils plus serrés ; arrêt trouvé via OpenStreetMap : seuils plus larges
const ARR_MARKED={NEAR_KM:0.2,AT_KM:0.06};
const arrNear=d=>(d&&d.marked)?ARR_MARKED.NEAR_KM:ARR.NEAR_KM;
const arrAt=d=>(d&&d.marked)?ARR_MARKED.AT_KM:ARR.AT_KM;
function arriveNear(lat,lng,dest){return !!dest&&_haversineKm(lat,lng,dest.lat,dest.lng)<=arrNear(dest);}
// ── Arrêts marqués par le receveur (coordonnées exactes), utilisés avant OpenStreetMap ──
async function recvStopLL(busUid,name){
  try{
    if(!busUid||!name)return null;
    const k=_pl(name);
    const sn=await getDocs(collection(db,'users',busUid,'destinations'));
    for(const d of sn.docs){
      const x=d.data();
      if(_pl(x.to)===k&&Number.isFinite(x.toLat)&&Number.isFinite(x.toLng))return{lat:x.toLat,lng:x.toLng,marked:true};
      if(_pl(x.from)===k&&Number.isFinite(x.fromLat)&&Number.isFinite(x.fromLng))return{lat:x.fromLat,lng:x.fromLng,marked:true};
    }
  }catch(e){console.warn('[arret] lecture',e);}
  return null;
}
async function stopLL(busUid,name){return (await recvStopLL(busUid,name))||await arriveGeocode(name);}
// Fenêtre de choix de l'arrêt : un gros bouton par nom (le receveur touche le bon)
function recvPickStop(names){
  return new Promise(res=>{
    const o=document.createElement('div');
    o.style.cssText='position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.8);display:flex;align-items:center;justify-content:center;padding:20px;';
    const box=document.createElement('div');
    box.style.cssText='background:#1a1a2e;border:1px solid #ffffff22;border-radius:18px;padding:18px;width:100%;max-width:380px;max-height:80vh;overflow:auto;color:#fff;';
    const h=document.createElement('div');h.textContent='📍 Quel est cet arrêt ?';h.style.cssText='font-weight:800;font-size:15px;margin-bottom:12px;';
    box.appendChild(h);
    const done=v=>{o.remove();res(v);};
    names.forEach(n=>{const b=document.createElement('button');b.textContent=n;b.className='btn btn-secondary btn-full';b.style.cssText='margin-bottom:8px;font-size:14px;';b.onclick=()=>done(n);box.appendChild(b);});
    const c=document.createElement('button');c.textContent='Annuler';c.className='btn btn-full';c.style.cssText='margin-top:4px;font-size:13px;background:#ffffff14;color:#fff;';c.onclick=()=>done(null);box.appendChild(c);
    o.appendChild(box);document.body.appendChild(o);
  });
}
window.recvMarkStop=async()=>{
  try{
    if(S.role!=='receiver'||!S.uid)return;
    if(!navigator.geolocation){notify('⚠️','Arrêt','Géolocalisation non supportée.');return;}
    loader('Recherche de votre position…',true);
    const pos=await new Promise((res,rej)=>navigator.geolocation.getCurrentPosition(res,rej,{enableHighAccuracy:true,timeout:15000,maximumAge:0}));
    loader('',false);
    const {latitude:lat,longitude:lng,accuracy}=pos.coords;
    if(accuracy>60&&!confirm('Position peu précise (±'+Math.round(accuracy)+' m). Marquer quand même ?'))return;
    const sn=await getDocs(collection(db,'users',S.uid,'destinations'));
    const names=[],seen={};
    sn.docs.forEach(d=>{const x=d.data();[x.from,x.to].forEach(n=>{const k=_pl(n);if(n&&!seen[k]){seen[k]=1;names.push(String(n).trim());}});});
    if(!names.length){notify('ℹ️','Arrêt','Ajoutez d\'abord vos trajets (onglet Trajets).');return;}
    const name=await recvPickStop(names);
    if(!name)return;
    if(!confirm('Marquer « '+name+' » à cet endroit ?\n(Position actuelle ±'+Math.round(accuracy)+' m)'))return;
    const k=_pl(name),la=+lat.toFixed(6),lo=+lng.toFixed(6),batch=writeBatch(db);let n=0;
    sn.docs.forEach(d=>{
      const x=d.data(),up={};
      if(_pl(x.to)===k){up.toLat=la;up.toLng=lo;}
      if(_pl(x.from)===k){up.fromLat=la;up.fromLng=lo;}
      if(Object.keys(up).length){batch.update(d.ref,up);n++;}
    });
    await batch.commit();
    notify('📍','Arrêt enregistré',name+' marqué ici ('+n+' trajet'+(n>1?'s':'')+').');
  }catch(e){loader('',false);notify('❌','Erreur',(e&&e.message)||'Impossible de marquer l\'arrêt');}
};
async function arriveGeocode(name){
  const key='tatapay_geo_'+_pl(name);
  try{const c=JSON.parse(localStorage.getItem(key)||'null');if(c&&c.lat)return c;}catch(e){}
  try{
    const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),8000);
    const r=await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=3&countrycodes=sn&q='+encodeURIComponent(name+', Dakar, Sénégal'),{signal:ctl.signal,headers:{'Accept-Language':'fr'}});
    clearTimeout(to);const j=await r.json();
    // on garde le premier résultat plausible (dans la région de Dakar) pour éviter une fausse alerte
    const ok=(j||[]).map(x=>({lat:+x.lat,lng:+x.lon})).find(p=>isFinite(p.lat)&&isFinite(p.lng)&&_haversineKm(p.lat,p.lng,ARR.CENTER[0],ARR.CENTER[1])<=ARR.MAXDIST);
    if(ok){try{localStorage.setItem(key,JSON.stringify(ok));}catch(e){}return ok;}
  }catch(e){console.warn('[arrivee] géocodage',e);}
  return null;
}
function arriveFire(t){
  try{localStorage.setItem('tatapay_near_'+t.sn,'1');}catch(e){}
  const lang=S.aiLang||'wo',txt=(VC_TXT[lang]&&VC_TXT[lang].near)||VC_TXT.fr.near;
  try{if(navigator.vibrate)navigator.vibrate([300,150,300,150,600]);}catch(e){}
  try{playDescendreSound();}catch(e){}
  try{notify('📍',lang==='wo'?'Jege nanu !':(lang==='en'?'Almost there':'Presque arrivé'),txt);}catch(e){}
  setTimeout(()=>{try{aiSpeak(txt,'near');}catch(e){}},1500);
}
// Arrivée à destination : annonce vocale en wolof (vocal enregistré par l'admin), français ou anglais
function arriveFinal(t){
  try{localStorage.setItem('tatapay_arrived_'+t.sn,'1');}catch(e){}
  const lang=S.aiLang||'wo',txt=(VC_TXT[lang]&&VC_TXT[lang].arrived)||VC_TXT.fr.arrived;
  try{if(navigator.vibrate)navigator.vibrate([600,200,600,200,900]);}catch(e){}
  try{playDescendreSound();}catch(e){}
  try{notify('🏁',lang==='wo'?'Agsi nga !':(lang==='en'?'You have arrived':'Vous êtes arrivé'),txt);}catch(e){}
  setTimeout(()=>{try{aiSpeak(txt,'arrived');}catch(e){}},1500);
}
// Garde l'écran allumé pendant le trajet : sinon le téléphone coupe le GPS et la voix
async function _arrWake(){try{if('wakeLock' in navigator&&!_arr.wl&&document.visibilityState==='visible'){_arr.wl=await navigator.wakeLock.request('screen');}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&_arr.sn){_arr.wl=null;_arrWake();}});
function arriveWatchStop(){try{_arr.wl&&_arr.wl.release();}catch(e){}
  try{if(_arr.id!=null&&navigator.geolocation)navigator.geolocation.clearWatch(_arr.id);}catch(e){}
  _arr={sn:null,id:null,dest:null,stage:0};
}
async function arriveWatchStart(t){
  try{
    if(S.role!=='passenger'||!t||!t.to||!t.sn||!navigator.geolocation)return;
    if(_arr.sn===t.sn)return;
    try{if(localStorage.getItem('tatapay_arrived_'+t.sn))return;}catch(e){}
    const st=(typeof _tkStart==='function')?_tkStart(t):null;if(st&&Date.now()-st>ARR.MAXAGE)return;
    arriveWatchStop();_arr.sn=t.sn;
    const dest=await stopLL(t.busUid,t.to);
    if(_arr.sn!==t.sn)return;
    if(!dest){console.warn('[arrivee] destination introuvable :',t.to);return;}
    _arr.dest=dest;_arr.t0=Date.now();_arrWake();
    try{if(localStorage.getItem('tatapay_near_'+t.sn))_arr.stage=1;}catch(e){}
    _arr.id=navigator.geolocation.watchPosition(pos=>{
      if(_arr.sn!==t.sn)return;
      if(pos.coords.accuracy>200)return;
      const dk=_haversineKm(pos.coords.latitude,pos.coords.longitude,_arr.dest.lat,_arr.dest.lng);
      if(!_arr.wasFar){if(dk>arrNear(_arr.dest)*1.3||Date.now()-_arr.t0>180000)_arr.wasFar=true;else return;} // au départ on est loin : pas d'annonce tant qu'on n'a pas roulé
      if(dk<=arrAt(_arr.dest)){arriveWatchStop();arriveFinal(t);return;}
      if(_arr.stage<1&&dk<=arrNear(_arr.dest)){_arr.stage=1;arriveFire(t);}
    },()=>{},{enableHighAccuracy:true,maximumAge:5000,timeout:20000});
  }catch(e){console.warn('[arrivee]',e);}
}
function bonRoute(t){try{if(S.role!=='passenger'||!t||!t.sn)return;if(localStorage.getItem('tatapay_bon_'+t.sn))return;const st=(typeof _tkStart==='function')?_tkStart(t):null;if(st&&Date.now()-st>10*60000)return;localStorage.setItem('tatapay_bon_'+t.sn,'1');const lang=S.aiLang||'wo',txt=(VC_TXT[lang]&&VC_TXT[lang].bonroute)||VC_TXT.fr.bonroute;setTimeout(()=>{try{aiSpeak(txt,'bonroute');}catch(e){}},1500);}catch(e){}}
function showDescendBtn(t){activeTicketData=t;arriveWatchStart(t);bonRoute(t);document.getElementById('descendInfo').textContent=`${t.from}→${t.to} · ${t.price} FCFA`;document.getElementById('activeTicketBanner').style.display='block';document.getElementById('activeTicketLabel').textContent=`🚌 ${t.gie}/${t.vehicle} — ${t.from}→${t.to}`;}
function hideDescendBtn(){arriveWatchStop();document.getElementById('descendBtn').style.display='none';document.getElementById('activeTicketBanner').style.display='none';activeTicketData=null;}
window.demandDescendre=async()=>{
  if(!activeTicketData){const c=getCachedActiveTicket();if(c)activeTicketData=c;}
  if(!activeTicketData){notify('🎫','Aucun ticket actif','Achetez d\'abord un ticket pour prévenir le receveur.');return;}
  const payload={type:'descendre',passenger:S.profile.name,from:activeTicketData.from,to:activeTicketData.to,vehicle:activeTicketData.vehicle||'',gie:activeTicketData.gie||'',read:false,ts:serverTimestamp()};
  await addDoc(collection(db,'notifications'),{...payload,toUid:activeTicketData.busUid});
  try{
    const rSnap=await getDoc(doc(db,'users',activeTicketData.busUid));
    const chUid=rSnap.exists()?rSnap.data().chauffeurUid:null;
    if(chUid){await addDoc(collection(db,'notifications'),{...payload,toUid:chUid});}
  }catch(e){console.warn('descendre→chauffeur',e);}
  notify('🛑','Signal envoyé !','Le receveur et le chauffeur ont été prévenus.');
};
window.showActiveTicket=()=>{if(activeTicketData)showTicketData(activeTicketData);};
window.openWithdraw=()=>{resetWithdraw();{const ph=document.getElementById('wdPhone');if(ph)ph.value=S.profile?.phone||'';}document.getElementById('withdrawAvailable').textContent=fmt(S.profile?.balance||0)+' FCFA';openModal('modalWithdraw');};
function resetWithdraw(){['wdStep1','wdStep2','wdStep3','wdStep4'].forEach((id,i)=>{const el=document.getElementById(id);if(el)el.style.display=i===0?'block':'none';});const w=document.getElementById('wdAmt');if(w)w.value='';}
window.wdGoStep2=()=>{const amt=parseInt(document.getElementById('wdAmt').value||0);const bal=S.profile?.balance||0;if(!amt||amt<500){notify('⚠️','Montant','Minimum 500 FCFA.');return;}if(amt>bal){notify('❌','Solde','Solde insuffisant ('+fmt(bal)+' FCFA).');return;}const wph=(document.getElementById('wdPhone').value||'').replace(/\s+/g,'');if(!/^\+?\d{8,15}$/.test(wph)){notify('⚠️','Numéro Wave','Numéro invalide.');return;}S.wdPhone=wph;document.getElementById('wdPhoneBig').textContent=wph;S.wdAmt=amt;document.getElementById('wdAmtBig').textContent=fmt(amt)+' FCFA';document.getElementById('wdStep1').style.display='none';document.getElementById('wdStep2').style.display='block';};
window.doWithdraw=async()=>{
  const amt=S.wdAmt,phone=S.wdPhone;if(!amt||!phone)return;
  if(amt>(S.profile?.balance||0)){notify('❌','Solde','Solde insuffisant.');return;}
  document.getElementById('wdStep2').style.display='none';document.getElementById('wdStep3').style.display='block';
  // requestId unique par demande : renvoyer la même requête ne débite jamais deux fois
  if(!S.wdReqId)S.wdReqId=(crypto.randomUUID?crypto.randomUUID().replace(/-/g,''):(Date.now().toString(36)+Math.random().toString(36).slice(2,12)));
  const fail=(msg)=>{notify('❌','Erreur',msg);document.getElementById('wdStep3').style.display='none';document.getElementById('wdStep2').style.display='block';};
  for(let attempt=1;attempt<=3;attempt++){
    try{
      const token=await auth.currentUser.getIdToken();
      const res=await fetch(BACKEND_URL+WITHDRAW_URL,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({amount:amt,phone,method:'wave',requestId:S.wdReqId})});
      const data=await res.json().catch(()=>({}));
      if(!res.ok){S.wdReqId=null;return fail(data.error||'Demande refusée.');}
      S.wdReqId=null;
      document.getElementById('wdStep3').style.display='none';document.getElementById('wdStep4').style.display='block';
      document.getElementById('wdSuccessDesc').textContent=fmt(amt)+' FCFA → Wave '+phone;
      document.getElementById('wdSuccessRef').textContent='Ref: '+(data.ref||'');
      return;
    }catch(e){
      // serveur en veille (Render) : on réessaie avec le même requestId
      if(attempt<3){await new Promise(r=>setTimeout(r,attempt===1?4000:8000));continue;}
      return fail('Le serveur ne répond pas. Vérifiez votre solde avant de réessayer.');
    }
  }
};
window.openRecharge=()=>{resetRecharge();openModal('modalRecharge');};
function resetRecharge(){['rgStep1','rgStep2','rgStep3','rgStep4'].forEach((id,i)=>{const el=document.getElementById(id);if(el)el.style.display=i===0?'block':'none';});const amt=document.getElementById('rechargeAmt');if(amt)amt.value='';document.querySelectorAll('#modalRecharge .quick-btn').forEach(b=>b.classList.remove('sel'));if(S.rgUnsub){S.rgUnsub();S.rgUnsub=null;}if(S.rgTimeout){clearTimeout(S.rgTimeout);S.rgTimeout=null;}}
window.selQuickAmt=(v,btn)=>{document.getElementById('rechargeAmt').value=v;document.querySelectorAll('#modalRecharge .quick-btn').forEach(b=>b.classList.remove('sel'));btn.classList.add('sel');};
window.rgGoStep2=()=>{const v=parseInt(document.getElementById('rechargeAmt').value);if(!v||v<100){notify('⚠️','Montant','Min 100 FCFA.');return;}S.rgAmt=v;document.getElementById('rgAmtBig').textContent=fmt(v)+' FCFA';document.getElementById('rgStep1').style.display='none';document.getElementById('rgStep2').style.display='block';};
window.rgCancelWait=()=>{if(S.rgUnsub){S.rgUnsub();S.rgUnsub=null;}if(S.rgTimeout){clearTimeout(S.rgTimeout);S.rgTimeout=null;}document.getElementById('rgStep3').style.display='none';document.getElementById('rgStep2').style.display='block';notify('ℹ️','En attente','Si le paiement se termine, votre solde sera mis à jour automatiquement.');};
window.rgPayWithPaytech=async()=>{
  const amt=S.rgAmt;if(!amt)return;
  document.getElementById('rgStep2').style.display='none';document.getElementById('rgStep3').style.display='block';
  await rgAttemptInit(amt,1);
};
async function rgAttemptInit(amt,attempt){
  document.getElementById('rgWaitTitle').textContent=attempt===1?'Ouverture du paiement…':'Nouvelle tentative…';
  document.getElementById('rgWaitSub').textContent=attempt===1
    ?"Connexion au serveur de paiement…"
    :"Le serveur se réveille (ça peut prendre jusqu'à 1 minute la première fois). Merci de patienter.";
  try{
    if(SIMULATION){
      const start=S.profile?.balance||0;
      const tk=await auth.currentUser.getIdToken();
      const r=await fetch(BACKEND_URL+'/api/simulate?op=recharge',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+tk},body:JSON.stringify({amount:amt})});
      const d=await r.json().catch(()=>({}));
      if(!r.ok){document.getElementById('rgStep3').style.display='none';document.getElementById('rgStep2').style.display='block';notify('❌','Simulation',String(d?.error||'Recharge simulée refusée.').slice(0,160));return;}
      rgProceedAfterInit({simulated:true,startBalance:start},amt);return;
    }
    if(WAVE_RECHARGE){
      const wtk=await auth.currentUser.getIdToken();
      const wr=await fetch(BACKEND_URL+'/api/wave/recharge/init',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+wtk},body:JSON.stringify({amount:amt})});
      const wd=await wr.json().catch(()=>({}));
      if(!wr.ok||!wd.wave_launch_url){document.getElementById('rgStep3').style.display='none';document.getElementById('rgStep2').style.display='block';notify('❌','Recharge Wave (HTTP '+wr.status+')',String(wd?.error||'Le serveur a refusé la demande.').slice(0,160));return;}
      rgProceedAfterInit({wave_launch_url:wd.wave_launch_url},amt);return;
    }
    const token=await auth.currentUser.getIdToken();
    const res=await fetch(BACKEND_URL+'/api/payment/init',{
      method:'POST',
      headers:{'Content-Type':'application/json','Authorization':'Bearer '+token},
      body:JSON.stringify({amount:amt,phone:S.profile?.phone||'',type:'recharge'})
    });
    const data=await res.json().catch(()=>({}));
    if(!res.ok||!(data.payment_url||data.redirect_url)){
      document.getElementById('rgStep3').style.display='none';document.getElementById('rgStep2').style.display='block';
      console.error('[recharge] init refusé',res.status,data);notify('❌','Échec recharge (HTTP '+res.status+')',String(data?.error||data?.message||"Le serveur de paiement a refusé la demande.").slice(0,160));
      return;
    }
    rgProceedAfterInit(data,amt);
  }catch(e){
    // Échec réseau probable (serveur en veille) : on réessaie une fois automatiquement.
    if(attempt<3){
      document.getElementById('rgWaitTitle').textContent='Réveil du serveur…';
      document.getElementById('rgWaitSub').textContent="Première connexion un peu lente, nouvelle tentative dans quelques secondes…";
      await new Promise(r=>setTimeout(r,attempt===1?4000:8000));
      return rgAttemptInit(amt,attempt+1);
    }
    console.error('[recharge] réseau',e);document.getElementById('rgStep3').style.display='none';document.getElementById('rgStep2').style.display='block';
    notify('❌','Erreur réseau ('+(e&&e.message||'?')+')',"Le serveur ne répond pas. Vérifiez votre connexion et réessayez dans un instant.");
  }
}
function rgProceedAfterInit(data,amt){
    document.getElementById('rgWaitTitle').textContent='Ouverture du paiement…';
    if(data.simulated){document.getElementById('rgWaitTitle').textContent='Paiement simulé…';document.getElementById('rgWaitSub').textContent='Simulation : aucun vrai argent n\'est débité.';}
    else{
    if(data.wave_launch_url){
      document.getElementById('rgWaitSub').textContent="Wave va s'ouvrir. Validez le paiement dans Wave, puis revenez ici : votre solde se mettra à jour automatiquement.";
      window.location.assign(data.wave_launch_url); // Wave doit s'ouvrir directement dans le navigateur (pas dans une fenêtre intégrée)
    }else{
    document.getElementById('rgWaitSub').textContent="Une fenêtre PayTech s'est ouverte. Choisissez votre opérateur et terminez le paiement là-bas — cette page se mettra à jour automatiquement.";
    const payUrl=data.payment_url||data.redirect_url;
    const win=window.open(payUrl,'_blank');
    if(!win){notify('⚠️','Popup bloquée',"Autorisez les popups pour ce site, puis réessayez.");}
    }
    }

    // Attente : le webhook backend crédite le solde via Firestore -> on écoute en temps réel.
    const startBalance=data.startBalance!=null?data.startBalance:(S.profile?.balance||0);
    if(S.rgUnsub)S.rgUnsub();
    S.rgUnsub=onSnapshot(doc(db,'users',S.uid),snap=>{
      if(!snap.exists())return;
      const b=snap.data().balance||0;
      if(b>=startBalance+amt){
        if(S.rgUnsub){S.rgUnsub();S.rgUnsub=null;}
        if(S.rgTimeout){clearTimeout(S.rgTimeout);S.rgTimeout=null;}
        document.getElementById('rgStep3').style.display='none';
        document.getElementById('rgStep4').style.display='block';
        document.getElementById('rgSuccessDesc').textContent='+'+fmt(amt)+' FCFA ajoutés';
        notify('✅','Recharge réussie','+'+fmt(amt)+' FCFA');
      }
    });
    // Après 6 minutes sans confirmation, on arrête d'attendre activement (le solde se mettra
    // quand même à jour plus tard via le listener global si le paiement arrive après coup).
    S.rgTimeout=setTimeout(()=>{
      if(S.rgUnsub){S.rgUnsub();S.rgUnsub=null;}
      document.getElementById('rgWaitTitle').textContent='Paiement toujours en attente…';
      document.getElementById('rgWaitSub').textContent="Ça prend plus de temps que prévu. Vous pouvez fermer cette fenêtre — votre solde sera mis à jour dès que le paiement sera confirmé.";
    },6*60*1000);
}
window.openSend=()=>{clearFriend();document.getElementById('sendAmt').value='';openModal('modalSend');};
window.clearFriend=()=>{S.friendTarget=null;document.getElementById('friendPreview').style.display='none';document.getElementById('friendManualWrap').style.display='block';document.getElementById('sendTarget').value='';};
function setFriend(walletId,name){S.friendTarget={walletId,name};document.getElementById('friendName').textContent=name;document.getElementById('friendWalletId').textContent=walletId;document.getElementById('friendPreview').style.display='flex';document.getElementById('friendManualWrap').style.display='none';}
window.doSend=async()=>{
  const targetWid=S.friendTarget?.walletId||document.getElementById('sendTarget').value.trim().toUpperCase();
  const amt=parseInt(document.getElementById('sendAmt').value);
  if(!targetWid||!amt||amt<100){notify('⚠️','Formulaire','Remplissez les champs (min 100 FCFA).');return;}
  if((S.profile.balance||0)<amt){notify('❌','Solde','Solde insuffisant.');return;}
  if(targetWid===S.profile.walletId){notify('⚠️','Erreur','Impossible de vous envoyer à vous-même.');return;}
  loader('Transfert…');
  try{
    const wSnap=await getDoc(doc(db,'wallets',targetWid));
    if(!wSnap.exists()){loader('',false);notify('❌','Introuvable','Wallet destinataire inconnu.');return;}
    const destUid=wSnap.data().uid;
    const destSnap=await getDoc(doc(db,'users',destUid));
    const dest=destSnap.data();
    // Transaction : débit + crédit + trace dans /transfers, tout ou rien.
    // Le document /transfers sert d'ancrage pour que les règles Firestore
    // vérifient que le montant débité == montant crédité (cf. firestore.rules).
    const trRef=doc(collection(db,'transfers'));
    await runTransaction(db,async(tx)=>{
      const meSnap=await tx.get(doc(db,'users',S.uid));
      const me=meSnap.data();
      if((me.balance||0)<amt)throw new Error('Solde insuffisant.');
      tx.update(doc(db,'users',S.uid),{balance:increment(-amt),opCol:'transfers',opId:trRef.id});
      tx.update(doc(db,'users',destUid),{balance:increment(amt),opCol:'transfers',opId:trRef.id});
      tx.set(trRef,{fromUid:S.uid,toUid:destUid,amount:amt,ts:serverTimestamp()});
      tx.set(doc(collection(db,'users',S.uid,'history')),{type:'transfer_out',label:'Transfert → '+dest.name,amount:-amt,ts:serverTimestamp()});
      tx.set(doc(collection(db,'users',destUid,'history')),{type:'transfer_in',label:'Reçu de '+S.profile.name,amount:amt,ts:serverTimestamp()});
    });
    loader('',false);closeModal('modalSend');clearFriend();notify('✅','Envoyé',fmt(amt)+' FCFA → '+dest.name);
  }catch(e){loader('',false);notify('❌','Erreur',e.message);}
};
window.openRecvCharge=()=>{document.getElementById('rcWalletId').value='';document.getElementById('rcAmt').value='';document.getElementById('rcPassengerPreview').style.display='none';document.getElementById('rcRecvBalance').textContent=fmt(S.profile?.balance||0)+' FCFA';openModal('modalRecvCharge');};
window.rcClearPreview=()=>document.getElementById('rcPassengerPreview').style.display='none';
window.doRecvCharge=async()=>{
  const walletId=document.getElementById('rcWalletId').value.trim().toUpperCase();const amt=parseInt(document.getElementById('rcAmt').value);
  if(!walletId){notify('⚠️','Wallet','Entrez ou scannez l\'ID wallet.');return;}if(!amt||amt<100){notify('⚠️','Montant','Minimum 100 FCFA.');return;}
  const recvBal=S.profile?.balance||0;if(amt>recvBal){notify('❌','Solde','Solde insuffisant.');return;}
  loader('Recharge…');
  try{
    const wSnap=await getDoc(doc(db,'wallets',walletId));
    if(!wSnap.exists()){loader('',false);notify('❌','Introuvable','Wallet passager inconnu.');return;}
    const paxUid=wSnap.data().uid;
    const pSnap=await getDoc(doc(db,'users',paxUid));
    const pax=pSnap.data();
    // Transaction : débit receveur + crédit passager + trace dans /recharges,
    // tout ou rien — même principe que le transfert et le ticket.
    const rcRef=doc(collection(db,'recharges'));
    await runTransaction(db,async(tx)=>{
      const meSnap=await tx.get(doc(db,'users',S.uid));
      const me=meSnap.data();
      if((me.balance||0)<amt)throw new Error('Solde insuffisant.');
      tx.update(doc(db,'users',S.uid),{balance:increment(-amt),opCol:'recharges',opId:rcRef.id});
      tx.update(doc(db,'users',paxUid),{balance:increment(amt),opCol:'recharges',opId:rcRef.id});
      tx.set(rcRef,{fromUid:S.uid,toUid:paxUid,amount:amt,ts:serverTimestamp()});
      tx.set(doc(collection(db,'users',S.uid,'history')),{type:'recharge_given',label:'Recharge → '+pax.name,amount:-amt,ts:serverTimestamp()});
      tx.set(doc(collection(db,'users',paxUid,'history')),{type:'recharge',label:'Recharge par '+S.profile.name,amount:amt,ts:serverTimestamp()});
    });
    loader('',false);closeModal('modalRecvCharge');notify('✅','Recharge effectuée',pax.name+' +'+fmt(amt)+' FCFA');refreshRecvStats();
  }catch(e){loader('',false);notify('❌','Erreur',e.message);}
};
window.openAddTrajet=()=>{['trajetFrom','trajetTo','trajetSection','trajetPrice'].forEach(id=>document.getElementById(id).value='');openModal('modalAddTrajet');};
window.doAddTrajet=async()=>{
  const from=document.getElementById('trajetFrom').value.trim(),to=document.getElementById('trajetTo').value.trim(),section=parseInt(document.getElementById('trajetSection').value)||1,price=parseInt(document.getElementById('trajetPrice').value);
  if(!from||!to||!price||price<50){notify('⚠️','Champs','Tous les champs requis.');return;}
  loader('Enregistrement…');
  try{await addDoc(collection(db,'users',S.uid,'destinations'),{from,to,section,price,createdAt:serverTimestamp()});loader('',false);closeModal('modalAddTrajet');loadTrajets();notify('✅','Trajet ajouté',`${from}→${to} · S${section} · ${price} FCFA`);}
  catch(e){loader('',false);notify('❌','Erreur',e.message);}
};
window.delTrajet=async(id)=>{try{await deleteDoc(doc(db,'users',S.uid,'destinations',id));loadTrajets();}catch(e){notify('❌','Erreur',e.message);}};
function _fbBadge(label,ok){const c=ok?'#22c55e':'#f59e0b';return `<span style="display:inline-flex;align-items:center;gap:4px;margin:6px 6px 0 0;padding:3px 8px;border-radius:999px;font-size:11px;font-weight:700;color:${c};background:${c}1f;border:1px solid ${c}55;">${ok?'☁️⬇️':'⚠️'} ${label} ${ok?'enregistré':'non enregistré'}</span>`;}
function _fbBadges(t){const f=Number.isFinite(t.fromLat)&&Number.isFinite(t.fromLng),a=Number.isFinite(t.toLat)&&Number.isFinite(t.toLng);return `<div>${_fbBadge('Départ',f)}${_fbBadge('Arrivée',a)}</div>`;}
const ZN={zones:{}};
const ZEND=1000000;
window.zoneNew=async()=>{
  const price=parseInt(document.getElementById('zoneNewPrice').value),from=document.getElementById('zoneNewFrom').value.trim(),to=document.getElementById('zoneNewTo').value.trim();
  if(!(price>=50)){notify('⚠️','Zone','Entrez un prix d\'au moins 50 FCFA.');return;}
  if(!from||!to){notify('⚠️','Zone','Écrivez où la zone commence et où elle finit.');return;}
  if(_pl(from)===_pl(to)){notify('⚠️','Zone','Le début et la fin sont identiques.');return;}
  try{
    const col=collection(db,'users',S.uid,'destinations');
    const snap=await getDocs(col);
    const n=new Set(snap.docs.map(d=>d.data().zoneId).filter(Boolean)).size;
    const zoneId='z'+Date.now().toString(36);
    await addDoc(col,{from,to,section:n+1,price,zoneId,zoneStart:from,zoneEnd:to,ord:ZEND,createdAt:serverTimestamp()});
    ['zoneNewPrice','zoneNewFrom','zoneNewTo'].forEach(i=>document.getElementById(i).value='');
    await loadTrajets();
    notify('✅','Zone créée','Zone '+price+' FCFA · '+from+' → '+to+'. Ajoutez maintenant les arrêts.');
  }catch(e){notify('❌','Erreur',(e&&e.message)||'Création impossible');}
};
window.zoneAddStop=async(zoneId)=>{
  const z=ZN.zones[zoneId],inp=document.getElementById('zs_'+zoneId);if(!z||!inp)return;
  const name=inp.value.trim();if(!name){notify('⚠️','Arrêt','Écrivez le nom de l\'arrêt.');return;}
  if(z.stops.some(s=>_pl(s.to)===_pl(name))||_pl(name)===_pl(z.start)){notify('⚠️','Arrêt','Cet arrêt est déjà dans la zone.');return;}
  try{
    const ord=Math.max(0,...z.stops.filter(s=>(s.ord||0)<ZEND).map(s=>s.ord||0))+1;
    await addDoc(collection(db,'users',S.uid,'destinations'),{from:z.start,to:name,section:z.section,price:z.price,zoneId,zoneStart:z.start,zoneEnd:z.end,ord,createdAt:serverTimestamp()});
    await loadTrajets();
    const ni=document.getElementById('zs_'+zoneId);if(ni)ni.focus();
  }catch(e){notify('❌','Erreur',(e&&e.message)||'Ajout impossible');}
};
window.zoneMove=async(zoneId,id,dir)=>{
  const z=ZN.zones[zoneId];if(!z)return;
  const arr=z.stops.filter(s=>(s.ord||0)<ZEND),i=arr.findIndex(s=>s.id===id),j=i+dir;
  if(i<0||j<0||j>=arr.length)return;
  try{
    const a=arr[i],b=arr[j];
    await updateDoc(doc(db,'users',S.uid,'destinations',a.id),{ord:b.ord||j+1});
    await updateDoc(doc(db,'users',S.uid,'destinations',b.id),{ord:a.ord||i+1});
    loadTrajets();
  }catch(e){notify('❌','Erreur',(e&&e.message)||'Déplacement impossible');}
};
window.zoneDelete=async(zoneId)=>{
  const z=ZN.zones[zoneId];if(!z)return;
  if(!confirm('Supprimer la zone '+z.price+' FCFA ('+z.start+' → '+z.end+') et ses '+z.stops.length+' arrêts ?'))return;
  try{for(const s of z.stops)await deleteDoc(doc(db,'users',S.uid,'destinations',s.id));loadTrajets();}
  catch(e){notify('❌','Erreur',(e&&e.message)||'Suppression impossible');}
};
async function loadTrajets(){
  if(S.role!=='receiver')return;
  const snap=await getDocs(collection(db,'users',S.uid,'destinations'));
  const cont=document.getElementById('trajetsList');if(!cont)return;
  const zones={},legacy={},names=new Set();
  snap.docs.forEach(d=>{
    const x={id:d.id,...d.data()};
    if(x.from)names.add(x.from);if(x.to)names.add(x.to);
    if(x.zoneId){const z=zones[x.zoneId]=zones[x.zoneId]||{id:x.zoneId,price:x.price||0,section:x.section||0,start:x.zoneStart||x.from,end:x.zoneEnd||x.to,stops:[]};z.stops.push(x);}
    else{(legacy[x.price||0]=legacy[x.price||0]||[]).push(x);}
  });
  ZN.zones=zones;
  Object.values(zones).forEach(z=>z.stops.sort((a,b)=>(a.ord||0)-(b.ord||0)));
  const dl=document.getElementById('zoneNames');if(dl)dl.innerHTML=[...names].map(n=>`<option value="${_escH(n)}"></option>`).join('');
  const zl=Object.values(zones).sort((a,b)=>a.price-b.price||a.section-b.section);
  const lp=Object.keys(legacy).map(Number).sort((a,b)=>a-b);
  if(!zl.length&&!lp.length){cont.innerHTML='<div style="text-align:center;padding:36px 20px;color:#555;">Aucune zone. Créez-en une ci-dessus.</div>';return;}
  const sb='background:#ffffff15;border:1px solid #ffffff22;border-radius:8px;padding:6px 9px;cursor:pointer;color:#fff;font-weight:800;font-size:12px;';
  const trash='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ff6b6b" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/></svg>';
  const delBtn=id=>`<button onclick="delTrajet('${id}')" style="background:#DF002422;border:1px solid #DF002444;border-radius:10px;padding:8px;cursor:pointer;">${trash}</button>`;
  const zoneHtml=zl.map(z=>{
    const mid=z.stops.filter(s=>(s.ord||0)<ZEND),end=z.stops.filter(s=>(s.ord||0)>=ZEND);
    return `<div style="background:#ffffff08;border:1.5px solid #2a3a2a;border-radius:16px;padding:14px;margin-bottom:16px;">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:6px;"><div><div style="font-weight:900;font-size:18px;color:var(--y);">Zone ${z.price} FCFA</div><div style="font-size:12px;color:#aaa;margin-top:2px;">de <b>${_escH(z.start)}</b> à <b>${_escH(z.end)}</b></div></div><button onclick="zoneDelete('${z.id}')" style="${sb}color:#ff6b6b;">Supprimer la zone</button></div>
      <div style="font-size:11px;font-weight:800;color:#888;letter-spacing:1px;text-transform:uppercase;margin:10px 0 6px;">Arrêts dans la zone (${z.stops.length})</div>
      <div class="trajet-row" style="opacity:.7;"><div style="width:20px;">🟢</div><div style="flex:1;font-weight:700;font-size:13px;">${_escH(z.start)} <span style="color:#888;font-weight:400;">(début)</span></div></div>
      ${mid.map((s,i)=>`<div class="trajet-row" style="gap:8px;"><div style="width:20px;font-weight:900;color:#888;">${i+1}</div><div style="flex:1;min-width:0;font-weight:800;font-size:14px;">${_escH(s.to)}</div><button onclick="zoneMove('${z.id}','${s.id}',-1)" style="${sb}">↑</button><button onclick="zoneMove('${z.id}','${s.id}',1)" style="${sb}">↓</button>${delBtn(s.id)}</div>`).join('')}
      ${end.map(s=>`<div class="trajet-row" style="gap:8px;"><div style="width:20px;">🏁</div><div style="flex:1;min-width:0;font-weight:800;font-size:14px;">${_escH(s.to)} <span style="color:#888;font-weight:400;">(fin)</span></div>${delBtn(s.id)}</div>`).join('')}
      <div style="display:flex;gap:6px;margin-top:8px;"><input class="input-field" id="zs_${z.id}" list="zoneNames" placeholder="Ajouter un arrêt dans cette zone" style="flex:1;min-width:0;padding:10px;"/><button class="btn btn-primary" onclick="zoneAddStop('${z.id}')" style="padding:10px 14px;">+</button></div>
    </div>`;}).join('');
  const legHtml=lp.map(p=>`<div style="background:#ffffff08;border:1.5px dashed #2a3a2a;border-radius:16px;padding:14px;margin-bottom:16px;"><div style="font-weight:900;font-size:16px;color:var(--y);">${p} FCFA <span style="font-size:11px;color:#888;font-weight:400;">· anciens trajets</span></div>${legacy[p].map(x=>`<div class="trajet-row" style="margin-top:8px;"><div style="flex:1;min-width:0;font-family:'JetBrains Mono',monospace;font-size:13px;font-weight:700;">${_escH(x.from)} → ${_escH(x.to)}</div>${delBtn(x.id)}</div>`).join('')}</div>`).join('');
  cont.innerHTML=zoneHtml+legHtml;
}

/* ═══════════════ ASSISTANT IA (Wolof / Français / English) ═══════════════ */
const AI_TXT={
 wo:{ask:'Salaam aleekum ! 👋 Waxal : « Dama dem ci », ba noppi tur bi (walla bindal ko).',ph:'Ex: Liberté 6, Pikine…',go:'Baax na ! Tey scanil QR bu bus bi.',empty:'Wax ma fan ngay dem.',found:(d,p)=>`Baax na ! ✅ ${d} nekk na ci bus bii : ${p} FCFA. Duggal ko te fey.`,none:d=>`Gisuma "${d}" ci bus bii. ❌ Laajal receveur bi.`,nolist:'Receveur bi dalul ba tey ay trajet ci bus bii. Laajal ko.',mic:'Mënuma dégg. Bind tur bi.'},
 fr:{ask:'Bonjour ! 👋 Dites : « Je vais à », puis le nom de votre destination (ou écrivez-le).',ph:'Ex : Liberté 6, Pikine…',go:'Parfait ! Scannez maintenant le QR du bus.',empty:'Dites : « Je vais à », puis votre destination.',found:(d,p)=>`C'est bon ! ✅ ${d} est desservi par ce bus : ${p} FCFA. Validez et payez.`,none:d=>`« ${d} » n'est pas inscrit dans ce bus. ❌ Demandez au receveur.`,nolist:'Le receveur n\'a pas encore inscrit de trajets dans ce bus. Demandez-lui.',mic:'Je n\'ai pas compris. Écrivez le nom.'},
 en:{ask:'Hello! 👋 Say: “I\'m going to”, then the name of your destination (or type it).',ph:'e.g. Liberté 6, Pikine…',go:'Great! Now scan the bus QR code.',empty:'Please tell me where you are going.',found:(d,p)=>`Good! ✅ ${d} is served by this bus: ${p} FCFA. Confirm and pay.`,none:d=>`"${d}" is not registered on this bus. ❌ Please ask the conductor.`,nolist:'The conductor has not registered any routes on this bus yet. Please ask them.',mic:'I could not hear you. Please type the name.'}
};
const AI_LOC={wo:'fr-SN',fr:'fr-FR',en:'en-US'};
S.aiLang=S.aiLang||'wo';
function aiBubble(txt){const b=document.getElementById('aiBubble');if(b)b.textContent=txt;}
function aiInit(){
  try{
    if(['fr','en','wo'].includes(S.lang))S.aiLang=S.lang; // langue choisie au départ, plus de choix dans l'assistant
    document.querySelectorAll('.ai-lang').forEach(b=>{const on=b.dataset.l===S.aiLang;b.style.background=on?'#7c3aed':'#ffffff0d';b.style.color=on?'#fff':'#ccc';b.style.borderColor=on?'#a78bfa':'#ffffff22';});
    aiBubble(AI_TXT[S.aiLang].ask);
    const i=document.getElementById('aiDestInput');if(i){i.placeholder=AI_TXT[S.aiLang].ph;i.value='';}
    const r=document.getElementById('aiResult');if(r)r.style.display='none';
  }catch(e){}
}
window.aiPlace=()=>{const f=document.getElementById('aiFloat'),p=document.getElementById('aiPanel');if(!f||!p)return;const r=f.getBoundingClientRect();const left=(r.left+29)<innerWidth/2;p.style.left=left?'0':'auto';p.style.right=left?'auto':'0';const top=r.top<340;p.style.top=top?'66px':'auto';p.style.bottom=top?'auto':'66px';};
window.aiOpen=(force)=>{const p=document.getElementById('aiPanel');if(!p)return;aiPlace();const open=force===undefined?p.style.display==='none':!!force;p.style.display=open?'block':'none';if(!open){aiStopListen();if(force===undefined){try{speechSynthesis.cancel();S.aiAudio&&S.aiAudio.pause();}catch(e){}}}};
function aiTTS(text,onEnd,key){
  try{
    if(!('speechSynthesis' in window)){if(onEnd)onEnd();return;}
    speechSynthesis.cancel();try{speechSynthesis.resume();}catch(_){}
    const u=new SpeechSynthesisUtterance(String(text).replace(/[\u{1F300}-\u{1FAFF}✅❌]/gu,''));
    u.lang=AI_LOC[S.aiLang]||'fr-FR';u.rate=0.95;u.volume=1;
    try{const vs=speechSynthesis.getVoices()||[];const want=S.aiLang==='en'?'en':'fr';const v=vs.find(x=>x.lang&&x.lang.replace('_','-').toLowerCase()===u.lang.toLowerCase())||vs.find(x=>x.lang&&x.lang.toLowerCase().startsWith(want));if(v){u.voice=v;u.lang=v.lang;}}catch(_){}
    u.onerror=(ev)=>{if(ev&&(ev.error==='canceled'||ev.error==='interrupted'))return;S.aiPendingSpeak={text,key:key||null,onEnd,at:Date.now()};};
    u.onstart=()=>{S.aiPendingSpeak=null;};
    u.onend=()=>{if(onEnd)onEnd();};
    setTimeout(()=>{try{speechSynthesis.speak(u);}catch(_){}},120);
    setTimeout(()=>{if(!speechSynthesis.speaking&&!S.aiPendingSpeak)S.aiPendingSpeak={text,key:key||null,onEnd,at:Date.now()};},700);
  }catch(e){if(onEnd)onEnd();}
}
function aiStopListen(){try{if(S.aiRec){const r=S.aiRec;S.aiRec=null;r.onend=null;r.onerror=null;r.onresult=null;r.abort();}}catch(e){}const b=document.getElementById('aiMicBtn');if(b)b.textContent='🎤';}
// key = nom de la phrase ; si l'admin a enregistré un vocal pour (langue, phrase) on le joue, sinon voix du téléphone
// onEnd = appelé quand l'assistant a fini de parler (sert à ouvrir le micro automatiquement)
function aiSpeak(text,key,onEnd){
  try{
    aiStopListen();
    try{S.aiAudio&&S.aiAudio.pause();}catch(e){}
    try{speechSynthesis.cancel();}catch(e){}
    const lang=S.aiLang;
    const playUrl=(url)=>{
      const a=_getPlayer();try{a.pause();}catch(_){}a.src=url;a.volume=1;S.aiAudio=a;
      a.onended=()=>{if(S.aiAudio===a&&onEnd)onEnd();};
      a.onerror=()=>{
        if(lang==='wo'){
          if(!playUrl._retry&&key){playUrl._retry=1;try{delete S.aiVoices[lang+'_'+key];}catch(_){}aiFetchVoice(lang,key).then(u2=>{if(u2&&S.aiLang===lang)playUrl(u2);else if(onEnd)onEnd();});return;}
          if(onEnd)onEnd();return;
        }
        aiTTS(text,onEnd,key);
      };
      a.play().then(()=>{S.aiPendingSpeak=null;}).catch(()=>{S.aiPendingSpeak={text,key,onEnd,at:Date.now()};});
    };
    const url=key&&S.aiVoices&&(S.aiVoices[lang+'_'+key]||(VC_FALLBACK[key]&&S.aiVoices[lang+'_'+VC_FALLBACK[key]]));
    if(url){playUrl(url);return;}
    // Wolof : uniquement les vocaux enregistrés par l'admin, jamais la voix du téléphone.
    // Si le vocal n'est pas encore en mémoire (chargement global trop lent ou échoué), on va le chercher directement.
    if(lang==='wo'){
      if(!key){if(onEnd)onEnd();return;}
      aiFetchVoice(lang,key).then(u=>{
        if(S.aiLang!==lang)return;
        if(u){playUrl(u);return;}
        S._woMissing=S._woMissing||{};
        if(!S._woMissing[key]){S._woMissing[key]=1;notify('🔇','Vocal wolof introuvable','Aucun vocal wolof sauvegardé pour « '+key+' » (Admin › Voix), ou lecture refusée par les règles Storage/Firestore.');}
        if(onEnd)onEnd();
      });
      return;
    }
    aiTTS(text,onEnd,key);
  }catch(e){}
}
// Va chercher directement le vocal (langue_phrase) dans Firestore, avec sa phrase de secours
async function aiFetchVoice(lang,key){
  const ids=[lang+'_'+key];if(VC_FALLBACK[key])ids.push(lang+'_'+VC_FALLBACK[key]);
  for(const id of ids){
    try{const u=await withTimeout(getDownloadURL(storageRef(storage,'aiVoices/'+id)),15000,'voix');if(u){S.aiVoices=S.aiVoices||{};S.aiVoices[id]=u;return u;}}
    catch(e){if(e.code!=='storage/object-not-found')console.warn('[voix wolof] Storage',id,e.code||e.message);}
    try{
      const sn=await withTimeout(getDoc(doc(db,'aiVoices',id)),15000,'voix');
      if(sn.exists()){const u=sn.data().data||sn.data().url;if(u){S.aiVoices=S.aiVoices||{};S.aiVoices[id]=u;return u;}}
    }catch(e){console.warn('[voix wolof]',id,e.code||e.message);}
  }
  return null;
}
async function loadAiVoices(){
  try{
    const sn=await withTimeout(getDocs(collection(db,'aiVoices')),12000,'voix');
    const v={};sn.docs.forEach(d=>{const u=d.data().data||d.data().url;if(u)v[d.id]=u;});
    S.aiVoices={...(S.aiVoices||{}),...v};try{localStorage.setItem('tatapay_aiVoices',JSON.stringify(S.aiVoices));}catch(e){}
  }catch(e){try{S.aiVoices={...JSON.parse(localStorage.getItem('tatapay_aiVoices')||'{}'),...(S.aiVoices||{})};}catch(_){S.aiVoices=S.aiVoices||{};}}
}
// Débloque le son au premier toucher (sinon le téléphone bloque la voix « presque arrivé » qui part toute seule)
let _audioUnlocked=false;
let _sharedCtx=null,_sharedPlayer=null;
function _getCtx(){if(!_sharedCtx)_sharedCtx=new(window.AudioContext||window.webkitAudioContext)();try{if(_sharedCtx.state!=='running')_sharedCtx.resume();}catch(e){}return _sharedCtx;}
function _getPlayer(){if(!_sharedPlayer){_sharedPlayer=new Audio();_sharedPlayer.setAttribute('playsinline','');}return _sharedPlayer;}
function _unlockAudio(){
  if(_audioUnlocked)return;
  try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u);}catch(e){}
  try{const a=_getPlayer();a.src='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';a.muted=true;a.play().then(()=>{_audioUnlocked=true;a.muted=false;}).catch(()=>{a.muted=false;});}catch(e){}
  try{const c=_getCtx();const o=c.createOscillator(),g=c.createGain();g.gain.value=0;o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+.05);}catch(e){}
  try{speechSynthesis.getVoices();}catch(e){}
}
try{speechSynthesis.onvoiceschanged=()=>{try{speechSynthesis.getVoices();}catch(e){}};}catch(e){}
// Si la voix a été bloquée, on la rejoue au prochain toucher n'importe où (même assistant fermé) ou au retour dans l'app
function _replayPending(){const t=S.aiPendingSpeak;if(!t)return;S.aiPendingSpeak=null;
  if(!t.at||Date.now()-t.at>45000)return; // trop vieux : on ne le rejoue pas
  const isArr=t.key==='near'||t.key==='arrived';
   // trajet fini ou pas encore commencé
  if(!isArr&&document.getElementById('aiPanel')?.style.display!=='block')return;
  aiSpeak(t.text,t.key,t.onEnd);}
document.addEventListener('pointerdown',()=>{_unlockAudio();_replayPending();},{passive:true});
document.addEventListener('touchstart',_unlockAudio,{passive:true});
document.addEventListener('touchend',()=>{_unlockAudio();_replayPending();},{passive:true});
document.addEventListener('click',()=>{_unlockAudio();_replayPending();},{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')setTimeout(_replayPending,400);});

(function(){
  const fab=document.getElementById('aiFab'),box=document.getElementById('aiFloat');if(!fab||!box)return;
  try{const sv=JSON.parse(localStorage.getItem('tatapay_aiPos')||'null');if(sv){box.style.left=Math.min(Math.max(0,sv.x),innerWidth-58)+'px';box.style.top=Math.min(Math.max(0,sv.y),innerHeight-58)+'px';box.style.right='auto';box.style.bottom='auto';}}catch(e){}
  let sx=0,sy=0,ox=0,oy=0,moved=false,down=false;
  fab.addEventListener('pointerdown',e=>{down=true;moved=false;sx=e.clientX;sy=e.clientY;const r=box.getBoundingClientRect();ox=r.left;oy=r.top;try{fab.setPointerCapture(e.pointerId);}catch(_){}});
  fab.addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-sx,dy=e.clientY-sy;if(!moved&&Math.hypot(dx,dy)<6)return;moved=true;const x=Math.min(Math.max(0,ox+dx),innerWidth-58),y=Math.min(Math.max(0,oy+dy),innerHeight-58);box.style.left=x+'px';box.style.top=y+'px';box.style.right='auto';box.style.bottom='auto';aiPlace();});
  const end=()=>{if(!down)return;down=false;if(moved){try{const r=box.getBoundingClientRect();localStorage.setItem('tatapay_aiPos',JSON.stringify({x:r.left,y:r.top}));}catch(e){}aiPlace();}else{const _p=document.getElementById('aiPanel');if(_p&&_p.style.display==='block')aiOpen();else aiGreet();}};
  fab.addEventListener('pointerup',end);fab.addEventListener('pointercancel',()=>{down=false;});
  window.addEventListener('resize',aiPlace);
})();

/* ═══════════════ ADMIN : VOCAUX DE L'ASSISTANT ═══════════════ */
const VC_KEYS=['bonroute','ask','go','empty','found','none','nolist','mic','routes','similar','noroute','pick','near','arrived'];
// Tant qu'un vocal n'est pas enregistré pour une nouvelle phrase, on rejoue celui de la phrase la plus proche
const VC_FALLBACK={routes:'found',similar:'found',noroute:'none',pick:'go'};
const VC_LABEL={bonroute:'🚌 Bonne route (au début du trajet)',arrived:'🏁 Arrivé à destination (à ~10 m de l\'arrêt)',near:'📍 Presque arrivé (à ~50 m de la destination)',ask:'👋 Accueil (à l\'entrée dans l\'app)',go:'📷 Après la réponse (ouvre le scanner)',empty:'🤐 Le passager n\'a rien dit',found:'✅ Destination trouvée dans le bus',none:'❌ Destination absente de ce bus',nolist:'⚠️ Aucun trajet inscrit par le receveur',mic:'🎤 Micro : pas compris',routes:'📋 Trajets trouvés : « choisissez le vôtre »',similar:'🔎 Pas exact, voici des destinations similaires',noroute:'🚫 Aucun trajet trouvé (le scanner s\'ouvre ensuite)',pick:'👆 Trajet choisi : « scannez le QR du bus »'};
const VC_TXT={
  wo:{bonroute:'Yàlla na nga am yoon wu baax ! Jërëjëf ci TataPay.',arrived:'Agsi nga ! Wàccal léegi.',near:'Jege nanu ! Waajal ngir wàcc.',routes:'Baax na ! Gis naa trajet yi. Tànnal bi la neex.',similar:'Gisuma ko bu leer, waaye gis naa yu mel ni ko. Tànnal bi la neex.',noroute:'Gisuma trajet ngir destination bi. Scanil bus bi.',pick:'Baax na ! Scanil QR bu bus bi.',found:'Baax na ! Destination bi nekk na ci bus bii. Duggal ko te fey.',none:'Gisuma ko ci bus bii. Laajal receveur bi. Gis nga trajet yi nekk ci bus bi ci suuf.'},
  fr:{bonroute:'Bonne route ! Merci de voyager avec nous.',arrived:'Vous êtes arrivé ! Descendez maintenant.',near:'Vous êtes presque arrivé ! Préparez-vous à descendre.',routes:'J\'ai trouvé des trajets pour cette destination. Choisissez le vôtre.',similar:'Je n\'ai pas trouvé exactement, mais voici des destinations similaires. Choisissez la bonne.',noroute:'Aucun trajet trouvé pour cette destination. Scannez directement le bus.',pick:'Parfait ! Scannez maintenant le QR de ce bus.',found:'C\'est bon ! Cette destination est desservie par ce bus. Validez et payez.',none:'Cette destination n\'est pas inscrite dans ce bus. Demandez au receveur. Voici les trajets disponibles dans ce bus, juste en dessous.'},
  en:{bonroute:'Have a good trip! Thank you for travelling with us.',arrived:'You have arrived! Please get off now.',near:'You are almost there! Get ready to get off.',routes:'I found routes for this destination. Please choose yours.',similar:'I did not find an exact match, but here are similar destinations. Please choose the right one.',noroute:'No route found for this destination. Please scan the bus directly.',pick:'Great! Now scan this bus QR code.',found:'Good! This destination is served by this bus. Confirm and pay.',none:'This destination is not registered on this bus. Please ask the conductor. Here are the routes available on this bus, just below.'}
};
const VC_LANG={wo:'Wolof',fr:'Français',en:'English'};
let vcSaved={},vcPending={},vcRec=null,vcCur='wo';
function vcText(l,k){return(VC_TXT[l]&&VC_TXT[l][k])||AI_TXT[l][k];}
async function renderAdminVoices(){
  const cont=document.getElementById('adminVoixList');if(!cont)return;
  vcSaved={};
  try{const sn=await getDocs(collection(db,'aiVoices'));sn.docs.forEach(d=>{vcSaved[d.id]=d.data();});}catch(e){console.warn('[voix] Firestore',e.code||e.message);}
  try{const ls=await listAll(storageRef(storage,'aiVoices'));ls.items.forEach(it=>{if(!vcSaved[it.name])vcSaved[it.name]={storage:true};});}catch(e){console.warn('[voix] Storage',e.code||e.message);}
  vcDraw();
}
function vcDraw(){
  const cont=document.getElementById('adminVoixList');if(!cont)return;
  const tabs=Object.keys(VC_LANG).map(l=>`<button onclick="vcSetLang('${l}')" class="admin-action-btn" style="flex:1;${l===vcCur?'background:#7c3aed;color:#fff;border:1px solid #a78bfa;':'background:#ffffff10;color:#aaa;border:1px solid #ffffff20;'}">${VC_LANG[l]}</button>`).join('');
  const rows=VC_KEYS.map(k=>{
    const id=vcCur+'_'+k,sv=vcSaved[id],pd=vcPending[id],recording=vcRec&&vcRec.id===id;
    const status=recording?'<span style="color:#DF0024;font-weight:800;">🔴 Enregistrement…</span>':pd?'<span style="color:#FF6B00;font-weight:800;">⏳ Nouveau vocal non sauvegardé</span>':sv?'<span style="color:#34d399;font-weight:800;">✅ Vocal enregistré</span>':'<span style="color:#666;">— voix du téléphone —</span>';
    return `<div class="admin-user-card"><div style="font-weight:800;font-size:13px;margin-bottom:4px;">${VC_LABEL[k]}</div><div style="font-size:12px;color:#aaa;margin-bottom:6px;font-style:italic;">« ${vcText(vcCur,k)} »</div><div style="font-size:11px;margin-bottom:8px;">${status}</div><div class="admin-action-row" style="margin-top:0;">
      <button class="admin-action-btn ${recording?'btn-reject':'btn-info'}" onclick="vcToggleRec('${vcCur}','${k}')">${recording?'⏹ Arrêter':'🎙️ Enregistrer'}</button>
      ${(pd||sv)?`<button class="admin-action-btn btn-approve" onclick="vcPlay('${id}')">▶️ Écouter</button>`:''}
      ${pd?`<button class="admin-action-btn btn-approve" onclick="vcSave('${vcCur}','${k}')">💾 Sauvegarder</button>`:''}
      ${sv?`<button class="admin-action-btn btn-delete" onclick="vcDelete('${vcCur}','${k}')">🗑️</button>`:''}
    </div></div>`;}).join('');
  cont.innerHTML=`<div style="display:flex;gap:8px;margin-bottom:12px;">${tabs}</div>${rows}`;
}
window.vcSetLang=(l)=>{vcCur=l;vcDraw();};
window.vcToggleRec=async(lang,key)=>{
  const id=lang+'_'+key;
  if(vcRec){const r=vcRec;if(r.id===id){r.mr.stop();return;}notify('⚠️','Enregistrement','Arrêtez d\'abord l\'enregistrement en cours.');return;}
  if(!navigator.mediaDevices||!window.MediaRecorder){notify('⚠️','Micro','Enregistrement non supporté sur ce navigateur.');return;}
  try{
    const stream=await navigator.mediaDevices.getUserMedia({audio:true});
    const mime=MediaRecorder.isTypeSupported('audio/webm')?'audio/webm':(MediaRecorder.isTypeSupported('audio/mp4')?'audio/mp4':'');
    const mr=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream);
    const chunks=[];
    mr.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data);};
    mr.onstop=()=>{
      stream.getTracks().forEach(t=>t.stop());
      const type=mr.mimeType||mime||'audio/webm';
      const blob=new Blob(chunks,{type});
      if(vcPending[id]?.url){try{URL.revokeObjectURL(vcPending[id].url);}catch(e){}}
      vcPending[id]={blob,ext:type.includes('mp4')?'m4a':'webm',url:URL.createObjectURL(blob)};
      vcRec=null;vcDraw();
    };
    vcRec={id,mr};mr.start();vcDraw();
  }catch(e){notify('❌','Micro',e.name==='NotAllowedError'?'Permission micro refusée.':e.message);}
};
window.vcPlay=async(id)=>{let u=vcPending[id]?.url||vcSaved[id]?.data||vcSaved[id]?.url;if(!u&&vcSaved[id]){try{u=await getDownloadURL(storageRef(storage,'aiVoices/'+id));vcSaved[id].url=u;}catch(e){}}if(!u)return;try{await new Audio(u).play();}catch(e){notify('❌','Lecture','Impossible de lire ce vocal.');}};
window.vcSave=async(lang,key)=>{
  const id=lang+'_'+key,pd=vcPending[id];if(!pd)return;
  loader('Sauvegarde du vocal…');
  try{
    // Le vocal est envoyé dans Firebase Storage (dossier aiVoices, 2 Mo max) ; Firestore garde seulement le lien
    if(pd.blob.size>=2*1024*1024)throw new Error('Vocal trop long (max 2 Mo). Raccourcissez-le.');
    const ref=storageRef(storage,'aiVoices/'+id);
    await withTimeout(uploadBytes(ref,pd.blob,{contentType:pd.blob.type||('audio/'+(pd.ext||'webm'))}),60000,'envoi du vocal');
    const url=await withTimeout(getDownloadURL(ref),20000,'lien du vocal');
    try{await withTimeout(setDoc(doc(db,'aiVoices',id),{lang,key,url,ext:pd.ext,by:S.uid,updatedAt:serverTimestamp()}),20000,'sauvegarde');}
    catch(eF){console.warn('[voix] lien Firestore non écrit (le vocal reste lisible via Storage)',eF);}
    vcSaved[id]={lang,key,url};try{S.aiVoices=S.aiVoices||{};S.aiVoices[id]=url;}catch(e){}try{URL.revokeObjectURL(pd.url);}catch(e){}delete vcPending[id];
    loader('',false);vcDraw();notify('✅','Vocal sauvegardé',VC_LABEL[key]);
  }catch(e){loader('',false);notify('❌','Erreur',e.timeout?'Pas de réponse du serveur. Vérifiez la connexion puis réessayez.':((e.code?e.code+' — ':'')+e.message));}
};
window.vcDelete=async(lang,key)=>{
  if(!confirm('Supprimer ce vocal ? L\'assistant reprendra la voix du téléphone.'))return;
  const id=lang+'_'+key;
  try{
    let err=null;
    try{await deleteObject(storageRef(storage,'aiVoices/'+id));}catch(e){if(e.code!=='storage/object-not-found')err=e;}
    try{await deleteDoc(doc(db,'aiVoices',id));}catch(e){if(!err)err=e;}
    if(err)throw err;
    delete vcSaved[id];try{delete S.aiVoices[id];}catch(e){}vcDraw();notify('🗑️','Supprimé','Vocal supprimé.');
  }catch(e){notify('❌','Erreur',(e.code?e.code+' — ':'')+e.message);}
};

const aiAutoListen=()=>{const p=document.getElementById('aiPanel');if(p&&p.style.display==='block')aiListen(true);};
window.aiGreet=()=>{try{loadAiVoices();}catch(e){}aiInit();aiOpen(true);aiSpeak(AI_TXT[S.aiLang].ask,'ask',aiAutoListen);};
window.aiSetLang=(l)=>{S.aiLang=l;aiInit();aiSpeak(AI_TXT[l].ask,'ask',aiAutoListen);};
window.aiListen=(auto)=>{
  auto=auto===true;
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){if(!auto)notify('🎤','Micro','Non supporté sur cet appareil : écrivez la destination.');return;}
  // un clic sur 🎤 pendant l'écoute l'arrête ; pendant que l'assistant parle, on le coupe
  if(S.aiRec&&!auto){aiStopListen();return;}
  aiStopListen();
  try{speechSynthesis.cancel();S.aiAudio&&S.aiAudio.pause();}catch(e){}
  const rec=new SR();rec.lang=AI_LOC[S.aiLang]||'fr-FR';rec.interimResults=false;rec.maxAlternatives=1;
  S.aiRec=rec;
  const btn=document.getElementById('aiMicBtn');if(btn)btn.textContent='🔴';
  if(auto)aiBubble('🎤 '+({wo:'Dégg naa la… waxal.',fr:'Je vous écoute… parlez.',en:'I\'m listening… speak now.'}[S.aiLang]));
  rec.onresult=e=>{S.aiRec=null;const t=e.results[0][0].transcript;document.getElementById('aiDestInput').value=t;aiSubmit();};
  rec.onerror=(ev)=>{S.aiRec=null;const silent=ev&&(ev.error==='no-speech'||ev.error==='aborted');if(auto&&silent){aiBubble(AI_TXT[S.aiLang].ask);return;}aiBubble(AI_TXT[S.aiLang].mic);aiSpeak(AI_TXT[S.aiLang].mic,'mic');};
  rec.onend=()=>{if(S.aiRec===rec)S.aiRec=null;if(btn)btn.textContent='🎤';};
  try{rec.start();}catch(e){S.aiRec=null;if(btn)btn.textContent='🎤';}
};
window.aiSubmit=()=>{
  const _raw=(document.getElementById('aiDestInput')?.value||'').trim();
  // on retire « je vais à » / « dama dem ci » / « I'm going to » : il reste seulement la destination
  const v=_raw.replace(/^\s*(je\s+vais|je\s+veux\s+aller|dama\s+b[ëe]gg\s+dem|dama\s+dem|i['’]?m\s+going|i\s+am\s+going|i\s+want\s+to\s+go)\s*(à|a|au|aux|vers|ci|to)?\s+/i,'').trim()||_raw;
  const _di=document.getElementById('aiDestInput');if(_di&&v)_di.value=v;
  if(!v){aiBubble(AI_TXT[S.aiLang].empty);aiSpeak(AI_TXT[S.aiLang].empty,'empty',aiAutoListen);return;}
  aiStopListen();aiOpen(false);
  openTicketFlow();S.wantedDest=v;
  // Le bus du passager est inconnu de l'appli : on ouvre directement le scanner.
  // Après le scan, aiCheckDest() compare la destination avec celles du bus.
  aiSpeak(AI_TXT[S.aiLang].go,'go');
  aiGoScanner();
};
const AI_RT={
 wo:{sim:d=>`Gisuma "${d}" bu leer, waaye gis naa yu mel ni ko. Tànnal bi la neex.`,n:(k,d)=>`Baax na ! Gis naa ${k} trajet ngir ${d}. Tànnal bi la neex.`,none:d=>`Gisuma trajet bu receveur bind ngir "${d}". Jéemal beneen tur walla scanil bus bi.`,pick:'Baax na ! Scanil QR bu bus bi.'},
 fr:{sim:d=>`Je n'ai pas trouvé exactement « ${d} », mais voici des destinations similaires. Choisissez la bonne.`,n:(k,d)=>`J'ai trouvé ${k} trajet${k>1?'s':''} pour ${d}. Choisissez le vôtre.`,none:d=>`Aucun receveur n'a enregistré de trajet pour « ${d} ». Essayez un autre nom ou scannez directement le bus.`,pick:'Parfait ! Scannez maintenant le QR de ce bus.'},
 en:{sim:d=>`I did not find exactly "${d}", but here are similar destinations. Please choose the right one.`,n:(k,d)=>`I found ${k} route${k>1?'s':''} for ${d}. Please choose yours.`,none:d=>`No conductor has registered a route for "${d}". Try another name or scan the bus directly.`,pick:'Great! Now scan this bus QR code.'}
};
function aiSimilar(input,dest){
  const tu=aiNorm(input).split(' ').filter(w=>w.length>=3&&!AI_STOP.has(w)),td=aiNorm(dest).split(' ').filter(w=>w.length>=3&&!AI_STOP.has(w));
  if(!tu.length||!td.length)return false;
  return td.some(d=>tu.some(u=>aiLev(u,d)<=(d.length<=5?1:2)||(u.length>=4&&d.length>=4&&(d.includes(u)||u.includes(d)))));
}
// Cherche, chez tous les receveurs approuvés, les trajets dont l'arrivée correspond (exact) ou ressemble (similaire) à ce que le passager a dit
async function aiFindRoutes(want){
  let docs=[];
  try{
    const sn=await withTimeout(getDocs(collectionGroup(db,'destinations')),12000,'trajets');
    docs=sn.docs.filter(d=>d.ref.parent.parent&&d.ref.parent.parent.parent&&d.ref.parent.parent.parent.id==='users').map(d=>({recvUid:d.ref.parent.parent.id,id:d.id,...d.data()}));
  }catch(e1){
    console.warn('[aiFindRoutes] collectionGroup refusé, lecture receveur par receveur',e1);
    const rs=await withTimeout(getDocs(query(collection(db,'users'),where('role','==','receiver'),where('status','==','approved'))),12000,'receveurs');
    const parts=await Promise.allSettled(rs.docs.map(async r=>{const sn=await getDocs(collection(db,'users',r.id,'destinations'));return sn.docs.map(d=>({recvUid:r.id,id:d.id,...d.data()}));}));
    docs=parts.flatMap(x=>x.status==='fulfilled'?x.value:[]);
  }
  const exact=docs.filter(d=>d.to&&aiMatches(want,d.to));
  const similar=docs.filter(d=>d.to&&!aiMatches(want,d.to)&&aiSimilar(want,d.to));
  const uids=[...new Set([...exact,...similar].map(d=>d.recvUid))];
  const info={};
  await Promise.allSettled(uids.map(async u=>{const sn=await getDoc(doc(db,'users',u));if(sn.exists())info[u]=sn.data();}));
  const fin=(arr,sim)=>arr.filter(d=>{const r=info[d.recvUid];return r&&r.status==='approved'&&r.vehicle;}).map(d=>({...d,recv:info[d.recvUid],sim})).sort((a,b)=>(a.price||0)-(b.price||0));
  return [...fin(exact,false).slice(0,20),...fin(similar,true).slice(0,8)];
}
function aiRouteCard(r,i){
  return `<div onclick="aiPickRoute(${i})" style="background:#ffffff0d;border:1.5px solid ${r.sim?'#FF6B0066':'#7c3aed66'};border-radius:14px;padding:12px 14px;cursor:pointer;"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;"><div style="min-width:0;"><div style="font-weight:900;font-size:14px;color:#e2e8f0;">Ligne ${_escH(r.recv.ligne||'—')} · ${_escH(r.recv.gie||'—')}</div><div style="font-family:'JetBrains Mono',monospace;font-size:12px;font-weight:700;margin-top:3px;">${_escH(r.from||'—')}--&gt;${_escH(r.to)}</div><div style="color:#888;font-size:11px;margin-top:2px;">Bus ${_escH(r.recv.vehicle||'—')} · Zone ${_escH(r.recv.zone||'—')} · Section ${r.section||'—'}</div></div><div style="font-weight:900;font-size:18px;color:var(--y);white-space:nowrap;">${r.price} F</div></div></div>`;
}
// Aucun trajet : l'assistant le dit, puis le scanner s'ouvre tout seul (le passager n'a rien à toucher)
function aiGoScanner(){
  S.aiPick=null;
  document.getElementById('ticketStepAI').style.display='none';
  const b=document.getElementById('aiPickBanner');if(b)b.style.display='none';
  document.getElementById('ticketStep0').style.display='block';
  openCamera('bus');
}
async function aiShowRoutes(want){
  const stepAI=document.getElementById('ticketStepAI'),list=document.getElementById('aiRoutesList');
  document.getElementById('ticketStep0').style.display='none';stepAI.style.display='block';
  document.getElementById('aiRoutesTitle').textContent='« '+want+' »';
  list.innerHTML='<div style="text-align:center;color:#888;padding:24px;font-size:13px;"><div class="spinner" style="margin:0 auto 12px;width:30px;height:30px;"></div>Recherche des trajets…</div>';
  const T=AI_RT[S.aiLang];
  try{
    const routes=await aiFindRoutes(want);
    if(S.wantedDest!==want)return; // le passager a quitté entre-temps
    S.aiRoutes=routes;
    if(!routes.length){aiSpeak(T.none(want),'noroute');aiGoScanner();return;}
    const nEx=routes.filter(r=>!r.sim).length;
    const head=t=>`<div style="font-size:11px;font-weight:800;color:#FF6B00;letter-spacing:1px;text-transform:uppercase;margin:4px 0;">${t}</div>`;
    list.innerHTML=routes.map((r,i)=>(r.sim&&i===nEx?head(nEx?'Destinations similaires':'Destinations similaires à ce que vous avez dit'):'')+aiRouteCard(r,i)).join('');
    aiSpeak(nEx?T.n(nEx,want):T.sim(want),nEx?'routes':'similar');
  }catch(e){
    console.error('[aiShowRoutes]',e);
    aiGoScanner();
  }
}
window.aiPickRoute=(i)=>{
  const r=S.aiRoutes&&S.aiRoutes[i];if(!r)return;
  S.aiPick={recvUid:r.recvUid,destId:r.id};S.wantedDest=r.to;
  document.getElementById('ticketStepAI').style.display='none';
  const b=document.getElementById('aiPickBanner');
  b.innerHTML=`✅ Vous avez choisi : <b>Ligne ${_escH(r.recv.ligne||'—')} · ${_escH(r.recv.gie||'—')}</b><br>${_escH(r.from||'—')}→${_escH(r.to)} · ${r.price} FCFA · Bus ${_escH(r.recv.vehicle||'—')}`;b.style.display='block';
  document.getElementById('ticketStep0').style.display='block';
  const T=AI_RT[S.aiLang];aiBubble(T.pick);aiSpeak(T.pick,'pick');
  setTimeout(()=>openCamera('bus'),300);
};
window.aiRoutesSkip=()=>{S.aiPick=null;document.getElementById('ticketStepAI').style.display='none';const b=document.getElementById('aiPickBanner');if(b)b.style.display='none';document.getElementById('ticketStep0').style.display='block';};
window.aiRoutesRetry=()=>{closeModal('modalTicketFlow');aiGreet();};

function aiNorm(x){return String(x||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();}
function aiLev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=Array.from({length:n+1},(_,j)=>j);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c;}return p[n];}
const AI_STOP=new(Set)(['je','vais','a','au','aux','de','du','des','la','le','les','en','dem','ma','bi','ci','fan','i','go','to','am','going','want','vers','pour','a','jusqu','jusquau','bëgg','begg','ngi','ak','ba']);
function aiMatches(input,dest){
  const nu=aiNorm(input),nd=aiNorm(dest);if(!nu||!nd)return false;
  if(nu.includes(nd)||(nu.length>=4&&nd.includes(nu)))return true;
  const tu=nu.split(' ').filter(w=>w.length>=3&&!AI_STOP.has(w)),td=nd.split(' ').filter(w=>w.length>=3&&!AI_STOP.has(w));
  if(!tu.length||!td.length)return false;
  return td.every(d=>tu.some(u=>aiLev(u,d)<=(d.length<=5?1:2)));
}
// IA : le modèle de langage choisit, parmi les destinations de CE bus, celle que le passager a voulu dire (wolof/français/mélange).
// Si le serveur ne répond pas (réseau, quota), on retombe sur l'ancienne comparaison de texte.
async function aiLLMPick(want,cands){
  try{
    if(!cands.length||!auth.currentUser)return undefined;
    const token=await auth.currentUser.getIdToken();
    const ctl=new AbortController();const to=setTimeout(()=>ctl.abort(),6000);
    const r=await fetch(BACKEND_URL+'/api/ai-destination',{method:'POST',signal:ctl.signal,headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({said:want,options:cands.map(c=>c.t.to)})});
    clearTimeout(to);
    if(!r.ok)return undefined;
    const j=await r.json();
    return j.index===null?null:(cands[j.index]||undefined);
  }catch(e){console.warn('[aiLLMPick]',e);return undefined;}
}
function zoneGroupBox(destList,t){
  if(!t.zoneId)return destList;
  const g=destList._zg=destList._zg||{};
  if(!g[t.zoneId]){
    const w=document.createElement('div');w.style.cssText='display:flex;flex-direction:column;gap:8px;';
    const h=document.createElement('div');h.style.cssText='font-size:12px;font-weight:800;color:#FDEF42;margin-top:6px;';
    h.textContent='Zone '+t.price+' F · de '+(t.zoneStart||t.from)+' à '+(t.zoneEnd||'');
    const c=document.createElement('div');c.style.cssText='display:flex;flex-direction:column;gap:8px;';
    w.appendChild(h);w.appendChild(c);destList.appendChild(w);g[t.zoneId]=c;
  }
  return g[t.zoneId];
}
window.aiCheckDest=async(cands)=>{
  const want=S.wantedDest;const box=document.getElementById('aiResult');if(!want||!box)return;
  const T=AI_TXT[S.aiLang];
  box.style.display='block';box.style.background='#7c3aed22';box.style.border='1.5px solid #a78bfa66';box.style.color='#c4b5fd';box.textContent='🤖 '+({wo:'Dama jéem a xam…',fr:'L\'IA vérifie votre destination…',en:'AI is checking your destination…'}[S.aiLang]);
  const _ai=await aiLLMPick(want,cands);
  if(S.wantedDest!==want)return;
  const ok=_ai!==undefined?_ai:cands.find(c=>aiMatches(want,c.t.to));
  box.style.display='block';
  if(ok){box.style.background='#00A65022';box.style.border='1.5px solid #009A44';box.style.color='#6ee7b7';box.textContent='🤖 '+T.found(ok.t.to,ok.t.price);ok.chip.click();ok.chip.scrollIntoView({block:'center'});}
  else{box.style.background='#DF002418';box.style.border='1.5px solid #DF002466';box.style.color='#ffb3b3';box.textContent='🤖 '+(cands.length?T.none(want):T.nolist);
    if(cands.length){const dl=document.getElementById('destList');if(dl){dl.style.outline='2px solid #FF6B00';dl.style.outlineOffset='6px';dl.style.borderRadius='14px';dl.scrollIntoView({block:'center',behavior:'smooth'});}}
  }
  aiSpeak(box.textContent,ok?'found':(cands.length?'none':'nolist'));
};
window.openTicketFlow=()=>{resetFlow();openModal('modalTicketFlow');aiInit();};
window.resetFlow=()=>{{const _dl=document.getElementById('destList');if(_dl)_dl.style.outline='none';}S.wantedDest=null;S.aiPick=null;S.aiRoutes=null;const _pb=document.getElementById('aiPickBanner');if(_pb)_pb.style.display='none';aiInit();setDots(0);['ticketStepAI','ticketStep0','ticketStep1','ticketStep3'].forEach(id=>{const el=document.getElementById(id);if(el)el.style.display='none';});document.getElementById('ticketStep0').style.display='block';S.ticketBus=null;S.ticketSection=null;document.getElementById('ticketPriceDisplay').textContent='— FCFA';document.getElementById('btnPayTicket').disabled=true;if(unsubTicketWait){unsubTicketWait();unsubTicketWait=null;}};
function setDots(s){for(let i=0;i<3;i++){const d=document.getElementById('tdot'+i);if(d)d.className='step-dot'+(i<s?' done':i===s?' active':'');}}
async function loadBusInFlow(walletId){
  loader('Chargement bus…');
  try{const wSnap=await getDoc(doc(db,'wallets',walletId));if(!wSnap.exists()){loader('',false);notify('❌','Bus inconnu','QR non reconnu.');return;}const recvUid=wSnap.data().uid;const rSnap=await getDoc(doc(db,'users',recvUid));if(!rSnap.exists()){loader('',false);notify('❌','Erreur','Receveur introuvable.');return;}const recv={...rSnap.data(),uid:recvUid};S.ticketBus=recv;S.ticketSection=null;document.getElementById('detectedBusInfo').innerHTML=`GIE:${_escH(recv.gie)} = ${_escH(recv.vehicle)} = Ligne:${_escH(recv.ligne)}<br>Zone:${_escH(recv.zone)}`;const destSnap=await getDocs(collection(db,'users',recvUid,'destinations'));const destList=document.getElementById('destList');destList.innerHTML='';destList._zg={};destList.style.outline='none';if(destSnap.empty){destList.innerHTML='<div style="background:#FFD10015;border:1px solid #FFD10044;border-radius:12px;padding:12px;color:#888;font-size:13px;text-align:center;">Aucune section définie.</div>';}else{const aiCands=[];[...destSnap.docs].sort((a,b)=>{const x=a.data(),y=b.data();return((x.price||0)-(y.price||0))||((x.section||0)-(y.section||0))||String(x.zoneId||'').localeCompare(String(y.zoneId||''))||((x.ord||0)-(y.ord||0));}).forEach(d=>{const t=d.data();const chip=document.createElement('div');chip.className='dchip';chip.style.cssText='background:#ffffff0d;border:1.5px solid #2a3a2a;border-radius:14px;padding:12px 14px;cursor:pointer;transition:all .2s;';chip.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;"><div><div style="font-family:'JetBrains Mono',monospace;font-size:13px;font-weight:700;">${t.zoneId?'🚏 '+_escH(t.to):_escH(t.from)+'-->'+_escH(t.to)}</div><div style="color:#888;font-size:11px;">${t.zoneId?'Zone '+t.price+' F · de '+_escH(t.zoneStart||t.from)+' à '+_escH(t.zoneEnd||''):'Section '+t.section}</div></div><div style="font-weight:900;font-size:18px;color:var(--y);">${t.price} F</div></div>`;chip.onclick=()=>{S.ticketSection={...t,docId:d.id};destList.querySelectorAll('.dchip').forEach(c=>{c.style.background='#ffffff0d';c.style.borderColor='#2a3a2a';});chip.style.background='#00A65033';chip.style.borderColor='var(--g)';document.getElementById('ticketPriceDisplay').textContent=t.price.toLocaleString('fr-FR')+' FCFA';document.getElementById('btnPayTicket').disabled=false;};zoneGroupBox(destList,t).appendChild(chip);aiCands.push({t,chip,id:d.id});});const _pk=S.aiPick&&recv.uid===S.aiPick.recvUid?aiCands.find(x=>x.id===S.aiPick.destId):null;if(S.aiPick&&!_pk){notify('⚠️','Autre bus','Ce n\'est pas le bus que vous avez choisi.');}aiCheckDest(_pk?[_pk]:aiCands);}if(destSnap.empty)aiCheckDest([]);loader('',false);document.getElementById('ticketStep0').style.display='none';{const _ai=document.getElementById('ticketStepAI');if(_ai)_ai.style.display='none';}document.getElementById('ticketStep1').style.display='block';setDots(1);notify('🚌','Bus détecté',recv.vehicle+' · Ligne '+recv.ligne);}
  catch(e){loader('',false);notify('❌','Erreur',e.message);}
}
window.goPay=async()=>{
  if(!S.ticketSection){notify('⚠️','Section','Choisissez une destination.');return;}
  if((S.profile.balance||0)<S.ticketSection.price){notify('❌','Solde','Solde insuffisant.');return;}
  const recv=S.ticketBus;const sec=S.ticketSection;loader('Envoi…');
  try{['pv_gie','pv_vehicle','pv_ligne','pv_trajet','pv_section','pv_price','pv_zone'].forEach((id,i)=>document.getElementById(id).textContent=[recv.gie,recv.vehicle,recv.ligne,`${sec.from}-->${sec.to}`,sec.section,sec.price,recv.zone][i]);const ticketRequestSentAt=Date.now();const pendingRef=await addDoc(collection(db,'pending'),{passengerId:S.profile.walletId,passengerUid:S.uid,passengerName:S.profile.name,busId:recv.walletId,busUid:recv.uid,from:sec.from,to:sec.to,section:sec.section,price:sec.price,ts:serverTimestamp()});await addDoc(collection(db,'notifications'),{toUid:recv.uid,type:'ticket_request',passenger:S.profile.name,from:sec.from,to:sec.to,price:sec.price,read:false,ts:serverTimestamp()});loader('',false);document.getElementById('ticketStep1').style.display='none';document.getElementById('ticketStep3').style.display='block';setDots(2);notify('✅','Demande envoyée','En attente du receveur.');attachTicketWaitListener(pendingRef.id,ticketRequestSentAt);}
  catch(e){loader('',false);notify('❌','Erreur',e.message);}
};
// Écoute en temps réel : dès que le receveur traite la demande (accepte ou refuse),
// on quitte automatiquement l'écran "En attente" pour montrer directement le ticket
// (ou un message de refus), sans que le passager ait besoin de rafraîchir manuellement.
let unsubTicketWait=null;
function attachTicketWaitListener(pendingId,ticketRequestSentAt){
  if(unsubTicketWait)unsubTicketWait();
  unsubTicketWait=onSnapshot(doc(db,'pending',pendingId),async(snap)=>{
    if(snap.exists())return; // toujours en attente du receveur
    if(unsubTicketWait){unsubTicketWait();unsubTicketWait=null;}
    try{
      const tkSnap=await getDocs(query(collection(db,'users',S.uid,'tickets'),orderBy('ts','desc'),limit(1)));
      const t=tkSnap.empty?null:tkSnap.docs[0].data();
      const ticketTs=t?.ts?.toMillis?.()||0;
      if(t&&ticketTs>=ticketRequestSentAt-3000){
        // ✅ Le receveur a validé : on ferme le flux d'achat et on affiche directement le ticket.
        document.getElementById('modalTicketFlow').style.display='none';
        resetFlow();
        showTicketData(t);
        notify('✅','Ticket validé !','Votre trajet est confirmé.');
      }else{
        // ❌ La demande a été supprimée sans création de ticket : refusée par le receveur.
        document.getElementById('modalTicketFlow').style.display='none';
        resetFlow();
        notify('❌','Demande refusée','Le receveur a annulé votre demande.');
      }
    }catch(e){console.warn('[ticketWait]',e);resetFlow();document.getElementById('modalTicketFlow').style.display='none';}
  });
}
let currentScanReq=null;
window.showScanPanel=async(walletId,qrBal,qrTs,qrUid)=>{
  document.getElementById('scanPanelEl')?.remove();loader('Recherche passager…');
  const offline=!navigator.onLine;
  try{
    if(offline){
      // Hors-ligne : on ne dépend plus du cache Firestore ni d'avoir déjà vu ce passager.
      // Le solde ET l'uid viennent directement du QR (intégrés par le téléphone du passager à sa dernière connexion).
      if(qrBal==null||!qrUid){loader('',false);notify('🔴','QR trop ancien','Ce QR ne contient pas de solde à jour. Demandez au passager de rouvrir son appli avec le réseau une fois.');return;}
      loader('',false);
      const div=document.createElement('div');div.id='scanPanelEl';div.style.cssText='position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:430px;z-index:600;padding:20px;background:#0c1f12;border-radius:24px 24px 0 0;border:1px solid #009A4422;animation:slideUp .3s ease;max-height:92vh;overflow-y:auto;';
      const ageTxt=qrTs?Math.max(0,Math.round((Date.now()-qrTs)/60000))+' min':'—';
      div.innerHTML=`<div style="background:#DF002415;border:1.5px solid #DF002444;border-radius:12px;padding:10px 14px;margin-bottom:14px;font-size:12px;color:#ff8a8a;font-weight:700;">📴 Hors-ligne · solde lu depuis le QR du passager (mis à jour il y a ${ageTxt}) · max 1000 FCFA par encaissement hors-ligne</div><div style="background:#1a56db15;border:2px solid #1a56db44;border-radius:14px;padding:14px;margin-bottom:14px;display:flex;align-items:center;gap:12px;"><div style="width:44px;height:44px;border-radius:22px;background:linear-gradient(135deg,var(--g),var(--gd));display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0;">🧍</div><div><div style="font-family:'JetBrains Mono',monospace;font-size:11px;color:#888;">${walletId}</div><div style="color:var(--y);font-weight:800;font-size:13px;margin-top:2px;">Solde (QR) : ${fmt(qrBal)} FCFA</div></div></div><div class="input-wrap"><label class="input-label">Destination *</label><input id="manualDest" class="input-field" type="text" placeholder="Ex: Liberté 6…"/></div><div class="quick-grid"><button class="quick-btn" onclick="document.getElementById('manualAmt').value=150">150</button><button class="quick-btn" onclick="document.getElementById('manualAmt').value=200">200</button><button class="quick-btn" onclick="document.getElementById('manualAmt').value=300">300</button><button class="quick-btn" onclick="document.getElementById('manualAmt').value=500">500</button></div><input id="manualAmt" class="input-field" type="number" placeholder="Montant en FCFA (max 1000)" style="margin-bottom:14px;font-size:20px;font-weight:900;text-align:center;"/><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;"><button onclick="document.getElementById('scanPanelEl').remove()" style="background:#ffffff10;border:none;border-radius:14px;padding:14px;color:#888;font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:14px;cursor:pointer;">✕ Annuler</button><button onclick="confirmManualScan('${qrUid}','${walletId}','Passager',${qrBal})" style="background:linear-gradient(135deg,var(--g),var(--gd));border:none;border-radius:14px;padding:14px;color:#fff;font-weight:900;cursor:pointer;font-family:'Space Grotesk',sans-serif;font-size:14px;">📴 Encaisser hors-ligne</button></div>`;
      document.body.appendChild(div);
      return;
    }
    const wSnap2=await getDoc(doc(db,'wallets',walletId));if(!wSnap2.exists()){loader('',false);notify('❌','Inconnu','Wallet passager introuvable.');return;}const paxUid2=wSnap2.data().uid;const paxSnap2=await getDoc(doc(db,'users',paxUid2));const pax2=paxSnap2.data();const q=query(collection(db,'pending'),where('passengerUid','==',paxUid2),where('busUid','==',S.uid));const pSnap=await getDocs(q);currentScanReq=pSnap.empty?null:{id:pSnap.docs[0].id,...pSnap.docs[0].data(),paxUid:paxUid2};loader('',false);
    const div=document.createElement('div');div.id='scanPanelEl';div.style.cssText='position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:430px;z-index:600;padding:20px;background:#0c1f12;border-radius:24px 24px 0 0;border:1px solid #009A4422;animation:slideUp .3s ease;max-height:92vh;overflow-y:auto;';
    if(currentScanReq){const req=currentScanReq;div.innerHTML=`<div style="background:#00A65015;border:2px solid #00A65044;border-radius:14px;padding:14px;margin-bottom:12px;"><div style="font-weight:900;font-size:15px;">${_escH(pax2.name)}</div><div style="font-family:'JetBrains Mono',monospace;font-size:11px;color:#888;margin-top:4px;">${_escH(req.from)}→${_escH(req.to)} · S${req.section} · <strong style="color:var(--y);">${req.price} FCFA</strong></div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;"><button onclick="rejectScan()" style="background:linear-gradient(135deg,var(--r),#B71C1C);border:none;border-radius:14px;padding:14px;color:#fff;font-weight:800;cursor:pointer;font-family:'Space Grotesk',sans-serif;font-size:14px;">✗ Rejeter</button><button onclick="confirmScan()" style="background:linear-gradient(135deg,var(--g),var(--gd));border:none;border-radius:14px;padding:14px;color:#fff;font-weight:800;cursor:pointer;font-family:'Space Grotesk',sans-serif;font-size:14px;">✅ Valider</button></div>`;}
    else{div.innerHTML=`<div style="background:#1a56db15;border:2px solid #1a56db44;border-radius:14px;padding:14px;margin-bottom:14px;display:flex;align-items:center;gap:12px;"><div style="width:44px;height:44px;border-radius:22px;background:linear-gradient(135deg,var(--g),var(--gd));display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0;">🧍</div><div><div style="font-weight:900;font-size:15px;">${_escH(pax2.name)}</div><div style="font-family:'JetBrains Mono',monospace;font-size:11px;color:#888;">${walletId}</div><div style="color:var(--y);font-weight:800;font-size:13px;margin-top:2px;">Solde : ${fmt(pax2.balance||0)} FCFA</div></div></div><div class="input-wrap"><label class="input-label">Destination *</label><input id="manualDest" class="input-field" type="text" placeholder="Ex: Liberté 6…"/></div><div class="quick-grid"><button class="quick-btn" onclick="document.getElementById('manualAmt').value=150">150</button><button class="quick-btn" onclick="document.getElementById('manualAmt').value=200">200</button><button class="quick-btn" onclick="document.getElementById('manualAmt').value=300">300</button><button class="quick-btn" onclick="document.getElementById('manualAmt').value=500">500</button></div><input id="manualAmt" class="input-field" type="number" placeholder="Montant en FCFA" style="margin-bottom:14px;font-size:20px;font-weight:900;text-align:center;"/><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;"><button onclick="document.getElementById('scanPanelEl').remove()" style="background:#ffffff10;border:none;border-radius:14px;padding:14px;color:#888;font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:14px;cursor:pointer;">✕ Annuler</button><button onclick="confirmManualScan('${paxUid2}','${walletId}','${pax2.name.replace(/'/g,'')}',${pax2.balance||0})" style="background:linear-gradient(135deg,var(--g),var(--gd));border:none;border-radius:14px;padding:14px;color:#fff;font-weight:900;cursor:pointer;font-family:'Space Grotesk',sans-serif;font-size:14px;">✅ Encaisser</button></div>`;}
    document.body.appendChild(div);}
  catch(e){loader('',false);notify('❌','Erreur',e.message);}
};
// ── Vente de ticket atomique, partagée par les 3 chemins d'encaissement ──
// (scan QR en ligne, confirmation manuelle depuis la liste, encaissement
// hors-ligne). Toutes les écritures (débit passager, crédit receveur,
// création du ticket, historique, notif, suppression de la demande) passent
// ensemble : soit tout est écrit, soit rien ne l'est — plus de risque de
// solde débité sans ticket, ou de ticket sans débit, même en cas de coupure
// réseau en plein milieu. Les règles Firestore vérifient en plus, à la
// création du ticket, que le montant débité au passager == montant crédité
// au receveur == prix du ticket (cf. firestore.rules).
// Taux de commission TataPay sur les tickets payés par portefeuille.
// 0.02 = 2 % (actuellement). 0 = désactivée, 0.01 = 1 %…
const COMMISSION_RATE=0.02;
const calcCommission=(price)=>Math.round(price*COMMISSION_RATE);
let _adminUid=null;
async function getAdminUid(){
  if(_adminUid)return _adminUid;
  try{const c=localStorage.getItem('tatapay_adminUid');if(c){_adminUid=c;return c;}}catch(e){}
  if(!navigator.onLine)return null;
  try{
    const sn=await withTimeout(getDocs(query(collection(db,'users'),where('email','==',ADMIN_EMAIL),limit(1))),6000,'admin');
    if(!sn.empty){_adminUid=sn.docs[0].id;try{localStorage.setItem('tatapay_adminUid',_adminUid);}catch(e){}return _adminUid;}
  }catch(e){console.warn('[adminUid]',e);}
  return null;
}
// ── ÉTAPE 1 SÉCURITÉ : le serveur décide du paiement d'un ticket ──
// false = ancien fonctionnement (le téléphone du receveur écrit les soldes).
// true  = le téléphone envoie une demande à /api/tickets/pay, le serveur débite/crédite.
// À passer à true UNIQUEMENT après avoir déployé la route /api/tickets/pay sur Vercel.
const SERVER_MONEY=false;
async function serverTicketSale(paxUid,price,ticketBase,pendingId){
  const ticketId=doc(collection(db,'tickets')).id;   // identifiant unique : protège contre le double paiement
  const token=await auth.currentUser.getIdToken();
  let res;
  try{
    res=await fetch(BACKEND_URL+'/api/tickets/pay',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({ticketId,paxUid,price,ticketBase,pendingId})});
  }catch(e){
    throw new Error('Connexion perdue pendant le paiement. Vérifiez l\'historique avant de réessayer.');
  }
  const data=await res.json().catch(()=>({}));
  if(res.status===404&&!data.error)return null;      // route absente du serveur → ancien chemin
  if(!res.ok)throw new Error(data.error||'Paiement refusé par le serveur.');
  return{payMode:'wallet',...ticketBase,commission:data.commission||0,ts:serverTimestamp(),id:data.id};
}
async function commitTicketSale(paxUid,price,ticketBase,{pendingId=null,offline=false}={}){
  if(SERVER_MONEY&&!offline&&navigator.onLine){
    const t=await serverTicketSale(paxUid,price,ticketBase,pendingId);
    if(t)return t;
    console.warn('[étape 1] /api/tickets/pay introuvable → ancien chemin (client)');
  }
  const adminUid=await getAdminUid();
  const commission=(adminUid&&adminUid!==S.uid)?calcCommission(price):0;
  const tkRef=doc(collection(db,'tickets'));
  const paxTkRef=doc(collection(db,'users',paxUid,'tickets'));
  const paxHistRef=doc(collection(db,'users',paxUid,'history'));
  const notifRef=doc(collection(db,'notifications'));
  const ticket={payMode:'wallet',...ticketBase,commission,ts:serverTimestamp()};
  const writeCommission=(X)=>{
    if(!commission)return;
    X.update(doc(db,'users',adminUid),{balance:increment(commission),opCol:'tickets',opId:tkRef.id});
    X.set(doc(collection(db,'users',adminUid,'history')),{type:'commission',label:`Commission ${Math.round(COMMISSION_RATE*1000)/10}% — ${S.profile.gie||'—'}/${S.profile.vehicle||'—'} — ${tkRef.id}`,amount:commission,ref:tkRef.id,ts:serverTimestamp()});
    X.set(doc(db,'commissions',tkRef.id),{ref:tkRef.id,amount:price,commission,receiverAmt:price-commission,rate:COMMISSION_RATE,receiverUid:S.uid,passengerUid:paxUid,gie:S.profile.gie||'',vehicle:S.profile.vehicle||'',source:'wallet',ts:serverTimestamp()});
  };
  if(offline){
    // WriteBatch : contrairement à runTransaction, ça fonctionne hors-ligne
    // (mise en file locale, synchro automatique plus tard) tout en restant
    // atomique — les règles de conservation sont vérifiées à la synchro.
    const batch=writeBatch(db);
    batch.update(doc(db,'users',paxUid),{balance:increment(-price),opCol:'tickets',opId:tkRef.id});
    batch.set(paxHistRef,{type:'ticket',label:`Ticket ${S.profile.gie}/${S.profile.vehicle}`,amount:-price,ts:serverTimestamp()});
    batch.update(doc(db,'users',S.uid),{today:increment(price),count:increment(1),balance:increment(price-commission),opCol:'tickets',opId:tkRef.id});
    writeCommission(batch);
    batch.set(tkRef,ticket);
    batch.set(paxTkRef,{...ticket,ticketId:tkRef.id});
    if(pendingId)batch.delete(doc(db,'pending',pendingId));
    batch.set(notifRef,{toUid:paxUid,type:'ticket_validated',passenger:ticketBase.passenger,read:false,ts:serverTimestamp()});
    batch.commit().then(()=>console.log('[sync] ticket',ticketBase.sn,'synchronisé ✅')).catch(err=>console.warn('[sync] ticket',ticketBase.sn,'erreur',err));
  }else{
    await runTransaction(db,async(tx)=>{
      const paxSnap=await tx.get(doc(db,'users',paxUid));
      const pax=paxSnap.data();
      if((pax.balance||0)<price)throw new Error('Le passager n\'a pas assez.');
      tx.update(doc(db,'users',paxUid),{balance:increment(-price),opCol:'tickets',opId:tkRef.id});
      tx.set(paxHistRef,{type:'ticket',label:`Ticket ${S.profile.gie}/${S.profile.vehicle} → ${ticketBase.to}`,amount:-price,ts:serverTimestamp()});
      tx.update(doc(db,'users',S.uid),{today:increment(price),count:increment(1),balance:increment(price-commission),opCol:'tickets',opId:tkRef.id});
      writeCommission(tx);
      tx.set(tkRef,ticket);
      tx.set(paxTkRef,{...ticket,ticketId:tkRef.id});
      if(pendingId)tx.delete(doc(db,'pending',pendingId));
      tx.set(notifRef,{toUid:paxUid,type:'ticket_validated',passenger:ticketBase.passenger,read:false,ts:serverTimestamp()});
    });
  }
  return{...ticket,id:tkRef.id};
}

// ── Vente en ESPÈCES : le client paie en liquide, aucun compte n'est débité ──
// Le receveur appuie sur « Encaisser ». On enregistre un ticket (payMode:'especes'),
// on incrémente seulement les compteurs du jour du receveur (today, count) et PAS son solde
// TataPay, puisque l'argent est physiquement dans sa poche. Marche aussi hors-ligne.
// commissionDue = commission que le receveur devra (calculée avec COMMISSION_RATE) (non créditée à l'admin ici).
async function commitCashSale(ticketBase){
  const tkRef=doc(collection(db,'tickets'));
  const ticket={...ticketBase,payMode:'especes',commission:0,commissionDue:calcCommission(ticketBase.price),ts:serverTimestamp()};
  const batch=writeBatch(db);
  batch.set(tkRef,ticket);
  batch.update(doc(db,'users',S.uid),{today:increment(ticketBase.price),count:increment(1),cashDue:increment(ticketBase.price)});
  if(navigator.onLine){await batch.commit();}
  else{batch.commit().then(()=>console.log('[sync] vente espèces',ticketBase.sn,'synchronisée ✅')).catch(err=>console.warn('[sync] vente espèces',ticketBase.sn,'erreur',err));}
  return{...ticket,id:tkRef.id};
}
window.openCashSale=()=>{
  document.getElementById('cashPanelEl')?.remove();
  const div=document.createElement('div');div.id='cashPanelEl';
  div.style.cssText='position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:430px;z-index:600;padding:20px;background:#0c1f12;border-radius:24px 24px 0 0;border:1px solid #FDEF4244;animation:slideUp .3s ease;max-height:92vh;overflow-y:auto;';
  div.innerHTML=`<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;"><div style="font-weight:900;font-size:17px;">💵 Vente en espèces</div><button onclick="document.getElementById('cashPanelEl').remove()" style="background:none;border:none;color:#888;font-size:22px;cursor:pointer;">✕</button></div>
  <div class="input-wrap"><label class="input-label">Destination</label><input id="cashDest" class="input-field" type="text" placeholder="Ex: Liberté 6…"/></div>
  <div class="quick-grid">${[100,150,200,250,300,400,500,1000].map(a=>`<button class="quick-btn" onclick="document.getElementById('cashAmt').value=${a}">${a}</button>`).join('')}</div>
  <div class="input-wrap"><label class="input-label">Montant reçu (FCFA) *</label><input id="cashAmt" class="input-field" type="number" inputmode="numeric" min="50" placeholder="ex: 200"/></div>
  <button id="cashConfirmBtn" onclick="confirmCashSale()" class="btn btn-yellow btn-full">💵 Encaissé en espèces</button>`;
  document.body.appendChild(div);
};
window.confirmCashSale=async()=>{
  const btn=document.getElementById('cashConfirmBtn');if(btn?.disabled)return;
  const amt=parseInt(document.getElementById('cashAmt')?.value||0);
  const dest=(document.getElementById('cashDest')?.value||'').trim()||'—';
  if(!amt||amt<50){notify('⚠️','Montant','Entrez un montant valide (min 50 FCFA).');return;}
  if(btn)btn.disabled=true;
  loader('Encaissement espèces…');
  try{
    const now=new Date();
    const sn=`${(S.profile.walletId||'').replace('TP-','')}*E${Math.floor(1000+Math.random()*9000)}`;
    const ticketBase={busId:S.profile.walletId,busUid:S.uid,gie:S.profile.gie,vehicle:S.profile.vehicle,ligne:S.profile.ligne,zone:S.profile.zone,from:'—',to:dest,section:0,price:amt,method:'cash',passengerId:'ESPECES',passengerUid:'',passenger:'Client espèces',date:now.toLocaleDateString('fr-FR'),time:now.toLocaleTimeString('fr-FR'),sn,offline:!navigator.onLine};
    const ticket=await commitCashSale(ticketBase);
    loader('',false);
    document.getElementById('cashPanelEl')?.remove();
    refreshRecvStats();loadRecvTickets();
    showTicketData(ticket);
    notify('💵','Encaissé !',fmt(amt)+' FCFA en espèces');
  }catch(e){loader('',false);if(btn)btn.disabled=false;notify('❌','Erreur',e.message);}
};
async function getCashToday(){
  const q=query(collection(db,'tickets'),where('busUid','==',S.uid),where('payMode','==','especes'),where('date','==',new Date().toLocaleDateString('fr-FR')));
  const snap=await getDocs(q);
  const tot=snap.docs.reduce((a,d)=>a+(d.data().price||0),0);
  S.cashTodayTotal=tot;
  return{tot,count:snap.size};
}
function renderCashBox(){
  const el=document.getElementById('recvCashToday');if(!el||S.role!=='receiver')return;
  const due=Math.max(0,S.profile?.cashDue||0),pend=Math.max(0,S.profile?.cashPending||0),free=Math.max(0,due-pend);
  const tot=S.cashTodayTotal||0,n=S.cashTodayCount||0;
  el.style.display=(tot>0||due>0)?'block':'none';
  el.innerHTML=`<div>💵 Espèces aujourd'hui : <strong>${fmt(tot)} F</strong> · ${n} ticket${n>1?'s':''}</div>
  <div style="margin-top:6px;">À remettre à Dakar Dem Dikk : <strong style="font-size:16px;">${fmt(due)} F</strong>${pend>0?` <span style="color:#FF6B00;">(dont ${fmt(pend)} F en attente de confirmation)</span>`:''}</div>
`;
}
async function refreshCashToday(){
  const el=document.getElementById('recvCashToday');if(!el||S.role!=='receiver')return;
  try{
    const {tot,count}=await getCashToday();
    const snap={size:count};
    S.cashTodayCount=count;S.cashTodayTotal=tot;
    renderCashBox();
  }catch(e){console.warn('[cashToday]',e);}
}
function setPrintPage(css){let st=document.getElementById('printPageStyle');if(!st){st=document.createElement('style');st.id='printPageStyle';document.head.appendChild(st);}st.textContent=css;}
window.addEventListener('afterprint',()=>{document.body.classList.remove('print-qr');document.getElementById('printPageStyle')?.remove();});
window.printTicket=()=>{setPrintPage('@page{size:58mm auto;margin:0;}');window.print();};
// ── QR du bus à coller dans les 4 coins : feuille A4 avec 4 QR identiques à découper ──
window.openBusQRSheet=()=>{
  const p=S.profile||{};
  if(!p.walletId){notify('⚠️','QR','Profil incomplet : QR indisponible.');return;}
  document.getElementById('qrOverlay')?.remove();
  const ov=document.createElement('div');ov.id='qrOverlay';
  ov.innerHTML=`<div class="qr-ui" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;"><div style="font-weight:900;font-size:17px;">🖨️ QR du bus</div><button onclick="document.getElementById('qrOverlay').remove()" style="background:none;border:none;color:#888;font-size:24px;cursor:pointer;">✕</button></div>
  <div class="qr-ui" style="font-size:12px;color:#aaa;margin-bottom:12px;">4 QR identiques sur une feuille A4. Imprimez, découpez, plastifiez si possible, puis collez-en un dans chaque coin du bus. Si vous changez de bus ou de ligne, réimprimez.</div>
  <div id="qrSheet">${[0,1,2,3].map(i=>`<div class="qrCell"><div class="qrT">🚌 Payez avec TataPay</div><div id="busQRSheet${i}"></div><div class="qrS">Scannez ce code avec l'application TataPay</div></div>`).join('')}</div>
  <button class="qr-ui btn btn-primary btn-full" style="margin-top:14px;" onclick="printBusQR()">🖨️ Imprimer (A4)</button>
  <button class="qr-ui btn btn-secondary btn-full" style="margin-top:10px;" onclick="document.getElementById('qrOverlay').remove()">Fermer</button>`;
  document.body.appendChild(ov);
  [0,1,2,3].forEach(i=>renderMerchantQR('busQRSheet'+i,p,400));
};
window.printBusQR=()=>{setPrintPage('@page{size:A4;margin:8mm;}');document.body.classList.add('print-qr');setTimeout(()=>window.print(),150);};
// ── Remise des espèces au propriétaire ──
// Le receveur déclare le montant remis en main propre ; le propriétaire le confirme
// (même écran « Versements à confirmer » que les autres). Aucun solde TataPay n'est touché.
// cashDue = espèces encaissées pas encore remises (confirmées) ; cashPending = déclarées, en attente.
window.openCashHandover=()=>{
  const free=Math.max(0,(S.profile?.cashDue||0)-(S.profile?.cashPending||0));
  if(free<=0){notify('ℹ️','Espèces','Rien à remettre pour le moment.');return;}
  document.getElementById('handoverPanelEl')?.remove();
  const div=document.createElement('div');div.id='handoverPanelEl';
  div.style.cssText='position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:430px;z-index:600;padding:20px;background:#0c1f12;border-radius:24px 24px 0 0;border:1px solid #FDEF4244;animation:slideUp .3s ease;max-height:92vh;overflow-y:auto;';
  div.innerHTML=`<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;"><div style="font-weight:900;font-size:17px;">📤 Remettre les espèces</div><button onclick="document.getElementById('handoverPanelEl').remove()" style="background:none;border:none;color:#888;font-size:22px;cursor:pointer;">✕</button></div>
  <div style="font-size:12px;color:#aaa;margin-bottom:12px;">Remettez l'argent en main propre au propriétaire, puis validez. Il devra confirmer la réception.</div>
  <div class="input-wrap"><label class="input-label">Montant remis (FCFA) — max ${fmt(free)}</label><input id="handoverAmt" class="input-field" type="number" inputmode="numeric" value="${free}" max="${free}"/></div>
  <div class="input-wrap"><label class="input-label">Note (facultatif)</label><input id="handoverNote" class="input-field" placeholder="ex: recette du matin"/></div>
  <button id="handoverBtn" onclick="doCashHandover()" class="btn btn-yellow btn-full">📤 J'ai remis cet argent</button>`;
  document.body.appendChild(div);
};
window.doCashHandover=async()=>{
  const btn=document.getElementById('handoverBtn');if(btn?.disabled)return;
  const free=Math.max(0,(S.profile?.cashDue||0)-(S.profile?.cashPending||0));
  const amount=parseInt(document.getElementById('handoverAmt')?.value||'0',10);
  const note=(document.getElementById('handoverNote')?.value||'').trim();
  const ownerUid=S.profile?.approvedOwnerUid||(S.profile?.linkedOwnerUids||[])[0]||'';
  if(!ownerUid){notify('⚠️','Propriétaire','Aucun propriétaire lié à votre compte.');return;}
  if(!amount||amount<50){notify('⚠️','Montant','Minimum 50 FCFA.');return;}
  if(amount>free){notify('⚠️','Montant',`Vous ne pouvez remettre que ${fmt(free)} FCFA.`);return;}
  if(btn)btn.disabled=true;loader('Envoi…');
  try{
    const ref='ESP-'+Date.now().toString(36).toUpperCase();
    const vRef=doc(collection(db,'versements'));
    const batch=writeBatch(db);
    batch.set(vRef,{amount,mode:'especes',note,ref,date:new Date().toLocaleDateString('fr-FR'),receiverUid:S.uid,receiverName:S.profile?.name||'',ownerUid,status:'pending',ts:serverTimestamp()});
    batch.update(doc(db,'users',S.uid),{cashPending:increment(amount)});
    batch.set(doc(collection(db,'notifications')),{toUid:ownerUid,type:'versement_request',fromUid:S.uid,receiverName:S.profile?.name||'',amount,ref,mode:'especes',read:false,ts:serverTimestamp()});
    await batch.commit();
    loader('',false);document.getElementById('handoverPanelEl')?.remove();
    notify('📤','Remise déclarée',`${fmt(amount)} FCFA — en attente de confirmation du propriétaire.`);
  }catch(e){loader('',false);if(btn)btn.disabled=false;notify('❌','Erreur',e.message);}
};

window.confirmManualScan=async(paxUid,walletId,passengerName,paxBalance)=>{
  const amt=parseInt(document.getElementById('manualAmt')?.value||0);const dest=(document.getElementById('manualDest')?.value||'').trim()||'—';
  if(!amt||amt<50){notify('⚠️','Montant','Entrez un montant valide (min 50 FCFA).');return;}
  if(paxBalance<amt){notify('❌','Solde insuffisant',`Le passager n'a que ${fmt(paxBalance)} FCFA.`);return;}
  const offline=!navigator.onLine;
  if(offline&&amt>1000){notify('⚠️','Plafond hors-ligne','Max 1000 FCFA par encaissement sans réseau.');return;}
  loader(offline?'Encaissement (hors-ligne)…':'Encaissement…');
  const now=new Date();
  const sn=`${walletId.replace('TP-','')}*M${Math.floor(1000+Math.random()*9000)}`;
  const ticketBase={busId:S.profile.walletId,busUid:S.uid,gie:S.profile.gie,vehicle:S.profile.vehicle,ligne:S.profile.ligne,zone:S.profile.zone,from:'—',to:dest,section:0,price:amt,method:'cash',passengerId:walletId,passengerUid:paxUid,passenger:passengerName,date:now.toLocaleDateString('fr-FR'),time:now.toLocaleTimeString('fr-FR'),sn,offline};
  try{
    const ticket=await commitTicketSale(paxUid,amt,ticketBase,{offline});
    loader('',false);
    document.getElementById('scanPanelEl')?.remove();
    refreshRecvStats();loadRecvTickets();
    showTicketData(ticket);
    notify(offline?'📴':'✅',offline?'Encaissé (hors-ligne)':'Encaissé !',fmt(amt)+' FCFA de '+passengerName+(offline?' · sync en attente':''));
  }catch(e){loader('',false);notify('❌','Erreur',e.message);}
};
window.confirmScan=async()=>{
  if(!currentScanReq)return;const req=currentScanReq;loader('Validation ticket…');
  try{
    const now=new Date();
    const sn=`${req.passengerId.replace('TP-','')}*R${Math.floor(1000+Math.random()*9000)}`;
    const ticketBase={busId:S.profile.walletId,busUid:S.uid,gie:S.profile.gie,vehicle:S.profile.vehicle,ligne:S.profile.ligne,zone:S.profile.zone,from:req.from,to:req.to,section:req.section,price:req.price,method:'cash',passengerId:req.passengerId,passengerUid:req.paxUid,passenger:req.passengerName,date:now.toLocaleDateString('fr-FR'),time:now.toLocaleTimeString('fr-FR'),sn};
    const ticket=await commitTicketSale(req.paxUid,req.price,ticketBase,{pendingId:req.id});
    loader('',false);document.getElementById('scanPanelEl')?.remove();currentScanReq=null;refreshRecvStats();loadRecvTickets();showTicketData(ticket);notify('✅','Ticket validé !',fmt(req.price)+' FCFA encaissés.');
  }catch(e){loader('',false);notify('❌','Erreur',e.message);}
};
window.rejectScan=async()=>{if(!currentScanReq)return;await deleteDoc(doc(db,'pending',currentScanReq.id));document.getElementById('scanPanelEl')?.remove();currentScanReq=null;notify('❌','Rejeté','Demande annulée.');};
function attachPendingListener(){const q=query(collection(db,'pending'),where('busUid','==',S.uid));unsubPending=onSnapshot(q,snap=>{renderPendingList(snap.docs.map(d=>({id:d.id,...d.data()})));});}
function attachNotifListener(){const q=query(collection(db,'notifications'),where('toUid','==',S.uid),where('read','==',false));unsubNotif=onSnapshot(q,snap=>{const n=snap.docs.length;const badge=document.getElementById('bellBadge');if(badge){badge.textContent=n;badge.className='bell-badge'+(n>0?' show':'');}snap.docs.forEach(d=>{const data=d.data();showRecvToast(data.type,data);updateDoc(doc(db,'notifications',d.id),{read:true});});});}
function playDescendreSound(){try{const ctx=_getCtx();[[0,880,.18],[.2,1100,.18],[.4,1320,.28]].forEach(([s,f,d])=>{const o=ctx.createOscillator(),g=ctx.createGain();o.connect(g);g.connect(ctx.destination);o.frequency.value=f;o.type='sine';g.gain.setValueAtTime(0,ctx.currentTime+s);g.gain.linearRampToValueAtTime(.5,ctx.currentTime+s+.02);g.gain.linearRampToValueAtTime(0,ctx.currentTime+s+d);o.start(ctx.currentTime+s);o.stop(ctx.currentTime+s+d+.05);});}catch(e){}}
function showRecvToast(type,data){const stack=document.getElementById('recvToastStack');const div=document.createElement('div');div.className='recv-toast';let icon='🔔',title='Notification',body='',color='var(--orange)';if(type==='descendre'){icon='🛑';title='Passager veut descendre !';body=`${data.passenger||'—'} · ${data.from||''}→${data.to||''}`;color='#DF0024';playDescendreSound();}else if(type==='ticket_request'){icon='🎫';title='Nouvelle demande ticket';body=`${data.passenger||'—'} · ${data.price||0} FCFA`;}div.innerHTML=`<button onclick="this.closest('.recv-toast').remove()" style="position:absolute;top:8px;right:8px;background:none;border:none;cursor:pointer;color:#888;font-size:14px;">✕</button><div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;"><span style="font-size:18px;">${icon}</span><div style="font-weight:900;font-size:13px;color:${color};">${title}</div></div><div style="font-size:12px;color:#ccc;line-height:1.5;font-family:'JetBrains Mono',monospace;">${body}</div>`;stack.appendChild(div);const bell=document.getElementById('bellIcon');if(bell){bell.classList.remove('bell-anim');void bell.offsetWidth;bell.classList.add('bell-anim');}setTimeout(()=>{div.classList.add('out');setTimeout(()=>div.remove(),300);},type==='descendre'?8000:5000);}
function renderPendingList(items){const cont=document.getElementById('recvPending');if(!items.length){cont.innerHTML='<div style="text-align:center;color:#555;padding:16px 0;font-size:13px;">Aucune demande en attente.</div>';return;}cont.innerHTML=items.map(req=>`<div style="background:#FFD10010;border:1px solid #FFD10044;border-radius:18px;padding:14px 16px;margin-bottom:12px;"><div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;"><div style="font-size:28px;">⏳</div><div style="flex:1;"><div style="font-weight:900;font-size:14px;">${_escH(req.passengerName||'Passager')}</div><div style="color:#888;font-size:11px;font-family:'JetBrains Mono',monospace;">${_escH(req.from)}→${_escH(req.to)} · S${req.section}</div></div><div style="font-weight:900;font-size:18px;color:var(--y);">${req.price} F</div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><button onclick="recvRejectTicket('${req.id}')" style="background:linear-gradient(135deg,#DF0024,#B71C1C);border:none;border-radius:12px;padding:12px;color:#fff;font-weight:900;cursor:pointer;font-family:'Space Grotesk',sans-serif;font-size:13px;">✗ Annuler</button><button onclick="recvConfirmTicket('${req.id}','${req.passengerUid}','${req.passengerId}','${_escH(req.passengerName)}','${_escH(req.from)}','${_escH(req.to)}','${req.section}',${req.price},'${req.busUid||S.uid}')" style="background:linear-gradient(135deg,var(--g),var(--gd));border:none;border-radius:12px;padding:12px;color:#fff;font-weight:900;cursor:pointer;font-family:'Space Grotesk',sans-serif;font-size:13px;">✅ Confirmer</button></div></div>`).join('');}
window.recvConfirmTicket=async(pendingId,paxUid,passengerId,passengerName,from,to,section,price,busUid)=>{
  price=parseInt(price);section=parseInt(section);loader('Validation…');
  try{
    const now=new Date();
    const sn=`${passengerId.replace('TP-','')}*R${Math.floor(1000+Math.random()*9000)}`;
    const ticketBase={busId:S.profile.walletId,busUid:S.uid,gie:S.profile.gie,vehicle:S.profile.vehicle,ligne:S.profile.ligne,zone:S.profile.zone,from,to,section,price,method:'cash',passengerId,passengerUid:paxUid,passenger:passengerName,date:now.toLocaleDateString('fr-FR'),time:now.toLocaleTimeString('fr-FR'),sn};
    const ticket=await commitTicketSale(paxUid,price,ticketBase,{pendingId});
    loader('',false);refreshRecvStats();loadRecvTickets();showTicketData(ticket);notify('✅','Ticket validé !',fmt(price)+' FCFA encaissés.');
  }catch(e){loader('',false);notify('❌','Erreur',e.message);}
};
window.recvRejectTicket=async(pendingId)=>{try{await deleteDoc(doc(db,'pending',pendingId));notify('❌','Annulé','Demande refusée.');}catch(e){notify('❌','Erreur',e.message);}};
window.recvToggleGeo=()=>{
  const btn=document.getElementById('recvGeoBtn');const st=document.getElementById('recvGeoStatus');
  if(recvGeoWatchId!=null){
    navigator.geolocation.clearWatch(recvGeoWatchId);recvGeoWatchId=null;busTraceFlush();_wlOff();
    btn.textContent='📡 Démarrer le partage GPS';btn.style.background='linear-gradient(135deg,#0ea5e9,#0369a1)';
    st.textContent='GPS désactivé';st.style.color='#888';
    deleteDoc(doc(db,'bus_locations',S.uid)).catch(()=>{});
    notify('🛰️','GPS','Partage de position arrêté.');
    return;
  }
  if(!navigator.geolocation){notify('⚠️','GPS','Géolocalisation non supportée sur cet appareil.');return;}
  st.textContent='Activation…';st.style.color='#FF6B00';_wlOn();
  recvGeoWatchId=navigator.geolocation.watchPosition(async pos=>{
    const now=Date.now();if(now-recvGeoLastWrite<15000)return;recvGeoLastWrite=now;
    const {latitude:lat,longitude:lng,accuracy}=pos.coords;
    st.innerHTML=`🟢 Actif · ${lat.toFixed(4)}, ${lng.toFixed(4)} <span style="color:#555;">(±${Math.round(accuracy)}m)</span>`;st.style.color='#34d399';
    try{await setDoc(doc(db,'bus_locations',S.uid),{lat,lng,accuracy,updatedAt:serverTimestamp(),vehicle:S.profile?.vehicle||'',ligne:S.profile?.ligne||''});}catch(e){console.warn('[recv geo write]',e);}busTraceAdd(lat,lng,accuracy);
  },err=>{
    // Délai dépassé : le signal tarde (surtout à l'intérieur), on garde la surveillance active et on continue d'attendre
    if(err&&err.code===3){st.textContent='🔎 Recherche du signal GPS… (placez le téléphone près d\'une fenêtre)';st.style.color='#FF6B00';return;}
    try{navigator.geolocation.clearWatch(recvGeoWatchId);}catch(e){}
    recvGeoWatchId=null;try{_wlOff();}catch(e){}
    const c=err&&err.code;
    st.textContent=c===1?'⚠️ Localisation refusée : autorisez la position pour ce site dans les réglages du navigateur, puis réessayez.':c===2?'⚠️ Position indisponible : activez le GPS (localisation) du téléphone, puis réessayez.':'Erreur GPS: '+((err&&err.message)||'inconnue');
    st.style.color='#DF0024';btn.textContent='📡 Réessayer';btn.style.background='linear-gradient(135deg,#0ea5e9,#0369a1)';
  },{enableHighAccuracy:true,maximumAge:10000,timeout:30000});
  btn.textContent='🛑 Arrêter le partage GPS';btn.style.background='linear-gradient(135deg,#DF0024,#B71C1C)';
  notify('📡','GPS','Partage de position démarré. Les passagers pourront suivre votre bus.');
};
async function refreshRecvStats(){if(S.role!=='receiver')return;const snap=await getDoc(doc(db,'users',S.uid));if(!snap.exists())return;const u=snap.data();S.profile={...S.profile,...u};document.getElementById('recvTotalToday').textContent=fmt(u.today||0)+' F';document.getElementById('recvTicketCount').textContent=u.count||0;const rb=document.getElementById('recvBalance');if(rb)rb.textContent=fmt(u.balance||0);refreshCashToday();}
async function loadRecvTickets(){const q=query(collection(db,'tickets'),where('busUid','==',S.uid),orderBy('ts','desc'),limit(10));const snap=await getDocs(q);const cont=document.getElementById('recvTicketsList');if(snap.empty){cont.innerHTML='<div style="text-align:center;padding:48px 20px;color:#555;">Aucun ticket émis.</div>';return;}cont.innerHTML=snap.docs.map(d=>{const t=d.data();return`<div onclick='showTicketData(${JSON.stringify(t).replace(/'/g,"&#39;")})' style="cursor:pointer;margin-bottom:14px;"><div class="ticket-thermal"><div class="t-header">🚌 TATAPAY</div><div style="font-size:11px;line-height:1.9;">GIE:${_escH(t.gie)} = ${_escH(t.vehicle)} = Ligne:${_escH(t.ligne)}<br>Trajet: ${_escH(t.from)}-->${_escH(t.to)}<br>Section: ${t.section} == Prix: ${t.price} FCFA<br>Date: ${t.date} ${t.time||''}</div><div class="t-sn">SN: ${t.sn} == Zone:${_escH(t.zone)}${t.payMode==='especes'?' · 💵 ESPÈCES':''}</div></div></div>`;}).join('');}
async function loadPassHomeTx(){if(S.role!=='passenger')return;const q=query(collection(db,'users',S.uid,'history'),orderBy('ts','desc'),limit(4));const snap=await getDocs(q);const cont=document.getElementById('passHomeTx');if(snap.empty){cont.innerHTML='<div style="color:#555;text-align:center;padding:16px 0;">Aucune transaction.</div>';return;}cont.innerHTML=snap.docs.map(d=>txRow(d.data())).join('');}
async function loadPassHistory(){if(S.role!=='passenger')return;const q=query(collection(db,'users',S.uid,'history'),orderBy('ts','desc'),limit(50));const snap=await getDocs(q);const cont=document.getElementById('passHistory');if(snap.empty){cont.innerHTML='<div style="color:#555;text-align:center;padding:40px 0;">Aucune transaction.</div>';return;}let tkCount=0;const docs=snap.docs.map(d=>d.data()).filter(h=>{if(h.type==='ticket'){tkCount++;return tkCount<=10;}return true;});cont.innerHTML=docs.map(h=>txRow(h)).join('');}
function txRow(h){const icons={recharge:'💳',transfer_out:'↗️',transfer_in:'↙️',ticket:'🎫',withdraw:'💸',recharge_given:'💳',withdraw_request:'📤'};const pos=h.amount>0;return`<div class="tx-row"><div style="width:36px;height:36px;border-radius:12px;background:${pos?'#00A65022':'#DF002422'};display:flex;align-items:center;justify-content:center;font-size:16px;">${icons[h.type]||'💼'}</div><div style="flex:1;margin-left:4px;"><div style="font-weight:700;font-size:14px;">${_escH(h.label)}</div></div><div style="color:${pos?'var(--g)':'var(--r)'};font-weight:800;font-size:14px;">${pos?'+':''}${fmt(h.amount)} F</div></div>`;}
/* ═══════════════════ CACHE TICKETS HORS-LIGNE (PASSAGER) ═══════════════════ */
/* Sauvegarde les tickets achetés en localStorage pour qu'ils restent
   consultables même sans réseau. Clé: tatapay_tickets_<uid>. */
function _tkKey(){return 'tatapay_tickets_'+(S.uid||'anon');}
function _tkActiveKey(){return 'tatapay_activeTicket_'+(S.uid||'anon');}
function getCachedTickets(){try{return JSON.parse(localStorage.getItem(_tkKey())||'[]');}catch(e){return [];}}
function cacheTicket(t){try{if(!t||!S.uid)return;const list=getCachedTickets();const sn=t.sn||('_'+Date.now());if(list.some(x=>x.sn===sn))return;list.unshift({...t,ts:null,_cachedAt:Date.now()});localStorage.setItem(_tkKey(),JSON.stringify(list.slice(0,10)));}catch(e){console.warn('[cacheTicket]',e);}}
function cacheActiveTicket(t){try{localStorage.setItem(_tkActiveKey(),JSON.stringify({...t,ts:null}));}catch(e){}}
function getCachedActiveTicket(){try{const v=localStorage.getItem(_tkActiveKey());return v?JSON.parse(v):null;}catch(e){return null;}}
function clearCachedActiveTicket(){try{localStorage.removeItem(_tkActiveKey());}catch(e){}}
function renderPassTicketsList(tickets,offline){const cont=document.getElementById('passTicketsContainer');if(!tickets.length){cont.innerHTML='<div style="text-align:center;padding:48px 20px;"><div style="font-size:56px;opacity:.4;margin-bottom:16px;">🎫</div><div style="color:#555;font-weight:800;">Aucun ticket</div><button class="btn btn-purple" style="margin-top:16px;" onclick="openTicketFlow()">🎫 Acheter un ticket</button></div>';return;}const banner=offline?'<div style="background:#FF6B0015;border:1px solid #FF6B0044;border-radius:12px;padding:10px 14px;margin-bottom:14px;font-size:12px;color:#FFB97A;">📴 Mode hors-ligne · tickets enregistrés localement</div>':'';cont.innerHTML=banner+tickets.map(t=>`<div onclick='showTicketData(${JSON.stringify(t).replace(/'/g,"&#39;")})' style="cursor:pointer;margin-bottom:14px;"><div class="ticket-thermal"><div class="t-header">🚌 TATAPAY</div><div style="font-size:12px;line-height:1.9;">GIE:${_escH(t.gie)} = ${_escH(t.vehicle)} = Ligne:${_escH(t.ligne)}<br>Trajet: ${_escH(t.from)}-->${_escH(t.to)}<br>Section: ${t.section} == Prix: ${t.price} FCFA<br>Date: ${t.date} ${t.time||''}</div><div class="t-sn">SN: ${t.sn} == Zone:${_escH(t.zone)}<br>✅ Validé${offline?' · 📴 hors-ligne':''}</div></div></div>`).join('');}

// ══ ITINÉRAIRE DU TRAJET : le chemin réellement suivi par le bus depuis que le passager a payé son ticket ══
let tripMap=null,tripLayer=null,tripTimer=null,tripMe=null,tripWatch=null,tripFitted=false,tripPoll=null,tripFollow=true,tripBounds=[],tripDest=null,tripDestLine=null,tripTrail=null,tripTrailPts=[],tripD0=null,tripLastFit=null,tripArrBuzz=false;
// Position en direct du téléphone (le passager est dans le bus) : le point orange avance avec lui, sans attendre la mise à jour
function _tripGpFresh(){const g=window._tripPos;return !!(g&&Date.now()-g.t<180000);}
function _tripFollowBtn(){const b=document.getElementById('tripFollowBtn');if(b)b.textContent=tripFollow?'🗺️ Vue d\'ensemble':'📍 Me suivre';}
function _tripGpsSet(msg,ok){const e=document.getElementById('tripGpsStatus');if(e){e.textContent=msg;e.style.color=ok?'#4ade80':'#fbbf24';}}
function _tripEnsureMap(){
  if(tripMap)return;
  tripMap=L.map(document.getElementById('tripMap'),{zoomControl:true,attributionControl:false});
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19}).addTo(tripMap);
  tripMap.setView([14.6937,-17.4441],13);
  if(!document.getElementById('tripMeCss')){const st=document.createElement('style');st.id='tripMeCss';st.textContent='.tpMe{background:none;border:none}.tpMeDot{width:22px;height:22px;border-radius:50%;background:#22c55e;border:3px solid #fff;animation:tpPulse 1.6s infinite}@keyframes tpPulse{0%{box-shadow:0 0 0 0 #22c55eaa}100%{box-shadow:0 0 0 18px #22c55e00}}';document.head.appendChild(st);}
  tripMap.on('dragstart',()=>{tripFollow=false;_tripFollowBtn();});
}
function _tripMoveMe(follow){
  if(!tripMap||!_tripGpFresh())return;
  const g=window._tripPos,ll=[g.lat,g.lng];
  if(!tripMe){tripMe=L.marker(ll,{icon:L.divIcon({className:'tpMe',html:'<div class="tpMeDot"></div>',iconSize:[22,22],iconAnchor:[11,11]}),zIndexOffset:1000}).bindTooltip('📍 Vous',{permanent:true,direction:'top',offset:[0,-12]}).addTo(tripMap);}
  else tripMe.setLatLng(ll);
  // Trace verte du chemin déjà fait : on voit le point avancer
  const lp=tripTrailPts[tripTrailPts.length-1];
  if(!lp||_haversineKm(lp[0],lp[1],g.lat,g.lng)>=0.01){tripTrailPts.push(ll);if(tripTrailPts.length>600)tripTrailPts.shift();}
  if(!tripTrail)tripTrail=L.polyline(tripTrailPts,{color:'#22c55e',weight:6,opacity:.95}).addTo(tripMap);else tripTrail.setLatLngs(tripTrailPts);
  if(follow&&tripFollow){
    if(tripDest&&Number.isFinite(tripDest.lat)&&Number.isFinite(tripDest.lng)){
      // Cadre « moi + arrivée » : le point vert se rapproche du point rouge au fil du trajet
      const moved=!tripLastFit||_haversineKm(tripLastFit.lat,tripLastFit.lng,g.lat,g.lng)>=0.02||tripLastFit.d!==tripDest.lat+','+tripDest.lng;
      if(moved){tripMap.fitBounds([ll,[tripDest.lat,tripDest.lng]],{padding:[50,50],maxZoom:17,animate:true});tripLastFit={lat:g.lat,lng:g.lng,d:tripDest.lat+','+tripDest.lng};}
    }else{const z=tripMap.getZoom();tripMap.setView(ll,(Number.isFinite(z)&&z>=14)?z:16,{animate:true});}
  }
}
function _tripUpdateDest(){
  try{
    if(!tripMap||!tripDest||!_tripGpFresh())return;
    const g=window._tripPos,km=_haversineKm(g.lat,g.lng,tripDest.lat,tripDest.lng),to=(window._tripTicket&&window._tripTicket.to)||'';
    const pts=[[g.lat,g.lng],[tripDest.lat,tripDest.lng]];
    if(!tripDestLine)tripDestLine=L.polyline(pts,{color:'#ef4444',weight:4,opacity:.9,dashArray:'4 8'}).addTo(tripMap);else tripDestLine.setLatLngs(pts);
    const el=document.getElementById('tripDistInfo');if(!el)return;
    const d=km<1?(Math.max(10,Math.round(km*100)*10))+' m':km.toFixed(1)+' km';
    el.style.display='block';
    if(tripD0==null||km>tripD0)tripD0=km;
    const pct=tripD0>0.05?Math.max(0,Math.min(100,Math.round((1-km/tripD0)*100))):0;
    const bar='<div style="height:8px;border-radius:6px;background:#ffffff40;margin-top:8px;overflow:hidden;"><div style="height:100%;width:'+pct+'%;background:#fff;transition:width .6s;"></div></div>';
    if(tripMe)tripMe.setTooltipContent('📍 Vous · '+d);
    if(km<=arrAt(tripDest)){el.style.background='#16a34a';el.style.color='#fff';el.innerHTML='🏁 Vous êtes arrivé à '+_escH(to)+' !<div style="font-size:12px;font-weight:700;margin-top:4px;">Vous pouvez descendre</div>'+bar;
      if(!tripArrBuzz){tripArrBuzz=true;try{if(navigator.vibrate)navigator.vibrate([400,150,400,150,400]);}catch(e){}}}
    else if(km<=arrNear(tripDest)){el.style.background='#f59e0b';el.style.color='#1a1a1a';el.innerHTML='🔔 Vous approchez de '+_escH(to)+' · encore '+d+bar;}
    else{el.style.background='#1e3a8a';el.style.color='#fff';el.innerHTML='📏 Il vous reste '+d+' avant '+_escH(to)+bar;}
  }catch(e){}
}
window.tripToggleFollow=()=>{
  tripFollow=!tripFollow;_tripFollowBtn();
  if(tripFollow)_tripMoveMe(true);
  else if(tripMap&&tripBounds.length)tripMap.fitBounds(tripBounds,{padding:[30,30],maxZoom:16});
};
function _tripGotPos(pos){
  window._tripPos={lat:pos.coords.latitude,lng:pos.coords.longitude,t:Date.now()};
  const acc=Math.round(pos.coords.accuracy||0);
  _tripGpsSet('📡 GPS actif'+(acc?' · précision ~'+acc+' m':''),true);
  _tripMoveMe(true);_tripUpdateDest();
}
function _tripGpsErr(e){
  const c=e&&e.code;
  _tripGpsSet(c===1?'⚠️ Localisation refusée : autorisez la position pour ce site dans les réglages du navigateur.':c===2?'⚠️ Position indisponible : activez le GPS du téléphone.':'🔎 Recherche du signal GPS…',false);
}
function _tripStartWatch(){
  if(!navigator.geolocation){_tripGpsSet('⚠️ GPS non disponible sur cet appareil.',false);return;}
  if(tripWatch!=null)return;
  _tripGpsSet('🔎 Recherche du signal GPS…',false);
  tripWatch=navigator.geolocation.watchPosition(_tripGotPos,_tripGpsErr,{enableHighAccuracy:true,maximumAge:0,timeout:30000});
  // Filet de sécurité : certains téléphones n'envoient rien quand la position change peu, on la redemande toutes les 5 s
  clearInterval(tripPoll);
  tripPoll=setInterval(()=>{try{navigator.geolocation.getCurrentPosition(_tripGotPos,()=>{},{enableHighAccuracy:true,maximumAge:0,timeout:8000});}catch(e){}},5000);
}
function _tripStopWatch(){clearInterval(tripPoll);tripPoll=null;if(tripWatch!=null){try{navigator.geolocation.clearWatch(tripWatch);}catch(e){}tripWatch=null;}if(tripMe&&tripMap){try{tripMap.removeLayer(tripMe);}catch(e){}}if(tripDestLine&&tripMap){try{tripMap.removeLayer(tripDestLine);}catch(e){}}if(tripTrail&&tripMap){try{tripMap.removeLayer(tripTrail);}catch(e){}}tripTrail=null;tripTrailPts=[];tripD0=null;tripLastFit=null;tripArrBuzz=false;tripMe=null;tripDestLine=null;tripDest=null;tripFitted=false;window._tripPos=null;const di=document.getElementById('tripDistInfo');if(di)di.style.display='none';}
function _tkStart(t){
  try{
    if(t.ts&&t.ts.seconds)return t.ts.seconds*1000;if(typeof t.ts==='number')return t.ts;
    const m=String(t.date||'').match(/(\d+)\/(\d+)\/(\d+)/),h=String(t.time||'').match(/(\d+)[:h](\d+)(?::(\d+))?/);
    if(!m)return null;return new Date(+m[3],+m[2]-1,+m[1],h?+h[1]:0,h?+h[2]:0,h&&h[3]?+h[3]:0).getTime();
  }catch(e){return null;}
}
const _dayKey=d=>d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0');
// Points du bus à partir de la montée ; on s'arrête quand le bus reste immobile plus de 10 min après avoir roulé (fin de course).
function tripCut(pts,st){
  const p=pts.filter(x=>x&&x.t>=st-120000&&x.a!=null&&x.o!=null).sort((x,y)=>x.t-y.t);
  const out=[];let moved=0,stillSince=null,ended=false;
  for(let i=0;i<p.length;i++){
    if(i>0){
      const d=_haversineKm(p[i-1].a,p[i-1].o,p[i].a,p[i].o);
      if(d>=0.02){moved+=d;stillSince=null;}else{if(stillSince==null)stillSince=p[i-1].t;if(moved>=1&&p[i].t-stillSince>600000){ended=true;break;}}
    }
    out.push(p[i]);
  }
  let km=0;for(let i=1;i<out.length;i++)km+=_haversineKm(out[i-1].a,out[i-1].o,out[i].a,out[i].o);
  return {pts:out,km,ended};
}
// Cherche, dans une liste de points d'un jour, le passage du bus de l'origine vers la destination (même sens). Renvoie le plus proche de l'heure actuelle.
function _tripFind(p,org,dest){
  const R=1.0,H3=3*3600000;
  const dO=i=>_haversineKm(p[i].a,p[i].o,org.lat,org.lng),dD=i=>_haversineKm(p[i].a,p[i].o,dest.lat,dest.lng);
  const out=[];let i=0;
  while(i<p.length){
    if(dO(i)>R){i++;continue;}
    let ie=i,ib=i;while(ie+1<p.length&&dO(ie+1)<=R){ie++;if(dO(ie)<dO(ib))ib=ie;}
    let j=ie+1;while(j<p.length&&p[j].t-p[ib].t<=H3&&dD(j)>R)j++;
    if(j<p.length&&p[j].t-p[ib].t<=H3){
      let je=j,jb=j;while(je+1<p.length&&dD(je+1)<=R){je++;if(dD(je)<dD(jb))jb=je;}
      const seg=p.slice(ib,jb+1);let km=0;for(let k=1;k<seg.length;k++)km+=_haversineKm(seg[k-1].a,seg[k-1].o,seg[k].a,seg[k].o);
      if(km>=0.2)out.push({pts:seg,km,mins:(p[jb].t-p[ib].t)/60000,t0:p[ib].t});
      i=je+1;
    }else i=ie+1;
  }
  if(!out.length)return null;
  const now=new Date(),nm=now.getHours()*60+now.getMinutes();
  const tod=c=>{const d=new Date(c.t0);return Math.abs(d.getHours()*60+d.getMinutes()-nm);};
  out.sort((x,y)=>tod(x)-tod(y));return out[0];
}
// Parcours habituel du bus entre sa position à la montée et la destination du ticket, d'après les trajets déjà enregistrés.
async function tripHistory(t,st,todayPts){
  const dbg=window._tripDbg={veh:t.vehicle||'?',dest:false,org:false,docs:0};
  const dest=await stopLL(t.busUid,t.to);dbg.dest=!!dest;if(!dest)return null;
  let cur=null;
  try{if(t.busUid){const ls=await getDoc(doc(db,'bus_locations',t.busUid));if(ls.exists()){const d=ls.data();if(isFinite(d.lat)&&isFinite(d.lng))cur={lat:d.lat,lng:d.lng};}}}catch(e){}
  const tp=(todayPts||[]).filter(x=>x&&x.t&&x.a!=null&&x.o!=null).sort((x,y)=>x.t-y.t);
  if(!cur&&tp.length){const l=tp[tp.length-1];cur={lat:l.a,lng:l.o};}
  let org=null;
  const near=tp.filter(x=>Math.abs(x.t-st)<10*60000).sort((x,y)=>Math.abs(x.t-st)-Math.abs(y.t-st))[0];
  if(near)org={lat:near.a,lng:near.o};else if(cur)org=cur;else org=await stopLL(t.busUid,t.from);
  // dernier recours (bus sans GPS et arrêt de départ introuvable) : la position du téléphone du passager
  if(!org&&navigator.geolocation){
    org=await new Promise(res=>{try{navigator.geolocation.getCurrentPosition(p=>res({lat:p.coords.latitude,lng:p.coords.longitude}),()=>res(null),{timeout:6000,maximumAge:120000});}catch(e){res(null);}});
  }
  dbg.org=!!org;if(!org)return null;
  const snap=await getDocs(query(collection(db,'bus_traces'),where('vehicle','==',t.vehicle),limit(40)));
  const docs=snap.docs.map(d=>d.data()).sort((x,y)=>String(y.day).localeCompare(String(x.day))).slice(0,14),todayKey=_dayKey(new Date());dbg.docs=docs.length;
  for(const dd of docs){
    let p=(dd.points||[]).filter(x=>x&&x.t&&x.a!=null&&x.o!=null).sort((x,y)=>x.t-y.t);
    if(dd.day===todayKey)p=p.filter(x=>x.t<st-120000);
    const f=_tripFind(p,org,dest);
    if(f)return {pts:f.pts,km:f.km,mins:f.mins,day:dd.day,cur,org,dest};
  }
  return null;
}
async function tripLoad(){
  const t=window._tripTicket,info=document.getElementById('tripInfo');if(!t||!info)return;
  const st=_tkStart(t);
  if(!st){info.textContent='Heure du ticket introuvable.';return;}
  try{
    _tripEnsureMap();tripMap.invalidateSize();_tripMoveMe(true);
    const days=[_dayKey(new Date(st))],nx=_dayKey(new Date(st+86400000));if(nx!==days[0]&&Date.now()>st+3600000)days.push(nx);
    let all=[];
    for(const dk of days){
      const snap=await getDocs(query(collection(db,'bus_traces'),where('vehicle','==',t.vehicle),where('day','==',dk)));
      snap.docs.forEach(d=>{all=all.concat(d.data().points||[]);});
    }
    const r=tripCut(all,st);
    let H=null;try{H=await tripHistory(t,st,all);}catch(e){console.warn('[trip hist]',e);}
    const live=r.pts.length>=2;
    if(!live&&!H){
      try{if(!tripDest)tripDest=await stopLL(t.busUid,t.to);}catch(e){}
      if(tripDest){
        if(tripLayer){tripMap.removeLayer(tripLayer);tripLayer=null;}
        tripLayer=L.layerGroup([L.circleMarker([tripDest.lat,tripDest.lng],{radius:9,color:'#fff',weight:3,fillColor:'#DF0024',fillOpacity:1}).bindTooltip('🏁 Arrivée : '+t.to,{permanent:true,direction:'top'})]).addTo(tripMap);
        _tripUpdateDest();
      }
    }
    if(!live&&!H){info.innerHTML='⏳ Le trajet du bus est en cours d’enregistrement. L’itinéraire apparaîtra ici dans quelques minutes (mise à jour automatique).'+(()=>{const g=window._tripDbg||{};return '<br><span style="color:#888;font-size:11px;">Détail : véhicule '+_escH(String(g.veh||t.vehicle||'?'))+' · positions du jour : '+all.length+' (après le ticket : '+r.pts.length+') · destination trouvée : '+(g.dest?'oui':'non')+' · point de montée : '+(g.org?'oui':'non')+' · trajets enregistrés : '+(g.docs||0)+'</span>';})();_tripMoveMe(true);return;}
    const last=live?r.pts[r.pts.length-1]:null;
    let cur=null;if(live)cur={lat:last.a,lng:last.o};else if(H&&H.cur)cur=H.cur;
    const gpOk=_tripGpFresh();if(gpOk)cur={lat:window._tripPos.lat,lng:window._tripPos.lng};
    let etaHtml='',destLL=null;
    if(!(live&&r.ended)){
      try{
        const dest=H?H.dest:await stopLL(t.busUid,t.to);
        if(dest){
          destLL=dest;tripDest=dest;
          let rem=null;
          if(H){
            if(cur){
              let k=0,bd=1e9;H.pts.forEach((x,ix)=>{const d=_haversineKm(x.a,x.o,cur.lat,cur.lng);if(d<bd){bd=d;k=ix;}});
              if(bd<=1.5){rem=0;for(let ix=k+1;ix<H.pts.length;ix++)rem+=_haversineKm(H.pts[ix-1].a,H.pts[ix-1].o,H.pts[ix].a,H.pts[ix].o);}
              else rem=_haversineKm(cur.lat,cur.lng,dest.lat,dest.lng)*1.4;
            }else rem=H.km;
          }else if(cur)rem=_haversineKm(cur.lat,cur.lng,dest.lat,dest.lng)*1.4;
          if(rem!=null){
            if(rem<0.15)etaHtml='<br>📍 <b>Le bus arrive à '+_escH(t.to)+'</b>';
            else{
              const base=(H&&H.km>0.2&&H.mins>0)?rem/H.km*H.mins:rem/18*60;let min=base,ia=false,conf=0;
              const pr=await predictorAdjust(t.vehicle,rem,base);if(pr){min=pr.min;ia=true;conf=pr.conf;}
              etaHtml='<br>⏳ Arrive à <b>'+_escH(t.to)+'</b> dans <b>~'+_fmtMin(min)+'</b> ('+_fmtDist(rem)+' restants)'+(ia?'<br><span style="color:#c4b5fd;font-size:11px;">🤖 Predictor · appris sur les trajets des jours précédents (fiabilité '+Math.round(conf*100)+' %)</span>':'<br><span style="color:#aaa;font-size:11px;">Estimation simple · Predictor apprend encore</span>');
            }
          }
        }
      }catch(e){console.warn('[trip eta]',e);}
    }
    if(!destLL&&!(live&&r.ended))etaHtml+='<br><span style="color:#fbbf24;font-size:12px;">📍 Position de « '+_escH(t.to)+' » inconnue : le receveur doit marquer cet arrêt pour afficher l’arrivée.</span>';
    if(live){
      const mins=Math.max(1,Math.round((last.t-st)/60000));
      info.innerHTML=`🚌 <b>${_escH(t.vehicle)}</b> · ${_escH(t.from)} → ${_escH(t.to)}<br>📏 ${_fmtDist(r.km)} parcourus · ⏱️ ${_fmtMin(mins)} depuis votre ticket${r.ended?' · ✅ trajet terminé':' · 🔄 le bus roule encore, la ligne s’allonge'}${etaHtml}`;
    }else{
      info.innerHTML=`🚌 <b>${_escH(t.vehicle)}</b> · ${_escH(t.from)} → ${_escH(t.to)}<br>🗺️ Parcours habituel du bus : ${_fmtDist(H.km)}${etaHtml}`;
    }
    if(!tripMap){
      tripMap=L.map(document.getElementById('tripMap'),{zoomControl:true,attributionControl:false});
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19}).addTo(tripMap);
    }
    tripMap.invalidateSize();
    if(tripLayer){tripMap.removeLayer(tripLayer);tripLayer=null;}
    const layers=[],bounds=[];
    if(H){
      const hl=H.pts.map(x=>[x.a,x.o]);bounds.push(...hl);
      layers.push(L.polyline(hl,{color:'#0ea5e9',weight:6,opacity:.8,dashArray:'10 8'}));
      const _ap=(H.dest&&Number.isFinite(H.dest.lat)&&Number.isFinite(H.dest.lng))?[H.dest.lat,H.dest.lng]:hl[hl.length-1];bounds.push(_ap);
      layers.push(L.circleMarker(_ap,{radius:9,color:'#fff',weight:3,fillColor:'#DF0024',fillOpacity:1}).bindTooltip('🏁 Arrivée : '+t.to,{permanent:true,direction:'top'}));
      if(!live)layers.push(L.circleMarker(hl[0],{radius:9,color:'#fff',weight:3,fillColor:'#3b82f6',fillOpacity:1}).bindTooltip('🔵 Votre montée : '+t.from,{permanent:true,direction:'right'}));
    }
    if(live){
      const ll=r.pts.map(x=>[x.a,x.o]);bounds.push(...ll);
      layers.push(L.polyline(ll,{color:'#7c3aed',weight:6,opacity:.9}));
      layers.push(L.circleMarker(ll[0],{radius:9,color:'#fff',weight:3,fillColor:'#3b82f6',fillOpacity:1}).bindTooltip('🔵 Votre montée : '+t.from,{permanent:true,direction:'right'}));
      if(r.ended||!gpOk)layers.push(L.circleMarker(ll[ll.length-1],{radius:9,color:'#fff',weight:3,fillColor:r.ended?'#DF0024':'#f59e0b',fillOpacity:1}).bindTooltip(r.ended?'🏁 Fin du trajet':'🚌 Vous êtes ici (dans le bus)',{permanent:true,direction:'top'}));
    }else if(cur&&!gpOk){
      bounds.push([cur.lat,cur.lng]);
      layers.push(L.circleMarker([cur.lat,cur.lng],{radius:9,color:'#fff',weight:3,fillColor:'#f59e0b',fillOpacity:1}).bindTooltip('🚌 Vous êtes ici (dans le bus)',{permanent:false}));
    }
    if(live&&!H&&destLL){bounds.push([destLL.lat,destLL.lng]);layers.push(L.circleMarker([destLL.lat,destLL.lng],{radius:9,color:'#fff',weight:3,fillColor:'#DF0024',fillOpacity:1}).bindTooltip('🏁 Arrivée : '+t.to,{permanent:true,direction:'top'}));}
    tripLayer=L.layerGroup(layers).addTo(tripMap);
    if(gpOk&&!(live&&r.ended)){bounds.push([window._tripPos.lat,window._tripPos.lng]);_tripMoveMe(false);}
    tripBounds=bounds.slice();if(bounds.length&&!tripFitted&&!(tripFollow&&gpOk)){tripMap.fitBounds(bounds,{padding:[30,30],maxZoom:16});tripFitted=true;}
    _tripMoveMe(true);_tripUpdateDest();
  }catch(e){
    console.warn('[trip]',e);
    info.textContent=(e&&e.code==='permission-denied')?'Itinéraire indisponible (accès aux trajets non autorisé).':'Itinéraire indisponible pour le moment. Réessayez dans un instant.';
  }
}
window.openTripRoute=()=>{
  const m=document.getElementById('modalTripRoute');if(!m||!window._tripTicket)return;
  m.style.display='flex';document.getElementById('tripInfo').textContent='Chargement…';
  tripFitted=false;tripFollow=true;_tripFollowBtn();_tripStartWatch();if(S.role==='passenger'){try{_wlOn();}catch(e){}}
  setTimeout(()=>{tripLoad();},150);
  clearInterval(tripTimer);tripTimer=setInterval(tripLoad,10000);
};
window.closeTripRoute=()=>{clearInterval(tripTimer);tripTimer=null;_tripStopWatch();if(S.role==='passenger'){try{_wlOff();}catch(e){}}const m=document.getElementById('modalTripRoute');if(m)m.style.display='none';};
async function loadPassTickets(){
  if(S.role!=='passenger')return;
  // Affichage immédiat depuis le cache (fonctionne même hors-ligne)
  const cached=getCachedTickets();
  if(cached.length)renderPassTicketsList(cached,!navigator.onLine);
  try{
    const q=query(collection(db,'users',S.uid,'tickets'),orderBy('ts','desc'),limit(10));
    const snap=await getDocs(q);
    const remote=snap.docs.map(d=>d.data());
    // Fusion cache + serveur (le serveur a priorité, dédup par SN)
    remote.forEach(t=>cacheTicket(t));
    const merged=getCachedTickets();
    renderPassTicketsList(merged,false);
  }catch(e){
    console.warn('[loadPassTickets] offline, fallback cache',e);
    renderPassTicketsList(getCachedTickets(),true);
  }
}
window.showTicketData=(t)=>{
  if(typeof t==='string')t=JSON.parse(t);
  const isOffline=t.offline!==undefined?t.offline:!navigator.onLine;
  document.getElementById('ticketThermalContent').innerHTML=`<div class="t-header">🚌 TATAPAY</div><div style="font-size:13px;line-height:2;">GIE:${_escH(t.gie)} = ${_escH(t.vehicle)} = Ligne:${_escH(t.ligne)}<br>Trajet: ${_escH(t.from)}-->${_escH(t.to)}<br>Section: ${t.section} == Prix: ${t.price} FCFA<br>Date: ${t.date} ${t.time||''}</div><div class="t-sn">SN: ${t.sn} == Zone:${_escH(t.zone)}<br>${t.payMode==='especes'?'💵 Payé en espèces':'✅ Validé · '+t.passenger}${isOffline?' · 📴 hors-ligne (sync en attente)':''}</div>`;
  document.getElementById('ticketOverlay').style.display='flex';
  const printBtn=document.getElementById('ticketPrintBtn');if(printBtn)printBtn.style.display=(S.role==='passenger')?'none':'';
  const handoff=document.getElementById('ticketHandoffZone');
  if(S.role==='receiver'&&handoff){
    // Le receveur montre ce QR au passager : il contient le ticket complet, lisible
    // sans réseau, pour que le passager le reçoive instantanément sur son propre téléphone.
    // Format compact "champ|champ|..." (pas de JSON) pour garder un QR léger et facile à scanner.
    const TK_FIELDS=['gie','vehicle','ligne','zone','from','to','section','price','passenger','passengerId','busId','date','time','sn','offline'];
    const compactStr=TK_FIELDS.map(k=>{let v=k==='offline'?(isOffline?1:0):(t[k]??'');return String(v).replace(/\|/g,' ');}).join('|');
    const payload='tatapay://ticket/'+encodeURIComponent(compactStr);
    handoff.style.display='block';
    handoff.innerHTML=`<div style="text-align:center;font-size:11px;color:#888;margin:10px 0 6px;">👇 Faites scanner ce code par le passager pour qu'il reçoive son ticket</div><div id="ticketHandoffQRWrap" style="display:flex;justify-content:center;"></div>`;
    renderQR('ticketHandoffQRWrap',payload,240,'M');
  }else if(handoff){handoff.style.display='none';handoff.innerHTML='';}
  if(S.role==='passenger'){cacheTicket(t);cacheActiveTicket(t);showDescendBtn(t);}
  {const lb=document.getElementById('ticketLostBtn');if(lb){if(S.role==='passenger'&&t.vehicle){window._lostTicket=t;lb.style.display='block';}else{lb.style.display='none';}}}
  {const tb=document.getElementById('ticketTripBtn');if(tb){if(S.role==='passenger'&&t.vehicle&&t.payMode!=='especes'){window._tripTicket=t;tb.style.display='block';}else{tb.style.display='none';}}}
};
// Réception d'un ticket transmis directement par le QR du receveur (sans réseau)
window.importTicketFromQR=(raw)=>{
  let compact;
  const TK_FIELDS=['gie','vehicle','ligne','zone','from','to','section','price','passenger','passengerId','busId','date','time','sn','offline'];
  try{
    const decoded=decodeURIComponent(raw);
    if(decoded.trim().startsWith('{')){
      // Compatibilité avec l'ancien format JSON
      compact=JSON.parse(decoded);
    }else{
      const parts=decoded.split('|');
      compact={};
      TK_FIELDS.forEach((k,i)=>{compact[k]=parts[i]??'';});
      compact.price=Number(compact.price)||0;
      compact.offline=compact.offline==='1'||compact.offline===1;
    }
  }catch(e){console.warn('[importTicketFromQR] échec de lecture',raw,e);notify('❌','QR invalide','Ticket illisible.');return;}
  const now=new Date();
  const t={...compact,ts:null,receivedAt:now.toISOString()};
  cacheTicket(t);cacheActiveTicket(t);
  if(S.role==='passenger')renderPassTicketsList(getCachedTickets(),!navigator.onLine);
  showTicketData(t);
  notify('✅','Ticket reçu !',fmt(t.price)+' FCFA · '+(t.to||''));
};
window.closeTicket=()=>document.getElementById('ticketOverlay').style.display='none';
// ── MARCHANDISE PERDUE : depuis un ticket déjà acheté, le client voit l'immatriculation du bus et le prénom du receveur ──
window.openLostGoods=async()=>{
  const t=window._lostTicket;if(!t)return;
  const body=document.getElementById('lostBody');
  const plate=String(t.vehicle||'').trim();
  body.innerHTML='<div style="text-align:center;color:#888;padding:28px 0;font-size:13px;">Recherche du receveur…</div>';
  openModal('modalLost');
  let first='';
  const firstWord=n=>String(n||'').trim().split(/\s+/)[0]||'';
  try{
    let rUid=t.busUid||'';
    if(!rUid&&t.busId){const w=await getDoc(doc(db,'wallets',String(t.busId)));if(w.exists())rUid=w.data().uid||'';}
    if(rUid){const u=await getDoc(doc(db,'users',rUid));if(u.exists())first=firstWord(u.data().name);}
    if(!first&&plate){const q=await getDocs(query(collection(db,'users'),where('role','==','receiver'),where('vehicle','==',plate),limit(1)));if(!q.empty)first=firstWord(q.docs[0].data().name);}
  }catch(e){console.warn('[marchandise perdue]',e);}
  const row=(label,val,big)=>`<div style="background:#ffffff08;border:1px solid #ffffff12;border-radius:14px;padding:14px 16px;margin-bottom:10px;"><div style="font-size:10px;font-weight:800;color:#888;letter-spacing:2px;text-transform:uppercase;margin-bottom:6px;">${label}</div><div style="font-weight:900;font-size:${big?'26px':'20px'};letter-spacing:${big?'2px':'0'};">${val}</div></div>`;
  body.innerHTML=
    `<div style="background:#f59e0b15;border:1px solid #f59e0b44;border-radius:12px;padding:10px 14px;margin-bottom:14px;font-size:12px;color:#fcd34d;line-height:1.6;">Vous avez perdu une marchandise pendant ce trajet ? Voici le bus et le receveur à contacter.</div>`+
    row('Immatriculation du bus',_escH(plate||'—'),true)+
    row('Receveur',first?_escH(first):'<span style="color:#888;font-size:14px;font-weight:700;">Non disponible pour le moment</span>',false)+
    `<div style="font-size:11px;color:#888;line-height:1.6;margin:6px 2px 14px;">Trajet : ${_escH(t.from||'—')} → ${_escH(t.to||'—')} · ${_escH(t.date||'')} ${_escH(t.time||'')}</div>`+
    `<button class="btn btn-primary btn-full" onclick="closeModal('modalLost')">✓ Fermer</button>`;
};

// ── MARCHANDISE PERDUE, SANS TICKET ET SANS PAIEMENT : on saisit l'immatriculation du bus ──
window.openLostSearch=()=>{
  const body=document.getElementById('lostBody');
  body.innerHTML=
    `<div style="background:#f59e0b15;border:1px solid #f59e0b44;border-radius:12px;padding:10px 14px;margin-bottom:14px;font-size:12px;color:#fcd34d;line-height:1.6;">Vous avez perdu une marchandise dans un bus ? C'est gratuit : entrez l'immatriculation du bus pour voir quel receveur contacter.</div>`+
    `<div class="input-wrap"><label class="input-label">Immatriculation du bus *</label><input class="input-field" id="lostPlateInput" placeholder="ex: DK-1234-A" autocapitalize="characters" style="text-transform:uppercase;" onkeydown="if(event.key==='Enter')lostSearchGo()"/></div>`+
    `<button class="btn btn-primary btn-full" onclick="lostSearchGo()">🔎 Rechercher</button>`+
    `<div id="lostSearchResult" style="margin-top:16px;"></div>`;
  openModal('modalLost');
  setTimeout(()=>document.getElementById('lostPlateInput')?.focus(),300);
};
window.lostSearchGo=async()=>{
  const out=document.getElementById('lostSearchResult');if(!out)return;
  const plate=(document.getElementById('lostPlateInput')?.value||'').trim().toUpperCase();
  if(!plate){notify('⚠️','Immatriculation',"Entrez l'immatriculation du bus.");return;}
  out.innerHTML='<div style="text-align:center;color:#888;padding:18px 0;font-size:13px;">Recherche en cours…</div>';
  const firstWord=n=>String(n||'').trim().split(/\s+/)[0]||'';
  let first='',found=false;
  try{
    const variants=[...new Set([plate,plate.replace(/[\s-]/g,'')])];
    for(const v of variants){
      const q=await getDocs(query(collection(db,'users'),where('role','==','receiver'),where('vehicle','==',v),limit(1)));
      if(!q.empty){found=true;first=firstWord(q.docs[0].data().name);break;}
    }
  }catch(e){console.warn('[marchandise perdue/recherche]',e);out.innerHTML='<div style="color:#DF0024;font-size:13px;text-align:center;padding:12px;">Recherche impossible pour le moment. Réessayez.</div>';return;}
  if(!found){out.innerHTML='<div style="background:#DF002415;border:1px solid #DF002444;border-radius:12px;padding:12px 14px;font-size:13px;color:#ff8888;line-height:1.6;">Aucun bus enregistré avec cette immatriculation. Vérifiez-la et réessayez.</div>';return;}
  const row=(label,val,big)=>`<div style="background:#ffffff08;border:1px solid #ffffff12;border-radius:14px;padding:14px 16px;margin-bottom:10px;"><div style="font-size:10px;font-weight:800;color:#888;letter-spacing:2px;text-transform:uppercase;margin-bottom:6px;">${label}</div><div style="font-weight:900;font-size:${big?'26px':'20px'};letter-spacing:${big?'2px':'0'};">${val}</div></div>`;
  out.innerHTML=row('Immatriculation du bus',_escH(plate),true)+row('Receveur',first?_escH(first):'<span style="color:#888;font-size:14px;font-weight:700;">Non disponible pour le moment</span>',false);
};

// Rafraîchir affichage quand la connexion revient
window.addEventListener('online',()=>{if(S.role==='passenger')loadPassTickets();});
window.addEventListener('offline',()=>{if(S.role==='passenger')renderPassTicketsList(getCachedTickets(),true);});
window.openNotifPanel=async()=>{const q=query(collection(db,'notifications'),where('toUid','==',S.uid),orderBy('ts','desc'),limit(20));const snap=await getDocs(q);const cont=document.getElementById('notifList');if(snap.empty){cont.innerHTML='<div style="text-align:center;color:#555;padding:32px 0;">Aucune notification.</div>';}else{cont.innerHTML=snap.docs.map(d=>{const n=d.data();let icon='🔔',title='Notification',body='',color='var(--orange)';if(n.type==='descendre'){icon='🛑';title='Passager veut descendre';body=`${n.passenger||'—'} · ${n.from||''}→${n.to||''}`;color='#DF0024';}else if(n.type==='ticket_request'){icon='🎫';title='Demande ticket';body=`${n.passenger||'—'} · ${n.price||0} FCFA`;color='var(--g)';}else if(n.type==='ticket_validated'){icon='✅';title='Ticket validé';body='Votre ticket a été validé !';color='var(--g)';}else if(n.type==='receiver_request'){icon='🎫';title='Nouveau receveur';body=`${n.receiverName||'—'}`;color='var(--orange)';}else if(n.type==='receiver_candidature'){icon='📥';title='Candidature receveur';body=`${n.receiverName||'—'} souhaite rejoindre — ${n.phone||''}`;color='#FF6B00';}else if(n.type==='owner_request'){icon='🚌';title='Nouveau propriétaire';body=`${n.ownerName||'—'} — ${n.company||'—'}`;color='#7c3aed';}else if(n.type==='chauffeur_request'){icon='👨‍✈️';title='Nouveau chauffeur';body=`${n.chauffeurName||'—'}`;color='#059669';}else if(n.type==='versement_alert'){icon='💸';title='Versement manquant';body=n.message||'Le receveur n\'a pas versé les recettes.';color='#DF0024';}else if(n.type==='fraud_alert'){icon='⚠️';title='Anomalie détectée';body=n.message||'Activité suspecte sur votre bus.';color='#FF6B00';}else if(n.type==='bus_panne'){icon='🔧';title='Panne signalée';body=n.message||'Problème technique sur le bus.';color='#DF0024';}else if(n.type==='bus_report'){icon='📋';title='Signalement bus';body=n.message||'—';color='#059669';}return`<div style="background:#ffffff08;border:1px solid ${color}33;border-radius:14px;padding:12px 14px;margin-bottom:10px;display:flex;align-items:flex-start;gap:10px;"><div style="font-size:22px;">${icon}</div><div><div style="font-weight:800;font-size:13px;color:${color};">${title}</div><div style="font-size:12px;color:#ccc;margin-top:3px;">${body}</div></div></div>`;}).join('');}document.getElementById('notifPanel').style.display='flex';};
window.clearNotifs=async()=>{const q=query(collection(db,'notifications'),where('toUid','==',S.uid));const snap=await getDocs(q);await Promise.all(snap.docs.map(d=>deleteDoc(doc(db,'notifications',d.id))));document.getElementById('notifList').innerHTML='<div style="text-align:center;color:#555;padding:32px 0;">Aucune notification.</div>';const b=document.getElementById('bellBadge');if(b)b.className='bell-badge';const cb=document.getElementById('chBellBadge');if(cb)cb.className='bell-badge';};

let detector=null;
if('BarcodeDetector' in window){try{detector=new BarcodeDetector({formats:['qr_code']});}catch(e){}}
let scanCanvas=null,scanCtx=null,scanHintTimer=null,scanStartTs=0;
window.openCamera=async(mode)=>{
  S.camMode=mode;S.scanning=false;
   const labels={bus:'Scanner QR Bus ou Ticket',recv:'Scanner Passager',friend:'Scanner Ami 📷','wallet-scan':'Scanner Wallet',ticket:'Scanner mon Ticket'};
  document.getElementById('camTitle').textContent=labels[mode]||'Scanner QR';
  document.getElementById('camError').style.display='none';
  document.getElementById('manualPanel')?.remove();
  document.getElementById('cameraScreen').classList.add('open');
  if(scanHintTimer){clearTimeout(scanHintTimer);scanHintTimer=null;}
  if(!detector&&typeof jsQR!=='function'){
    document.getElementById('camError').style.display='block';
    document.getElementById('camError').textContent='⚠️ Lecteur QR indisponible (problème réseau au chargement). Rechargez la page avec une connexion active, ou utilisez la saisie manuelle si possible.';
    if(mode!=='ticket')showManualPanel();
  }
  try{const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:S.facing},audio:false});S.stream=stream;const video=document.getElementById('cameraVideo');video.srcObject=stream;await video.play();if(!scanCanvas){scanCanvas=document.createElement('canvas');scanCtx=scanCanvas.getContext('2d',{willReadFrequently:true});}S.scanning=true;scanStartTs=Date.now();scanHintTimer=setTimeout(()=>{if(S.scanning){document.getElementById('camError').style.display='block';document.getElementById('camError').textContent='📷 Toujours en recherche… rapprochez/éloignez le téléphone, assurez un bon éclairage et que le QR entier soit visible et net.';}},8000);scanLoop();}
  catch(e){let msg='Caméra inaccessible.';if(e.name==='NotAllowedError')msg='Permission caméra refusée.';document.getElementById('camError').style.display='block';document.getElementById('camError').textContent='⚠️ '+msg;showManualPanel();}
};
function showManualPanel(){document.getElementById('manualPanel')?.remove();const div=Object.assign(document.createElement('div'),{id:'manualPanel'});div.style.cssText='position:absolute;left:0;right:0;bottom:90px;padding:0 20px;pointer-events:all;';div.innerHTML=`<div style="background:#0c1f12;border:1px solid #009A4444;border-radius:14px;padding:14px;"><div style="color:#aaa;font-size:12px;margin-bottom:8px;">Entrez l'ID manuellement :</div><input id="manualQrInput" class="input-field" placeholder="TP-... ou RV-..."/><button class="btn btn-primary btn-full" style="margin-top:10px;" onclick="submitManual()">Valider</button></div>`;document.querySelector('#cameraScreen .camera-overlay').appendChild(div);}
window.submitManual=()=>{const v=document.getElementById('manualQrInput')?.value.trim();if(v)handleQR(v);};
function scanLoop(){if(!S.scanning)return;const video=document.getElementById('cameraVideo');if(video.readyState!==video.HAVE_ENOUGH_DATA){requestAnimationFrame(scanLoop);return;}if(detector){detector.detect(video).then(codes=>{if(codes?.length){handleQR(codes[0].rawValue);return;}scanWithJsQR(video);}).catch(()=>scanWithJsQR(video));}else{scanWithJsQR(video);}}
function scanWithJsQR(video){if(!S.scanning)return;if(typeof jsQR==='function'){const w=video.videoWidth,h=video.videoHeight;if(w&&h){scanCanvas.width=w;scanCanvas.height=h;scanCtx.drawImage(video,0,0,w,h);try{const img=scanCtx.getImageData(0,0,w,h);const code=jsQR(img.data,w,h,{inversionAttempts:'dontInvert'});if(code?.data){handleQR(code.data);return;}}catch(e){}}}requestAnimationFrame(scanLoop);}
window.stopCamera=()=>{S.scanning=false;if(scanHintTimer){clearTimeout(scanHintTimer);scanHintTimer=null;}document.getElementById('cameraScreen').classList.remove('open');document.getElementById('manualPanel')?.remove();if(S.stream){S.stream.getTracks().forEach(t=>t.stop());S.stream=null;}};
window.flipCamera=async()=>{S.facing=S.facing==='environment'?'user':'environment';if(S.stream)S.stream.getTracks().forEach(t=>t.stop());await window.openCamera(S.camMode);};
function handleQR(raw){stopCamera();raw=(raw||'').trim();
  const ticketM=raw.match(/tatapay:\/\/ticket\/(.+)/i);if(ticketM){if(document.getElementById('modalTicketFlow')?.style.display==='flex')closeModal('modalTicketFlow');importTicketFromQR(ticketM[1]);return;}const walletM=raw.match(/tatapay:\/\/wallet\/([A-Za-z0-9-]+)/i);const busM=raw.match(/tatapay:\/\/bus\/([A-Za-z0-9-]+)/i);const walletId=walletM?walletM[1]:(/^TP-/i.test(raw)?raw.toUpperCase():null);const busId=busM?busM[1]:(/^RV-/i.test(raw)?raw.toUpperCase():null);const balM=raw.match(/[?&]bal=(\d+)/);const tM=raw.match(/[?&]t=(\d+)/);const uidM=raw.match(/[?&]uid=([A-Za-z0-9]+)/);const qrBal=balM?parseInt(balM[1],10):null;const qrTs=tM?parseInt(tM[1],10):null;const qrUid=uidM?uidM[1]:null;if(S.camMode==='ticket'&&!ticketM){notify('❌','QR invalide','Ce n\'est pas un QR de ticket.');return;}if(S.camMode==='bus'){if(!busId){notify('❌','QR invalide','Ce n\'est ni un QR de bus, ni un ticket TataPay.');return;}if(document.getElementById('modalTicketFlow').style.display!=='flex')openTicketFlow();setTimeout(()=>loadBusInFlow(busId),100);}else if(S.camMode==='recv'){if(!walletId){notify('❌','QR invalide','Ce n\'est pas un wallet passager.');return;}window.showScanPanel(walletId,qrBal,qrTs,qrUid);}else if(S.camMode==='wallet-scan'){if(!walletId){notify('❌','QR invalide','Wallet introuvable.');return;}document.getElementById('rcWalletId').value=walletId;openModal('modalRecvCharge');notify('📷','Wallet scanné',walletId);}else if(S.camMode==='friend'){if(!walletId){notify('❌','QR invalide','Ce n\'est pas un wallet TataPay.');return;}if(walletId===S.profile?.walletId){notify('⚠️','Erreur','C\'est votre propre wallet !');return;}setFriend(walletId,walletId);openModal('modalSend');notify('📷','Ami scanné',walletId);}}

// ── Bluetooth receveur (optionnel) : n'affecte aucune fonction existante ──
// Le site ne peut pas allumer le Bluetooth du téléphone : il ouvre la liste des
// appareils (Web Bluetooth, Chrome Android / Bluefy iPhone) et mémorise la connexion.
const BT_SERVICES=['generic_access','battery_service','device_information',0x18f0,0xffe0,0xff00,0xfee7,'e7810a71-73ae-499d-8c15-faa9aef0c3f2','49535343-fe7d-4ae5-8fa9-9fafd205e455'];
// Filtre : seules les imprimantes thermiques Bluetooth s'affichent (par service ou par début de nom),
// au lieu de tous les appareils autour (téléphones, montres, enceintes, voitures…).
const BT_PRINTER_SERVICES=[0x18f0,0xffe0,0xff00,0xfee7,'e7810a71-73ae-499d-8c15-faa9aef0c3f2','49535343-fe7d-4ae5-8fa9-9fafd205e455'];
const BT_PRINTER_NAMES=['MPT','MTP','RPP','PT-','PP-','Printer','printer','POS','XP-','GP-','GPrinter','Gprinter','HM-','HOIN','SPP','InnerPrinter','TM-','Zjiang','ZJ-','JK-','KPOS','Thermal','Goojprt','Rongta','NETUM','Sunmi','Epson','Bixolon','SRP'];
// Filtre par NOM uniquement : filtrer par service faisait remonter plein d'appareils « inconnus »
// (traqueurs, bracelets, modules génériques) qui utilisent les mêmes services que les imprimantes.
const BT_FILTERS=BT_PRINTER_NAMES.map(n=>({namePrefix:n}));
window.TP_BT={device:null,server:null};
function btUI(on,name){const b=document.getElementById('btToggleBtn'),l=document.getElementById('btToggleLbl');if(!b||!l)return;b.style.background=on?'#00A65033':'#1a56db22';b.style.borderColor=on?'#34d399aa':'#1a56db55';b.style.color=on?'#34d399':'#7aa7ff';l.textContent=on?(name||'BT').slice(0,8):'BT';}
const BT_KEY='tatapay_bt_devices';
function btSaved(){try{return JSON.parse(localStorage.getItem(BT_KEY)||'[]');}catch(e){return [];}}
function btRemember(dev){try{const l=btSaved().filter(d=>d.id!==dev.id);l.unshift({id:dev.id,name:dev.name||'Appareil'});localStorage.setItem(BT_KEY,JSON.stringify(l.slice(0,5)));}catch(e){}}
function btAttach(dev,server){
  window.TP_BT.device=dev;window.TP_BT.server=server;
  dev.addEventListener('gattserverdisconnected',()=>{btUI(false);notify('🔵','Bluetooth','Appareil déconnecté.');});
  btUI(true,dev.name);btRemember(dev);notify('✅','Bluetooth connecté',dev.name||'Appareil connecté');
}
// 1) tente de se reconnecter aux appareils déjà utilisés (si le navigateur le permet)
async function btTryKnown(){
  if(!navigator.bluetooth.getDevices)return false;
  let known=[];try{known=await navigator.bluetooth.getDevices();}catch(e){return false;}
  const ids=btSaved().map(d=>d.id);
  known=known.filter(d=>ids.includes(d.id)).sort((x,y)=>ids.indexOf(x.id)-ids.indexOf(y.id));
  for(const d of known){
    notify('🔎','Recherche',`Appareil connu : ${d.name||'—'}…`);
    try{
      const server=await Promise.race([d.gatt.connect(),new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),6000))]);
      btAttach(d,server);return true;
    }catch(e){try{d.gatt.disconnect();}catch(_){}}
  }
  return false;
}
window.toggleBluetooth=async()=>{
  try{
    const T=window.TP_BT;
    if(T.server&&T.server.connected){T.server.disconnect();return;}
    if(!navigator.bluetooth){
      const ios=/iPhone|iPad|iPod/.test(navigator.userAgent);
      if(ios){
        if(confirm('Le Bluetooth sur iPhone nécessite le navigateur gratuit Bluefy.\n\nOuvrir l’App Store pour l’installer ?\n(L’adresse de TataPay sera copiée : collez-la ensuite dans Bluefy.)')){
          try{navigator.clipboard.writeText(location.origin);}catch(e){}
          window.location.href='https://apps.apple.com/app/id1492822055';
        }
      }else{
        notify('ℹ️','Bluetooth indisponible','Ouvrez TataPay avec Chrome. Le scan par caméra reste disponible.');
      }
      return;
    }
    if(await btTryKnown())return;
    // 2) sinon : recherche des imprimantes Bluetooth proches uniquement (liste filtrée)
    notify('🔎','Recherche imprimante','Activez le Bluetooth du téléphone, allumez l\'imprimante, puis choisissez-la dans la liste.');
    let dev;
    try{
      dev=await navigator.bluetooth.requestDevice({filters:BT_FILTERS,optionalServices:BT_SERVICES});
    }catch(e1){
      if(!(e1&&e1.name==='NotFoundError'))throw e1;
      // Rien trouvé (ou fenêtre fermée) : affichage de tous les appareils seulement si le receveur le demande
      if(!confirm('Aucune imprimante trouvée.\n\nSi votre imprimante a un nom inhabituel, vous pouvez afficher tous les appareils Bluetooth proches.\n\nAfficher tous les appareils ?'))throw e1;
      dev=await navigator.bluetooth.requestDevice({acceptAllDevices:true,optionalServices:BT_SERVICES});
    }
    const server=await dev.gatt.connect();
    btAttach(dev,server);
  }catch(e){
    btUI(false);
    if(e&&e.name==='NotFoundError')notify('ℹ️','Bluetooth','Aucune imprimante choisie.');
    else notify('⚠️','Bluetooth',(e&&e.message)||'Connexion impossible. Le scan par caméra reste disponible.');
  }
};
if('serviceWorker' in navigator){window.addEventListener('load',()=>{navigator.serviceWorker.register('./sw.js').catch(e=>console.warn('[sw] registration failed',e));});}
</script>
