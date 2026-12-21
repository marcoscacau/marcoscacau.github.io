// Jogos do Cacau — cruzadas, caça-palavras, sudoku, forca, memória e termo.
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

  function desenhaCruzadas(el, nivel, chave) {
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
          var todas = Array.prototype.every.call(el.querySelectorAll("input"), function (casa) {
            return casa.value === jogo.grade[casa.dataset.k];
          });
          if (todas && !el.dataset.revelado) {
            completou(chave, el, el.querySelector(".cruzadas-status"),
              "Fechou a grade inteira. Amanhã tem outra.");
          }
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
      if (certas === total) {
        completou(chave, el, el.querySelector(".cruzadas-status"),
          "Fechou a grade inteira. Amanhã tem outra.");
      } else {
        el.querySelector(".cruzadas-status").textContent =
          certas + " de " + total + " letras certas.";
      }
    });
    el.querySelector(".cruzadas-revelar").addEventListener("click", function () {
      el.dataset.revelado = "1";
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

  function desenhaCaca(el, nivel, chave) {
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
        if (achadas === postas.length) {
          completou(chave, el, el.querySelector(".caca-status"),
            "Achou todas. Amanhã tem outro.");
        } else {
          el.querySelector(".caca-status").textContent =
            "Achou " + alvo.palavra + " — faltam " + (postas.length - achadas) + ".";
        }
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

  // ---------- conclusão de partida ----------
  // Ao completar, o status muda e — só na semana do Natal — o módulo
  // natal-jogos.js (carregado apenas com NATAL = True no gerador) mostra
  // a mensagem natalina sorteada. Sem ele, fica só o status de sempre.
  function completou(chave, el, statusEl, texto) {
    if (statusEl) statusEl.textContent = texto;
    if (el.dataset.completou) return;
    el.dataset.completou = "1";
    if (window.JOGOS_NATAL && window.JOGOS_NATAL.mostrar) {
      window.JOGOS_NATAL.mostrar(chave, el);
    }
  }

  // ---------- sudoku ----------
  var SUDOKU_NIVEL = {
    facil:   { dados: 42, mostraErros: true },
    medio:   { dados: 32, mostraErros: false },
    dificil: { dados: 24, mostraErros: false }
  };

  function contaSolucoes(grade, limite) {
    var g = grade.slice();
    var linhas = new Array(9).fill(0), colunas = new Array(9).fill(0),
        blocos = new Array(9).fill(0), vazias = [];
    for (var i = 0; i < 81; i++) {
      var r = Math.floor(i / 9), c = i % 9, b = Math.floor(r / 3) * 3 + Math.floor(c / 3);
      if (g[i]) {
        var bit = 1 << g[i];
        linhas[r] |= bit; colunas[c] |= bit; blocos[b] |= bit;
      } else vazias.push(i);
    }
    var total = 0;
    function resolve(restam) {
      if (total >= limite) return;
      if (!restam) { total++; return; }
      // casa vazia com menos candidatos (MRV)
      var melhor = -1, melhorMascara = 0, melhorQtd = 10;
      for (var k = 0; k < vazias.length; k++) {
        var i = vazias[k];
        if (g[i]) continue;
        var r = Math.floor(i / 9), c = i % 9,
            b = Math.floor(r / 3) * 3 + Math.floor(c / 3);
        var mascara = ~(linhas[r] | colunas[c] | blocos[b]) & 0x3FE;
        var qtd = 0, m = mascara;
        while (m) { qtd += m & 1; m >>= 1; }
        if (!qtd) return;
        if (qtd < melhorQtd) { melhor = i; melhorMascara = mascara; melhorQtd = qtd; }
        if (qtd === 1) break;
      }
      var r2 = Math.floor(melhor / 9), c2 = melhor % 9,
          b2 = Math.floor(r2 / 3) * 3 + Math.floor(c2 / 3);
      for (var d = 1; d <= 9; d++) {
        var bit2 = 1 << d;
        if (!(melhorMascara & bit2)) continue;
        g[melhor] = d;
        linhas[r2] |= bit2; colunas[c2] |= bit2; blocos[b2] |= bit2;
        resolve(restam - 1);
        g[melhor] = 0;
        linhas[r2] &= ~bit2; colunas[c2] &= ~bit2; blocos[b2] &= ~bit2;
        if (total >= limite) return;
      }
    }
    resolve(vazias.length);
    return total;
  }

  function geraSudoku(rand, alvoDados) {
    // grade completa pelo padrão clássico, embaralhando dígitos, faixas,
    // linhas, pilhas e colunas — sempre válida, sempre diferente por dia
    function ordemGrupos() {
      var grupos = embaralha([0, 1, 2], rand), ordem = [];
      grupos.forEach(function (gr) {
        embaralha([0, 1, 2], rand).forEach(function (dentro) {
          ordem.push(gr * 3 + dentro);
        });
      });
      return ordem;
    }
    var linhas = ordemGrupos(), colunas = ordemGrupos();
    var digitos = embaralha([1, 2, 3, 4, 5, 6, 7, 8, 9], rand);
    var transpor = rand() < 0.5;
    var solucao = new Array(81);
    for (var r = 0; r < 9; r++) {
      for (var c = 0; c < 9; c++) {
        var base = (linhas[r] * 3 + Math.floor(linhas[r] / 3) + colunas[c]) % 9;
        solucao[transpor ? c * 9 + r : r * 9 + c] = digitos[base];
      }
    }
    // cava buracos mantendo a solução única
    var puzzle = solucao.slice();
    var casas = embaralha(solucao.map(function (_, i) { return i; }), rand);
    var dados = 81;
    for (var i = 0; i < casas.length && dados > alvoDados; i++) {
      var pos = casas[i], guardado = puzzle[pos];
      puzzle[pos] = 0;
      if (contaSolucoes(puzzle, 2) !== 1) puzzle[pos] = guardado;
      else dados--;
    }
    return { puzzle: puzzle, solucao: solucao, dados: dados };
  }

  function desenhaSudoku(el, nivel, chave) {
    var cfg = SUDOKU_NIVEL[nivel];
    var rand = rng(sementeHoje() + 909 + NIVEIS[nivel].semente);
    var jogo = geraSudoku(rand, cfg.dados);
    var valores = jogo.puzzle.slice();
    var selecionada = -1;
    var html = '<div class="sudoku-grade" role="grid" aria-label="Grade de sudoku" tabindex="0">';
    for (var i = 0; i < 81; i++) {
      var r = Math.floor(i / 9), c = i % 9;
      var classes = "sudoku-casa" + (jogo.puzzle[i] ? " dada" : "") +
        (c % 3 === 2 && c < 8 ? " borda-dir" : "") +
        (r % 3 === 2 && r < 8 ? " borda-baixo" : "");
      html += '<button type="button" class="' + classes + '" data-i="' + i +
        '" aria-label="linha ' + (r + 1) + ', coluna ' + (c + 1) + '">' +
        (jogo.puzzle[i] || "") + '</button>';
    }
    html += '</div><div class="sudoku-teclado" aria-label="Teclado de números">';
    for (var d = 1; d <= 9; d++)
      html += '<button type="button" class="sudoku-num" data-num="' + d + '">' + d + '</button>';
    html += '<button type="button" class="sudoku-num sudoku-apagar" data-num="0" aria-label="Apagar">⌫</button></div>';
    html += '<p class="jogos-acoes"><button type="button" class="jogos-btn sudoku-conferir">Conferir</button> ' +
      '<button type="button" class="jogos-btn jogos-btn-claro sudoku-limpar">Limpar minhas respostas</button> ' +
      '<span class="jogos-status sudoku-status" aria-live="polite">' +
      jogo.dados + ' números dados. Toque numa casa e depois no número.</span></p>';
    el.innerHTML = html;
    var gradeEl = el.querySelector(".sudoku-grade");
    var statusEl = el.querySelector(".sudoku-status");
    var casasEl = Array.prototype.slice.call(el.querySelectorAll(".sudoku-casa"));

    function pinta() {
      var sr = Math.floor(selecionada / 9), sc = selecionada % 9;
      var valorSel = selecionada >= 0 ? valores[selecionada] : 0;
      casasEl.forEach(function (casa, i) {
        var r = Math.floor(i / 9), c = i % 9;
        var mesmaZona = selecionada >= 0 &&
          (r === sr || c === sc ||
           (Math.floor(r / 3) === Math.floor(sr / 3) &&
            Math.floor(c / 3) === Math.floor(sc / 3)));
        casa.classList.toggle("zona", mesmaZona && i !== selecionada);
        casa.classList.toggle("selecionada", i === selecionada);
        casa.classList.toggle("mesmo-numero",
          !!valorSel && valores[i] === valorSel && i !== selecionada);
        casa.textContent = valores[i] || "";
        if (cfg.mostraErros && !jogo.puzzle[i])
          casa.classList.toggle("errada", !!valores[i] && valores[i] !== jogo.solucao[i]);
      });
      // apaga do teclado os números já completos (9 vezes na grade)
      el.querySelectorAll(".sudoku-num[data-num]").forEach(function (btn) {
        var n = Number(btn.dataset.num);
        if (!n) return;
        var quantos = valores.filter(function (v) { return v === n; }).length;
        btn.classList.toggle("completo", quantos >= 9);
      });
    }
    function terminou() {
      return valores.every(function (v, i) { return v === jogo.solucao[i]; });
    }
    function poeNumero(n) {
      if (selecionada < 0 || jogo.puzzle[selecionada]) return;
      valores[selecionada] = n;
      casasEl[selecionada].classList.remove("errada", "certa");
      pinta();
      if (terminou()) {
        completou(chave, el, statusEl, "Sudoku fechado, casa por casa. Amanhã tem outro.");
      } else if (!valores.includes(0)) {
        statusEl.textContent = "Grade cheia, mas algum número não fecha. Confira.";
      }
    }
    casasEl.forEach(function (casa) {
      casa.addEventListener("click", function () {
        selecionada = Number(casa.dataset.i);
        pinta();
      });
    });
    el.querySelectorAll(".sudoku-num").forEach(function (btn) {
      btn.addEventListener("click", function () { poeNumero(Number(btn.dataset.num)); });
    });
    gradeEl.addEventListener("keydown", function (ev) {
      if (selecionada < 0) selecionada = 0;
      var r = Math.floor(selecionada / 9), c = selecionada % 9;
      if (/^[1-9]$/.test(ev.key)) { poeNumero(Number(ev.key)); ev.preventDefault(); }
      else if (ev.key === "Backspace" || ev.key === "Delete" || ev.key === "0") {
        poeNumero(0); ev.preventDefault();
      }
      else if (ev.key === "ArrowRight") { selecionada = r * 9 + Math.min(8, c + 1); pinta(); ev.preventDefault(); }
      else if (ev.key === "ArrowLeft") { selecionada = r * 9 + Math.max(0, c - 1); pinta(); ev.preventDefault(); }
      else if (ev.key === "ArrowDown") { selecionada = Math.min(8, r + 1) * 9 + c; pinta(); ev.preventDefault(); }
      else if (ev.key === "ArrowUp") { selecionada = Math.max(0, r - 1) * 9 + c; pinta(); ev.preventDefault(); }
    });
    el.querySelector(".sudoku-conferir").addEventListener("click", function () {
      var certas = 0, preenchidas = 0;
      valores.forEach(function (v, i) {
        if (jogo.puzzle[i] || !v) return;
        preenchidas++;
        var ok = v === jogo.solucao[i];
        casasEl[i].classList.toggle("certa", ok);
        casasEl[i].classList.toggle("errada", !ok);
        if (ok) certas++;
      });
      if (terminou()) {
        completou(chave, el, statusEl, "Sudoku fechado, casa por casa. Amanhã tem outro.");
      } else {
        statusEl.textContent = certas + " de " + preenchidas + " respostas suas estão certas.";
      }
    });
    el.querySelector(".sudoku-limpar").addEventListener("click", function () {
      valores = jogo.puzzle.slice();
      casasEl.forEach(function (casa) { casa.classList.remove("errada", "certa"); });
      statusEl.textContent = "Respostas limpas. Os números dados continuam aí.";
      pinta();
    });
    pinta();
  }

  // ---------- forca ----------
  var FORCA_NIVEL = {
    facil:   { maxErros: 8, dica: true,
               aceita: function (p) { return p[0].length <= 6; } },
    medio:   { maxErros: 7, dica: false,
               aceita: function (p) { return p[0].length >= 7 && p[0].length <= 9; } },
    dificil: { maxErros: 6, dica: false,
               aceita: function (p) { return p[0].length >= 9; } }
  };

  var FORCA_EXTRA = [
    ["CONSTELACAO", "Desenho que ligamos entre as estrelas"],
    ["ASTRONOMIA", "A ciência mais antiga do céu"],
    ["COSMOLOGIA", "O estudo da origem e do destino do universo"],
    ["TERMODINAMICA", "Calor, trabalho e entropia na mesma equação"],
    ["CRISTIANISMO", "A fé que nasceu numa manjedoura"],
    ["RESSURREICAO", "O túmulo vazio do domingo de manhã"],
    ["BIBLIOTECA", "Cidade de livros, com ruas de estantes"],
    ["LITERATURA", "A arte de dizer o mundo em palavras"],
    ["PERSONAGEM", "Quem vive dentro da história"],
    ["NARRATIVA", "O fio que costura os fatos"],
    ["EXISTENCIA", "O fato bruto de estar aqui"],
    ["CONSCIENCIA", "A voz interior que observa tudo"],
    ["IMAGINACAO", "A oficina onde nascem os mundos"],
    ["CRIATIVIDADE", "Combinar o velho até virar novo"],
    ["CONHECIMENTO", "O que fica depois que a informação passa"],
    ["SABEDORIA", "Conhecimento com cicatriz e calma"],
    ["ETERNIDADE", "Tempo sem relógio"],
    ["GRAVITACAO", "A queda de tudo em direção a tudo"],
    ["ACELERACAO", "Velocidade ganhando velocidade"],
    ["TEMPERATURA", "O termômetro da agitação das moléculas"],
    ["ELETROMAGNETISMO", "Luz, ímã e corrente na mesma teoria"],
    ["MICROSCOPIO", "Janela para o mundo invisível"],
    ["EXPERIMENTO", "Pergunta feita à natureza, com método"],
    ["HIPOTESE", "Palpite educado esperando prova"]
  ];

  function desenhaForca(el, nivel, chave) {
    var cfg = FORCA_NIVEL[nivel];
    var rand = rng(sementeHoje() + 313 + NIVEIS[nivel].semente);
    var pool = BANCO.concat(FORCA_EXTRA).filter(cfg.aceita);
    var escolhida = pool[Math.floor(rand() * pool.length)];
    var palavra = escolhida[0];
    var usadas, erros, acabou;
    // boneco em SVG: forca sempre visível, corpo aparece a cada erro
    var partes = [
      '<circle cx="150" cy="62" r="17"/>',                       // cabeça
      '<line x1="150" y1="79" x2="150" y2="122"/>',              // tronco
      '<line x1="150" y1="90" x2="128" y2="108"/>',              // braço esquerdo
      '<line x1="150" y1="90" x2="172" y2="108"/>',              // braço direito
      '<line x1="150" y1="122" x2="132" y2="148"/>',             // perna esquerda
      '<line x1="150" y1="122" x2="168" y2="148"/>',             // perna direita
      '<path d="M143 60 h.1 M157 60 h.1" stroke-width="4"/>',    // olhos
      '<path d="M143 71 Q150 66 157 71" fill="none"/>'           // boca
    ];
    el.innerHTML =
      '<div class="forca-palco">' +
        '<svg class="forca-desenho" viewBox="0 0 200 165" aria-hidden="true">' +
          '<g fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round">' +
            '<line x1="30" y1="158" x2="110" y2="158"/>' +
            '<line x1="55" y1="158" x2="55" y2="18"/>' +
            '<line x1="55" y1="18" x2="150" y2="18"/>' +
            '<line x1="55" y1="42" x2="82" y2="18"/>' +
            '<line x1="150" y1="18" x2="150" y2="45"/>' +
          '</g><g class="forca-corpo" fill="none" stroke="currentColor" ' +
            'stroke-width="4" stroke-linecap="round"></g>' +
        '</svg>' +
        '<div class="forca-lado">' +
          '<p class="forca-palavra" aria-live="polite"></p>' +
          (cfg.dica ? '<p class="forca-dica">Dica: ' + escolhida[1] + '</p>' : '') +
          '<p class="jogos-status forca-status" aria-live="polite"></p>' +
        '</div>' +
      '</div>' +
      '<div class="forca-teclado" tabindex="0" aria-label="Teclado de letras">' +
        "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map(function (letra) {
          return '<button type="button" class="forca-letra" data-letra="' + letra + '">' + letra + '</button>';
        }).join("") +
      '</div>' +
      '<p class="jogos-acoes"><button type="button" class="jogos-btn jogos-btn-claro forca-recomecar">Recomeçar a palavra de hoje</button></p>';
    var palavraEl = el.querySelector(".forca-palavra");
    var statusEl = el.querySelector(".forca-status");
    var corpoEl = el.querySelector(".forca-corpo");
    function pinta() {
      palavraEl.innerHTML = palavra.split("").map(function (letra) {
        var mostra = usadas[letra] || acabou;
        return '<span class="forca-casa' + (mostra ? "" : " oculta") + '">' +
          (mostra ? letra : "&nbsp;") + '</span>';
      }).join("");
      var visiveis = Math.round(erros / cfg.maxErros * partes.length);
      corpoEl.innerHTML = partes.slice(0, visiveis).join("");
      el.querySelectorAll(".forca-letra").forEach(function (btn) {
        var letra = btn.dataset.letra;
        btn.disabled = !!usadas[letra] || acabou;
        btn.classList.toggle("certa", !!usadas[letra] && palavra.indexOf(letra) >= 0);
        btn.classList.toggle("errada", !!usadas[letra] && palavra.indexOf(letra) < 0);
      });
    }
    function tenta(letra) {
      if (acabou || usadas[letra]) return;
      usadas[letra] = true;
      if (palavra.indexOf(letra) < 0) erros++;
      var venceu = palavra.split("").every(function (l) { return usadas[l]; });
      if (venceu) {
        acabou = true;
        pinta();
        completou(chave, el, statusEl,
          "Salvou o boneco: a palavra era " + palavra + ". Amanhã tem outra.");
        return;
      }
      if (erros >= cfg.maxErros) {
        acabou = true;
        pinta();
        statusEl.textContent = "A forca venceu desta vez. A palavra era " + palavra + ".";
        return;
      }
      statusEl.textContent = palavra.indexOf(letra) >= 0
        ? "Tem " + letra + ". Erros: " + erros + " de " + cfg.maxErros + "."
        : "Não tem " + letra + ". Erros: " + erros + " de " + cfg.maxErros + ".";
      pinta();
    }
    function recomeca() {
      usadas = {}; erros = 0; acabou = false;
      delete el.dataset.completou;
      statusEl.textContent = "Palavra de " + palavra.length + " letras. Você pode errar " +
        cfg.maxErros + " vezes.";
      pinta();
    }
    el.querySelectorAll(".forca-letra").forEach(function (btn) {
      btn.addEventListener("click", function () { tenta(btn.dataset.letra); });
    });
    el.querySelector(".forca-teclado").addEventListener("keydown", function (ev) {
      var letra = ev.key.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
      if (/^[A-Z]$/.test(letra)) tenta(letra);
    });
    el.querySelector(".forca-recomecar").addEventListener("click", recomeca);
    recomeca();
  }

  // ---------- jogo da memória ----------
  var SIMBOLOS_MEMORIA = [
    ["estrela", '<polygon points="24,4 29,18 44,18 32,27 36,42 24,33 12,42 16,27 4,18 19,18"/>'],
    ["lua", '<path d="M34 5 A19 19 0 1 0 34 43 A15 15 0 1 1 34 5 Z"/>'],
    ["sol", '<circle cx="24" cy="24" r="9"/><g stroke="currentColor" stroke-width="3.4" stroke-linecap="round"><line x1="24" y1="3" x2="24" y2="9"/><line x1="24" y1="39" x2="24" y2="45"/><line x1="3" y1="24" x2="9" y2="24"/><line x1="39" y1="24" x2="45" y2="24"/><line x1="9" y1="9" x2="13" y2="13"/><line x1="35" y1="35" x2="39" y2="39"/><line x1="39" y1="9" x2="35" y2="13"/><line x1="13" y1="35" x2="9" y2="39"/></g>'],
    ["atomo", '<circle cx="24" cy="24" r="4"/><g fill="none" stroke="currentColor" stroke-width="2.6"><ellipse cx="24" cy="24" rx="20" ry="8"/><ellipse cx="24" cy="24" rx="20" ry="8" transform="rotate(60 24 24)"/><ellipse cx="24" cy="24" rx="20" ry="8" transform="rotate(120 24 24)"/></g>'],
    ["livro", '<path d="M10 6 h24 a4 4 0 0 1 4 4 v32 h-24 a4 4 0 0 1 -4 -4 Z"/><path d="M10 38 a4 4 0 0 1 4 -4 h24" fill="none" stroke="#fff" stroke-width="3"/>'],
    ["cafe", '<path d="M8 14 h26 v12 a10 10 0 0 1 -10 10 h-6 a10 10 0 0 1 -10 -10 Z"/><path d="M34 17 h3 a6 6 0 0 1 0 12 h-4" fill="none" stroke="currentColor" stroke-width="3.4"/><path d="M16 4 q2 3 0 6 M25 4 q2 3 0 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>'],
    ["planeta", '<circle cx="24" cy="24" r="12"/><ellipse cx="24" cy="27" rx="21" ry="6" fill="none" stroke="currentColor" stroke-width="3.2" transform="rotate(-14 24 27)"/>'],
    ["cometa", '<circle cx="33" cy="15" r="8"/><g stroke="currentColor" stroke-width="3.2" stroke-linecap="round"><line x1="27" y1="21" x2="7" y2="41"/><line x1="31" y1="24" x2="16" y2="43"/><line x1="24" y1="17" x2="5" y2="30"/></g>'],
    ["chave", '<circle cx="15" cy="33" r="9" fill="none" stroke="currentColor" stroke-width="4.4"/><line x1="21" y1="27" x2="41" y2="7" stroke="currentColor" stroke-width="4.4" stroke-linecap="round"/><line x1="34" y1="14" x2="40" y2="20" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>'],
    ["oculos", '<g fill="none" stroke="currentColor" stroke-width="3.6"><rect x="3" y="16" width="18" height="15" rx="5"/><rect x="27" y="16" width="18" height="15" rx="5"/><path d="M21 21 q3 -3 6 0"/></g>'],
    ["foguete", '<path d="M24 3 q11 9 11 24 l-7 8 h-8 l-7 -8 q0 -15 11 -24 Z"/><circle cx="24" cy="19" r="4.6" fill="#fff"/><path d="M17 35 q-6 3 -7 10 q5 -1 8 -4 M31 35 q6 3 7 10 q-5 -1 -8 -4" />'],
    ["peixe", '<path d="M4 24 q12 -13 26 -13 q9 0 14 13 q-5 13 -14 13 q-14 0 -26 -13 Z"/><circle cx="14" cy="21" r="2.6" fill="#fff"/><path d="M34 24 l10 -8 v16 Z"/>']
  ];
  var MEMORIA_NIVEL = {
    facil:   { pares: 6,  colunas: 4 },
    medio:   { pares: 8,  colunas: 4 },
    dificil: { pares: 12, colunas: 6 }
  };

  function desenhaMemoria(el, nivel, chave) {
    var cfg = MEMORIA_NIVEL[nivel];
    var rand = rng(sementeHoje() + 515 + NIVEIS[nivel].semente);
    var escolhidos = embaralha(SIMBOLOS_MEMORIA, rand).slice(0, cfg.pares);
    var cartas = embaralha(escolhidos.concat(escolhidos), rand);
    var abertas, achados, jogadas, travado;
    el.innerHTML =
      '<div class="memoria-grade" style="--cols:' + cfg.colunas +
        ';grid-template-columns:repeat(' + cfg.colunas + ',minmax(0,1fr))">' +
        cartas.map(function (carta, i) {
          return '<button type="button" class="memoria-carta" data-i="' + i +
            '" data-simbolo="' + carta[0] + '" aria-label="carta ' + (i + 1) + '">' +
            '<span class="memoria-verso" aria-hidden="true">?</span>' +
            '<span class="memoria-frente" aria-hidden="true">' +
              '<svg viewBox="0 0 48 48">' + carta[1] + '</svg></span></button>';
        }).join("") +
      '</div>' +
      '<p class="jogos-acoes"><button type="button" class="jogos-btn jogos-btn-claro memoria-recomecar">Virar tudo de novo</button> ' +
      '<span class="jogos-status memoria-status" aria-live="polite"></span></p>';
    var statusEl = el.querySelector(".memoria-status");
    function status() {
      statusEl.textContent = achados + " de " + cfg.pares + " pares · " + jogadas +
        (jogadas === 1 ? " jogada." : " jogadas.");
    }
    function recomeca() {
      abertas = []; achados = 0; jogadas = 0; travado = false;
      delete el.dataset.completou;
      el.querySelectorAll(".memoria-carta").forEach(function (carta) {
        carta.classList.remove("virada", "achada");
        carta.disabled = false;
      });
      status();
    }
    el.querySelectorAll(".memoria-carta").forEach(function (carta) {
      carta.addEventListener("click", function () {
        if (travado || carta.classList.contains("virada")) return;
        carta.classList.add("virada");
        abertas.push(carta);
        if (abertas.length < 2) return;
        jogadas++;
        var a = abertas[0], b = abertas[1];
        abertas = [];
        if (a.dataset.simbolo === b.dataset.simbolo) {
          a.classList.add("achada"); b.classList.add("achada");
          a.disabled = true; b.disabled = true;
          achados++;
          if (achados === cfg.pares) {
            completou(chave, el, statusEl,
              "Todos os pares achados em " + jogadas + " jogadas. Amanhã embaralha de novo.");
            return;
          }
        } else {
          travado = true;
          setTimeout(function () {
            a.classList.remove("virada"); b.classList.remove("virada");
            travado = false;
          }, 750);
        }
        status();
      });
    });
    el.querySelector(".memoria-recomecar").addEventListener("click", recomeca);
    recomeca();
  }

  // ---------- termo (palavra de 5 letras) ----------
  var PALAVRAS_TERMO = BANCO.filter(function (p) { return p[0].length === 5; })
    .map(function (p) { return p[0]; })
    .concat(["COSMO", "ASTRO", "NUVEM", "SONHO", "TEMPO", "MUNDO", "VERSO",
             "PROSA", "RITMO", "TEXTO", "AUTOR", "GENIO", "IDEIA", "MENTE",
             "CORPO", "TERRA", "SOLAR", "LUNAR", "VAZIO", "NOITE", "BRISA",
             "CAMPO", "FONTE", "PEDRA", "FOLHA", "GRAMA", "SERRA", "PORTO",
             "BARCO", "TREVO", "CLARO", "FORTE", "SUAVE", "BREVE", "LENTO"]);
  var TERMO_NIVEL = {
    facil:   { tentativas: 7, dica: true },
    medio:   { tentativas: 6, dica: false },
    dificil: { tentativas: 5, dica: false }
  };

  function desenhaTermo(el, nivel, chave) {
    var cfg = TERMO_NIVEL[nivel];
    var rand = rng(sementeHoje() + 424 + NIVEIS[nivel].semente);
    var palavra = PALAVRAS_TERMO[Math.floor(rand() * PALAVRAS_TERMO.length)];
    var linha, coluna, atual, acabou;
    var html = '<div class="termo-grade" tabindex="0" aria-label="Grade do termo">';
    for (var l = 0; l < cfg.tentativas; l++) {
      html += '<div class="termo-linha">';
      for (var c = 0; c < 5; c++)
        html += '<span class="termo-casa" data-l="' + l + '" data-c="' + c + '"></span>';
      html += '</div>';
    }
    html += '</div>';
    if (cfg.dica)
      html += '<p class="termo-dica">Dica: a palavra começa com <b>' + palavra[0] + '</b>.</p>';
    html += '<div class="termo-teclado">' +
      ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"].map(function (fileira, i) {
        return '<div class="termo-fileira">' +
          (i === 2 ? '<button type="button" class="termo-tecla termo-larga" data-tecla="ENTER">Enter</button>' : '') +
          fileira.split("").map(function (letra) {
            return '<button type="button" class="termo-tecla" data-tecla="' + letra + '">' + letra + '</button>';
          }).join("") +
          (i === 2 ? '<button type="button" class="termo-tecla termo-larga" data-tecla="APAGAR" aria-label="Apagar">⌫</button>' : '') +
        '</div>';
      }).join("") + '</div>';
    html += '<p class="jogos-acoes"><button type="button" class="jogos-btn jogos-btn-claro termo-recomecar">Recomeçar a palavra de hoje</button> ' +
      '<span class="jogos-status termo-status" aria-live="polite"></span></p>';
    el.innerHTML = html;
    var statusEl = el.querySelector(".termo-status");
    function casa(l, c) {
      return el.querySelector('.termo-casa[data-l="' + l + '"][data-c="' + c + '"]');
    }
    function pintaAtual() {
      for (var c = 0; c < 5; c++) {
        var elCasa = casa(linha, c);
        elCasa.textContent = atual[c] || "";
        elCasa.classList.toggle("cheia", !!atual[c]);
      }
    }
    function avalia(chute) {
      // verde primeiro; amarelo só até acabar a contagem da letra
      var resultado = new Array(5).fill("cinza");
      var restantes = {};
      for (var i = 0; i < 5; i++) {
        if (chute[i] === palavra[i]) resultado[i] = "verde";
        else restantes[palavra[i]] = (restantes[palavra[i]] || 0) + 1;
      }
      for (var j = 0; j < 5; j++) {
        if (resultado[j] === "verde") continue;
        if (restantes[chute[j]] > 0) { resultado[j] = "amarelo"; restantes[chute[j]]--; }
      }
      return resultado;
    }
    function envia() {
      if (acabou || atual.length < 5) {
        if (!acabou) statusEl.textContent = "Faltam letras: a palavra tem 5.";
        return;
      }
      var chute = atual.join("");
      var resultado = avalia(chute);
      var forca = { cinza: 1, amarelo: 2, verde: 3 };
      resultado.forEach(function (cor, c) {
        casa(linha, c).classList.add(cor);
        var tecla = el.querySelector('[data-tecla="' + chute[c] + '"]');
        var atualCor = ["verde", "amarelo", "cinza"].find(function (k) {
          return tecla.classList.contains(k);
        });
        if (!atualCor || forca[cor] > forca[atualCor]) {
          tecla.classList.remove("verde", "amarelo", "cinza");
          tecla.classList.add(cor);
        }
      });
      if (chute === palavra) {
        acabou = true;
        completou(chave, el, statusEl,
          "Acertou " + palavra + " em " + (linha + 1) +
          (linha === 0 ? " tentativa" : " tentativas") + ". Amanhã tem outra palavra.");
        return;
      }
      linha++; atual = [];
      if (linha >= cfg.tentativas) {
        acabou = true;
        statusEl.textContent = "Acabaram as tentativas. A palavra era " + palavra + ".";
      } else {
        statusEl.textContent = "Restam " + (cfg.tentativas - linha) + " tentativas.";
      }
    }
    function tecla(t) {
      if (acabou) return;
      if (t === "ENTER") envia();
      else if (t === "APAGAR") { atual.pop(); pintaAtual(); }
      else if (atual.length < 5) { atual.push(t); pintaAtual(); }
    }
    function recomeca() {
      linha = 0; coluna = 0; atual = []; acabou = false;
      delete el.dataset.completou;
      el.querySelectorAll(".termo-casa").forEach(function (c) {
        c.textContent = ""; c.className = "termo-casa";
        c.dataset.l = c.getAttribute("data-l"); c.dataset.c = c.getAttribute("data-c");
      });
      el.querySelectorAll(".termo-tecla").forEach(function (t) {
        t.classList.remove("verde", "amarelo", "cinza");
      });
      statusEl.textContent = "Adivinhe a palavra de 5 letras em " + cfg.tentativas + " tentativas.";
    }
    el.querySelectorAll(".termo-tecla").forEach(function (btn) {
      btn.addEventListener("click", function () { tecla(btn.dataset.tecla); });
    });
    el.querySelector(".termo-grade").addEventListener("keydown", function (ev) {
      var letra = ev.key.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
      if (ev.key === "Enter") { tecla("ENTER"); ev.preventDefault(); }
      else if (ev.key === "Backspace") { tecla("APAGAR"); ev.preventDefault(); }
      else if (/^[A-Z]$/.test(letra)) tecla(letra);
    });
    el.querySelector(".termo-recomecar").addEventListener("click", recomeca);
    recomeca();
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
    },
    sudoku: {
      nome: "Sudoku",
      chamada: "Nove por nove, sem repetir número em linha, coluna ou bloco.",
      desenha: desenhaSudoku,
      niveis: {
        facil: "Muitos números dados e erro apontado na hora, em vermelho.",
        medio: "Menos números dados; o erro só aparece quando você conferir.",
        dificil: "Poucos números dados. Lógica pura, sem chute que se sustente."
      }
    },
    forca: {
      nome: "Forca",
      chamada: "Adivinhe a palavra do dia letra por letra, sem enforcar o boneco.",
      desenha: desenhaForca,
      niveis: {
        facil: "Palavra curta, com dica, e 8 erros permitidos.",
        medio: "Palavra média, sem dica, e 7 erros permitidos.",
        dificil: "Palavra longa, sem dica, e só 6 erros permitidos."
      }
    },
    memoria: {
      nome: "Jogo da Memória",
      chamada: "Vire as cartas e ache os pares: estrela, lua, átomo, livro…",
      desenha: desenhaMemoria,
      niveis: {
        facil: "6 pares para aquecer a cabeça.",
        medio: "8 pares, o clássico.",
        dificil: "12 pares: a grade inteira de símbolos."
      }
    },
    termo: {
      nome: "Termo",
      chamada: "Adivinhe a palavra de 5 letras do dia, com verde e amarelo de pista.",
      desenha: desenhaTermo,
      niveis: {
        facil: "7 tentativas e a primeira letra de dica.",
        medio: "6 tentativas, sem dica.",
        dificil: "Só 5 tentativas. Direto ao ponto."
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
      '<line x1="3" y1="10" x2="45" y2="10" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" opacity=".55"/></svg>',
    sudoku: '<svg viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.4">' +
      '<rect x="5" y="5" width="38" height="38" rx="3"/><line x1="17.7" y1="5" x2="17.7" y2="43"/>' +
      '<line x1="30.3" y1="5" x2="30.3" y2="43"/><line x1="5" y1="17.7" x2="43" y2="17.7"/>' +
      '<line x1="5" y1="30.3" x2="43" y2="30.3"/></g>' +
      '<g font-family="Nunito, sans-serif" font-weight="900" font-size="10" fill="currentColor">' +
      '<text x="8" y="15">7</text><text x="33" y="28">3</text><text x="20" y="40">9</text></g></svg>',
    forca: '<svg viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">' +
      '<line x1="6" y1="44" x2="30" y2="44"/><line x1="14" y1="44" x2="14" y2="5"/>' +
      '<line x1="14" y1="5" x2="34" y2="5"/><line x1="34" y1="5" x2="34" y2="12"/>' +
      '<circle cx="34" cy="18" r="6"/><line x1="34" y1="24" x2="34" y2="36"/>' +
      '<line x1="34" y1="28" x2="27" y2="33"/><line x1="34" y1="28" x2="41" y2="33"/>' +
      '<line x1="34" y1="36" x2="28" y2="44"/><line x1="34" y1="36" x2="40" y2="44"/></g></svg>',
    memoria: '<svg viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.6">' +
      '<rect x="4" y="9" width="17" height="24" rx="3" transform="rotate(-7 12 21)"/>' +
      '<rect x="27" y="15" width="17" height="24" rx="3" transform="rotate(7 35 27)"/></g>' +
      '<polygon points="35,21 37.5,27 43,27 38.8,30.5 40.3,36 35,32.6 29.7,36 31.2,30.5 27,27 32.5,27" fill="currentColor"/>' +
      '<text x="8" y="28" font-family="Nunito, sans-serif" font-weight="900" font-size="14" fill="currentColor">?</text></svg>',
    termo: '<svg viewBox="0 0 48 48" aria-hidden="true"><g font-family="Nunito, sans-serif" font-weight="900" font-size="12">' +
      '<rect x="3" y="8" width="13" height="13" rx="3" fill="currentColor"/>' +
      '<rect x="18" y="8" width="13" height="13" rx="3" fill="currentColor" opacity=".45"/>' +
      '<rect x="33" y="8" width="13" height="13" rx="3" fill="none" stroke="currentColor" stroke-width="2.2"/>' +
      '<rect x="3" y="25" width="13" height="13" rx="3" fill="none" stroke="currentColor" stroke-width="2.2"/>' +
      '<rect x="18" y="25" width="13" height="13" rx="3" fill="currentColor"/>' +
      '<rect x="33" y="25" width="13" height="13" rx="3" fill="currentColor" opacity=".45"/>' +
      '<text x="6.5" y="18.5" fill="#fff">T</text><text x="21.5" y="35.5" fill="#fff">E</text></g></svg>'
  };

  if (typeof location !== "undefined" && /[?&]teste/.test(location.search)) {
    window.CacauJogosTeste = {
      rng: rng, embaralha: embaralha, geraSudoku: geraSudoku,
      contaSolucoes: contaSolucoes, SUDOKU_NIVEL: SUDOKU_NIVEL,
      FORCA_NIVEL: FORCA_NIVEL, MEMORIA_NIVEL: MEMORIA_NIVEL,
      TERMO_NIVEL: TERMO_NIVEL, PALAVRAS_TERMO: PALAVRAS_TERMO,
      SIMBOLOS_MEMORIA: SIMBOLOS_MEMORIA, BANCO: BANCO, FORCA_EXTRA: FORCA_EXTRA
    };
  }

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
    html += '</div><p class="jogos-painel-nota">Uma edição por dia de cada jogo, a mesma para ' +
      'todo mundo — o nível muda o tamanho do desafio, não a edição.</p>';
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
      j.desenha(partidas[id], nivel, chave);
    }
    app.querySelector(".jogos-partida").appendChild(partidas[id]);
  }

  mostraPainel();
})();
