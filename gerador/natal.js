/* Efeito de Natal (temporário — semana do Natal de 2026): neve leve.
   Poucos flocos, opacidade baixa, pausa com a aba oculta e desliga
   para quem prefere menos movimento. Remover junto com o natal.css. */
(function () {
  "use strict";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var canvas = document.createElement("canvas");
  canvas.className = "natal-neve";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  var ctx = canvas.getContext("2d");

  var W = 0, H = 0, flocos = [], rodando = true, t0 = 0;

  function montar() {
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;
    var n = Math.min(70, Math.max(18, Math.round(W / 18)));
    flocos = [];
    for (var i = 0; i < n; i++) {
      flocos.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 1 + Math.random() * 2.2,
        v: 18 + Math.random() * 30,          // queda lenta (px/s)
        fase: Math.random() * Math.PI * 2,   // balanço lateral
        amp: 8 + Math.random() * 18,
        alfa: 0.35 + Math.random() * 0.45
      });
    }
  }

  function desenhar(t) {
    if (!rodando) return;
    var dt = Math.min(0.05, (t - t0) / 1000 || 0.016);
    t0 = t;
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < flocos.length; i++) {
      var f = flocos[i];
      f.y += f.v * dt;
      f.fase += dt * 0.7;
      if (f.y > H + 6) { f.y = -6; f.x = Math.random() * W; }
      var x = f.x + Math.sin(f.fase) * f.amp;
      ctx.beginPath();
      ctx.arc(x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(150, 185, 220," + f.alfa + ")";
      ctx.fill();
    }
    requestAnimationFrame(desenhar);
  }

  montar();
  requestAnimationFrame(desenhar);

  var espera;
  window.addEventListener("resize", function () {
    clearTimeout(espera);
    espera = setTimeout(montar, 200);
  });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      rodando = false;
    } else if (!rodando) {
      rodando = true;
      t0 = performance.now();
      requestAnimationFrame(desenhar);
    }
  });
})();
