/* Efeito de Natal (temporário — semana do Natal de 2026): neve leve
   e um Papai Noel acenando no canto inferior direito.
   Poucos flocos, opacidade baixa, pausa com a aba oculta e desliga
   para quem prefere menos movimento (o Papai Noel fica, sem acenar).
   Remover junto com o natal.css. */
(function () {
  "use strict";

  /* Papai Noel desenhado em SVG, acenando (animação no natal.css) */
  var noel = document.createElement("div");
  noel.className = "natal-noel";
  noel.setAttribute("aria-hidden", "true");
  noel.innerHTML =
    '<svg viewBox="0 0 120 150" xmlns="http://www.w3.org/2000/svg">' +
    /* braço que acena (atrás do corpo, gira no ombro) */
    '<g class="natal-braco">' +
      '<path d="M86 90 Q100 74 104 56" fill="none" stroke="#c23b2e" stroke-width="15" stroke-linecap="round"/>' +
      '<circle cx="105" cy="52" r="8.5" fill="#ffffff"/>' +
      '<circle cx="108" cy="41" r="8" fill="#f6c79b"/>' +
      '<circle cx="100" cy="36" r="3.4" fill="#f6c79b"/>' +
      '<circle cx="108" cy="32" r="3.4" fill="#f6c79b"/>' +
      '<circle cx="115" cy="37" r="3.4" fill="#f6c79b"/>' +
    '</g>' +
    /* botas */ 
    '<ellipse cx="43" cy="143" rx="13" ry="6" fill="#2b2f3a"/>' +
    '<ellipse cx="77" cy="143" rx="13" ry="6" fill="#2b2f3a"/>' +
    /* casaco */ 
    '<path d="M34 82 Q60 72 86 82 L92 132 Q92 141 83 141 L37 141 Q28 141 28 132 Z" fill="#c23b2e"/>' +
    '<rect x="56" y="84" width="8" height="57" fill="#ffffff"/>' +
    '<rect x="29" y="112" width="62" height="11" fill="#2b2f3a"/>' +
    '<rect x="52" y="110" width="16" height="15" rx="3" fill="none" stroke="#e9b44c" stroke-width="4"/>' +
    /* braço esquerdo, descansando */ 
    '<path d="M36 90 Q24 104 22 118" fill="none" stroke="#c23b2e" stroke-width="15" stroke-linecap="round"/>' +
    '<circle cx="22" cy="121" r="8" fill="#ffffff"/>' +
    '<circle cx="21" cy="129" r="7" fill="#f6c79b"/>' +
    /* barba */ 
    '<path d="M34 46 Q28 84 44 96 Q52 104 60 99 Q68 104 76 96 Q92 84 86 46 Q74 60 60 60 Q46 60 34 46 Z" fill="#ffffff" stroke="rgba(31,36,48,.12)"/>' +
    /* rosto */ 
    '<circle cx="60" cy="48" r="23" fill="#f6c79b"/>' +
    '<circle cx="44" cy="57" r="5" fill="#e4572e" opacity=".35"/>' +
    '<circle cx="76" cy="57" r="5" fill="#e4572e" opacity=".35"/>' +
    '<circle cx="51" cy="47" r="2.6" fill="#2b2f3a"/>' +
    '<circle cx="69" cy="47" r="2.6" fill="#2b2f3a"/>' +
    '<path d="M45 40 Q51 37 56 40" fill="none" stroke="#ffffff" stroke-width="3.4" stroke-linecap="round"/>' +
    '<path d="M64 40 Q69 37 75 40" fill="none" stroke="#ffffff" stroke-width="3.4" stroke-linecap="round"/>' +
    '<ellipse cx="60" cy="55" rx="4" ry="3.2" fill="#e89a6b"/>' +
    /* bigode e sorriso */ 
    '<ellipse cx="50" cy="63" rx="11" ry="5.5" fill="#ffffff" transform="rotate(14 50 63)"/>' +
    '<ellipse cx="70" cy="63" rx="11" ry="5.5" fill="#ffffff" transform="rotate(-14 70 63)"/>' +
    '<path d="M53 70 Q60 76 67 70" fill="none" stroke="#a34a2e" stroke-width="2.6" stroke-linecap="round"/>' +
    /* gorro */ 
    '<path d="M37 38 Q38 12 64 9 Q90 7 97 26 Q99 33 93 35 Q84 28 78 34 L42 42 Q36 43 37 38 Z" fill="#c23b2e"/>' +
    '<circle cx="96" cy="37" r="7.5" fill="#ffffff" stroke="rgba(31,36,48,.12)"/>' +
    '<rect x="33" y="31" width="54" height="12" rx="6" fill="#ffffff" stroke="rgba(31,36,48,.12)" transform="rotate(-4 60 37)"/>' +
    '</svg>';
  document.body.appendChild(noel);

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
