// Jogos do Cacau — palavras cruzadas e caça-palavras, um por dia.
// Tudo roda no navegador: a edição do dia nasce de uma semente com a data
// (e o nível), então todo visitante joga o mesmo jogo e amanhã tem outro,
// sem servidor. A aba abre num painel: escolhe o jogo, depois o nível,
// e só então a partida aparece.
(function () {
  var BANCO = [
    ["ENTROPIA", "A desordem que nunca diminui (ΔS ≥ 0)"],
    ["FOTON", "Partícula de luz, sem massa e sem paciência"],
    ["QUANTICA", "A mecânica onde o gato está vivo e morto"],
    ["ORBITA", "O caminho de quem cai sem nunca chegar"],
    ["GRAVIDADE", "A força que curva o espaço e derruba a xícara"],
    ["ELETRON", "Negativo, leve e em volta do núcleo"],
    ["NEUTRINO", "Atravessa a Terra como se ela não estivesse lá"],
    ["RELATIVIDADE", "Einstein fez o tempo virar opinião local"],
    ["TELESCOPIO", "Janela para o passado do universo"],
    ["ECLIPSE", "Quando a Lua entra na frente do Sol"],
    ["COMETA", "Visitante gelado com cauda de luz"],
    ["GALAXIA", "Cidade de estrelas; moramos numa espiral"],
    ["UNIVERSO", "Tudo o que existe, e ainda expandindo"],
    ["ATOMO", "Quase tudo é espaço vazio, diz a física"],
    ["VETOR", "Tem módulo, direção e sentido"],
    ["PARABOLA", "A curva do chute perfeito"],
    ["VELOCIDADE", "Distância dividida pelo tempo"],
    ["LASER", "Luz alinhada, obediente e cortante"],
    ["KENOSIS", "Esvaziar-se pelo outro, na teologia"],
    ["FILOSOFIA", "Amor à sabedoria, desde os gregos"],
    ["ONTOLOGIA", "O estudo do ser enquanto ser"],
    ["METAFISICA", "Além da física, onde moram as perguntas grandes"],
    ["LOGICA", "A arte de não se contradizer"],
    ["ETICA", "O que devo fazer, e por quê"],
    ["BIBLIA", "Biblioteca de livros num livro só"],
    ["PROFETA", "Quem fala o que ninguém quer ouvir"],
    ["GRACA", "Favor que não se compra nem se merece"],
    ["ROMANCE", "História longa, com fôlego de maratona"],
    ["SUSPENSE", "O gênero que não deixa fechar o livro"],
    ["MISTERIO", "A pergunta que sustenta a história"],
    ["POESIA", "Palavra com o peso exato"],
    ["CONTO", "História curta, efeito longo"],
    ["KAFKA", "Acordou transformado num inseto"],
    ["ALGERNON", "O rato mais inteligente da literatura"],
    ["HAYMITCH", "Mentor bêbado do Distrito 12"],
    ["LIVRO", "Objeto que cabe um mundo"],
    ["CAFE", "Combustível oficial da madrugada"],
    ["BICICLETA", "Duas rodas e equilíbrio emprestado"],
    ["GUITARRA", "Seis cordas, infinitas desculpas"],
    ["PIPOCA", "Milho que explode de alegria"],
    ["SORVETE", "Felicidade com prazo de validade curto"],
    ["PRAIA", "Onde a areia encontra o mar"],
    ["CHAVE", "Abre portas e fecha conversas"],
    ["ESPELHO", "Mostra você, mas ao contrário"],
    ["JANELA", "Quadro que muda sozinho"],
    ["CADERNO", "Onde a ideia aprende a andar"],
    ["TECLADO", "Piano de quem escreve código"],
    ["MOCHILA", "Casa portátil nas costas"],
    ["FARMACIA", "Onde a dor vai pedir desconto"],
    ["PADARIA", "Perfume de pão quente às seis da manhã"],
    ["MERCADO", "Labirinto com lista de compras"],
    ["ESCOLA", "Onde o futuro senta na carteira"],
    ["RELOGIO", "O carrasco educado do dia"],
    ["OCULOS", "Duas janelas para enxergar melhor"],
    ["BANANA", "Fruta que já vem embalada"],
    ["LARANJA", "Vitamina C com casca laranja"],
    ["QUEIJO", "Leite que aprendeu a esperar"],
    ["ARROZ", "Companheiro fiel do feijão"],
    ["MANGA", "Fruta e parte da camisa"],
    ["CHUVA", "O céu devolvendo o que pegou emprestado"],
    ["VENTO", "Ar com pressa"],
    ["FLORESTA", "Cidade verde sem prefeito"],
    ["AREIA", "Pedra moída pelo tempo"],
    ["MARTE", "O planeta vermelho, vizinho cobiçado"],
    ["JUPITER", "O gigante que protege a Terra de cometas"],
    ["SATURNO", "O planeta dos anéis"],
    ["NETUNO", "O azul distante do sistema solar"],
    ["MERCURIO", "O mais rápido a dar a volta no Sol"],
    ["LUA", "Companheira de maré e de insônia"],
    ["ESTRELA", "Fornalha acesa a anos-luz daqui"],
    ["NEWTON", "Viu a maçã cair e entendeu o céu"],
    ["GALILEU", "Mesmo assim, ela se move"],
    ["ALGORITMO", "Receita que o computador segue sem reclamar"],
    ["INTERNET", "A rede que ligou o planeta"],
    ["DADOS", "Matéria-prima da era digital"],
    ["ANTENA", "Orelha de metal para ondas invisíveis"]
  ];

  // Dicas diretas do nível fácil das cruzadas: definição seca, sem desvio.
  // Só entram no fácil as palavras que têm dica aqui (e até 8 letras).
  var DICAS_DIRETAS = {
    ENTROPIA: "Medida da desordem de um sistema",
    FOTON: "Partícula elementar da luz",
    QUANTICA: "Ramo da física do mundo microscópico",
    ORBITA: "Trajetória curva de um corpo ao redor de outro",
    ELETRON: "Partícula subatômica de carga negativa",
    NEUTRINO: "Partícula subatômica quase sem massa",
    ECLIPSE: "Ocultação de um astro por outro",
    COMETA: "Corpo celeste gelado com cauda luminosa",
    GALAXIA: "Conjunto enorme de estrelas, gás e poeira",
    UNIVERSO: "Conjunto de tudo o que existe",
    ATOMO: "Menor unidade de um elemento químico",
    VETOR: "Grandeza com módulo, direção e sentido",
    PARABOLA: "Curva da trajetória de um projétil",
    LASER: "Feixe de luz concentrado e coerente",
    KENOSIS: "Esvaziamento de Cristo, na teologia",
    LOGICA: "Estudo do raciocínio válido",
    ETICA: "Estudo do bem e do dever moral",
    BIBLIA: "Conjunto dos livros sagrados do cristianismo",
    PROFETA: "Pessoa que anuncia uma mensagem divina",
    GRACA: "Favor divino que não se merece",
    ROMANCE: "Narrativa longa em prosa",
    SUSPENSE: "Gênero de tensão e mistério",
    MISTERIO: "Fato que ninguém consegue explicar",
    POESIA: "Texto em versos, com ritmo e imagem",
    CONTO: "Narrativa curta de ficção",
    KAFKA: "Escritor tcheco, autor de A Metamorfose",
    ALGERNON: "O rato do romance Flores para Algernon",
    HAYMITCH: "Mentor de Katniss em Jogos Vorazes",
    LIVRO: "Obra escrita, encadernada em páginas",
    CAFE: "Bebida feita de grãos torrados e moídos",
    GUITARRA: "Instrumento de seis cordas",
    PIPOCA: "Milho estourado pelo calor",
    SORVETE: "Sobremesa gelada e cremosa",
    PRAIA: "Faixa de areia junto ao mar",
    CHAVE: "Instrumento para abrir fechaduras",
    ESPELHO: "Superfície que reflete imagens",
    JANELA: "Abertura na parede para luz e ar",
    CADERNO: "Conjunto de folhas para escrever",
    TECLADO: "Conjunto de teclas do computador",
    MOCHILA: "Bolsa carregada nas costas",
    FARMACIA: "Loja que vende remédios",
    PADARIA: "Loja que vende pão e bolos",
    MERCADO: "Lugar de compra e venda de produtos",
    ESCOLA: "Instituição de ensino",
    RELOGIO: "Instrumento que mede as horas",
    OCULOS: "Armação com lentes para enxergar melhor",
    BANANA: "Fruta amarela e alongada",
    LARANJA: "Fruta cítrica, rica em vitamina C",
    QUEIJO: "Alimento feito de leite coalhado",
    ARROZ: "Cereal cozido, companheiro do feijão",
    MANGA: "Fruta tropical; também parte da camisa",
    CHUVA: "Água que cai das nuvens",
    VENTO: "Ar em movimento",
    FLORESTA: "Grande área coberta de árvores",
    AREIA: "Grãos finos de rocha moída",
    MARTE: "Quarto planeta do sistema solar",
    JUPITER: "Maior planeta do sistema solar",
    SATURNO: "Planeta conhecido pelos anéis",
    NETUNO: "Planeta mais distante do Sol",
    MERCURIO: "Planeta mais próximo do Sol",
    ESTRELA: "Astro que emite luz própria",
    NEWTON: "Físico inglês da gravitação universal",
    GALILEU: "Astrônomo italiano do telescópio",
    INTERNET: "Rede mundial de computadores",
    ANTENA: "Dispositivo que capta ondas de rádio"
  };

  // Níveis: o médio é o formato de sempre (mesma semente, mesmo jogo de
  // hoje); fácil e difícil mudam tamanho, quantidade e regras de verdade.
  var NIVEIS = {
    facil: { nome: "Fácil", semente: 101 },
    medio: { nome: "Médio", semente: 0 },
    dificil: { nome: "Difícil", semente: 202 }
  };

  function sementeHoje() {
    var d = new Date();
    return d.getFullYear() * 372 + (d.getMonth() + 1) * 31 + d.getDate();
  }
  function rng(seed) {
    var s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  }
  function embaralha(lista, rand) {
    var a = lista.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // ---------- palavras cruzadas ----------
  // Grade compacta: no celular, grade larga demais vira casa ilegível.
  // Tenta de novo (a semente continua, então segue determinístico por dia)
  // até fechar palavras suficientes dentro do teto do nível.
  var CRUZADAS_NIVEL = {
    facil:   { alvo: 7,  minimo: 7,  maxGrade: 10, rodadas: 60, pool: 40, tentativas: 400,
               aceita: function (p) { return p[0].length <= 8 && DICAS_DIRETAS[p[0]]; },
               dica: function (p) { return DICAS_DIRETAS[p[0]]; }, mostraTamanho: true },
    medio:   { alvo: 12, minimo: 11, maxGrade: 13, rodadas: 80, pool: 40, tentativas: 400,
               aceita: function () { return true; },
               dica: function (p) { return p[1]; }, mostraTamanho: true },
    dificil: { alvo: 15, minimo: 14, maxGrade: 15, rodadas: 120, pool: 60, tentativas: 700,
               aceita: function (p) { return p[0].length >= 5; },
               dica: function (p) { return p[1]; }, mostraTamanho: false }
  };

  function montaCruzadas(rand, cfg) {
    var melhor = null;
    for (var rodada = 0; rodada < cfg.rodadas; rodada++) {
      var jogo = montaUmaVez(rand, cfg);
      if (!melhor || jogo.palavras.length > melhor.palavras.length) melhor = jogo;
      if (jogo.palavras.length >= cfg.minimo) return jogo;
    }
    return melhor;
  }

  function montaUmaVez(rand, cfg) {
    var palavras = embaralha(BANCO.filter(cfg.aceita), rand).slice(0, cfg.pool);
    var grade = {}; // "x,y" -> letra
    var colocadas = [];
    function pode(palavra, x, y, dx, dy) {
      var cruzou = colocadas.length === 0;
      for (var i = 0; i < palavra.length; i++) {
        var cx = x + dx * i, cy = y + dy * i, k = cx + "," + cy;
        if (grade[k] && grade[k] !== palavra[i]) return false;
        if (grade[k] === palavra[i]) cruzou = true;
        // vizinhos perpendiculares livres (exceto onde cruza)
        var px = cx + dy, py = cy + dx, qx = cx - dy, qy = cy - dx;
        if (!grade[k]) {
          if (grade[px + "," + py] || grade[qx + "," + qy]) return false;
        }
      }
      var antes = (x - dx) + "," + (y - dy);
      var depois = (x + dx * palavra.length) + "," + (y + dy * palavra.length);
      if (grade[antes] || grade[depois]) return false;
      if (!cruzou) return false;
      var minX = Math.min(x, x + dx * (palavra.length - 1));
      var maxX = Math.max(x, x + dx * (palavra.length - 1));
      var minY = Math.min(y, y + dy * (palavra.length - 1));
      var maxY = Math.max(y, y + dy * (palavra.length - 1));
      colocadas.forEach(function (c) {
        minX = Math.min(minX, c.x, c.x + c.dx * (c.palavra.length - 1));
        maxX = Math.max(maxX, c.x, c.x + c.dx * (c.palavra.length - 1));
        minY = Math.min(minY, c.y, c.y + c.dy * (c.palavra.length - 1));
        maxY = Math.max(maxY, c.y, c.y + c.dy * (c.palavra.length - 1));
      });
      return (maxX - minX + 1 <= cfg.maxGrade) && (maxY - minY + 1 <= cfg.maxGrade);
    }
    function coloca(palavra, dica, x, y, dx, dy) {
      for (var i = 0; i < palavra.length; i++) grade[(x + dx * i) + "," + (y + dy * i)] = palavra[i];
      colocadas.push({ palavra: palavra, dica: dica, x: x, y: y, dx: dx, dy: dy });
    }
    var primeira = palavras.shift();
    coloca(primeira[0], cfg.dica(primeira), 0, 0, 1, 0);
    var tentativas = 0;
    while (palavras.length && colocadas.length < cfg.alvo && tentativas < cfg.tentativas) {
      tentativas++;
      var cand = palavras.shift();
      var feito = false;
      var bases = embaralha(colocadas, rand);
      for (var b = 0; b < bases.length && !feito; b++) {
        var base = bases[b];
        for (var i = 0; i < base.palavra.length && !feito; i++) {
          for (var j = 0; j < cand[0].length && !feito; j++) {
            if (base.palavra[i] !== cand[0][j]) continue;
            var dx = base.dy, dy = base.dx; // perpendicular
            var x = base.x + base.dx * i - dx * j;
            var y = base.y + base.dy * i - dy * j;
            if (pode(cand[0], x, y, dx, dy)) { coloca(cand[0], cfg.dica(cand), x, y, dx, dy); feito = true; }
          }
        }
      }
      if (!feito && tentativas < 200) palavras.push(cand);
    }
    // normaliza coordenadas
    var minX = 1e9, minY = 1e9, maxX = -1e9, maxY = -1e9;
    Object.keys(grade).forEach(function (k) {
      var p = k.split(",").map(Number);
      minX = Math.min(minX, p[0]); maxX = Math.max(maxX, p[0]);
      minY = Math.min(minY, p[1]); maxY = Math.max(maxY, p[1]);
    });
    var nova = {};
    Object.keys(grade).forEach(function (k) {
      var p = k.split(",").map(Number);
      nova[(p[0] - minX) + "," + (p[1] - minY)] = grade[k];
    });
    colocadas.forEach(function (c) { c.x -= minX; c.y -= minY; });
    // numeração
    var inicios = {};
    colocadas.forEach(function (c) { inicios[c.x + "," + c.y] = true; });
    var num = 0, numeros = {};
    for (var yy = 0; yy <= maxY - minY; yy++)
      for (var xx = 0; xx <= maxX - minX; xx++)
        if (inicios[xx + "," + yy]) numeros[xx + "," + yy] = ++num;
    colocadas.forEach(function (c) { c.numero = numeros[c.x + "," + c.y]; });
    return { grade: nova, largura: maxX - minX + 1, altura: maxY - minY + 1, palavras: colocadas, numeros: numeros };
  }

  function desenhaCruzadas(el, nivel) {
    var cfg = CRUZADAS_NIVEL[nivel];
    var rand = rng(sementeHoje() + NIVEIS[nivel].semente);
    var jogo = montaCruzadas(rand, cfg);
    var gradeHtml = '<div class="cruzadas-grade" style="--cols:' + jogo.largura +
      ';grid-template-columns:repeat(' + jogo.largura + ',minmax(0,1fr))">';
    for (var y = 0; y < jogo.altura; y++) {
      for (var x = 0; x < jogo.largura; x++) {
        var k = x + "," + y;
        if (jogo.grade[k]) {
          gradeHtml += '<label class="cruzadas-casa">' +
            (jogo.numeros[k] ? '<span class="cruzadas-num">' + jogo.numeros[k] + '</span>' : '') +
            '<input maxlength="1" data-k="' + k + '" autocomplete="off" aria-label="casa ' + k + '"></label>';
        } else {
          gradeHtml += '<span class="cruzadas-vazia"></span>';
        }
      }
    }
    gradeHtml += '</div>';
    var horiz = jogo.palavras.filter(function (p) { return p.dx === 1; }).sort(function (a, b) { return a.numero - b.numero; });
    var vert = jogo.palavras.filter(function (p) { return p.dy === 1; }).sort(function (a, b) { return a.numero - b.numero; });
    function lista(titulo, itens) {
      return '<h3>' + titulo + '</h3><ol class="cruzadas-dicas">' + itens.map(function (p) {
        return '<li><b>' + p.numero + '.</b> ' + p.dica +
          (cfg.mostraTamanho ? ' <small>(' + p.palavra.length + ')</small>' : '') + '</li>';
      }).join("") + '</ol>';
    }
    var dicasHtml = '<aside class="cruzadas-dicas-caixa">' +
      '<div>' + lista("Horizontais", horiz) + '</div>' +
      '<div>' + lista("Verticais", vert) + '</div></aside>';
    var acoesHtml = '<p class="jogos-acoes"><button type="button" class="jogos-btn cruzadas-conferir">Conferir</button> ' +
      '<button type="button" class="jogos-btn jogos-btn-claro cruzadas-revelar">Revelar respostas</button> ' +
      '<span class="jogos-status cruzadas-status" aria-live="polite"></span></p>';
    // grade à esquerda, dicas na lateral (no celular as dicas descem)
    el.innerHTML = '<div class="cruzadas-layout"><div class="cruzadas-principal">' +
      gradeHtml + acoesHtml + '</div>' + dicasHtml + '</div>';
    function casaVizinha(inp, dx, dy) {
      var p = inp.dataset.k.split(",").map(Number);
      return el.querySelector('input[data-k="' + (p[0] + dx) + "," + (p[1] + dy) + '"]');
    }
    // direção do avanço: segue a palavra da casa; em cruzamento, mantém a
    // última direção (clicar de novo na casa focada alterna).
    var direcao = { dx: 1, dy: 0 };
    var sentidos = {};
    jogo.palavras.forEach(function (p) {
      for (var i = 0; i < p.palavra.length; i++) {
        var k = (p.x + p.dx * i) + "," + (p.y + p.dy * i);
        sentidos[k] = sentidos[k] || {};
        sentidos[k][p.dx === 1 ? "h" : "v"] = true;
      }
    });
    function ajustaDirecao(inp) {
      var s = sentidos[inp.dataset.k] || {};
      if (s.h && !s.v) direcao = { dx: 1, dy: 0 };
      else if (s.v && !s.h) direcao = { dx: 0, dy: 1 };
    }
    el.querySelectorAll("input").forEach(function (inp) {
      inp.addEventListener("focus", function () { ajustaDirecao(inp); });
      var jaFocada = false;
      inp.addEventListener("pointerdown", function () {
        jaFocada = document.activeElement === inp;
      });
      inp.addEventListener("click", function () {
        var s = sentidos[inp.dataset.k] || {};
        if (jaFocada && s.h && s.v)
          direcao = direcao.dx === 1 ? { dx: 0, dy: 1 } : { dx: 1, dy: 0 };
        jaFocada = false;
      });
      inp.addEventListener("input", function () {
        inp.value = inp.value.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
          .toUpperCase().replace(/[^A-Z]/g, "").slice(-1);
        inp.classList.remove("errada", "certa");
        if (inp.value) {
          ajustaDirecao(inp);
          var prox = casaVizinha(inp, direcao.dx, direcao.dy) ||
            casaVizinha(inp, direcao.dy, direcao.dx);
          if (prox) prox.focus();
        }
      });
      inp.addEventListener("keydown", function (ev) {
        if (ev.key === "Backspace" && !inp.value) {
          var ant = casaVizinha(inp, -direcao.dx, -direcao.dy) ||
            casaVizinha(inp, -direcao.dy, -direcao.dx);
          if (ant) { ant.focus(); ant.value = ""; ev.preventDefault(); }
        }
      });
    });
    el.querySelector(".cruzadas-conferir").addEventListener("click", function () {
      var certas = 0, total = 0;
      el.querySelectorAll("input").forEach(function (inp) {
        total++;
        var ok = inp.value === jogo.grade[inp.dataset.k];
        inp.classList.toggle("certa", ok && !!inp.value);
        inp.classList.toggle("errada", !ok && !!inp.value);
        if (ok) certas++;
      });
      el.querySelector(".cruzadas-status").textContent =
        certas === total ? "Fechou a grade inteira. Amanhã tem outra." : certas + " de " + total + " letras certas.";
    });
    el.querySelector(".cruzadas-revelar").addEventListener("click", function () {
      el.querySelectorAll("input").forEach(function (inp) {
        inp.value = jogo.grade[inp.dataset.k];
        inp.classList.add("certa"); inp.classList.remove("errada");
      });
      el.querySelector(".cruzadas-status").textContent = "Respostas reveladas. Amanhã tem outra.";
    });
  }

  // ---------- caça-palavras ----------
  var CACA_NIVEL = {
    facil:   { tam: 9,  quantas: 5,  maxLetras: 7, tentativas: 400,
               dirs: [[1, 0], [0, 1]] },
    medio:   { tam: 12, quantas: 8,  maxLetras: 12, tentativas: 200,
               dirs: [[1, 0], [0, 1], [1, 1], [-1, 1]] },
    dificil: { tam: 14, quantas: 11, maxLetras: 14, tentativas: 900,
               dirs: [[1, 0], [0, 1], [1, 1], [-1, 1],
                      [-1, 0], [0, -1], [-1, -1], [1, -1]] }
  };

  function desenhaCaca(el, nivel) {
    var cfg = CACA_NIVEL[nivel];
    var rand = rng(sementeHoje() + 777 + NIVEIS[nivel].semente);
    var TAM = cfg.tam;
    var escolhidas = embaralha(BANCO, rand).filter(function (p) { return p[0].length <= cfg.maxLetras; }).slice(0, cfg.quantas);
    var dirs = cfg.dirs;
    var grade = [], postas = [];
    // remonta até caberem todas as palavras (a semente continua, então
    // segue determinístico por dia e nível)
    for (var rodada = 0; rodada < 40; rodada++) {
    grade = [];
    for (var i = 0; i < TAM; i++) { grade.push(new Array(TAM).fill("")); }
    postas = [];
    escolhidas.forEach(function (par) {
      var palavra = par[0];
      for (var t = 0; t < cfg.tentativas; t++) {
        var d = dirs[Math.floor(rand() * dirs.length)];
        var x = Math.floor(rand() * TAM), y = Math.floor(rand() * TAM);
        var fimX = x + d[0] * (palavra.length - 1), fimY = y + d[1] * (palavra.length - 1);
        if (fimX < 0 || fimX >= TAM || fimY < 0 || fimY >= TAM) continue;
        var ok = true;
        for (var j = 0; j < palavra.length; j++) {
          var atual = grade[y + d[1] * j][x + d[0] * j];
          if (atual && atual !== palavra[j]) { ok = false; break; }
        }
        if (!ok) continue;
        var casas = [];
        for (var j2 = 0; j2 < palavra.length; j2++) {
          grade[y + d[1] * j2][x + d[0] * j2] = palavra[j2];
          casas.push((x + d[0] * j2) + "," + (y + d[1] * j2));
        }
        postas.push({ palavra: palavra, casas: casas });
        break;
      }
    });
    if (postas.length === escolhidas.length) break;
    }
    var letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    var html = '<div class="caca-grade" style="--cols:' + TAM +
      ';grid-template-columns:repeat(' + TAM + ',minmax(0,1fr))">';
    for (var y = 0; y < TAM; y++)
      for (var x = 0; x < TAM; x++) {
        if (!grade[y][x]) grade[y][x] = letras[Math.floor(rand() * 26)];
        html += '<button type="button" class="caca-casa" data-k="' + x + "," + y + '">' + grade[y][x] + '</button>';
      }
    html += '</div><p class="caca-lista">' + postas.map(function (p) {
      return '<span class="caca-palavra" data-palavra="' + p.palavra + '">' + p.palavra + '</span>';
    }).join(" · ") + '</p>';
    html += '<p class="jogos-acoes"><span class="jogos-status caca-status" aria-live="polite">Deslize o dedo sobre as letras — ou clique na primeira e na última de cada palavra.</span></p>';
    el.innerHTML = html;
    var inicio = null, achadas = 0;
    function trecho(a, b) {
      var dx = Math.sign(b[0] - a[0]), dy = Math.sign(b[1] - a[1]);
      var passos = Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1]));
      if (!(passos > 0 && (a[0] === b[0] || a[1] === b[1] ||
          Math.abs(b[0] - a[0]) === Math.abs(b[1] - a[1])))) return null;
      var casas = [], palavra = "";
      for (var s = 0; s <= passos; s++) {
        var cx = a[0] + dx * s, cy = a[1] + dy * s;
        casas.push(cx + "," + cy);
        palavra += grade[cy][cx];
      }
      return { casas: casas, palavra: palavra };
    }
    function confere(a, b) {
      var t = trecho(a, b);
      if (!t) return;
      var reversa = t.palavra.split("").reverse().join("");
      var alvo = postas.find(function (p) {
        return (p.palavra === t.palavra || p.palavra === reversa) &&
          p.casas.slice().sort().join("|") === t.casas.slice().sort().join("|");
      });
      if (alvo && !alvo.achada) {
        alvo.achada = true; achadas++;
        t.casas.forEach(function (k) {
          el.querySelector('[data-k="' + k + '"]').classList.add("achada");
        });
        el.querySelector('[data-palavra="' + alvo.palavra + '"]').classList.add("riscada");
        el.querySelector(".caca-status").textContent =
          achadas === postas.length ? "Achou todas. Amanhã tem outro." : "Achou " + alvo.palavra + " — faltam " + (postas.length - achadas) + ".";
      }
    }
    // clique na primeira e na última letra (mouse)
    var suprimeClique = null; // casa final do arrasto: o clique que o navegador dispara ao soltar
    el.querySelectorAll(".caca-casa").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (suprimeClique === btn.dataset.k) { suprimeClique = null; return; }
        suprimeClique = null;
        if (!inicio) { inicio = btn; btn.classList.add("marcada"); return; }
        var a = inicio.dataset.k.split(",").map(Number);
        var b = btn.dataset.k.split(",").map(Number);
        inicio.classList.remove("marcada");
        inicio = null;
        confere(a, b);
      });
    });
    // deslizar o dedo (ou arrastar o mouse) sobre as letras
    var gradeEl = el.querySelector(".caca-grade");
    var arrasto = null;
    function casaNoPonto(ev) {
      var alvo = document.elementFromPoint(ev.clientX, ev.clientY);
      return alvo && alvo.classList && alvo.classList.contains("caca-casa") ? alvo : null;
    }
    function pintaArrasto() {
      el.querySelectorAll(".caca-casa.arrastando").forEach(function (c) {
        c.classList.remove("arrastando");
      });
      if (!arrasto) return;
      var t = trecho(arrasto.a, arrasto.b) ||
        { casas: [arrasto.a[0] + "," + arrasto.a[1]] };
      t.casas.forEach(function (k) {
        el.querySelector('[data-k="' + k + '"]').classList.add("arrastando");
      });
    }
    gradeEl.addEventListener("pointerdown", function (ev) {
      var casa = casaNoPonto(ev);
      if (!casa) return;
      if (inicio) { inicio.classList.remove("marcada"); inicio = null; }
      var k = casa.dataset.k.split(",").map(Number);
      arrasto = { a: k, b: k, moveu: false };
      try { gradeEl.setPointerCapture(ev.pointerId); } catch (e) { /* sem captura, segue */ }
      pintaArrasto();
    });
    // encaixa o dedo na direção reta mais próxima (horizontal, vertical ou diagonal)
    function encaixa(a, k) {
      var dx = k[0] - a[0], dy = k[1] - a[1];
      if (!dx && !dy) return k;
      var ang = Math.atan2(dy, dx);
      var setor = Math.round(ang / (Math.PI / 4));
      var ux = Math.round(Math.cos(setor * Math.PI / 4));
      var uy = Math.round(Math.sin(setor * Math.PI / 4));
      var passos = Math.max(Math.abs(dx), Math.abs(dy));
      var bx = a[0] + ux * passos, by = a[1] + uy * passos;
      bx = Math.max(0, Math.min(TAM - 1, bx));
      by = Math.max(0, Math.min(TAM - 1, by));
      // se bateu na borda, encurta mantendo a reta
      passos = Math.min(Math.abs(bx - a[0]) || passos, Math.abs(by - a[1]) || passos);
      if (ux && uy) passos = Math.min(Math.abs(bx - a[0]), Math.abs(by - a[1]));
      return [a[0] + ux * passos, a[1] + uy * passos];
    }
    gradeEl.addEventListener("pointermove", function (ev) {
      if (!arrasto) return;
      var casa = casaNoPonto(ev);
      if (!casa) return;
      var k = encaixa(arrasto.a, casa.dataset.k.split(",").map(Number));
      if (k[0] === arrasto.b[0] && k[1] === arrasto.b[1]) return;
      arrasto.b = k;
      if (k[0] !== arrasto.a[0] || k[1] !== arrasto.a[1]) arrasto.moveu = true;
      pintaArrasto();
    });
    function soltaArrasto() {
      if (!arrasto) return;
      var a = arrasto.a, b = arrasto.b, moveu = arrasto.moveu;
      arrasto = null;
      pintaArrasto();
      if (moveu) { suprimeClique = b[0] + "," + b[1]; confere(a, b); }
    }
    gradeEl.addEventListener("pointerup", soltaArrasto);
    gradeEl.addEventListener("pointercancel", soltaArrasto);
  }

  // ---------- painel: jogo -> nível -> partida ----------
  var JOGOS = {
    cruzadas: {
      nome: "Palavras Cruzadas",
      chamada: "A grade do dia, com física, literatura e teologia cruzando as letras.",
      desenha: desenhaCruzadas,
      niveis: {
        facil: "Grade pequena, 7 palavras curtas e dicas diretas, sem desvio.",
        medio: "O formato de sempre: umas 12 palavras e dicas com trocadilho.",
        dificil: "Grade grande, umas 15 palavras longas e dicas sem dizer o tamanho."
      }
    },
    caca: {
      nome: "Caça-Palavras",
      chamada: "Ache as palavras escondidas na grade de letras de hoje.",
      desenha: desenhaCaca,
      niveis: {
        facil: "Grade 9×9, 5 palavras, só na horizontal e na vertical.",
        medio: "Grade 12×12, 8 palavras, com diagonais no meio.",
        dificil: "Grade 14×14, 11 palavras, diagonais e de trás para frente."
      }
    }
  };

  var ICONES = {
    cruzadas: '<svg viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.4">' +
      '<rect x="4" y="4" width="12" height="12" rx="2"/><rect x="18" y="4" width="12" height="12" rx="2" fill="currentColor" stroke="none"/>' +
      '<rect x="32" y="4" width="12" height="12" rx="2"/><rect x="4" y="18" width="12" height="12" rx="2" fill="currentColor" stroke="none"/>' +
      '<rect x="18" y="18" width="12" height="12" rx="2"/><rect x="32" y="18" width="12" height="12" rx="2"/>' +
      '<rect x="4" y="32" width="12" height="12" rx="2"/><rect x="18" y="32" width="12" height="12" rx="2"/>' +
      '<rect x="32" y="32" width="12" height="12" rx="2" fill="currentColor" stroke="none"/></g></svg>',
    caca: '<svg viewBox="0 0 48 48" aria-hidden="true"><g font-family="Nunito, sans-serif" font-weight="900" font-size="13" fill="currentColor">' +
      '<text x="5" y="15">C</text><text x="19" y="15">A</text><text x="33" y="15">C</text>' +
      '<text x="5" y="30" opacity=".35">A</text><text x="19" y="30">U</text><text x="33" y="30" opacity=".35">L</text>' +
      '<text x="5" y="45" opacity=".35">F</text><text x="19" y="45" opacity=".35">I</text><text x="33" y="45" opacity=".35">S</text></g>' +
      '<line x1="3" y1="10" x2="45" y2="10" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" opacity=".55"/></svg>'
  };

  var app = document.getElementById("jogos-app");
  if (!app) return;
  var partidas = {}; // "jogo-nivel" -> elemento, para não perder o progresso ao voltar

  function focaTitulo() {
    var t = app.querySelector(".jogos-painel-titulo");
    if (t) t.focus({ preventScroll: true });
  }

  function mostraPainel() {
    var html = '<p class="jogos-painel-titulo" tabindex="-1">Qual jogo você quer jogar hoje?</p>' +
      '<div class="jogos-cartoes">';
    Object.keys(JOGOS).forEach(function (chave) {
      var j = JOGOS[chave];
      html += '<button type="button" class="jogos-cartao jogos-cartao-' + chave + '" data-jogo="' + chave + '">' +
        '<span class="jogos-cartao-icone">' + ICONES[chave] + '</span>' +
        '<span class="jogos-cartao-nome">' + j.nome + '</span>' +
        '<span class="jogos-cartao-chamada">' + j.chamada + '</span>' +
        '<span class="jogos-cartao-acao">Escolher o nível →</span></button>';
    });
    html += '</div><p class="jogos-painel-nota">Um jogo por dia, o mesmo para todo mundo — ' +
      'o nível muda o tamanho do desafio, não a edição.</p>';
    app.innerHTML = html;
    app.querySelectorAll("[data-jogo]").forEach(function (btn) {
      btn.addEventListener("click", function () { mostraNiveis(btn.dataset.jogo); });
    });
  }

  function mostraNiveis(chave) {
    var j = JOGOS[chave];
    var html = '<p class="jogos-voltar-linha"><button type="button" class="jogos-voltar" data-voltar>← Trocar de jogo</button></p>' +
      '<p class="jogos-painel-titulo" tabindex="-1">' + j.nome + ' — escolha o nível</p>' +
      '<div class="jogos-niveis">';
    Object.keys(NIVEIS).forEach(function (nivel) {
      html += '<button type="button" class="jogos-nivel jogos-nivel-' + nivel + '" data-nivel="' + nivel + '">' +
        '<span class="jogos-nivel-nome">' + NIVEIS[nivel].nome + '</span>' +
        '<span class="jogos-nivel-desc">' + j.niveis[nivel] + '</span>' +
        '<span class="jogos-nivel-seta" aria-hidden="true">→</span></button>';
    });
    html += '</div>';
    app.innerHTML = html;
    focaTitulo();
    app.querySelector("[data-voltar]").addEventListener("click", mostraPainel);
    app.querySelectorAll("[data-nivel]").forEach(function (btn) {
      btn.addEventListener("click", function () { mostraPartida(chave, btn.dataset.nivel); });
    });
  }

  function mostraPartida(chave, nivel) {
    var j = JOGOS[chave];
    app.innerHTML =
      '<div class="jogos-partida-topo">' +
        '<button type="button" class="jogos-voltar" data-voltar>← Painel de jogos</button>' +
        '<p class="jogos-painel-titulo jogos-partida-titulo" tabindex="-1">' + j.nome + ' de hoje ' +
          '<span class="jogos-selo jogos-selo-' + nivel + '">' + NIVEIS[nivel].nome + '</span></p>' +
      '</div><div class="jogos-partida"></div>';
    focaTitulo();
    app.querySelector("[data-voltar]").addEventListener("click", mostraPainel);
    var id = chave + "-" + nivel;
    if (!partidas[id]) {
      partidas[id] = document.createElement("div");
      j.desenha(partidas[id], nivel);
    }
    app.querySelector(".jogos-partida").appendChild(partidas[id]);
  }

  mostraPainel();
})();
