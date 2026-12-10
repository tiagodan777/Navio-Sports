const modalidades = {
  "todos": "Todos",
  "tenis": "Ténis",
  "surf": "Surf",
  "ginasio": "Ginásio",
  "futebol": "Futebol",
  "basquetebol": "Basquetebol",
  "corrida": "Corrida",
  "ciclismo": "Ciclismo",
  "padel": "Padel",
  "natacao": "Natação"
};

const exemplos = [
  {
    "id": "demo-tenis",
    "sport": "tenis",
    "title": "Centro de Ténis do Jamor",
    "description": "Uma partida de duplas, sem pressas.",
    "location": "Complexo do Jamor, Oeiras",
    "imageAlt": "Vista aérea de campos de ténis verdes rodeados de árvores.",
    "dayOffset": 0,
    "start": "10:00",
    "end": "11:30",
    "base": 6,
    "avatars": [
      "M",
      "J",
      "R"
    ],
    "distance": "8,2 km",
    "map": "https://www.google.com/maps/search/?api=1&query=Centro%20de%20T%C3%A9nis%20do%20Jamor%2C%20Oeiras%2C%20Portugal",
    "capacity": 8,
    "level": "Todos os níveis"
  },
  {
    "id": "demo-surf",
    "sport": "surf",
    "title": "Praia de Carcavelos",
    "description": "Primeiras ondas, boa companhia.",
    "location": "Avenida Marginal, Carcavelos",
    "imageAlt": "Surfista numa onda verde, fotografado de cima.",
    "dayOffset": 0,
    "start": "10:30",
    "end": "12:00",
    "base": 8,
    "avatars": [
      "I",
      "T",
      "L"
    ],
    "distance": "18,4 km",
    "map": "https://www.google.com/maps/search/?api=1&query=Praia%20de%20Carcavelos%2C%20Portugal",
    "capacity": 12,
    "level": "Todos os níveis"
  },
  {
    "id": "demo-basquetebol",
    "sport": "basquetebol",
    "title": "Parque de Jogos 1.º de Maio",
    "description": "Três para três. Só faltas tu.",
    "location": "Avenida Rio de Janeiro, Lisboa",
    "imageAlt": "Campo de basquetebol colorido com cesto e edifícios ao fundo.",
    "dayOffset": 0,
    "start": "16:00",
    "end": "17:30",
    "base": 5,
    "avatars": [
      "D",
      "A",
      "P"
    ],
    "distance": "2,6 km",
    "map": "https://www.google.com/maps/search/?api=1&query=Parque%20de%20Jogos%201%C2%BA%20de%20Maio%2C%20Avenida%20Rio%20de%20Janeiro%2C%20Lisboa%2C%20Portugal",
    "capacity": 6,
    "level": "Todos os níveis"
  },
  {
    "id": "demo-ginasio",
    "sport": "ginasio",
    "title": "Estúdio Movimento",
    "description": "Treino funcional para todos os ritmos.",
    "location": "Avenida da República, Lisboa",
    "imageAlt": "Ginásio com barras, pesos e equipamento de treino junto a grandes janelas.",
    "dayOffset": 1,
    "start": "09:00",
    "end": "10:00",
    "base": 10,
    "avatars": [
      "C",
      "B",
      "S"
    ],
    "distance": "1,3 km",
    "map": "https://www.google.com/maps/search/?api=1&query=Avenida%20da%20Rep%C3%BAblica%2C%20Lisboa%2C%20Portugal",
    "capacity": 12,
    "level": "Todos os níveis"
  },
  {
    "id": "demo-futebol",
    "sport": "futebol",
    "title": "Campo do Restelo",
    "description": "Uma peladinha para fechar o dia.",
    "location": "Praça de Goa, Lisboa",
    "imageAlt": "Campo de futebol vazio com relvado e baliza iluminados ao anoitecer.",
    "dayOffset": 1,
    "start": "18:00",
    "end": "19:00",
    "base": 12,
    "avatars": [
      "R",
      "F",
      "N"
    ],
    "distance": "6,7 km",
    "map": "https://www.google.com/maps/search/?api=1&query=Pra%C3%A7a%20de%20Goa%2C%20Restelo%2C%20Lisboa%2C%20Portugal",
    "capacity": 14,
    "level": "Todos os níveis"
  },
  {
    "id": "demo-corrida",
    "sport": "corrida",
    "title": "Parque das Nações",
    "description": "Cinco quilómetros à conversa, junto ao rio.",
    "location": "Passeio dos Heróis do Mar, Lisboa",
    "imageAlt": "Grupo de pessoas a correr num percurso de parque rodeado de árvores.",
    "dayOffset": 1,
    "start": "18:30",
    "end": "19:30",
    "base": 14,
    "avatars": [
      "A",
      "V",
      "M"
    ],
    "distance": "5,1 km",
    "map": "https://www.google.com/maps/search/?api=1&query=Passeio%20dos%20Her%C3%B3is%20do%20Mar%2C%20Lisboa%2C%20Portugal",
    "capacity": 20,
    "level": "Todos os níveis"
  },
  {
    id: 'demo-padel',
    sport: 'padel',
    title: 'Padel de fim de semana',
    description: 'Um jogo de pares aberto a quem está a começar. Podemos emprestar uma raquete.',
    location: 'Alvalade, Lisboa',
    dayOffset: 1,
    start: '11:00',
    end: '12:30',
    base: 3,
    capacity: 4,
    level: 'Iniciação'
  }
];

const bibliotecaIcones = `
  <svg class="icon-library" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <symbol id="icon-marca" viewBox="0 0 24 24"><path d="m3 17 7-10m-2 13L18 6m-3 13 6-9"/></symbol>
    <symbol id="icon-todos" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></symbol>
    <symbol id="icon-tenis" viewBox="0 0 24 24"><ellipse cx="14" cy="8" rx="6" ry="7" transform="rotate(38 14 8)"/><path d="m10 13-7 8m2-5 3 3m2-15 8 7m-9-4 7 6m-5-3 5-6m-1 9 4-5"/></symbol>
    <symbol id="icon-surf" viewBox="0 0 24 24"><path d="M9 16C6 12 13 2 20 2c0 7-10 14-14 12m1 0L20 2M2 19c2-3 4 3 7 0s5 3 8 0 4 0 5 0"/></symbol>
    <symbol id="icon-ginasio" viewBox="0 0 24 24"><path d="m6 7 11 11M3 8l5-5m8 18 5-5M2 6l4-4m12 20 4-4M4 10l6-6m4 16 6-6"/></symbol>
    <symbol id="icon-futebol" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m12 8 4 3-1.5 4.5h-5L8 11l4-3Zm0-5v5m8.5.5L16 11m1.5 8-3-3.5m-8 3.5 3-3.5M3.5 8.5 8 11"/></symbol>
    <symbol id="icon-basquetebol" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8m0-12.8L5.6 18.4M3 10c5 2 9-2 7-7m11 11c-5-2-9 2-7 7"/></symbol>
    <symbol id="icon-corrida" viewBox="0 0 24 24"><circle cx="15" cy="4" r="2"/><path d="m12 8-4 4-4-1m8-3 4 4h4m-9-3-1 6 5 2-1 5m-4-7-3 5H2"/></symbol>
    <symbol id="icon-ciclismo" viewBox="0 0 24 24"><circle cx="5.5" cy="16.5" r="4"/><circle cx="18.5" cy="16.5" r="4"/><path d="m5.5 16.5 5-9 5 3-4 6h-6m10-6 3 6M8 7h5m2-3h3l2 5"/></symbol>
    <symbol id="icon-padel" viewBox="0 0 24 24"><path d="M16 2c5 1 6 6 3 10-2 3-7 5-10 2S6 7 9 4c2-2 5-3 7-2Zm-6 12-6 8-3-2 7-7"/><path d="M12 5h.01M16 5h.01M10 8h.01M14 8h.01M18 8h.01M11 11h.01M15 11h.01" stroke-width="2.5"/></symbol>
    <symbol id="icon-natacao" viewBox="0 0 24 24"><path d="m3 12 5-4 5 5 4-3M8 8l2-5 5 2M2 17c3-3 4 3 7 0s4 3 7 0 4 0 6 0M2 21c3-3 4 3 7 0s4 3 7 0 4 0 6 0"/><circle cx="19" cy="8" r="2"/></symbol>
    <symbol id="icon-pin" viewBox="0 0 24 24"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/></symbol>
    <symbol id="icon-seta" viewBox="0 0 24 24"><path d="M4 12h16m-6-6 6 6-6 6"/></symbol>
    <symbol id="icon-chevron" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></symbol>
    <symbol id="icon-fechar" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></symbol>
    <symbol id="icon-externo" viewBox="0 0 24 24"><path d="M7 17 17 7M7 7h10v10"/></symbol>
    <symbol id="icon-calendario" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 11h18m-13 5h2m4 0h2"/></symbol>
    <symbol id="icon-distancia" viewBox="0 0 24 24"><path d="m21 3-7 18-4-7-7-4L21 3Z"/></symbol>
    <symbol id="icon-inicio" viewBox="0 0 24 24"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z"/></symbol>
    <symbol id="icon-pesquisa" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/></symbol>
    <symbol id="icon-perfil" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/></symbol>
    <symbol id="icon-criar" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>
    <symbol id="icon-brilho" viewBox="0 0 24 24"><path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z"/></symbol>
  </svg>
`;

const perfilDemo = {
  nome: 'Mariana Silva',
  rankings: { surf: 24, padel: 38, futebol: 17 },
  niveis: { surf: 'Intermédio', padel: 'Iniciação', futebol: 'Intermédio' },
  presencas: 9
};

const participantesDemo = [
  { nome: 'Inês Costa', nivel: 'Intermédio', presencas: 9 },
  { nome: 'Miguel Santos', nivel: 'Avançado', presencas: 10 },
  { nome: 'Sofia Almeida', nivel: 'Iniciação', presencas: 8 },
  { nome: 'Rui Pereira', nivel: 'Intermédio', presencas: 6 },
  { nome: 'Beatriz Lopes', nivel: 'Avançado', presencas: 9 },
  { nome: 'João Martins', nivel: 'Intermédio', presencas: 7 },
  { nome: 'Leonor Ferreira', nivel: 'Iniciação', presencas: 5 },
  { nome: 'Tomás Ribeiro', nivel: 'Intermédio', presencas: 8 },
  { nome: 'Carolina Sousa', nivel: 'Avançado', presencas: 10 },
  { nome: 'Duarte Rocha', nivel: 'Intermédio', presencas: 7 },
  { nome: 'Marta Gomes', nivel: 'Iniciação', presencas: 5 },
  { nome: 'Francisco Neves', nivel: 'Avançado', presencas: 8 },
  { nome: 'Ana Carvalho', nivel: 'Intermédio', presencas: 9 },
  { nome: 'Pedro Moreira', nivel: 'Iniciação', presencas: 6 }
];
