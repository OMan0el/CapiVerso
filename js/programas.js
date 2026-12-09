// Catálogo consolidado a partir dos 36 registros pesquisados no PR #20.
// Não inventar duração, materiais, elegibilidade ou situação de inscrições.
// As categorias são classificações preliminares da pesquisa e precisam da revisão final da equipe.
// Cada instituição aparece uma única vez, inclusive quando cobre várias áreas.
const catalogoProgramas = [
  {
    "id": "curso-em-video",
    "nome": "Curso em Vídeo",
    "instituicao": "Curso em Vídeo  - Professor Guanabara",
    "descricao": "Programação, desenvolvimento web, Git e GitHub.",
    "areas": [
      "programacao",
      "design"
    ],
    "modalidades": [
      "online"
    ],
    "rodape": "Cursos gratuitos · Online",
    "link": "https://www.cursoemvideo.com/",
    "duracaoCategoria": null,
    "materiais": null,
    "idadeMin": null,
    "idadeMax": null,
    "inscricoes": null
  },
  {
    "id": "dio",
    "nome": "DIO",
    "instituicao": "DIO",
    "descricao": "Programação, desenvolvimento de sistemas e tecnologias digitais.",
    "areas": [
      "programacao",
      "dados"
    ],
    "modalidades": [
      "online"
    ],
    "rodape": "Bolsas e cursos gratuitos · Online",
    "link": "https://www.dio.me/",
    "duracaoCategoria": null,
    "materiais": null,
    "idadeMin": null,
    "idadeMax": null,
    "inscricoes": null
  },
  {
    "id": "fundacao-bradesco",
    "nome": "Fundação Bradesco",
    "instituicao": "Fundação Bradesco",
    "descricao": "HTML, CSS, JavaScript, Python e banco de dados.",
    "areas": [
      "programacao",
      "design",
      "dados"
    ],
    "modalidades": [
      "online"
    ],
    "rodape": "Cursos gratuitos · Online",
    "link": "https://www.ev.org.br/",
    "duracaoCategoria": null,
    "materiais": null,
    "idadeMin": null,
    "idadeMax": null,
    "inscricoes": null
  },
  {
    "id": "microsoft-learn",
    "nome": "Microsoft Learn",
    "instituicao": "Microsoft Learn",
    "descricao": "Programação e desenvolvimento de aplicações.",
    "areas": [
      "programacao",
      "dados",
      "redes"
    ],
    "modalidades": [
      "online"
    ],
    "rodape": "Cursos gratuitos · Online",
    "link": "https://learn.microsoft.com/pt-br/training/",
    "duracaoCategoria": null,
    "materiais": null,
    "idadeMin": null,
    "idadeMax": null,
    "inscricoes": null
  },
  {
    "id": "recode",
    "nome": "Recode",
    "instituicao": "Recode",
    "descricao": "Formação em tecnologia, programação e desenvolvimento.",
    "areas": [
      "programacao",
      "design"
    ],
    "modalidades": [
      "online"
    ],
    "rodape": "Cursos gratuitos · Online",
    "link": "https://recode.org.br/formacoes/",
    "duracaoCategoria": null,
    "materiais": null,
    "idadeMin": null,
    "idadeMax": null,
    "inscricoes": null
  },
  {
    "id": "senai-sp",
    "nome": "SENAI-SP",
    "instituicao": "SENAI-SP",
    "descricao": "Cursos técnicos e livres em programação e tecnologia.",
    "areas": [
      "programacao",
      "redes"
    ],
    "modalidades": [
      "presencial",
      "hibrido"
    ],
    "rodape": "Cursos gratuitos e bolsas · Presencial e semipresencial",
    "link": "https://www.sp.senai.br/cursos/0/tecnologia-da-informacao-e-informatica",
    "duracaoCategoria": null,
    "materiais": null,
    "idadeMin": null,
    "idadeMax": null,
    "inscricoes": null
  },
  {
    "id": "qualifica-sp",
    "nome": "Qualifica SP",
    "instituicao": "Qualifica SP",
    "descricao": "Qualificação em programação e tecnologia.",
    "areas": [
      "programacao",
      "dados"
    ],
    "modalidades": [
      "online",
      "presencial"
    ],
    "rodape": "Cursos gratuitos · Presencial e online",
    "link": "https://www.qualificasp.sp.gov.br/",
    "duracaoCategoria": null,
    "materiais": null,
    "idadeMin": null,
    "idadeMax": null,
    "inscricoes": null
  },
  {
    "id": "senac-sp",
    "nome": "Senac SP",
    "instituicao": "Senac SP",
    "descricao": "Programação e desenvolvimento web.",
    "areas": [
      "programacao",
      "design"
    ],
    "modalidades": [
      "presencial",
      "hibrido"
    ],
    "rodape": "Programa de Gratuidade (PSG) · Presencial e semipresencial",
    "link": "https://www.senac.sp.gov.br/",
    "duracaoCategoria": null,
    "materiais": null,
    "idadeMin": null,
    "idadeMax": null,
    "inscricoes": null
  },
  {
    "id": "instituto-proa",
    "nome": "Instituto PROA",
    "instituicao": "Instituto PROA",
    "descricao": "Formação profissional gratuita para jovens com foco em empregabilidade, comunicação e preparação para o mercado de trabalho.",
    "areas": [
      "programacao",
      "design",
      "dados",
      "redes"
    ],
    "modalidades": [
      "online",
      "presencial"
    ],
    "rodape": "Formação gratuita · Presencial e online",
    "link": "https://www.proa.org.br/",
    "duracaoCategoria": null,
    "materiais": null,
    "idadeMin": null,
    "idadeMax": null,
    "inscricoes": null
  },
  {
    "id": "escola-do-trabalhador-4-0",
    "nome": "Escola do Trabalhador 4.0",
    "instituicao": "Escola do Trabalhador 4.0",
    "descricao": "Capacitação profissional gratuita em habilidades digitais, produtividade e preparação para o trabalho.",
    "areas": [
      "programacao",
      "design",
      "dados",
      "redes"
    ],
    "modalidades": [
      "online"
    ],
    "rodape": "Cursos gratuitos · Online",
    "link": "https://ead.escoladotrabalhador40.com.br/",
    "duracaoCategoria": null,
    "materiais": null,
    "idadeMin": null,
    "idadeMax": null,
    "inscricoes": null
  },
  {
    "id": "portal-cate",
    "nome": "Portal Cate",
    "instituicao": "Portal Cate",
    "descricao": "Cursos de programação, desenvolvimento e tecnologia.",
    "areas": [
      "programacao"
    ],
    "modalidades": [
      "online"
    ],
    "rodape": "Cursos gratuitos · Online",
    "link": "https://cate.prefeitura.sp.gov.br/",
    "duracaoCategoria": null,
    "materiais": null,
    "idadeMin": null,
    "idadeMax": null,
    "inscricoes": null
  },
  {
    "id": "fundacao-paulistana",
    "nome": "Fundação Paulistana",
    "instituicao": "Fundação Paulistana",
    "descricao": "Cursos de desenvolvimento Back-End e React.",
    "areas": [
      "programacao"
    ],
    "modalidades": [
      "online"
    ],
    "rodape": "Cursos gratuitos · Online",
    "link": "https://prefeitura.sp.gov.br/web/fundacao_paulistana",
    "duracaoCategoria": null,
    "materiais": null,
    "idadeMin": null,
    "idadeMax": null,
    "inscricoes": null
  },
  {
    "id": "kultivi",
    "nome": "Kultivi",
    "instituicao": "Kultivi",
    "descricao": "Cursos online com conteúdos de tecnologia e desenvolvimento.",
    "areas": [
      "programacao"
    ],
    "modalidades": [
      "online"
    ],
    "rodape": "Cursos gratuitos · Online",
    "link": "https://kultivi.com/cursos/tecnologia",
    "duracaoCategoria": null,
    "materiais": null,
    "idadeMin": null,
    "idadeMax": null,
    "inscricoes": null
  },
  {
    "id": "google-grow",
    "nome": "Google — Grow with Google",
    "instituicao": "Google — Grow with Google",
    "descricao": "Competências digitais e tecnologia.",
    "areas": [
      "design",
      "dados"
    ],
    "modalidades": [
      "online"
    ],
    "rodape": "Cursos gratuitos e bolsas · Online",
    "link": "https://grow.google/",
    "duracaoCategoria": null,
    "materiais": null,
    "idadeMin": null,
    "idadeMax": null,
    "inscricoes": null
  },
  {
    "id": "ibm-skillsbuild",
    "nome": "IBM SkillsBuild",
    "instituicao": "IBM SkillsBuild",
    "descricao": "Inteligência artificial, análise de dados e cibersegurança.",
    "areas": [
      "dados",
      "redes"
    ],
    "modalidades": [
      "online"
    ],
    "rodape": "Cursos gratuitos · Online",
    "link": "https://skillsbuild.org/",
    "duracaoCategoria": null,
    "materiais": null,
    "idadeMin": null,
    "idadeMax": null,
    "inscricoes": null
  },
  {
    "id": "santander-open-academy",
    "nome": "Santander Open Academy",
    "instituicao": "Santander Open Academy",
    "descricao": "Programação, dados e inteligência artificial.",
    "areas": [
      "dados"
    ],
    "modalidades": [
      "online"
    ],
    "rodape": "Bolsas e cursos gratuitos · Online",
    "link": "https://www.santanderopenacademy.com/",
    "duracaoCategoria": null,
    "materiais": null,
    "idadeMin": null,
    "idadeMax": null,
    "inscricoes": null
  },
  {
    "id": "avancatech",
    "nome": "AvançaTech",
    "instituicao": "AvançaTech",
    "descricao": "Tecnologia, programação e análise de dados.",
    "areas": [
      "dados"
    ],
    "modalidades": [
      "online"
    ],
    "rodape": "Cursos gratuitos · Online",
    "link": "https://cate.prefeitura.sp.gov.br/avancatech/",
    "duracaoCategoria": null,
    "materiais": null,
    "idadeMin": null,
    "idadeMax": null,
    "inscricoes": null
  },
  {
    "id": "cisco-networking-academy",
    "nome": "Cisco Networking Academy",
    "instituicao": "Cisco Networking Academy",
    "descricao": "Redes de computadores, programação e segurança digital.",
    "areas": [
      "redes"
    ],
    "modalidades": [
      "online"
    ],
    "rodape": "Cursos gratuitos · Online",
    "link": "https://www.netacad.com/",
    "duracaoCategoria": null,
    "materiais": null,
    "idadeMin": null,
    "idadeMax": null,
    "inscricoes": null
  }
];
