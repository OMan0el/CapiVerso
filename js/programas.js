// colocar a lista oficial dos cursos e instituições

const catalogoProgramas = [
  // exemplo pra preencher cada programa:
  // {
  //   nome: "Nome do Programa",
  //   subtitulo: "Área do curso",
  //   categoria: "Formação Tech",
  //   descricao: "Resumo curto do curso.",
  //   rodape: "Gratuito · Online",
  //   link: "https://site-oficial.com.br"
  // }

// ===== Programação e Desenvolvimento =====

  {
    nome: "Curso em Vídeo  - Professor Guanabara",
    subtitulo: "Programação e Desenvolvimento",
    categoria: "Programação e Desenvolvimento",
    descricao: "Programação, desenvolvimento web, Git e GitHub.",
    rodape: "Cursos gratuitos · Online",
    link: "https://www.cursoemvideo.com/"
  },
  {
    nome: "DIO",
    subtitulo: "Programação e Desenvolvimento",
    categoria: "Programação e Desenvolvimento",
    descricao: "Programação, desenvolvimento de sistemas e tecnologias digitais.",
    rodape: "Bolsas e cursos gratuitos · Online",
    link: "https://www.dio.me/bootcamp/bradesco-agentes-de-ia-do-zero-a-pratica?campaign_id=24429787860&utm_source=pmax&utm_medium=cpc&utm_campaign=bradesco-agentes-de-ia-do-zero&utm_term=seg-interesse-ia&gad_source=1&gad_campaignid=24440849002&gbraid=0AAAAAqNv_h8pe3QEJ0Q2w6v801t6ejq1T&gclid=Cj0KCQiArNTYBhCTARIsAFDons8NUeX-f0UDasAk6V5yY1hBIjbYDTzOLBhSHXMwGlMXtG-WEHpMTpIaAgFqEALw_wcB"
  },
  {
    nome: "Fundação Bradesco",
    subtitulo: "Programação e Desenvolvimento",
    categoria: "Programação e Desenvolvimento",
    descricao: "HTML, CSS, JavaScript, Python e banco de dados.",
    rodape: "Cursos gratuitos · Online",
    link: "https://www.ev.org.br/"
  },
  {
    nome: "Microsoft Learn",
    subtitulo: "Programação e Desenvolvimento",
    categoria: "Programação e Desenvolvimento",
    descricao: "Programação e desenvolvimento de aplicações.",
    rodape: "Cursos gratuitos · Online",
    link: "https://learn.microsoft.com/pt-br/training/"
  },
  {
    nome: "Recode",
    subtitulo: "Programação e Desenvolvimento",
    categoria: "Programação e Desenvolvimento",
    descricao: "Formação em tecnologia, programação e desenvolvimento.",
    rodape: "Cursos gratuitos · Online",
    link: "https://recode.org.br/formacoes/?gad_source=1&gad_campaignid=20157092340&gbraid=0AAAAADsGNoErWeL5AsnFMt0zf3sVH_iz7&gclid=Cj0KCQiArNTYBhCTARIsAFDons_5MXwC8898QJbwAAJ0QU75tHVYNmpCS67cEzGxGzYsxsKlnY2lmNUaAmWHEALw_wcB"
  },
  {
    nome: "SENAI-SP",
    subtitulo: "Programação e Desenvolvimento",
    categoria: "Programação e Desenvolvimento",
    descricao: "Cursos técnicos e livres em programação e tecnologia.",
    rodape: "Cursos gratuitos e bolsas · Presencial e semipresencial",
    link: "https://www.sp.senai.br/cursos/0/tecnologia-da-informacao-e-informatica"
  },
  {
    nome: "Qualifica SP",
    subtitulo: "Programação e Desenvolvimento",
    categoria: "Programação e Desenvolvimento",
    descricao: "Qualificação em programação e tecnologia.",
    rodape: "Cursos gratuitos · Presencial e online",
    link: "https://www.qualificasp.sp.gov.br/"
  },
  {
    nome: "Senac SP",
    subtitulo: "Programação e Desenvolvimento",
    categoria: "Programação e Desenvolvimento",
    descricao: "Programação e desenvolvimento web.",
    rodape: "Programa de Gratuidade (PSG) · Presencial e semipresencial",
    link: "https://www.senac.sp.gov.br/"
  },
  {
    nome: "Instituto PROA",
    subtitulo: "Programação e Desenvolvimento",
    categoria: "Programação e Desenvolvimento",
    descricao: "Formação profissional gratuita para jovens com foco em empregabilidade, comunicação e preparação para o mercado de trabalho.",
    rodape: "Formação gratuita · Presencial e online",
    link: "https://www.proa.org.br/"
  },
  {
    nome: "Escola do Trabalhador 4.0",
    subtitulo: "Programação e Desenvolvimento",
    categoria: "Programação e Desenvolvimento",
    descricao: "Capacitação profissional gratuita em habilidades digitais, produtividade e preparação para o trabalho.",
    rodape: "Cursos gratuitos · Online",
    link: "https://ead.escoladotrabalhador40.com.br/"
  },
  {
    nome: "Portal Cate",
    subtitulo: "Programação e Desenvolvimento",
    categoria: "Programação e Desenvolvimento",
    descricao: "Cursos de programação, desenvolvimento e tecnologia.",
    rodape: "Cursos gratuitos · Online",
    link: "https://cate.prefeitura.sp.gov.br/"
  },
  {
    nome: "Fundação Paulistana",
    subtitulo: "Programação e Desenvolvimento",
    categoria: "Programação e Desenvolvimento",
    descricao: "Cursos de desenvolvimento Back-End e React.",
    rodape: "Cursos gratuitos · Online",
    link: "https://prefeitura.sp.gov.br/web/fundacao_paulistana"
  },
  {
    nome: "Kultivi",
    subtitulo: "Programação e Desenvolvimento",
    categoria: "Programação e Desenvolvimento",
    descricao: "Cursos online com conteúdos de tecnologia e desenvolvimento.",
    rodape: "Cursos gratuitos · Online",
    link: "https://kultivi.com/cursos/tecnologia"
  },

  // ===== UX/UI Design =====
  {
    nome: "Senac SP — PSG",
    subtitulo: "UX/UI Design",
    categoria: "UX/UI Design",
    descricao: "Programação, desenvolvimento web, informática e design.",
    rodape: "Programa de Gratuidade (PSG) · Presencial e semipresencial",
    link: "https://www.sp.senai.br/cursos/0/tecnologia-da-informacao-e-informatica"
  },
  {
    nome: "Google — Grow with Google",
    subtitulo: "UX/UI Design",
    categoria: "UX/UI Design",
    descricao: "Competências digitais e tecnologia.",
    rodape: "Cursos gratuitos e bolsas · Online",
    link: "https://grow.google/"
  },
  {
    nome: "Fundação Bradesco — Escola Virtual",
    subtitulo: "UX/UI Design",
    categoria: "UX/UI Design",
    descricao: "HTML, CSS, JavaScript, Python e banco de dados.",
    rodape: "Cursos gratuitos · Online",
    link: "https://www.bradesco.com.br/escolavirtual"
  },
  {
    nome: "Curso em Vídeo - Professor Guanabara",
    subtitulo: "UX/UI Design",
    categoria: "UX/UI Design",
    descricao: "Programação, desenvolvimento web, Git e GitHub.",
    rodape: "Cursos gratuitos · Online",
    link: "https://www.cursoemvideo.com/"
  },
  {
    nome: "Recode",
    subtitulo: "UX/UI Design",
    categoria: "UX/UI Design",
    descricao: "Formação em tecnologia, programação e desenvolvimento.",
    rodape: "Cursos gratuitos · Online",
    link: "https://recode.org.br/formacoes/?gad_source=1&gad_campaignid=20157092340&gbraid=0AAAAADsGNoErWeL5AsnFMt0zf3sVH_iz7&gclid=Cj0KCQiArNTYBhCTARIsAFDons_5MXwC8898QJbwAAJ0QU75tHVYNmpCS67cEzGxGzYsxsKlnY2lmNUaAmWHEALw_wcB"
  },
  {
    nome: "Instituto PROA",
    subtitulo: "UX/UI Design",
    categoria: "UX/UI Design",
    descricao: "Formação profissional gratuita para jovens com foco em empregabilidade, comunicação e preparação para o mercado de trabalho.",
    rodape: "Formação gratuita · Presencial e online",
    link: "https://www.proa.org.br/"
  },
  {
    nome: "Escola do Trabalhador 4.0",
    subtitulo: "UX/UI Design",
    categoria: "UX/UI Design",
    descricao: "Capacitação profissional gratuita em habilidades digitais, produtividade e preparação para o trabalho.",
    rodape: "Cursos gratuitos · Online",
    link: "https://www.escoladotrabalhador4.0.com.br/"
  },

  // ===== Dados e Inteligência Artificial =====
  {
    nome: "IBM SkillsBuild",
    subtitulo: "Dados e Inteligência Artificial",
    categoria: "Dados e Inteligência Artificial",
    descricao: "Inteligência artificial, análise de dados e cibersegurança.",
    rodape: "Cursos gratuitos · Online",
    link: "https://skillsbuild.org/"
  },
  {
    nome: "Microsoft Learn",
    subtitulo: "Dados e Inteligência Artificial",
    categoria: "Dados e Inteligência Artificial",
    descricao: "Programação, inteligência artificial, dados e computação em nuvem.",
    rodape: "Cursos gratuitos · Online",
    link: "https://learn.microsoft.com/"
  },
  {
    nome: "DIO",
    subtitulo: "Dados e Inteligência Artificial",
    categoria: "Dados e Inteligência Artificial",
    descricao: "Programação, desenvolvimento, dados e inteligência artificial.",
    rodape: "Bolsas e cursos gratuitos · Online",
    link: "https://www.dio.me/"
  },
  {
    nome: "Santander Open Academy",
    subtitulo: "Dados e Inteligência Artificial",
    categoria: "Dados e Inteligência Artificial",
    descricao: "Programação, dados e inteligência artificial.",
    rodape: "Bolsas e cursos gratuitos · Online",
    link: "https://www.santanderopenacademy.com/"
  },
  {
    nome: "AvançaTech",
    subtitulo: "Dados e Inteligência Artificial",
    categoria: "Dados e Inteligência Artificial",
    descricao: "Tecnologia, programação e análise de dados.",
    rodape: "Cursos gratuitos · Online",
    link: "https://cate.prefeitura.sp.gov.br/avancatech/"
  },
  {
    nome: "Qualifica SP",
    subtitulo: "Dados e Inteligência Artificial",
    categoria: "Dados e Inteligência Artificial",
    descricao: "Qualificação em tecnologia, programação e dados.",
    rodape: "Cursos gratuitos · Presencial e online",
    link: "https://www.qualificasp.sp.gov.br/"
  },
  {
    nome: "Fundação Bradesco — Escola Virtual",
    subtitulo: "Dados e Inteligência Artificial",
    categoria: "Dados e Inteligência Artificial",
    descricao: "HTML, CSS, JavaScript, Python e banco de dados.",
    rodape: "Cursos gratuitos · Online",
    link: "https://www.bradesco.com.br/escolavirtual"
  },
  {
    nome: "Google — Grow with Google",
    subtitulo: "Dados e Inteligência Artificial",
    categoria: "Dados e Inteligência Artificial",
    descricao: "Competências digitais e tecnologia.",
    rodape: "Cursos gratuitos e bolsas · Online",
    link: "https://grow.google/"
  },
  {
    nome: "Instituto PROA",
    subtitulo: "Dados e Inteligência Artificial",
    categoria: "Dados e Inteligência Artificial",
    descricao: "Formação profissional gratuita para jovens com foco em empregabilidade, comunicação e preparação para o mercado de trabalho.",
    rodape: "Formação gratuita · Presencial e online",
    link: "https://www.proa.org.br/"
  },
  {
    nome: "Escola do Trabalhador 4.0",
    subtitulo: "Dados e Inteligência Artificial",
    categoria: "Dados e Inteligência Artificial",
    descricao: "Capacitação profissional gratuita em habilidades digitais, produtividade e preparação para o trabalho.",
    rodape: "Cursos gratuitos · Online",
    link: "https://www.escoladotrabalhador4.0.com.br/"
  },

  // ===== Redes e Segurança =====
  {
    nome: "Cisco Networking Academy",
    subtitulo: "Redes e Segurança",
    categoria: "Redes e Segurança",
    descricao: "Redes de computadores, programação e segurança digital.",
    rodape: "Cursos gratuitos · Online",
    link: "https://www.netacad.com/"
  },
  {
    nome: "IBM SkillsBuild",
    subtitulo: "Redes e Segurança",
    categoria: "Redes e Segurança",
    descricao: "Inteligência artificial, análise de dados e cibersegurança.",
    rodape: "Cursos gratuitos · Online",
    link: "https://skillsbuild.org/"
  },
  {
    nome: "SENAI-SP",
    subtitulo: "Redes e Segurança",
    categoria: "Redes e Segurança",
    descricao: "Cursos técnicos e livres em tecnologia, programação e redes.",
    rodape: "Cursos gratuitos e bolsas · Presencial e semipresencial",
    link: "https://www.senai.br/"
  },
  {
    nome: "Microsoft Learn",
    subtitulo: "Redes e Segurança",
    categoria: "Redes e Segurança",
    descricao: "Programação, inteligência artificial, dados e computação em nuvem.",
    rodape: "Cursos gratuitos · Online",
    link: "https://learn.microsoft.com/"
  },
  {
    nome: "Instituto PROA",
    subtitulo: "Redes e Segurança",
    categoria: "Redes e Segurança",
    descricao: "Formação profissional gratuita para jovens com foco em empregabilidade, comunicação e preparação para o mercado de trabalho.",
    rodape: "Formação gratuita · Presencial e online",
    link: "https://www.proa.org.br/"
  },
  {
    nome: "Escola do Trabalhador 4.0",
    subtitulo: "Redes e Segurança",
    categoria: "Redes e Segurança",
    descricao: "Capacitação profissional gratuita em habilidades digitais, produtividade e preparação para o trabalho.",
    rodape: "Cursos gratuitos · Online",
    link: "https://www.escoladotrabalhador4.0.com.br/"
  }
];