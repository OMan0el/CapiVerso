// CapiVerso — catálogo de CURSOS e PROGRAMAS específicos (verificado em 09/12/2026).
// Fontes oficiais estão em link e fonteOficial de cada registro.
// Valores null = não informado na página oficial; não interpretar como ausência de requisito.
// duracaoCategoria é classificação editorial estimada pela carga horária: até 24h=rápido,
// 25–60h=médio; mais de 60h ou 4+ meses=longo. NÃO é promessa do tempo de calendário.
// Materiais=true indica apoio explicitamente descrito (labs, infográficos, apostilas, atividades).
// Materiais=null indica que não foi possível confirmar MATERIAL DE APOIO EXTRA.
// O conteúdo normal do curso (vídeos/módulos) pode existir mesmo quando materiais=null.
// Os cursos PROA têm requisitos geográficos/escolares adicionais não coletados pelo quiz.
const catalogoProgramas = [
  {
    "id": "proa-plataforma",
    "nome": "Plataforma PROA — Preparação para o primeiro emprego",
    "instituicao": "Instituto PROA",
    "descricao": "Formação gratuita de autoconhecimento, projeto profissional, raciocínio lógico e comunicação; preparação para o trabalho (não é curso técnico de programação).",
    "areas": [],
    "modalidades": [
      "online"
    ],
    "cargaHoraria": null,
    "duracaoTexto": "3 meses",
    "duracaoCategoria": "medio",
    "materiais": null,
    "materiaisDescricao": "Aulas gravadas; aproximadamente 20 minutos por dia.",
    "idadeMin": 17,
    "idadeMax": 22,
    "escolaridade": "Cursando ou concluído o 3º ano do ensino médio em escola pública.",
    "requisitosExtra": "Residir em um dos 12 estados atendidos pelo Instituto PROA; participação no processo seletivo.",
    "situacaoInscricoes": "Pré-inscrição para turmas de 2027; inscrições de 2026 encerradas.",
    "statusInscricao": "pre_inscricao",
    "gratuito": true,
    "link": "https://conteudo.proa.org.br/plataforma-2027-pre-inscricao",
    "fonteOficial": "https://conteudo.proa.org.br/plataforma-2027-pre-inscricao",
    "ultimaVerificacao": "2026-12-09",
    "transversal": true
  },
  {
    "id": "proa-proprofissao",
    "nome": "PROPROFISSÃO — Desenvolvimento de Software Full Stack",
    "instituicao": "Instituto PROA",
    "descricao": "Formação semipresencial em programação full-stack (Java e Python), desenvolvimento de projetos e preparação profissional, na Grande São Paulo.",
    "areas": [
      "programacao"
    ],
    "modalidades": [
      "hibrido"
    ],
    "cargaHoraria": 440,
    "duracaoTexto": "6 meses",
    "duracaoCategoria": "longo",
    "materiais": true,
    "materiaisDescricao": "Aulas práticas, projetos e notebook informado como benefício do programa.",
    "idadeMin": 17,
    "idadeMax": 22,
    "escolaridade": "Cursando ou concluído o 3º ano do ensino médio em escola pública.",
    "requisitosExtra": "Residência na Grande São Paulo e participação do processo seletivo; confirme demais requisitos.",
    "situacaoInscricoes": "Consultar no portal as turmas e inscrições disponíveis.",
    "statusInscricao": "consultar",
    "gratuito": true,
    "link": "https://www.proa.org.br/proprofissa/",
    "fonteOficial": "https://www.proa.org.br/proprofissa/",
    "ultimaVerificacao": "2026-12-09",
    "transversal": false
  },
  {
    "id": "fb-fluencia",
    "nome": "FluêncIA em Inteligência Artificial",
    "instituicao": "Fundação Bradesco — Escola Virtual",
    "descricao": "Introdução à inteligência artificial generativa, prompts, produtividade e uso responsável de ferramentas de IA.",
    "areas": [
      "dados"
    ],
    "modalidades": [
      "online"
    ],
    "cargaHoraria": 4,
    "duracaoTexto": "4 horas",
    "duracaoCategoria": "rapido",
    "materiais": null,
    "materiaisDescricao": "Vídeos gravados e módulos digitais; não foi confirmada apostila para download.",
    "idadeMin": 16,
    "idadeMax": null,
    "escolaridade": "Não informa escolaridade mínima; curso sem pré-requisitos.",
    "requisitosExtra": "Ter cadastro na Escola Virtual e acesso à internet.",
    "situacaoInscricoes": "Matrícula oferecida no site; confirmar disponibilidade após cadastro.",
    "statusInscricao": "matricula_online",
    "gratuito": true,
    "link": "https://www.ev.org.br/cursos/fluencia",
    "fonteOficial": "https://www.ev.org.br/cursos/fluencia",
    "ultimaVerificacao": "2026-12-09",
    "transversal": false
  },
  {
    "id": "fb-ia-estudantes",
    "nome": "Inteligência Artificial para Estudantes",
    "instituicao": "Fundação Bradesco — Escola Virtual",
    "descricao": "Aplicação prática de IA nos estudos, pesquisas, textos e organização de tarefas.",
    "areas": [
      "dados"
    ],
    "modalidades": [
      "online"
    ],
    "cargaHoraria": 4,
    "duracaoTexto": "4 horas",
    "duracaoCategoria": "rapido",
    "materiais": null,
    "materiaisDescricao": "Videoaulas e atividades digitais.",
    "idadeMin": 16,
    "idadeMax": null,
    "escolaridade": "Não informa escolaridade mínima; FluêncIA é recomendação, não exigência.",
    "requisitosExtra": "Cadastro na Escola Virtual; curso FluêncIA recomendado.",
    "situacaoInscricoes": "Matrícula oferecida no site; confirmar disponibilidade após cadastro.",
    "statusInscricao": "matricula_online",
    "gratuito": true,
    "link": "https://www.ev.org.br/cursos/iaestudantes",
    "fonteOficial": "https://www.ev.org.br/cursos/iaestudantes",
    "ultimaVerificacao": "2026-12-09",
    "transversal": false
  },
  {
    "id": "fb-scratch-intro",
    "nome": "Introdução ao Scratch: Programação na Computação Criativa",
    "instituicao": "Fundação Bradesco — Escola Virtual",
    "descricao": "Conceitos de programação com blocos e criação de animações e jogos no Scratch.",
    "areas": [
      "programacao"
    ],
    "modalidades": [
      "online"
    ],
    "cargaHoraria": 6,
    "duracaoTexto": "6 horas",
    "duracaoCategoria": "rapido",
    "materiais": null,
    "materiaisDescricao": "Módulos didáticos digitais na plataforma.",
    "idadeMin": 18,
    "idadeMax": null,
    "escolaridade": "Não há pré-requisitos escolares informados.",
    "requisitosExtra": "Cadastro na Escola Virtual; prazo para concluir: 60 dias.",
    "situacaoInscricoes": "Matrícula oferecida no site; confirmar disponibilidade após cadastro.",
    "statusInscricao": "matricula_online",
    "gratuito": true,
    "link": "https://www.ev.org.br/cursos/introducao-ao-scratch-linguagem-de-programacao-na-computacao-criativa",
    "fonteOficial": "https://www.ev.org.br/cursos/introducao-ao-scratch-linguagem-de-programacao-na-computacao-criativa",
    "ultimaVerificacao": "2026-12-09",
    "transversal": false
  },
  {
    "id": "fb-scratch-fisica",
    "nome": "Scratch, suas extensões e computação física",
    "instituicao": "Fundação Bradesco — Escola Virtual",
    "descricao": "Introdução à computação física com extensões do Scratch e projetos com objetos físicos.",
    "areas": [
      "programacao"
    ],
    "modalidades": [
      "online"
    ],
    "cargaHoraria": 6,
    "duracaoTexto": "6 horas",
    "duracaoCategoria": "rapido",
    "materiais": null,
    "materiaisDescricao": "Módulos digitais; materiais físicos não são confirmados como fornecidos.",
    "idadeMin": 18,
    "idadeMax": null,
    "escolaridade": "Não há pré-requisitos escolares informados.",
    "requisitosExtra": "Cadastro na Escola Virtual; prazo para concluir: 60 dias.",
    "situacaoInscricoes": "Matrícula oferecida no site; confirmar disponibilidade após cadastro.",
    "statusInscricao": "matricula_online",
    "gratuito": true,
    "link": "https://www.ev.org.br/cursos/scratch-suas-extensoes-e-computacao-fisica",
    "fonteOficial": "https://www.ev.org.br/cursos/scratch-suas-extensoes-e-computacao-fisica",
    "ultimaVerificacao": "2026-12-09",
    "transversal": false
  },
  {
    "id": "fb-design-thinking",
    "nome": "Design Thinking para Educadores",
    "instituicao": "Fundação Bradesco — Escola Virtual",
    "descricao": "Design Thinking, empatia, ideação e prototipação aplicados ao contexto educacional (não é formação de UX/UI para produtos digitais).",
    "areas": [
      "design"
    ],
    "modalidades": [
      "online"
    ],
    "cargaHoraria": 20,
    "duracaoTexto": "20 horas",
    "duracaoCategoria": "rapido",
    "materiais": true,
    "materiaisDescricao": "Vídeos, ilustrações, infográficos e exemplos práticos.",
    "idadeMin": 18,
    "idadeMax": null,
    "escolaridade": "Não há pré-requisitos escolares informados.",
    "requisitosExtra": "Cadastro na Escola Virtual; prazo para concluir: 60 dias.",
    "situacaoInscricoes": "Matrícula oferecida no site; confirmar disponibilidade após cadastro.",
    "statusInscricao": "matricula_online",
    "gratuito": true,
    "link": "https://www.ev.org.br/cursos/design-thinking-para-educadores",
    "fonteOficial": "https://www.ev.org.br/cursos/design-thinking-para-educadores",
    "ultimaVerificacao": "2026-12-09",
    "transversal": false
  },
  {
    "id": "fb-github-ia",
    "nome": "Soluções de IA no GitHub",
    "instituicao": "Fundação Bradesco — Escola Virtual",
    "descricao": "GitHub Copilot, Codespaces e GitHub Actions aplicados ao desenvolvimento de software.",
    "areas": [
      "programacao",
      "dados"
    ],
    "modalidades": [
      "online"
    ],
    "cargaHoraria": 15,
    "duracaoTexto": "15 horas",
    "duracaoCategoria": "rapido",
    "materiais": null,
    "materiaisDescricao": "Três módulos didáticos digitais; material para download não confirmado.",
    "idadeMin": 16,
    "idadeMax": null,
    "escolaridade": "Não informa escolaridade mínima; FluêncIA e AI-900 são recomendados.",
    "requisitosExtra": "Cadastro na Escola Virtual; prazo para concluir: 60 dias.",
    "situacaoInscricoes": "Matrícula oferecida no site; confirmar disponibilidade após cadastro.",
    "statusInscricao": "matricula_online",
    "gratuito": true,
    "link": "https://www.ev.org.br/cursos/github",
    "fonteOficial": "https://www.ev.org.br/cursos/github",
    "ultimaVerificacao": "2026-12-09",
    "transversal": false
  },
  {
    "id": "fb-ai900",
    "nome": "AI-900 — Fundamentos de IA no Azure",
    "instituicao": "Fundação Bradesco — Escola Virtual",
    "descricao": "Conceitos de IA no Microsoft Azure e preparação conceitual para serviços de inteligência artificial.",
    "areas": [
      "dados"
    ],
    "modalidades": [
      "online"
    ],
    "cargaHoraria": 16,
    "duracaoTexto": "16 horas",
    "duracaoCategoria": "rapido",
    "materiais": true,
    "materiaisDescricao": "Videoaulas, transcrições, apostilas e materiais complementares para download.",
    "idadeMin": 16,
    "idadeMax": null,
    "escolaridade": "Não informa escolaridade mínima; FluêncIA é recomendação.",
    "requisitosExtra": "Cadastro na Escola Virtual; prazo para concluir: 60 dias.",
    "situacaoInscricoes": "Matrícula oferecida no site; confirmar disponibilidade após cadastro.",
    "statusInscricao": "matricula_online",
    "gratuito": true,
    "link": "https://www.ev.org.br/cursos/AI900Azure",
    "fonteOficial": "https://www.ev.org.br/cursos/AI900Azure",
    "ultimaVerificacao": "2026-12-09",
    "transversal": false
  },
  {
    "id": "cisco-cyber",
    "nome": "Introduction to Cybersecurity",
    "instituicao": "Cisco Networking Academy",
    "descricao": "Fundamentos de cibersegurança, proteção de dados e ameaças digitais.",
    "areas": [
      "redes"
    ],
    "modalidades": [
      "online"
    ],
    "cargaHoraria": 6,
    "duracaoTexto": "6 horas",
    "duracaoCategoria": "rapido",
    "materiais": true,
    "materiaisDescricao": "Módulos, testes e 7 laboratórios digitais.",
    "idadeMin": null,
    "idadeMax": null,
    "escolaridade": null,
    "requisitosExtra": "Não há requisito de escolaridade ou idade publicado na página do curso; confira o cadastro.",
    "situacaoInscricoes": "Curso gratuito e autoinstrucional com botão para iniciar.",
    "statusInscricao": "autoinstrucional",
    "gratuito": true,
    "link": "https://www.netacad.com/courses/introduction-to-cybersecurity",
    "fonteOficial": "https://www.netacad.com/courses/introduction-to-cybersecurity",
    "ultimaVerificacao": "2026-12-09",
    "transversal": false
  },
  {
    "id": "cisco-networking",
    "nome": "Networking Basics",
    "instituicao": "Cisco Networking Academy",
    "descricao": "Redes de computadores, dispositivos, protocolos, endereçamento IP e testes de rede.",
    "areas": [
      "redes"
    ],
    "modalidades": [
      "online"
    ],
    "cargaHoraria": 22,
    "duracaoTexto": "22 horas",
    "duracaoCategoria": "rapido",
    "materiais": true,
    "materiaisDescricao": "Módulos interativos e 13 laboratórios.",
    "idadeMin": null,
    "idadeMax": null,
    "escolaridade": null,
    "requisitosExtra": "Não há requisito escolar ou etário específico publicado na página; confira o cadastro.",
    "situacaoInscricoes": "Curso gratuito e autoinstrucional com botão para iniciar.",
    "statusInscricao": "autoinstrucional",
    "gratuito": true,
    "link": "https://www.netacad.com/courses/networking-basics",
    "fonteOficial": "https://www.netacad.com/courses/networking-basics",
    "ultimaVerificacao": "2026-12-09",
    "transversal": false
  },
  {
    "id": "cisco-linux",
    "nome": "Linux Unhatched",
    "instituicao": "Cisco Networking Academy / NDG",
    "descricao": "Introdução à linha de comando do Linux com atividades práticas em máquinas virtuais.",
    "areas": [
      "programacao",
      "redes"
    ],
    "modalidades": [
      "online"
    ],
    "cargaHoraria": 8,
    "duracaoTexto": "8 horas",
    "duracaoCategoria": "rapido",
    "materiais": true,
    "materiaisDescricao": "Atividades guiadas em máquinas virtuais.",
    "idadeMin": null,
    "idadeMax": null,
    "escolaridade": null,
    "requisitosExtra": "Não há requisito escolar ou etário específico publicado na página; confira o cadastro.",
    "situacaoInscricoes": "Curso gratuito e autoinstrucional com botão para iniciar.",
    "statusInscricao": "autoinstrucional",
    "gratuito": true,
    "link": "https://www.netacad.com/pt/courses/linux-unhatched",
    "fonteOficial": "https://www.netacad.com/pt/courses/linux-unhatched",
    "ultimaVerificacao": "2026-12-09",
    "transversal": false
  },
  {
    "id": "cisco-ia-moderna",
    "nome": "Introdução à IA moderna",
    "instituicao": "Cisco Networking Academy",
    "descricao": "Visão computacional, tradução automática, chatbots e aplicações cotidianas de inteligência artificial.",
    "areas": [
      "dados"
    ],
    "modalidades": [
      "online"
    ],
    "cargaHoraria": 6,
    "duracaoTexto": "6 horas",
    "duracaoCategoria": "rapido",
    "materiais": true,
    "materiaisDescricao": "Módulos interativos e projeto prático aberto.",
    "idadeMin": null,
    "idadeMax": null,
    "escolaridade": null,
    "requisitosExtra": "Não há requisito escolar ou etário específico publicado na página; confira o cadastro.",
    "situacaoInscricoes": "Curso gratuito e autoinstrucional com botão para iniciar.",
    "statusInscricao": "autoinstrucional",
    "gratuito": true,
    "link": "https://www.netacad.com/courses/introduction-to-modern-ai?courseLang=pt-BR",
    "fonteOficial": "https://www.netacad.com/courses/introduction-to-modern-ai?courseLang=pt-BR",
    "ultimaVerificacao": "2026-12-09",
    "transversal": false
  },
  {
    "id": "cisco-data-python",
    "nome": "Data Science Essentials with Python",
    "instituicao": "Cisco Networking Academy",
    "descricao": "Introdução prática à ciência de dados usando Python, Pandas e Matplotlib.",
    "areas": [
      "dados",
      "programacao"
    ],
    "modalidades": [
      "online"
    ],
    "cargaHoraria": 40,
    "duracaoTexto": "40 horas",
    "duracaoCategoria": "medio",
    "materiais": true,
    "materiaisDescricao": "Projetos e 20 laboratórios práticos; conteúdo em inglês.",
    "idadeMin": null,
    "idadeMax": null,
    "escolaridade": null,
    "requisitosExtra": "Não há requisito escolar ou etário específico publicado na página; curso apresentado como nível intermediário.",
    "situacaoInscricoes": "Curso gratuito e autoinstrucional com botão para iniciar.",
    "statusInscricao": "autoinstrucional",
    "gratuito": true,
    "link": "https://www.netacad.com/courses/data-science-essentials-with-python",
    "fonteOficial": "https://www.netacad.com/courses/data-science-essentials-with-python",
    "ultimaVerificacao": "2026-12-09",
    "transversal": false
  },
  {
    "id": "cisco-hardware",
    "nome": "Computer Hardware Basics",
    "instituicao": "Cisco Networking Academy",
    "descricao": "Noções de componentes, manutenção e funcionamento de PCs, notebooks e dispositivos móveis.",
    "areas": [
      "redes"
    ],
    "modalidades": [
      "online"
    ],
    "cargaHoraria": 6,
    "duracaoTexto": "6 horas",
    "duracaoCategoria": "rapido",
    "materiais": true,
    "materiaisDescricao": "Módulos e 3 laboratórios práticos.",
    "idadeMin": null,
    "idadeMax": null,
    "escolaridade": null,
    "requisitosExtra": "Não há requisito escolar ou etário específico publicado na página; confira o cadastro.",
    "situacaoInscricoes": "Curso gratuito e autoinstrucional com botão para iniciar.",
    "statusInscricao": "autoinstrucional",
    "gratuito": true,
    "link": "https://www.netacad.com/courses/computer-hardware-basics",
    "fonteOficial": "https://www.netacad.com/courses/computer-hardware-basics",
    "ultimaVerificacao": "2026-12-09",
    "transversal": false
  },
  {
    "id": "evg-python",
    "nome": "Aprendendo com Python",
    "instituicao": "Escola Virtual de Governo / Enap",
    "descricao": "Programação introdutória em Python, voltada também a estudantes e iniciantes.",
    "areas": [
      "programacao",
      "dados"
    ],
    "modalidades": [
      "online"
    ],
    "cargaHoraria": 20,
    "duracaoTexto": "20 horas",
    "duracaoCategoria": "rapido",
    "materiais": true,
    "materiaisDescricao": "Módulos digitais da formação autoinstrucional; downloads extras não confirmados.",
    "idadeMin": null,
    "idadeMax": null,
    "escolaridade": null,
    "requisitosExtra": "Curso aberto a qualquer cidadão; nenhum requisito de escolaridade específico foi indicado.",
    "situacaoInscricoes": "Inscrição contínua e início imediato informados pela EV.G.",
    "statusInscricao": "abertas",
    "gratuito": true,
    "link": "https://www.escolavirtual.gov.br/curso/629",
    "fonteOficial": "https://www.escolavirtual.gov.br/curso/629",
    "ultimaVerificacao": "2026-12-09",
    "transversal": false
  },
  {
    "id": "evg-dados",
    "nome": "Introdução à Ciência de Dados — Tratamento de Dados",
    "instituicao": "Escola Virtual de Governo / Enap",
    "descricao": "Limpeza, redução, normalização e discretização de dados.",
    "areas": [
      "dados"
    ],
    "modalidades": [
      "online"
    ],
    "cargaHoraria": 2,
    "duracaoTexto": "2 horas",
    "duracaoCategoria": "rapido",
    "materiais": true,
    "materiaisDescricao": "Três módulos digitais; conteúdo de estudo disponibilizado na plataforma.",
    "idadeMin": null,
    "idadeMax": null,
    "escolaridade": null,
    "requisitosExtra": "Curso aberto a qualquer cidadão; nenhum requisito de escolaridade específico foi indicado.",
    "situacaoInscricoes": "Inscrição contínua; 10 dias para concluir após a matrícula.",
    "statusInscricao": "abertas",
    "gratuito": true,
    "link": "https://www.escolavirtual.gov.br/curso/1257",
    "fonteOficial": "https://www.escolavirtual.gov.br/curso/1257",
    "ultimaVerificacao": "2026-12-09",
    "transversal": false
  },
  {
    "id": "evg-ux",
    "nome": "UX: Como Melhorar a Experiência do Usuário no Serviço Público Digital",
    "instituicao": "Escola Virtual de Governo / Enap",
    "descricao": "Introdução à experiência do usuário e design centrado nas pessoas, aplicado a serviços digitais.",
    "areas": [
      "design"
    ],
    "modalidades": [
      "online"
    ],
    "cargaHoraria": 25,
    "duracaoTexto": "25 horas",
    "duracaoCategoria": "medio",
    "materiais": true,
    "materiaisDescricao": "Três módulos digitais e atividades de autoestudo.",
    "idadeMin": null,
    "idadeMax": null,
    "escolaridade": null,
    "requisitosExtra": "Curso aberto a qualquer cidadão; público de referência é quem trabalha com serviços digitais.",
    "situacaoInscricoes": "Inscrição contínua; 30 dias para concluir após a matrícula.",
    "statusInscricao": "abertas",
    "gratuito": true,
    "link": "https://www.escolavirtual.gov.br/curso/537",
    "fonteOficial": "https://www.escolavirtual.gov.br/curso/537",
    "ultimaVerificacao": "2026-12-09",
    "transversal": false
  },
  {
    "id": "evg-app-design",
    "nome": "Design de Aplicativos na Transformação Digital",
    "instituicao": "Escola Virtual de Governo / Enap",
    "descricao": "Pesquisa de usuários, prototipação de aplicativos, testes de usabilidade e design mobile.",
    "areas": [
      "design"
    ],
    "modalidades": [
      "online"
    ],
    "cargaHoraria": 25,
    "duracaoTexto": "25 horas",
    "duracaoCategoria": "medio",
    "materiais": true,
    "materiaisDescricao": "Seis módulos didáticos na plataforma.",
    "idadeMin": null,
    "idadeMax": null,
    "escolaridade": null,
    "requisitosExtra": "Curso aberto a qualquer cidadão; enfoque em aplicações de serviços públicos.",
    "situacaoInscricoes": "Inscrição contínua; 30 dias para concluir após a matrícula.",
    "statusInscricao": "abertas",
    "gratuito": true,
    "link": "https://www.escolavirtual.gov.br/curso/803",
    "fonteOficial": "https://www.escolavirtual.gov.br/curso/803",
    "ultimaVerificacao": "2026-12-09",
    "transversal": false
  },
  {
    "id": "evg-ux-writing",
    "nome": "UX Writing para Transformação Digital",
    "instituicao": "Escola Virtual de Governo / Enap",
    "descricao": "Escrita de interfaces, clareza de textos e linguagem centrada no usuário.",
    "areas": [
      "design"
    ],
    "modalidades": [
      "online"
    ],
    "cargaHoraria": 25,
    "duracaoTexto": "25 horas",
    "duracaoCategoria": "medio",
    "materiais": true,
    "materiaisDescricao": "Quatro módulos digitais e atividades de autoestudo.",
    "idadeMin": null,
    "idadeMax": null,
    "escolaridade": null,
    "requisitosExtra": "Curso aberto a qualquer cidadão; enfoque em produtos digitais da administração pública.",
    "situacaoInscricoes": "Inscrição contínua; 30 dias para concluir após a matrícula.",
    "statusInscricao": "abertas",
    "gratuito": true,
    "link": "https://www.escolavirtual.gov.br/curso/813",
    "fonteOficial": "https://www.escolavirtual.gov.br/curso/813",
    "ultimaVerificacao": "2026-12-09",
    "transversal": false
  }
];
