window.SITE = {
  nome: "JB APec",

  whatsapp: {
    // PROVISÓRIO: número fictício. Troque pelo WhatsApp comercial (só dígitos, com 55 + DDD).
    numero: "5567900000000",
    mensagem: "Olá! Vim pelo site da JB APec e gostaria de falar com a equipe.",
  },

  contato: {
    // PROVISÓRIO: troque pelo e-mail que vai receber os contatos do formulário.
    email: "contato@exemplo.com",
    // Opcional: chave do Web3Forms (https://web3forms.com). Se vazio, usa FormSubmit.
    web3formsChave: "",
    assunto: "Novo contato pelo site JB APec",
  },

  // Abertura com imagem fixa + movimento de câmera ao rolar (tem prioridade sobre "frames").
  // foco: ponto da imagem (0–1) que fica no centro da tela, do início ao fim da rolagem.
  hero: {
    imagem: "assets/img/hero.webp",
    zoom: 0.22,                              // 22% de aproximação até o fim da abertura
    foco: { de: [0.5, 0.5], ate: [0.5, 0.48] }, // termina mais perto do símbolo e do rebanho
    // celular (tela em pé): desloca à direita para não cortar ao meio a marca
    // "Melhoramento Genético Bovino" que está na arte, à esquerda do símbolo
    focoCelular: { de: [0.57, 0.5], ate: [0.57, 0.48] },
  },

  // Vídeo fatiado em quadros (usado só se "hero" for removido acima)
  frames: {
    total: 150, // vídeo de abertura (Veo 3.1)
    desktop: "assets/frames/desktop/f_{n}.webp",
    mobile: "assets/frames/mobile/f_{n}.webp",
  },
};
