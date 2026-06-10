export type Book = {
  title: string;
  year: string;
  genre: string;
  blurb: string;
  cover?: string;
  publisher?: string;
};

export const books: Book[] = [
  {
    title: "Poemas Ameríndios",
    year: "2000",
    genre: "Poesia",
    cover: "/covers/poemas-amerindios.jpg",
    blurb:
      "Estreia literária. Versos que escutam o chão original das Américas — a memória dos povos, o rastro mineral da pampa, a oração feita língua.",
  },
  {
    title: "Sob a Luz de Velas",
    year: "2003",
    genre: "Contos · Mistério",
    cover: "/covers/sob-a-luz-de-velas.jpg",
    publisher: "Pallotti",
    blurb:
      "Histórias de mistério nascidas da tradição oral da fronteira — causos assombrados contados à meia-luz, junto à candeia e à cadeira de balanço vazia.",
  },
  {
    title: "Sobre Amores e Outras Utopias",
    year: "2013",
    genre: "Poesia",
    cover: "/covers/sobre-amores.jpg",
    blurb:
      "O amor como projeto coletivo. Poemas que pensam o desejo, a cidadania e a esperança como matéria do mesmo verso.",
  },
  {
    title: "Sangradouro",
    year: "2018",
    genre: "Contos",
    cover: "/covers/sangradouro-v2.jpg",
    publisher: "Movimento",
    blurb:
      "A história do Rio Grande como pano de fundo — charqueadas, fronteira, memória. Contos que honram a tradição gaúcha dos bons contadores de causos.",
  },
  {
    title: "Soterrados",
    year: "2021",
    genre: "Poesia",
    cover: "/covers/soterrados.jpg",
    publisher: "ArdoTempo",
    blurb:
      "A voz telúrica do poeta fronteiriço, revelada nas escaramuças de cada verso. “Um grito de libertação e coragem”, nas palavras de Lau Siqueira.",
  },
  {
    title: "Um País Além dos Mapas",
    year: "2021",
    genre: "Contos",
    cover: "/covers/um-pais-alem-dos-mapas.jpg",
    publisher: "ArdoTempo",
    blurb:
      "A gente ribeirinha da fronteira: o areeiro, a canoa, a ponte e o rio — retrato de um jeito de viver que só existe ali, num país que não cabe nos mapas.",
  },
  {
    title: "Schlee e Cervantes — Duas Fronteiras do Mundo",
    year: "2024",
    genre: "Prosa & Poesia · com CD",
    cover: "/covers/schlee-cervantes.jpg",
    publisher: "ArdoTempo",
    blurb:
      "Schlee deixa o mundo dos mortais e encontra Cervantes: contos, poemas e canções cruzando a Ponte Mauá. Acompanha o CD “A Fronteira de Schlee”.",
  },
  {
    title: "Breve Fulgor do Relâmpago",
    year: "2026",
    genre: "Poesia",
    cover: "/covers/breve-fulgor.jpg",
    publisher: "ArdoTempo",
    blurb:
      "O tique-taque do relógio, o silêncio das gavetas, as ausências: poemas em que o gesto simples vira revelação. Apresentação do poeta Eduardo Langagne.",
  },
  {
    title: "Cantigas de Rodamundo",
    year: "2026",
    genre: "Infantil",
    cover: "/covers/cantigas-rodamundo.jpg",
    publisher: "ArdoTempo",
    blurb:
      "Rodamundo é a criança que não cresce — a que mora em cada um de nós. Cantigas para os pequenos, com ilustrações de Alfredo Aquino.",
  },
];

export type Album = {
  title: string;
  year: string;
  role?: string;
  spotify?: string;
};

export const spotifyArtistUrl =
  "https://open.spotify.com/artist/5GBl2aB1f9V9igTyyDuvOL";

export const albums: Album[] = [
  {
    title: "Caminhos de Si",
    year: "2004",
    spotify: "https://open.spotify.com/album/5P1KQoHiCTZ8wEfuG5fhUl",
  },
  { title: "Maria Conceição canta Martim César & Paulo Timm", year: "2005" },
  { title: "Canções de a(r)mar e desa(r)mar", year: "2006" },
  { title: "Da Mesma Raiz", year: "2009", role: "Indicado ao Açorianos 2010" },
  {
    title: "Já se vieram",
    year: "2011",
    spotify: "https://open.spotify.com/album/2G0DnlHAD4AK5162vlUp8i",
  },
  { title: "Memorial de Campo", year: "2012" },
  { title: "Coletânea dos Festivais — Vol. I, II e III", year: "2013" },
  {
    title: "Paisagem Interior",
    year: "2013",
    spotify: "https://open.spotify.com/album/71zm2S2kgvz1pZfNXQCzYN",
  },
  {
    title: "Náufragos Urbanos",
    year: "2015",
    spotify: "https://open.spotify.com/album/6xyeoioKQfnOLdJvbZObV1",
  },
  { title: "Canciones que nacen del camino", year: "2016", role: "Folclore uruguaio" },
  {
    title: "Caminhos de Si — O Tempo",
    year: "2016",
    spotify: "https://open.spotify.com/album/32cXIwBxWdQKEuOzTiC8S8",
  },
  {
    title: "Doze Cantos Ibéricos e uma Canção Brasileira",
    year: "2017",
    spotify: "https://open.spotify.com/album/2artWQ08bD974OkJLmLPSr",
  },
  {
    title: "A Fronteira de Schlee",
    year: "2024",
    role: "com Maurício Barcellos — CD do livro Schlee e Cervantes",
    spotify: "https://open.spotify.com/album/58rU3f1c2dYJbnqcSLDyLZ",
  },
];

export const awards: { title: string; detail: string }[] = [
  { title: "Açorianos", detail: "Indicado a melhor letrista do RS — 2010" },
  { title: "Califórnia da Canção", detail: "Vencedor — categoria canção e melhor poesia" },
  { title: "Moenda da Canção", detail: "Vencedor nacional — melhor poesia" },
  { title: "Mario Quintana de Poesia", detail: "Duas vezes vencedor — Prêmio Rua dos Cataventos" },
  { title: "Reponte de São Lourenço do Sul", detail: "Vencedor" },
  { title: "Martín Fierro", detail: "Vencedor — Sant'Ana do Livramento" },
  { title: "Laçador de Porto Alegre", detail: "Vencedor" },
  { title: "Círio de Pelotas", detail: "Vencedor" },
  { title: "Pampa & Cerrado", detail: "Vencedor — Brasília-DF" },
  { title: "Festival Nacional da Reforma Agrária", detail: "Vencedor" },
];
