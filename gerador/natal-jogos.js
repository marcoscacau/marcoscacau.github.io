/* Mensagens de Natal dos jogos (temporário — semana do Natal de 2026).
   Ao completar qualquer jogo, aparece UMA mensagem; o banco de ~20 por
   jogo serve para rotacionar entre vitórias: a ordem é embaralhada numa
   "sacola" guardada no navegador (localStorage), então a pessoa só vê
   repetida depois de passar por todas — e nunca a mesma duas vezes
   seguidas. Carregado só com NATAL = True no gerador/site.py; desligar
   o Natal desliga as mensagens junto (fica só o status de conclusão).
   Remover junto com o natal-jogos.css. */
(function () {
  "use strict";

  var MENSAGENS = {
    cruzadas: [
      ["Grade fechada, céu aberto", "Você cruzou cada palavra no lugar certo. Que neste Natal a sua vida também encontre os cruzamentos certos: fé com razão, descanso com esperança. Feliz Natal!"],
      ["ΔS ≥ 0, mas hoje não", "A entropia do universo segue aumentando, mas você acabou de pôr ordem numa grade inteira. Que o seu Natal seja assim: um pequeno bolsão de ordem e paz no meio da correria."],
      ["Palavra por palavra", "Nenhuma letra entrou por acaso — cada uma sustentou a outra. Que o seu Natal seja sustentado assim, por gente que cruza o caminho na hora certa. Feliz Natal!"],
      ["O Verbo se fez carne", "No começo era a Palavra, e a Palavra se fez gente. Você completou as palavras da grade; que a Palavra maior complete os seus dias neste Natal."],
      ["Horizontais e verticais", "A vida também se lê em duas direções: o que fazemos e o que recebemos. Que neste Natal as duas se cruzem em gratidão. Feliz Natal!"],
      ["Sem letra sobrando", "Tudo encaixou. Que no seu Natal também não sobre nada: nem mágoa guardada, nem abraço adiado."],
      ["Estrela-guia", "Os magos seguiram uma estrela e acharam o caminho. Você seguiu as dicas e achou todas as palavras. Que a sua estrela continue apontando para casa. Feliz Natal!"],
      ["Kenosis em grade pequena", "Esvaziar-se pelo outro é o movimento do Natal. Que você tenha espaço — na agenda e no coração — para quem precisa de um lugar."],
      ["Física do presépio", "Um Deus infinito cabendo numa manjedoura é a física mais improvável da história. Que esse paradoxo aqueça o seu Natal."],
      ["Última letra", "A última letra é sempre a mais gostosa de colocar. Que o seu ano termine assim: com a sensação boa de coisa completa. Feliz Natal!"],
      ["Cruzamento perfeito", "Quando duas palavras se cruzam na letra certa, a grade inteira respira. Que os seus encontros de fim de ano sejam desses."],
      ["Dica nenhuma sobrou", "Você leu todas as dicas e respondeu a todas. Que neste Natal você também escute as dicas baixinhas: descansar, perdoar, agradecer."],
      ["Noite silenciosa", "Noite feliz, noite de paz — e uma grade resolvida em silêncio. Que a sua noite de Natal tenha essa mesma quietude boa."],
      ["Órbita estável", "Palavras em órbita umas das outras, sem colidir. Que a sua família orbite junta neste Natal, cada um no seu ritmo, todos no mesmo centro."],
      ["Livro aberto", "Quem resolve cruzadas sabe: toda história se monta por partes. Que o próximo capítulo da sua seja dos bons. Feliz Natal!"],
      ["Graça de graça", "Favor que não se compra nem se merece — essa é a definição que cabe em qualquer grade. Receba o Natal como presente, não como tarefa."],
      ["Luz nas casas vazias", "Grade completa é casa acesa por dentro. Que nenhuma casa da sua rua — nem do seu coração — fique escura neste Natal."],
      ["Tempo de Advento", "Esperar também é um jogo de paciência: dica por dica, letra por letra. A espera acabou; é Natal. Aproveite."],
      ["Semana de Natal", "Você jogou, pensou, completou. Agora feche a grade, abra a porta e vá abraçar quem você ama. Feliz Natal!"],
      ["Amém e aleluia", "Grade fechada com louvor. Que o seu Natal tenha música, mesa farta e a certeza de que o melhor ainda vem."],
      ["Fóton de boas notícias", "A luz viaja rápido, mas a boa notícia do Natal viaja há dois mil anos sem perder força. Que ela chegue à sua casa hoje."]
    ],
    caca: [
      ["Achou todas", "Palavra por palavra, você desenterrou tudo o que estava escondido. Que neste Natal você também encontre o que anda procurando há tempos. Feliz Natal!"],
      ["Tesouro escondido", "O Reino é como um tesouro escondido no campo — quem acha, vende tudo com alegria. Você achou as palavras; que ache também o tesouro."],
      ["Olhos de ver", "As palavras estavam lá o tempo todo, esperando um olhar atento. Que o seu Natal te ensine a ver o que sempre esteve perto."],
      ["Estrela no meio das letras", "No meio de tanta letra embaralhada, você achou ordem. No meio de tanta correria, que você ache a estrela. Feliz Natal!"],
      ["Caça encerrada, festa aberta", "Última palavra riscada da lista. Agora a lista que importa é outra: quem você vai abraçar neste Natal?"],
      ["Diagonal também vale", "A vida raramente anda em linha reta — às vezes a palavra está na diagonal. Que os seus desvios de fim de ano levem a lugares bons."],
      ["De trás para frente", "Até palavra invertida você achou. Que neste Natal até o que parecia ao contrário faça sentido."],
      ["Fóton no palheiro", "Procurar palavra em grade de letras é quase procurar fóton no escuro — mas você achou todos. Que a luz do Natal te encontre também."],
      ["Mapa do tesouro", "Cada palavra achada era um X no mapa. Que o seu mapa de dezembro termine em mesa posta e gente querida. Feliz Natal!"],
      ["Silêncio e atenção", "Caça-palavras pede olho quieto. Que o seu Natal tenha esse silêncio bom entre uma festa e outra."],
      ["Nenhuma escapou", "Lista completa, grade limpa. Que no seu Natal não escape nenhum abraço, nenhuma ligação, nenhum perdão."],
      ["Palavra encontrada", "No princípio era a Palavra — e ela não estava escondida, estava se revelando. Que você a encontre neste Natal."],
      ["Gravidade do olhar", "Seu olho foi atraído para as letras certas, como massa atrai massa. Que o seu coração seja atraído para o que importa. Feliz Natal!"],
      ["Noite de caça, noite de paz", "Você caçou palavras; a paz, felizmente, não precisa ser caçada — ela vem de presente. Receba."],
      ["Grade de estrelas", "Cada palavra achada acendeu um pedaço da grade. Que o seu céu de dezembro acenda inteiro."],
      ["Quem procura, acha", "Está escrito: quem procura, acha. Você procurou e achou. Que continue procurando as coisas certas no ano que vem."],
      ["Descanso do caçador", "Caçada terminada. Guarde os olhos, descanse a cabeça e aproveite o Natal com quem você ama."],
      ["Letras em festa", "As letras se alinharam para você. Que as pessoas também se alinhem ao redor da sua mesa neste Natal."],
      ["Pequenas vitórias", "Uma palavra de cada vez, até completar. O ano também se vence assim. Feliz Natal e bom descanso!"],
      ["Anjos anunciaram", "A primeira notícia do Natal foi um anúncio no meio da noite. Que boas notícias te encontrem neste fim de ano."],
      ["Missão cumprida", "Grade dominada. Agora a missão é outra: rabanada, conversa boa e zero pressa. Feliz Natal!"]
    ],
    sudoku: [
      ["Nove por nove, tudo no lugar", "Cada número no seu lugar, sem repetir, sem faltar. Que o seu Natal tenha essa mesma harmonia: cada pessoa no seu lugar à mesa. Feliz Natal!"],
      ["Ordem no caos", "O universo tende à desordem, mas você acabou de organizar 81 casas. Que a sua casa também encontre ordem e paz neste Natal."],
      ["Solução única", "Este sudoku tinha uma única solução — e você achou. Que você encontre também a solução única dos seus problemas, com calma e lógica."],
      ["Sem chute", "Sudoku bom não se resolve no chute, mas na paciência. Que o seu fim de ano seja assim: passo firme, sem desespero. Feliz Natal!"],
      ["Linha, coluna e bloco", "Três regras simples e um mundo de combinações. A vida boa também é assim: poucas regras, bem vividas. Feliz Natal!"],
      ["O último número", "Colocar o último número do sudoku é uma das pequenas alegrias da vida. Que o seu ano termine com essa sensação de completo."],
      ["Estrela de Belém em grade", "Nove blocos, como nove céus. Que a estrela que guiou os magos guie também os seus próximos passos."],
      ["Paciência de monge", "Você teve paciência de quem espera o Advento inteiro. Agora é Natal: descanse, você merece."],
      ["Entropia domada", "Por alguns minutos, a entropia perdeu. Que neste Natal você também dome a bagunça — ou pelo menos ria dela. Feliz Natal!"],
      ["Número por número", "Ninguém resolve sudoku de uma vez; é casa por casa. O ano que vem também. Um passo de cada vez, com fé."],
      ["Harmonia dos nove", "De 1 a 9, todos presentes, nenhum repetido. Que na sua festa também estejam todos: sem faltar ninguém que importa."],
      ["Lógica e graça", "Sudoku é lógica; Natal é graça. Que você tenha as duas: cabeça fria para os problemas e coração quente para as pessoas."],
      ["Grade iluminada", "Cada casa preenchida é uma janelinha acesa. Que a sua casa seja a mais acesa da rua neste Natal — por dentro."],
      ["Sem erro no final", "Você conferiu, corrigiu, completou. Que o seu ano feche assim: sem pendência pesando na consciência. Feliz Natal!"],
      ["Órbita dos números", "Os números giram pela grade sem colidir, como planetas bem-comportados. Que a sua família orbite em paz neste Natal."],
      ["Presente bem embrulhado", "Sudoku completo é presente que a gente se dá. Que você também receba presentes — e, melhor, presenças."],
      ["Silêncio concentrado", "Há um silêncio bom em quem resolve sudoku. Que o seu Natal tenha esse silêncio entre as risadas."],
      ["Do fácil ao difícil", "Você encarou o desafio e venceu. Que os desafios do ano que vem venham um de cada vez — e você vença todos. Feliz Natal!"],
      ["Manjedoura organizada", "Até no presépio cada um tinha seu lugar: pastores, magos, animais. Que você encontre o seu lugar neste Natal."],
      ["Fim de jogo, começo de festa", "Grade completa, mente descansada. Agora é hora da festa de verdade. Feliz Natal!"],
      ["Nove vidas, um Natal", "Você usou bem cada casa. Que use bem cada dia que resta do ano — e comece o próximo com o coração leve."]
    ],
    forca: [
      ["Boneco salvo", "Você salvou o boneco letra por letra. Que neste Natal você também seja salvo das pressas, das dívidas e das preocupações. Feliz Natal!"],
      ["Por um fio", "Foi por pouco ou foi tranquilo? Tanto faz: a palavra apareceu inteira. Que as respostas que você espera também apareçam."],
      ["Letra por letra", "A palavra se revelou devagar, como o Natal se aproxima: dia após dia, vela após vela. A espera valeu a pena."],
      ["Graça no cadafalso", "Na forca, a gente torce por uma letra salvadora. No Natal, a salvação chegou sem a gente merecer. Receba essa graça."],
      ["Palavra revelada", "O que estava oculto se mostrou. Que neste Natal se revele para você o que andava escondido: um caminho, uma resposta, uma paz."],
      ["Sem enforcar ninguém", "Ninguém se machucou, a palavra foi achada e o boneco agradece. Que o seu Natal seja leve assim. Feliz Natal!"],
      ["Chute certeiro", "Cada letra foi uma aposta — e você apostou bem. Que as suas apostas do ano que vem também deem certo."],
      ["Vogais da vida", "Quem joga forca sabe: comece pelas vogais. Na vida, comece pelo essencial. Que o seu Natal tenha o essencial de sobra."],
      ["Estrela no lugar da corda", "Troque a forca por uma estrela no topo da árvore: é esse o espírito. Feliz Natal, campeão da palavra!"],
      ["Última letra, primeiro abraço", "A palavra fechou; agora abra os braços. Natal é tempo de abraço demorado."],
      ["Física da corda", "Tensão, gravidade, pêndulo — a forca é um laboratório. Mas hoje a física descansa: é Natal, e o boneco está livre."],
      ["Misericórdia", "Você errou algumas letras e mesmo assim venceu. Que neste Natal você receba a mesma misericórdia que o jogo te deu."],
      ["Palavra de honra", "Palavra descoberta é palavra cumprida. Que as suas promessas de fim de ano sejam cumpridas com alegria. Feliz Natal!"],
      ["Noite feliz, boneco feliz", "Noite feliz, noite de paz — até para o boneco da forca. Que a sua noite seja ainda melhor."],
      ["Do erro ao acerto", "Cada erro desenhou um pedaço do boneco, mas o acerto final apagou o medo. Que o seu ano termine em acerto."],
      ["Alfabeto inteiro", "Você passeou pelo alfabeto todo até achar a palavra. Que o ano que vem te traga todas as letras boas: amor, fé, paz."],
      ["Salvo pela palavra", "No jogo, a palavra salva o boneco. Fora dele, a Palavra salva a gente. Feliz Natal!"],
      ["Cabeça no lugar", "Cabeça, tronco e membros — tudo no lugar e o boneco inteiro. Que você termine o ano inteiro também, corpo e alma."],
      ["Festa em vez de forca", "O cadafalso virou palco de festa. Que na sua casa também só haja festa neste Natal."],
      ["Adivinhou!", "Intuição, lógica e um pouco de sorte — receita de quem vence a forca e de quem vive bem. Feliz Natal!"],
      ["Recomeço garantido", "Amanhã tem palavra nova; no ano que vem, vida nova. Que o seu recomeço seja abençoado."]
    ],
    memoria: [
      ["Todos os pares achados", "Cada carta encontrou seu par. Que neste Natal ninguém fique sem par: sem abraço, sem companhia, sem lugar à mesa. Feliz Natal!"],
      ["Memória boa", "Você lembrou onde estava cada símbolo. Que a sua memória guarde só o que presta deste ano — e esqueça o resto com carinho."],
      ["Estrela com estrela", "Par a par, a grade se acendeu. Que o seu Natal acenda assim, encontro por encontro."],
      ["Lua e sol em paz", "Até a lua e o sol acharam seus pares aqui. Que os opostos da sua vida também façam as pazes neste Natal."],
      ["Átomo a átomo", "Você combinou átomos, livros e planetas. Que o universo conspire a seu favor no ano que vem. Feliz Natal!"],
      ["Virar a carta", "Cada carta virada foi uma surpresa. Que o seu Natal seja cheio de surpresas boas atrás de cada porta."],
      ["Par perfeito", "Memória é o jogo de quem presta atenção. Que você preste atenção em quem ama neste Natal — é o melhor presente."],
      ["Grade completa", "Nenhuma carta ficou sozinha. Que nenhuma pessoa da sua vida fique sozinha neste Natal."],
      ["Lembrar é viver", "Lembrar onde estava a carta é metade do jogo; lembrar de quem importa é metade da vida. Feliz Natal!"],
      ["Símbolos em festa", "Estrela, lua, peixe, foguete — todos em pares, todos em festa. Que a sua casa entre no clima."],
      ["Paciência recompensada", "Você errou, virou de novo, lembrou. A paciência venceu. Que ela te acompanhe no ano que vem."],
      ["Presépio de cartas", "Cada par achado é uma pecinha do presépio no lugar. Que o seu Natal monte a cena completa: família, fé e festa."],
      ["Mente afiada", "Memória afiada, coração leve. Que você descanse a mente e aproveite o Natal sem pensar em nada."],
      ["Dois a dois", "De dois em dois, como os animais da arca e os discípulos em missão. Que você nunca caminhe sozinho. Feliz Natal!"],
      ["Último par", "O último par é sempre o mais satisfatório. Que o seu ano feche com essa satisfação."],
      ["Cartas na mesa", "Você pôs todas as cartas na mesa — e venceu. Que neste Natal haja verdade e transparência em todas as conversas."],
      ["Brilho de estrela", "A estrela achou sua gêmea. Que você também encontre quem brilha junto com você. Feliz Natal!"],
      ["Jogo limpo", "Sem trapaça, só memória. Que o seu ano que vem seja limpo assim: jogo justo, consciência tranquila."],
      ["Foguete para o ano novo", "Par do foguete achado: contagem regressiva para um ano novo abençoado. Feliz Natal e feliz ano novo!"],
      ["Café em par", "Até o café achou seu par. Que não falte café — nem companhia para tomá-lo — neste Natal."],
      ["Memória de Natal", "Que esta vitória vire uma boa lembrança de dezembro. Feliz Natal, e que venham muitas outras."]
    ],
    termo: [
      ["Palavra certa", "Cinco letras, uma palavra, vitória sua. Que neste Natal você encontre também a palavra certa para quem você ama. Feliz Natal!"],
      ["Verde de esperança", "A grade ficou verde — cor da esperança. Que ela não falte na sua casa neste Natal."],
      ["No alvo", "Você mirou, ajustou, acertou. Que os seus planos do ano que vem também acertem o alvo."],
      ["A Palavra de cinco letras", "A palavra do dia você achou. A Palavra eterna, que se fez carne no Natal, também quer ser achada por você."],
      ["Amarelo de alerta, verde de festa", "Você leu os sinais e corrigiu a rota. Que o seu fim de ano seja só sinal verde. Feliz Natal!"],
      ["Última tentativa?", "Se foi no limite, melhor ainda: vitória com emoção tem gosto de Natal em família. Aproveite!"],
      ["Letras em ordem", "Cada letra no seu lugar, como cada estrela no céu de Belém. Que a sua vida encontre essa ordem."],
      ["Vocabulário afiado", "Quem acerta o termo tem a língua afiada e a mente rápida. Que as suas palavras neste Natal sejam só de bênção."],
      ["Cinco letras de graça", "G-R-A-Ç-A: cinco letras que resumem o Natal. Receba essa graça hoje."],
      ["Chute inteligente", "Termo não é sorte, é estratégia. Que a sua estratégia para o ano que vem seja abençoada. Feliz Natal!"],
      ["Sem letra cinza no coração", "As letras cinzas ficaram para trás; o verde venceu. Que fiquem para trás também as tristezas do ano."],
      ["Palavra do dia, palavra da vida", "Amanhã tem outra palavra; a vida também renova o vocabulário. Que o seu seja de alegria."],
      ["Estrela de cinco pontas", "Cinco letras, cinco pontas da estrela. Que ela brilhe sobre a sua casa neste Natal."],
      ["Acertou de primeira?", "Se foi de primeira, parabéns em dobro. Se foi na última, parabéns em triplo. Feliz Natal!"],
      ["Mente de escritor", "Quem joga com palavras sabe o peso de cada letra. Que as suas palavras pesem só para o bem."],
      ["Noite de letras", "Noite feliz, grade verde, palavra achada. Que a sua noite de Natal seja completa assim."],
      ["Do amarelo ao verde", "Você transformou quase-acertos em acerto cheio. Que o ano que vem transforme os seus quases em vitórias."],
      ["Fé de cinco letras", "F-E-L-I-Z Natal! Cinco letras de felicidade para você e sua família."],
      ["Termo fechado, ano fechado", "Palavra completa, ciclo completo. Descanse: o Natal chegou e você venceu."],
      ["Dicionário do coração", "A melhor palavra do dicionário é a que a gente diz para quem ama. Diga hoje. Feliz Natal!"],
      ["Vitória em verde", "Grade verde, coração leve. Que o seu Natal seja verde de esperança e vermelho de amor."]
    ]
  };

  var CHAVE_STORAGE = "cacau-jogos-natal-v1";

  function lerEstado() {
    try {
      return JSON.parse(window.localStorage.getItem(CHAVE_STORAGE)) || {};
    } catch (e) { return {}; }
  }
  function salvarEstado(estado) {
    try { window.localStorage.setItem(CHAVE_STORAGE, JSON.stringify(estado)); }
    catch (e) { /* sem storage, a rotação vale só nesta visita */ }
  }

  // Sorteia o índice da próxima mensagem do jogo: embaralha todas numa
  // sacola e vai tirando; só reembaralha quando a sacola esvazia, e a
  // primeira da sacola nova nunca é a última exibida.
  function sortearIndice(chave) {
    var mensagens = MENSAGENS[chave] || MENSAGENS.cruzadas;
    var estado = lerEstado();
    var doJogo = estado[chave] || { sacola: [], ultima: -1 };
    if (!doJogo.sacola || !doJogo.sacola.length) {
      var sacola = mensagens.map(function (_, i) { return i; });
      for (var i = sacola.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = sacola[i]; sacola[i] = sacola[j]; sacola[j] = t;
      }
      // o sorteio tira do fim da sacola: garante que não repete a última
      if (sacola.length > 1 && sacola[sacola.length - 1] === doJogo.ultima) {
        var tmp = sacola[sacola.length - 1];
        sacola[sacola.length - 1] = sacola[0];
        sacola[0] = tmp;
      }
      doJogo.sacola = sacola;
    }
    var indice = doJogo.sacola.pop();
    doJogo.ultima = indice;
    estado[chave] = doJogo;
    salvarEstado(estado);
    return indice;
  }

  var NOMES = {
    cruzadas: "Palavras Cruzadas", caca: "Caça-Palavras", sudoku: "Sudoku",
    forca: "Forca", memoria: "Jogo da Memória", termo: "Termo"
  };

  function mostrar(chave) {
    var mensagens = MENSAGENS[chave] || MENSAGENS.cruzadas;
    var antiga = document.querySelector(".natal-jogos-fundo");
    if (antiga) antiga.remove();
    var fundo = document.createElement("div");
    fundo.className = "natal-jogos-fundo";
    fundo.setAttribute("role", "dialog");
    fundo.setAttribute("aria-modal", "true");
    fundo.setAttribute("aria-label", "Mensagem de Natal");
    fundo.innerHTML =
      '<div class="natal-jogos-cartao">' +
        '<div class="natal-jogos-luzes" aria-hidden="true"></div>' +
        '<svg class="natal-jogos-estrela" viewBox="0 0 48 48" aria-hidden="true">' +
          '<polygon points="24,3 29.5,17.5 45,18 32.8,27.5 37,42.5 24,34 11,42.5 15.2,27.5 3,18 18.5,17.5"/></svg>' +
        '<p class="natal-jogos-kicker">Você completou o ' + (NOMES[chave] || "jogo") + ' · Feliz Natal</p>' +
        '<h2 class="natal-jogos-titulo"></h2>' +
        '<p class="natal-jogos-texto"></p>' +
        '<div class="natal-jogos-botoes">' +
          '<button type="button" class="natal-jogos-btn natal-jogos-continuar">Continuar</button>' +
          '<button type="button" class="natal-jogos-btn natal-jogos-claro natal-jogos-outra">Outra mensagem</button>' +
          '<button type="button" class="natal-jogos-btn natal-jogos-claro natal-jogos-painel">Painel de jogos</button>' +
        '</div>' +
      '</div>';
    function preenche() {
      var msg = mensagens[sortearIndice(chave)];
      fundo.querySelector(".natal-jogos-titulo").textContent = msg[0];
      fundo.querySelector(".natal-jogos-texto").textContent = msg[1];
    }
    function fecha() {
      fundo.remove();
      document.removeEventListener("keydown", escutaEsc);
    }
    function escutaEsc(ev) { if (ev.key === "Escape") fecha(); }
    preenche();
    // espera meio segundo para a pessoa ver a vitória antes do cartão
    setTimeout(function () {
      document.body.appendChild(fundo);
      document.addEventListener("keydown", escutaEsc);
      var btn = fundo.querySelector(".natal-jogos-continuar");
      if (btn) btn.focus();
    }, 450);
    fundo.addEventListener("click", function (ev) {
      if (ev.target === fundo) fecha();
    });
    fundo.querySelector(".natal-jogos-continuar").addEventListener("click", fecha);
    fundo.querySelector(".natal-jogos-outra").addEventListener("click", preenche);
    fundo.querySelector(".natal-jogos-painel").addEventListener("click", function () {
      fecha();
      var voltar = document.querySelector("#jogos-app .jogos-voltar");
      if (voltar) voltar.click();
    });
  }

  window.JOGOS_NATAL = {
    mostrar: mostrar,
    mensagens: MENSAGENS,
    sortearIndice: sortearIndice
  };
})();
