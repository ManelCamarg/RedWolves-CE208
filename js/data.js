/* ============================================================
   RED WOLVES — Dados do site
   ------------------------------------------------------------
   COMO EDITAR:
   Todo o conteúdo do site (projetos, competições, trajetória,
   galeria, equipe e contato) fica neste arquivo.
   Para adicionar um item, copie um bloco existente, altere os
   campos e cole dentro do array correspondente.
   Não é necessário mexer em HTML ou CSS.
   ============================================================ */

const SITE = {
  nome: 'Red Wolves',
  nomeCompleto: 'RED WOLVES',
  tagline: 'Ciência. Tecnologia. Engenharia. Inovação.',
  descricao:
    'Equipe de robótica formada por estudantes, dedicada a projetos de ciência, ' +
    'tecnologia e inovação. Desenvolvemos robôs, programamos soluções e ' +
    'participamos de competições como a Olimpíada Brasileira de Robótica (OBR).',
  fraseInstitucional:
    'Construindo soluções, desenvolvendo ideias e transformando conhecimento em tecnologia.',
};

/* ---------- SOBRE ---------- */
const SOBRE = {
  titulo: 'Sobre a Red Wolves',
  texto: [
    'A Red Wolves é a equipe de robótica do nosso colégio, formada por estudantes ' +
    'que se unem para aprender, criar e competir. Atuamos nas áreas de robótica ' +
    'educacional, programação, eletrônica e desenvolvimento de projetos ' +
    'tecnológicos, sempre com foco em colaboração e trabalho em equipe.',
    'Nossa trajetória inclui a participação na Olimpíada Brasileira de Robótica ' +
    '(OBR) em diferentes modalidades — presencial com SPIKE/LEGO, Arduino e a ' +
    'modalidade virtual no ambiente SBotics — além de projetos próprios e ' +
    'atividades científicas como o lançamento de foguetes.',
    'Acreditamos que a robótica educacional vai além da competição: ela desenvolve ' +
    'pensamento lógico, criatividade, persistência e a capacidade de transformar ' +
    'ideias em soluções reais. Cada geração de estudantes que passa pela equipe ' +
    'contribui para construir essa história.',
  ],
  valores: ['Colaboração', 'Criatividade', 'Dedicação', 'Aprendizado', 'Trabalho em Equipe', 'Inovação'],
};

/* ---------- O QUE FAZEMOS ---------- */
const AREAS = [
  {
    titulo: 'Robótica Educacional',
    descricao: 'Atividades e projetos que usam a robótica como ferramenta de ensino e aprendizagem.',
  },
  {
    titulo: 'Programação',
    descricao: 'Desenvolvimento de algoritmos e código para controlar robôs e sistemas.',
  },
  {
    titulo: 'Eletrônica e Arduino',
    descricao: 'Circuitos, sensores e controle de hardware com placas Arduino.',
  },
  {
    titulo: 'Construção de Robôs',
    descricao: 'Montagem e desenvolvimento de robôs para competições e projetos.',
  },
  {
    titulo: 'Engenharia e Prototipagem',
    descricao: 'Projeto, montagem e testes de protótipos e soluções tecnológicas.',
  },
  {
    titulo: 'Projetos Tecnológicos',
    descricao: 'Desenvolvimento de soluções para problemas reais com tecnologia.',
  },
  {
    titulo: 'Inteligência Artificial e Tecnologia Assistiva',
    descricao: 'Exploração de IA e tecnologias que auxiliam pessoas com deficiência.',
  },
  {
    titulo: 'Experimentação Científica',
    descricao: 'Atividades práticas de ciência, investigação e métodos experimentais.',
  },
  {
    titulo: 'Foguetes',
    descricao: 'Construção e lançamento de foguetes em eventos científicos.',
  },
  {
    titulo: 'Competições',
    descricao: 'Preparação e participação em olimpíadas e torneios de robótica.',
  },
];

/* ---------- PROJETOS ----------
   Para adicionar um projeto, copie o objeto abaixo e ajuste os campos.
   slug: usado na URL da página (ex.: drol.html).
   Para projetos sem página própria, use linkExterno ou deixe vazio. */
const PROJETOS = [
  {
    slug: 'drol',
    nome: 'D.R.O.L.',
    status: 'Em desenvolvimento',
    resumo:
      'Projeto desenvolvido pela Red Wolves, com apresentação na Faculdade SESI, em São Paulo.',
    descricao:
      'O D.R.O.L. é um projeto da equipe Red Wolves. Acompanhe nesta página a ' +
      'evolução do projeto: objetivo, funcionamento, tecnologias utilizadas ' +
      'e marcos do desenvolvimento.',
    imagem: 'foto.jpg',
    imagemAlt: 'Projeto D.R.O.L. — Red Wolves',
    linkExterno: 'https://manelcamarg.github.io/D.R.O.L/',
    linkExternoTexto: 'Visitar site do projeto',
    objetivo: 'A definir — descrever aqui o problema que o projeto busca solucionar.',
    comoFunciona: 'A definir — explicar aqui o funcionamento do projeto.',
    tecnologias: [], // ex.: ['Arduino', 'Python', 'Sensores']
    etapas: [],      // ex.: ['Pesquisa e planejamento', 'Prototipagem', 'Testes']
    eventos: [],     // ex.: [{ nome: 'Faculdade SESI — São Paulo', ano: '2026' }]
    atualizadoEm: '2025',
  },
];

/* ---------- COMPETIÇÕES E EVENTOS ----------
   tipo: 'competicao' | 'evento' | 'projeto'
   resultado: opcional — só preencher com informação confirmada. */
const EVENTOS = [
  {
    nome: 'Olimpíada Brasileira de Robótica — SPIKE/LEGO',
    tipo: 'competicao',
    categoria: 'Ensino Fundamental II',
    descricao:
      'Participação na OBR na modalidade presencial, com robôs montados ' +
      'usando SPIKE e peças de LEGO.',
    imagem: 'foto2.jpg',
    resultado: null,
  },
  {
    nome: 'Olimpíada Brasileira de Robótica — Arduino',
    tipo: 'competicao',
    categoria: 'Ensino Médio',
    descricao:
      'Participação na OBR com robôs desenvolvidos em Arduino.',
    imagem: 'foto.jpg',
    resultado: null,
  },
  {
    nome: 'OBR Virtual — SBotics',
    tipo: 'competicao',
    categoria: 'Modalidade virtual',
    descricao:
      'Participação na modalidade virtual da OBR, programando o robô no ' +
      'ambiente de simulação SBotics.',
    imagem: 'foto.jpg',
    resultado: null,
  },
  {
    nome: 'Construção e Lançamento de Foguetes — FHO, Araras',
    tipo: 'evento',
    ano: '2026',
    descricao:
      'Construção e lançamento de foguetes na FHO (Feira de Ciências e ' +
      'Tecnologia), em Araras.',
    imagem: null,
    resultado: null,
  },
  {
    nome: 'Apresentação do projeto D.R.O.L. — Faculdade SESI, São Paulo',
    tipo: 'evento',
    ano: '2026',
    descricao:
      'Apresentação do projeto D.R.O.L. da equipe Red Wolves na Faculdade SESI, ' +
      'em São Paulo.',
    imagem: null,
    resultado: null,
  },
];

const TIPOS_EVENTO = {
  competicao: 'Competição',
  evento: 'Evento',
  projeto: 'Projeto',
};

/* ---------- TRAJETÓRIA ----------
   Para adicionar um ano, copie o objeto e inclua na posição correta.
   ATENÇÃO: a equipe já existia antes de 2024. Não apresentar datas
   de fundação sem confirmação. */
const TRAJETORIA = [
  {
    ano: '2024',
    itens: [
      'Participação em atividades e competições de robótica — detalhes a confirmar e registrar.',
    ],
    futuro: false,
  },
  {
    ano: '2025',
    itens: [
      'Participação na OBR nas modalidades SPIKE/LEGO, Arduino e virtual (SBotics).',
      'Desenvolvimento do projeto D.R.O.L.',
    ],
    futuro: false,
  },
  {
    ano: '2026',
    itens: [
      'Construção e lançamento de foguetes na FHO, em Araras.',
      'Apresentação do projeto D.R.O.L. na Faculdade SESI, em São Paulo.',
    ],
    futuro: false,
  },
  {
    ano: 'Próximos anos',
    itens: [
      'Novos projetos, competições e descobertas — a história continua sendo escrita pelas próximas gerações.',
    ],
    futuro: true,
  },
];

/* ---------- GALERIA ----------
   categoria: 'competicoes' | 'projetos' | 'treinamentos' | 'eventos' |
              'foguetes' | 'equipe' | 'outros'
   Para adicionar fotos, copie o objeto e informe o caminho do arquivo
   dentro da pasta do site (ex.: 'fotos/obr-2025.jpg'). */
const GALERIA_CATEGORIAS = {
  competicoes: 'Competições',
  projetos: 'Projetos',
  treinamentos: 'Robótica e Treinamentos',
  eventos: 'Eventos Científicos',
  foguetes: 'Foguetes',
  equipe: 'Momentos da Equipe',
  outros: 'Outros',
};

const GALERIA = [
  {
    src: 'foto.jpg',
    legenda: 'Equipe Red Wolves — atividade de robótica',
    categoria: 'equipe',
  },
  {
    src: 'foto2.jpg',
    legenda: 'Equipe Red Wolves — atividade de robótica',
    categoria: 'equipe',
  },
];

/* ---------- EQUIPE ----------
   Adicione integrantes conforme as novas turmas assumirem a equipe.
   papel: 'Estudante', 'Orientador(a)', 'Colaborador(a)' */
const EQUIPE = {
  integrantes: [], // ex.: { nome: 'Nome Sobrenome', papel: 'Estudante', ano: '3º EM' }
  orientadores: [], // ex.: { nome: 'Nome do Professor(a)', papel: 'Professor(a) Orientador(a)' }
};

/* ---------- CONTATO ---------- */
const CONTATO = {
  email: '',        // ex.: 'redwolves@colegio.edu.br'
  instagram: '',    // ex.: '@redwolves.robo'
  outros: [],       // ex.: [{ rotulo: 'WhatsApp', valor: '(19) 99999-9999' }]
};
