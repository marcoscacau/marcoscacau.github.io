/* Efeito de Natal (temporário — semana do Natal de 2026): neve leve
   e o bonequinho do Cacau de Papai Noel acenando no canto inferior direito.
   Poucos flocos, opacidade baixa, pausa com a aba oculta e desliga
   para quem prefere menos movimento (o bonequinho fica, sem acenar).
   Remover junto com o natal.css. */
(function () {
  "use strict";

  /* Bonequinho do Cacau de Papai Noel, desenhado em SVG e acenando
     (animação no natal.css): a barba longa dele faz o papel da
     barba do Noel, com os óculos quadrados dele. */
  var noel = document.createElement("div");
  noel.className = "natal-noel";
  noel.setAttribute("aria-hidden", "true");
  noel.innerHTML =
    '<svg viewBox="0 0 120 150" xmlns="http://www.w3.org/2000/svg">' +
    /* braço que acena (atrás do corpo, gira no ombro) */
    '<g class="natal-braco">' +
      '<path d="M86 90 Q100 74 104 56" fill="none" stroke="#b93327" stroke-width="15" stroke-linecap="round"/>' +
      '<circle cx="105" cy="52" r="8.5" fill="#ffffff" stroke="rgba(38,32,42,.25)"/>' +
      '<circle cx="108" cy="41" r="8" fill="#dfa06f" stroke="rgba(38,32,42,.3)"/>' +
      '<circle cx="100" cy="36" r="3.4" fill="#dfa06f"/>' +
      '<circle cx="108" cy="32" r="3.4" fill="#dfa06f"/>' +
      '<circle cx="115" cy="37" r="3.4" fill="#dfa06f"/>' +
    '</g>' +
    /* botas */
    '<ellipse cx="43" cy="143" rx="13" ry="6" fill="#2b2f3a"/>' +
    '<ellipse cx="77" cy="143" rx="13" ry="6" fill="#2b2f3a"/>' +
    /* casaco de Papai Noel */
    '<path d="M34 82 Q60 72 86 82 L92 132 Q92 141 83 141 L37 141 Q28 141 28 132 Z" fill="#c23b2e" stroke="#26202a" stroke-width="2"/>' +
    '<rect x="56" y="96" width="8" height="45" fill="#ffffff"/>' +
    '<rect x="29" y="114" width="62" height="11" fill="#2b2f3a"/>' +
    '<rect x="52" y="112" width="16" height="15" rx="3" fill="none" stroke="#e9b44c" stroke-width="4"/>' +
    /* átomo dourado no casaco, assinatura dele */
    '<g stroke="#e9b44c" stroke-width="1.6" fill="none" opacity=".9">' +
      '<ellipse cx="40" cy="133" rx="7" ry="2.8"/>' +
      '<ellipse cx="40" cy="133" rx="7" ry="2.8" transform="rotate(60 40 133)"/>' +
      '<ellipse cx="40" cy="133" rx="7" ry="2.8" transform="rotate(120 40 133)"/>' +
    '</g>' +
    '<circle cx="40" cy="133" r="1.8" fill="#e9b44c"/>' +
    /* braço esquerdo, descansando */
    '<path d="M36 90 Q24 104 22 118" fill="none" stroke="#b93327" stroke-width="15" stroke-linecap="round"/>' +
    '<circle cx="22" cy="121" r="8" fill="#ffffff" stroke="rgba(38,32,42,.25)"/>' +
    '<circle cx="21" cy="129" r="7" fill="#dfa06f" stroke="rgba(38,32,42,.3)"/>' +
    /* a barba longa dele, fazendo o papel da barba do Noel */
    '<path d="M34 42 Q27 72 36 92 Q42 104 49 98 Q54 110 60 102 Q66 110 71 98 Q78 104 84 92 Q93 72 86 42 Q76 57 60 57 Q44 57 33 42 Z" fill="#332016" stroke="#1d120b" stroke-width="2"/>' +
    '<path d="M43 74 Q45 88 50 95" fill="none" stroke="#5a3a26" stroke-width="2" stroke-linecap="round" opacity=".8"/>' +
    '<path d="M60 80 Q60 92 60 99" fill="none" stroke="#5a3a26" stroke-width="2" stroke-linecap="round" opacity=".8"/>' +
    '<path d="M77 74 Q75 88 70 95" fill="none" stroke="#5a3a26" stroke-width="2" stroke-linecap="round" opacity=".8"/>' +
    /* orelhas e rosto */
    '<circle cx="37" cy="50" r="5.5" fill="#dfa06f" stroke="rgba(38,32,42,.3)"/>' +
    '<circle cx="83" cy="50" r="5.5" fill="#dfa06f" stroke="rgba(38,32,42,.3)"/>' +
    '<ellipse cx="60" cy="47" rx="22" ry="23" fill="#dfa06f" stroke="rgba(38,32,42,.35)" stroke-width="1.6"/>' +
    /* cabelo escuro aparecendo sob o gorro, nas laterais */
    '<path d="M39 34 Q37 44 40 50 Q43 42 42 35 Z" fill="#2a1a12"/>' +
    '<path d="M81 34 Q83 44 80 50 Q77 42 78 35 Z" fill="#2a1a12"/>' +
    '<circle cx="45" cy="58" r="4.6" fill="#e4572e" opacity=".3"/>' +
    '<circle cx="75" cy="58" r="4.6" fill="#e4572e" opacity=".3"/>' +
    /* sobrancelhas grossas dele */
    '<path d="M41 35 Q48 32 55 35" fill="none" stroke="#2a1a12" stroke-width="3.6" stroke-linecap="round"/>' +
    '<path d="M65 35 Q72 32 79 35" fill="none" stroke="#2a1a12" stroke-width="3.6" stroke-linecap="round"/>' +
    /* olhos */
    '<circle cx="48" cy="46" r="2.7" fill="#211812"/>' +
    '<circle cx="72" cy="46" r="2.7" fill="#211812"/>' +
    '<circle cx="49" cy="45" r="0.9" fill="#ffffff"/>' +
    '<circle cx="73" cy="45" r="0.9" fill="#ffffff"/>' +
    /* óculos quadrados dele */
    '<rect x="38" y="37" width="20" height="18" rx="4" fill="rgba(255,255,255,.10)" stroke="#191920" stroke-width="3.6"/>' +
    '<rect x="62" y="37" width="20" height="18" rx="4" fill="rgba(255,255,255,.10)" stroke="#191920" stroke-width="3.6"/>' +
    '<path d="M58 43 Q60 41 62 43" fill="none" stroke="#191920" stroke-width="3.2" stroke-linecap="round"/>' +
    '<path d="M38 42 L34 40" stroke="#191920" stroke-width="3.2" stroke-linecap="round"/>' +
    '<path d="M82 42 L86 40" stroke="#191920" stroke-width="3.2" stroke-linecap="round"/>' +
    '<ellipse cx="60" cy="56" rx="4" ry="3.2" fill="#c97f4e"/>' +
    /* bigode dele e sorriso */
    '<ellipse cx="51" cy="63" rx="10" ry="5" fill="#332016" transform="rotate(14 51 63)"/>' +
    '<ellipse cx="69" cy="63" rx="10" ry="5" fill="#332016" transform="rotate(-14 69 63)"/>' +
    '<ellipse cx="60" cy="69" rx="7" ry="4.6" fill="#dfa06f"/>' +
    '<path d="M55 68 Q60 72 65 68" fill="none" stroke="#8a4b2a" stroke-width="2.2" stroke-linecap="round"/>' +
    /* gorro de Papai Noel */
    '<path d="M37 38 Q38 12 64 9 Q90 7 97 26 Q99 33 93 35 Q84 28 78 34 L42 42 Q36 43 37 38 Z" fill="#c23b2e" stroke="#26202a" stroke-width="2"/>' +
    '<circle cx="96" cy="37" r="7.5" fill="#ffffff" stroke="rgba(38,32,42,.25)"/>' +
    '<rect x="33" y="28" width="54" height="12" rx="6" fill="#ffffff" stroke="rgba(38,32,42,.25)" transform="rotate(-4 60 34)"/>' +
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
