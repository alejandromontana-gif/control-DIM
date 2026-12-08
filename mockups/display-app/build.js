// Genera display-app-dim.html (con el QR embebido) y el PNG del mockup.
// Uso: node build.js   (requiere playwright)
const fs = require('fs'), path = require('path');
const qr = fs.readFileSync(path.join(__dirname, 'qr-placeholder.svg'), 'utf8');
const html = `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><title>DIM — Display de recepción: descargá la app</title>
<style>
:root{--navy:#0B2A4A;--navy2:#123E6B;--cyan:#19B5D8;--soft:#EAF6FA;--ink:#0B2A4A}
*{box-sizing:border-box;margin:0}
body{font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;background:#d9dde2}
.scene{width:1800px;height:1200px;position:relative;overflow:hidden;
  background:linear-gradient(#e9ecef 0 58%,#c9ced4 58% 59%,#f4f1ea 59%)}
.wall{position:absolute;inset:0 0 41% 0;background:linear-gradient(180deg,#f3f5f7,#dfe4e9)}
.counter{position:absolute;left:0;right:0;top:59%;bottom:0;
  background:linear-gradient(180deg,#fbfaf7,#e9e5dc)}
.label{position:absolute;top:56px;font-size:20px;letter-spacing:.14em;text-transform:uppercase;color:#6b7785;font-weight:600;width:520px;text-align:center}
.stand{position:absolute;top:120px;width:520px}
.stand.a{left:300px}.stand.b{left:980px}
.label.a{left:300px}.label.b{left:980px}
.card{width:520px;height:740px;border-radius:26px 26px 0 0;position:relative;overflow:hidden;
  box-shadow:0 30px 50px -20px rgba(11,42,74,.45), inset 0 0 0 1px rgba(255,255,255,.08)}
.base{width:580px;height:46px;margin-left:-30px;border-radius:8px;background:linear-gradient(180deg,#123E6B,#0B2A4A);
  box-shadow:0 26px 30px -12px rgba(0,0,0,.35)}
.shadow{width:640px;height:40px;margin:-8px 0 0 -60px;background:radial-gradient(ellipse at center,rgba(0,0,0,.22),transparent 70%)}

/* FRENTE */
.front{background:radial-gradient(120% 80% at 80% 0%,#1B5A94 0%,var(--navy2) 35%,var(--navy) 75%);color:#fff;padding:36px 40px 0}
.logo{display:flex;align-items:center;gap:10px;font-weight:800;font-size:34px;letter-spacing:.04em}
.logo i{width:14px;height:14px;border-radius:50%;background:var(--cyan);display:block}
.logo small{font-size:13px;font-weight:500;letter-spacing:.08em;opacity:.75;margin-left:6px;text-transform:uppercase}
h1{font-size:50px;line-height:1.04;font-weight:300;letter-spacing:-.01em;margin-top:24px}
h1 b{font-weight:700;color:#fff}
.sub{font-size:20px;line-height:1.35;margin-top:12px;color:#cfe6f3;max-width:400px}
.row{display:flex;gap:22px;margin-top:20px;align-items:flex-start}
ul{list-style:none;padding:0;flex:1;margin-top:14px}
li{font-size:19px;line-height:1.25;padding:11px 0 11px 34px;position:relative;border-bottom:1px solid rgba(255,255,255,.14)}
li:last-child{border:0}
li::before{content:"";position:absolute;left:0;top:13px;width:20px;height:20px;border-radius:50%;background:var(--cyan)}
li::after{content:"";position:absolute;left:6px;top:18px;width:7px;height:4px;border-left:2.5px solid var(--navy);border-bottom:2.5px solid var(--navy);transform:rotate(-45deg)}
.phone{width:214px;height:326px;border-radius:32px;background:#0a1626;padding:9px;flex:none;
  box-shadow:0 20px 40px rgba(0,0,0,.45), inset 0 0 0 2px #2b3d55}
.screen{height:100%;border-radius:24px;background:linear-gradient(180deg,#fff,var(--soft));position:relative;
  display:flex;flex-direction:column;align-items:center;padding:34px 16px 0;color:var(--ink)}
.screen::before{content:"";position:absolute;top:9px;left:50%;width:64px;height:16px;margin-left:-32px;border-radius:10px;background:#0a1626}
.screen .logo{font-size:24px;color:var(--navy);gap:7px;margin-top:8px}.screen .logo i{width:10px;height:10px}
.screen p{font-size:13px;text-align:center;margin-top:6px;color:#4a6078;line-height:1.3}
.qr{width:160px;height:160px;background:#fff;border-radius:12px;padding:11px;margin-top:14px;box-shadow:0 4px 14px rgba(11,42,74,.18)}
.qr svg{width:100%;height:100%;display:block}
.cta{margin-top:14px;background:var(--navy);color:#fff;border-radius:999px;font-size:13px;font-weight:600;padding:9px 16px}
.foot{position:absolute;left:0;right:0;bottom:0;background:#fff;color:var(--ink);padding:15px 40px 17px;border-radius:22px 22px 0 0}
.foot strong{display:block;font-size:18px;white-space:nowrap;font-weight:700}
.foot span{font-size:15px;color:#4a6078;display:block;margin-top:4px}

/* DORSO */
.back{background:radial-gradient(120% 80% at 20% 0%,#1B5A94 0%,var(--navy2) 35%,var(--navy) 75%);color:#fff;
  display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.back .logo{font-size:92px;gap:22px}.back .logo i{width:34px;height:34px}
.back .tag{margin-top:18px;font-size:22px;letter-spacing:.06em;color:#cfe6f3}
.back .lema{position:absolute;bottom:44px;left:40px;right:40px;font-size:17px;color:#9fc6dc;line-height:1.4}
.note{position:absolute;left:0;right:0;bottom:34px;text-align:center;font-size:18px;color:#6b7785}
</style></head><body>
<div class="scene"><div class="wall"></div><div class="counter"></div>
  <div class="label a">Frente</div><div class="label b">Dorso</div>

  <div class="stand a">
    <div class="card front">
      <div class="logo"><i></i>DIM</div>
      <h1>Tu salud,<br><b>en tu celular.</b></h1>
      <p class="sub">Descargá la app de DIM y gestioná todo desde donde estés.</p>
      <div class="row">
        <ul>
          <li>Sacá y gestioná tus turnos</li>
          <li>Mirá tus resultados e informes</li>
          <li>Recibí recordatorios de tus turnos</li>
        </ul>
        <div class="phone"><div class="screen">
          <div class="logo"><i></i>DIM</div>
          <p>Escaneá el código</p>
          <div class="qr">${qr}</div>
        </div></div>
      </div>
      <div class="foot"><strong>Escaneá el código con la cámara de tu celular</strong>
        <span>¿Necesitás ayuda para instalarla? Te ayudamos en recepción.</span></div>
    </div>
    <div class="base"></div><div class="shadow"></div>
  </div>

  <div class="stand b">
    <div class="card back">
      <div class="logo"><i></i>DIM</div>
      <div class="tag">Desde 1964 cuidándote</div>
      <div class="lema">Te cuidamos hoy con la tecnología del mañana.</div>
    </div>
    <div class="base"></div><div class="shadow"></div>
  </div>
  <div class="note">Mockup · display de mostrador A5 vertical (148 × 210 mm) · logo, colores y QR provisorios</div>
</div></body></html>`;
fs.writeFileSync(path.join(__dirname, 'display-app-dim.html'), html);
(async () => {
  const { chromium } = require('playwright');
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1800, height: 1200 }, deviceScaleFactor: 2 });
  await p.goto('file://' + path.join(__dirname, 'display-app-dim.html'));
  await p.screenshot({ path: path.join(__dirname, 'display-app-dim.png') });
  await b.close();
})();
