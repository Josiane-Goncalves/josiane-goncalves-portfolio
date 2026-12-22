import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  pt: {
    translation: {
      common: {
        profile: "Perfil",
        projects: "Projetos",
        experience: "Experiência",
        languageSelector: "Selecionar idioma",
      },

      profile: {
        role: "Desenvolvedora Full Stack",
        greeting: "Olá, eu sou a Josiane.",
        trajectory:
          "Minha trajetória une saúde, Engenharia Clínica e desenvolvimento de software. Depois de anos trabalhando com pessoas, equipamentos e processos críticos, passei a transformar problemas reais em soluções digitais.",
        practice:
          "Hoje desenvolvo aplicações com atenção a requisitos, arquitetura, testes, documentação e entregas incrementais.",
        statusLabel: "Status",
        availability: "Disponível para oportunidades",
      },

      missions: {
        title: "Mission Files",
        index: "Índice de missões",
        carouselLabel: "Carrossel de missões",
        selectMission: "Selecionar missão {{title}}",
        repositoryAction: "GitHub // Repositório",
        repositoryPending: "URL do repositório pendente",
        repositoryUnavailable:
          "Repositório de {{title}} aguardando URL confirmada",
        openRepositoryOnGithub:
          "Abrir repositório do {{title}} no GitHub",
        currentMissionLabel: "{{code}} // {{title}} selecionada",
        previousMission: "Missão anterior",
        nextMission: "Próxima missão",
        previous: "Anterior",
        next: "Próxima",
        selectedMission: "Missão selecionada",
        defined: "definidas",
        openFile: "Abrir arquivo {{title}}",
        openFileAction: "Abrir arquivo",
        closeFile: "Fechar arquivo {{title}}",
        close: "Fechar",
        recordStatus: "Status do arquivo",
        detailLabel: "Arquivo da missão {{title}}",
        viewRepository: "Ver repositório",
        openSystem: "Abrir sistema",
        technologies: "Tecnologias",
        status: {
          documenting: "Em documentação",
          inDevelopment: "Em desenvolvimento",
          operational: "Operacional",
          paused: "Pausado",
          caseStudy: "Estudo de caso",
          planned: "Planejado",
          pending: "Evidência pendente",
        },
        sections: {
          context: "Contexto",
          problem: "Problema",
          solution: "Solução",
          requirements: "Requisitos",
          architecture: "Arquitetura",
          frontend: "Frontend",
          backend: "Backend",
          api: "API",
          database: "Banco de dados",
          testing: "Testes",
          security: "Segurança",
          documentation: "Documentação",
          deployment: "Deploy",
          challenges: "Desafios",
          learnings: "Aprendizados",
        },
        evidence: {
          requirements: "Requisitos",
          architecture: "Arquitetura",
          apis: "APIs e integrações",
          data: "Banco de dados",
          tests: "Testes e TDD",
          documentation: "Documentação",
          security: "Segurança",
          deploy: "Deploy",
        },
        items: {
          medAsset: {
            title: "MedAsset",
            summary:
              "Aplicação full stack para cadastro e consulta de equipamentos médico-hospitalares, com rastreabilidade por número de série e patrimônio.",
            sections: {
              context:
                "Projeto inspirado em rotinas reais de engenharia clínica, em que a identificação e o controle de equipamentos sustentam a confiabilidade dos registros.",
              problem:
                "Registros de equipamentos precisam de identificação única e dados consistentes: duplicidades de número de série ou patrimônio comprometem a rastreabilidade dos ativos.",
              solution:
                "Cadastro, listagem, consulta de detalhes, edição e exclusão com confirmação. Número de série é obrigatório e único; patrimônio é opcional e único quando informado.",
              architecture:
                "Frontend em React e TypeScript consumindo uma API NestJS organizada em controller, service e repository. As regras de negócio ficam no service, a persistência usa Prisma com PostgreSQL e constraints de unicidade no banco, e o ambiente local sobe com Docker Compose.",
              testing:
                "Testes de regras de negócio, persistência e contrato HTTP com Jest e Supertest, e testes de interface com Testing Library.",
              learnings:
                "Separar responsabilidades de forma proporcional ao escopo, validar entradas também no backend e traduzir conflitos de unicidade e registros inexistentes em respostas HTTP adequadas (400, 404 e 409). Próximas evoluções: busca e filtros, histórico de manutenção, autenticação com perfis de acesso e pipeline de CI.",
            },
          },
          novaTech: {
            title: "Nova Tech",
            summary:
              "Estudo conceitual de arquitetura AWS serverless para um e-commerce fictício, com foco em CDN, segurança, escalabilidade e custos.",
            sections: {
              context:
                "Estudo individual que evoluiu de um trabalho acadêmico da Escola da Nuvem, durante a preparação para a certificação AWS Certified Solutions Architect – Associate.",
              problem:
                "Uma plataforma de e-commerce fictícia, com público concentrado no Brasil, precisa entregar conteúdo com baixa latência e atender operações dinâmicas dentro de um orçamento máximo de US$ 500/mês.",
              solution:
                "Arquitetura que separa o conteúdo estático das operações dinâmicas, documentada com requisitos, decisões técnicas e uma estimativa preliminar de US$ 85,49/mês na AWS Pricing Calculator. A infraestrutura não foi provisionada na AWS.",
              architecture:
                "CloudFront distribui os arquivos de um bucket S3 privado com Origin Access Control; API Gateway, Lambda e DynamoDB On-Demand atendem as operações dinâmicas na região sa-east-1. O diagrama foi elaborado no draw.io.",
              security:
                "Controles planejados em camadas: bucket S3 sem acesso público com OAC, HTTPS, Web ACLs do AWS WAF para CloudFront e API Gateway, autenticação com Cognito e permissões IAM de menor privilégio. Os controles foram projetados e documentados, mas não implementados nem testados em uma conta AWS.",
              learnings:
                "Justificar cada serviço a partir de requisitos de negócio, aplicar o modelo de responsabilidade compartilhada e reconhecer as limitações de uma estimativa de custos feita sem implantação real.",
            },
          },
          portfolio: {
            title: "Portfólio",
            summary:
              "Portfólio pessoal bilíngue, publicado na Vercel, que reúne trajetória, formação e projetos.",
            sections: {
              context:
                "Portfólio que conecta minha trajetória em saúde e engenharia clínica ao desenvolvimento de software, reunindo experiência, formação e projetos.",
              solution:
                "Aplicação de página única com conteúdo em português e inglês, em que cada projeto exibe apenas as seções e os links confirmados. A versão em produção está publicada na Vercel.",
              frontend:
                "Construído com React, TypeScript e Vite, com estilos em Tailwind CSS e CSS próprio, e textos centralizados no i18next para alternar entre PT e EN.",
              testing:
                "Testes com Vitest e Testing Library verificam a integridade dos dados dos projetos, a navegação do carrossel, os nomes acessíveis dos links e a disponibilidade dos textos nos dois idiomas.",
            },
          },
        },
      },

      engineering: {
        title: "Engineering Matrix",
        logTitle: "Engineering Log",
        coreTechnologies: "Tecnologias principais",
        coverage: "Áreas de engenharia",
        verificationPending: "Verificação pendente",
        logEmpty:
          "Histórico profissional verificado aguardando conteúdo confirmado.",
        status: {
          mapping: "Evidência em mapeamento",
        },
        tracks: {
          requirements: "Requisitos",
          architecture: "Arquitetura",
          apis: "APIs e integrações",
          data: "Banco de dados",
          tests: "Testes e TDD",
          documentation: "Documentação",
          security: "Segurança",
          deploy: "Deploy",
        },
        areas: {
          frontend: "Frontend",
          backend: "Backend / APIs",
          data: "Data",
          cloud: "Cloud / Infrastructure",
          engineering: "Engineering",
          delivery: "Environment / Delivery",
        },
        capabilities: {
          restApis: "APIs REST",
          frontendBackendIntegration: "Integração front-end/backend",
          validation: "Validação",
          dataModeling: "Modelagem de dados",
          requirements: "Requisitos",
          businessRules: "Regras de negócio",
          technicalDocumentation: "Documentação técnica",
          componentization: "Componentização",
          testingFundamentals: "Fundamentos de testes",
          tddWhenApplicable: "TDD quando aplicável",
          awsFundamentals: "AWS // Fundamentos",
        },
      },

      professional: {
        trajectoryMapped: "Trajetória mapeada",
        trajectory:
          "Minha experiência em saúde e Engenharia Clínica reúne problemas reais, processos, sistemas corporativos e ambientes críticos. Esse contexto acompanha minha formação em Análise e Desenvolvimento de Sistemas e o desenvolvimento dos meus projetos de software.",
        experienceTitle: "Experiência profissional",
        educationTitle: "Formação",
        processTitle: "Engineering Process",
        workflowTitle: "Engineering Workflow",
        workflowDescription:
          "Parto do problema e do contexto de uso para definir requisitos, regras de negócio e critérios de aceitação. A implementação é conduzida em etapas pequenas, acompanhadas por testes, validação e documentação antes da entrega. Uso ferramentas de IA com papéis definidos: ChatGPT e Claude no refinamento de ideias e na revisão, Gemini na pesquisa e na documentação, e Claude Code na implementação em fatias pequenas. Eu defino o escopo, reviso cada fatia e só faço o commit depois dos testes e da minha aprovação.",
        incrementalTitle: "Desenvolvimento incremental",
        incrementalDescription:
          "Divido o desenvolvimento em entregas pequenas e verificáveis. Cada ciclo possui escopo e critérios de aceitação definidos; implemento, testo, valido o resultado e só então avanço para a próxima entrega.",
        incrementalStatement:
          "O desenvolvimento avança em pequenas entregas verificáveis.",
        whenApplicable: "Quando aplicável",
        tddWhenApplicable: "TDD quando aplicável.",
        tddDescription:
          "Testes orientam a implementação quando o comportamento pode ser definido antes do código.",
        experiences: {
          spdm: {
            track: "Engineering Clinical Operations",
            role: "Auxiliar Técnico em Equipamentos Médicos",
            period: "abr/2020 — atual",
            summary:
              "Instalação e suporte técnico, diagnóstico inicial de falhas, acompanhamento de equipamentos, orientação de usuários, registros, controle de movimentação e rastreabilidade. O conhecimento desse domínio inspirou o desenvolvimento do MedAsset.",
          },
          umc: {
            track: "Critical Operations",
            role: "Técnica de Enfermagem",
            period: "mai/2025 — jan/2026",
            summary:
              "Utilização de sistemas corporativos, registro e validação de informações, atuação com dados sensíveis, organização, comunicação multidisciplinar e resolução de problemas em ambiente crítico e de alta demanda.",
          },
          smr: {
            track: "Pre-hospital / Emergency Operations",
            role: "Socorrista",
            period: "nov/2018 — abr/2021",
            summary:
              "Atendimento pré-hospitalar em situações de urgência e emergência, avaliação inicial de vítimas, estabilização clínica, aplicação de protocolos de atendimento e segurança e trabalho integrado com equipes de resgate e saúde.",
          },
        },
        skills: {
          technicalSupport: "Suporte técnico",
          failureAnalysis: "Análise de falhas",
          userTraining: "Treinamento de usuários",
          records: "Registro de informações",
          movementControl: "Controle de movimentação",
          traceability: "Rastreabilidade",
          corporateSystems: "Sistemas corporativos",
          dataAccuracy: "Precisão de dados",
          sensitiveInformation: "Informações sensíveis",
          organization: "Organização",
          multidisciplinaryCommunication: "Comunicação multidisciplinar",
          problemSolving: "Resolução de problemas",
          highDemandEnvironment: "Ambiente de alta demanda",
          criticalDecisionMaking: "Decisão em contexto crítico",
          protocolExecution: "Execução de protocolos",
          rapidAssessment: "Avaliação rápida de cenário",
          teamCommunication: "Comunicação em equipe",
          safety: "Segurança",
          prioritization: "Priorização",
        },
        education: {
          ads: {
            course: "Tecnologia em Análise e Desenvolvimento de Sistemas",
            status: "Concluído em 2026",
          },
          nursing: {
            course: "Técnico em Enfermagem",
            status: "Concluído",
          },
        },
        workflow: {
          discovery: "Discovery",
          requirements: "Requisitos",
          businessRules: "Regras de negócio",
          modeling: "Modelagem",
          test: "Teste",
          testing: "Testes",
          implementation: "Implementação",
          refactor: "Refatoração",
          validation: "Validação",
          documentation: "Documentação",
          delivery: "Entrega",
        },
        workflowGroups: {
          discovery: "Discovery",
          define: "Definir",
          build: "Construir",
          verify: "Verificar",
          document: "Documentar",
          deliver: "Entregar",
        },
        practices: {
          problem: "Problema",
          context: "Contexto",
          requirements: "Requisitos",
          businessRules: "Regras de negócio",
          acceptanceCriteria: "Critérios de aceitação",
          modeling: "Modelagem",
          documentation: "Documentação",
          smallDeliveries: "Pequenas entregas",
          implementation: "Implementação",
          componentization: "Componentização",
          tests: "Testes",
          validation: "Validação antes de avançar",
          refactor: "Refatoração",
          technicalDocumentation: "Documentação técnica",
          decisions: "Decisões",
          versionControl: "Git/GitHub",
          build: "Build",
          deploymentWhenApplicable: "Deploy quando aplicável",
        },
        incrementalCycle: {
          define: "Definir",
          implement: "Implementar",
          test: "Testar",
          validate: "Validar",
          refine: "Refinar",
          nextDelivery: "Próxima entrega",
        },
      },

      systemStatus: {
        title: "VISÃO DO SISTEMA",
        items: {
          languages: "Idiomas",
          missions: "Mission Files",
          engineering: "Engenharia",
        },
        values: {
          bilingual: "PT / EN",
          threeProjects: "03 projetos",
          matrixAndLog: "Matrix + Log",
        },
      },

      quickContact: {
        title: "ACESSO RÁPIDO",
        navigationLabel: "Acesso rápido",
        resumeLabel: "Currículo",
      },

      availability: {
        title: "Disponibilidade",
        rolesLabel: "Cargos",
        workModesLabel: "Modalidade",
        locationLabel: "Local",
        contactLabel: "Entrar em contato",
        roles: {
          fullStack: "Desenvolvedora Full Stack",
          backEnd: "Desenvolvedora Back-end",
          frontEnd: "Desenvolvedora Front-end",
        },
        workModes: {
          onSite: "Presencial",
          hybrid: "Híbrido",
          remote: "Remoto",
        },
      },

      softSkills: {
        title: "Soft Skills",
        insightsLabel: "Insights humanos // 01",
        items: {
          problemSolving: "Resolução de Problemas",
          adaptability: "Adaptabilidade",
          teamwork: "Trabalho em Equipe",
          communication: "Comunicação",
          proactivity: "Proatividade",
          emotionalIntelligence: "Inteligência Emocional",
        },
      },

      certifications: {
        title: "Formação & Certificações",
        education: "Formação",
        certification: "Certificação",
        training: "Formações complementares",
        recordsConfirmed: "Registros confirmados",
        verificationPending: "Verificação pendente",
        empty:
          "Credenciais verificadas aguardando conteúdo confirmado para publicação.",
      },

      healthTech: {
        condition: {
          title: "CONDITION",
          status: "STABLE",
          link: "HEALTH + TECH LINKED",
        },
        clinicalSignal: {
          signalLabel: "SINAL CLÍNICO",
          signalCaption:
            "Experiência em saúde aplicada à engenharia de software.",
          signalState: "SINAL // REGULAR",
        },
      },

      shell: {
        systemHeader: "Cabeçalho do sistema",
        systemInterface: "Interface de operações de software",
        primaryWorkspace: "Interface operacional principal",
        systemModules: "Módulos do sistema",
        primaryNavigation: "Navegação principal",
        mobileNavigation: "Navegação móvel",
        skipToContent: "Pular para o conteúdo",
        commandIndex: "Índice de comando",
        systemOnline: "Sistema online",
        operativeRecord: "Registro da operadora",
        coreStack: "Stack principal",
        identitySignature: "Understand // Build // Validate",
        operativeName: "Operadora Josiane Gonçalves",
        visualChannel: "Canal visual",
        characterAlt:
          "Representação estilizada de Josiane Gonçalves segurando um notebook.",
        contactHud: "Nó de contato",
        contactChannels: "Canais de contato",
        curriculum: "Currículo",
        downloadResume: "Baixar currículo em PDF",
      },
    },
  },

  en: {
    translation: {
      common: {
        profile: "Profile",
        projects: "Projects",
        experience: "Experience",
        languageSelector: "Select language",
      },

      profile: {
        role: "Full Stack Developer",
        greeting: "Hello, I'm Josiane.",
        trajectory:
          "My journey combines healthcare, Clinical Engineering and software development. After years working with people, equipment and critical processes, I began turning real-world problems into digital solutions.",
        practice:
          "Today I develop applications with attention to requirements, architecture, testing, documentation and incremental delivery.",
        statusLabel: "Status",
        availability: "Open to opportunities",
      },

      missions: {
        title: "Mission Files",
        index: "Mission index",
        carouselLabel: "Mission carousel",
        selectMission: "Select mission {{title}}",
        repositoryAction: "GitHub // Repository",
        repositoryPending: "Repository URL pending",
        repositoryUnavailable:
          "{{title}} repository awaiting a confirmed URL",
        openRepositoryOnGithub:
          "Open {{title}} repository on GitHub",
        currentMissionLabel: "{{code}} // {{title}} selected",
        previousMission: "Previous mission",
        nextMission: "Next mission",
        previous: "Previous",
        next: "Next",
        selectedMission: "Selected mission",
        defined: "defined",
        openFile: "Open file {{title}}",
        openFileAction: "Open file",
        closeFile: "Close file {{title}}",
        close: "Close",
        recordStatus: "File status",
        detailLabel: "Mission file {{title}}",
        viewRepository: "View repository",
        openSystem: "Open system",
        technologies: "Technologies",
        status: {
          documenting: "Being documented",
          inDevelopment: "In development",
          operational: "Operational",
          paused: "Paused",
          caseStudy: "Case study",
          planned: "Planned",
          pending: "Evidence pending",
        },
        sections: {
          context: "Context",
          problem: "Problem",
          solution: "Solution",
          requirements: "Requirements",
          architecture: "Architecture",
          frontend: "Frontend",
          backend: "Backend",
          api: "API",
          database: "Database",
          testing: "Testing",
          security: "Security",
          documentation: "Documentation",
          deployment: "Deployment",
          challenges: "Challenges",
          learnings: "Learnings",
        },
        evidence: {
          requirements: "Requirements",
          architecture: "Architecture",
          apis: "APIs and integrations",
          data: "Database",
          tests: "Tests and TDD",
          documentation: "Documentation",
          security: "Security",
          deploy: "Deployment",
        },
        items: {
          medAsset: {
            title: "MedAsset",
            summary:
              "Full stack application for registering and consulting medical and hospital equipment, with traceability by serial number and asset tag.",
            sections: {
              context:
                "Project inspired by real clinical engineering routines, where equipment identification and control underpin reliable records.",
              problem:
                "Equipment records need unique identification and consistent data: duplicate serial numbers or asset tags compromise asset traceability.",
              solution:
                "Create, list, view details, edit and delete with confirmation. The serial number is required and unique; the asset tag is optional and unique when provided.",
              architecture:
                "A React and TypeScript frontend consumes a NestJS API organized into controller, service and repository. Business rules live in the service, persistence uses Prisma with PostgreSQL and database uniqueness constraints, and the local environment runs with Docker Compose.",
              testing:
                "Business rule, persistence and HTTP contract tests with Jest and Supertest, and UI tests with Testing Library.",
              learnings:
                "Separating responsibilities in proportion to the scope, validating input on the backend as well, and translating uniqueness conflicts and missing records into proper HTTP responses (400, 404 and 409). Next steps: search and filters, maintenance history, authentication with access profiles and a CI pipeline.",
            },
          },
          novaTech: {
            title: "Nova Tech",
            summary:
              "Conceptual AWS serverless architecture study for a fictional e-commerce platform, focused on CDN, security, scalability and cost.",
            sections: {
              context:
                "Individual study that evolved from an Escola da Nuvem academic project, during preparation for the AWS Certified Solutions Architect – Associate certification.",
              problem:
                "A fictional e-commerce platform, with an audience concentrated in Brazil, needs to deliver content with low latency and handle dynamic operations within a maximum budget of US$ 500/month.",
              solution:
                "An architecture that separates static content from dynamic operations, documented with requirements, technical decisions and a preliminary estimate of US$ 85.49/month in the AWS Pricing Calculator. The infrastructure was not provisioned on AWS.",
              architecture:
                "CloudFront serves files from a private S3 bucket using Origin Access Control; API Gateway, Lambda and DynamoDB On-Demand handle dynamic operations in the sa-east-1 region. The diagram was built in draw.io.",
              security:
                "Layered controls planned: S3 bucket without public access using OAC, HTTPS, AWS WAF Web ACLs for CloudFront and API Gateway, Cognito authentication and least-privilege IAM permissions. The controls were designed and documented, but not implemented or tested in an AWS account.",
              learnings:
                "Justifying each service from business requirements, applying the shared responsibility model and recognizing the limits of a cost estimate made without a real deployment.",
            },
          },
          portfolio: {
            title: "Portfolio",
            summary:
              "Bilingual personal portfolio, deployed on Vercel, bringing together career path, education and projects.",
            sections: {
              context:
                "Portfolio connecting my background in healthcare and clinical engineering to software development, bringing together experience, education and projects.",
              solution:
                "Single-page application with content in Portuguese and English, where each project shows only confirmed sections and links. The production version is deployed on Vercel.",
              frontend:
                "Built with React, TypeScript and Vite, styled with Tailwind CSS and custom CSS, with text centralized in i18next to switch between PT and EN.",
              testing:
                "Vitest and Testing Library tests check project data integrity, carousel navigation, accessible link names and text availability in both languages.",
            },
          },
        },
      },

      engineering: {
        title: "Engineering Matrix",
        logTitle: "Engineering Log",
        coreTechnologies: "Core technologies",
        coverage: "Engineering areas",
        verificationPending: "Verification pending",
        logEmpty:
          "Verified professional history is awaiting confirmed content.",
        status: {
          mapping: "Evidence mapping in progress",
        },
        tracks: {
          requirements: "Requirements",
          architecture: "Architecture",
          apis: "APIs and integrations",
          data: "Database",
          tests: "Tests and TDD",
          documentation: "Documentation",
          security: "Security",
          deploy: "Deployment",
        },
        areas: {
          frontend: "Frontend",
          backend: "Backend / APIs",
          data: "Data",
          cloud: "Cloud / Infrastructure",
          engineering: "Engineering",
          delivery: "Environment / Delivery",
        },
        capabilities: {
          restApis: "REST APIs",
          frontendBackendIntegration: "Front-end/backend integration",
          validation: "Validation",
          dataModeling: "Data modeling",
          requirements: "Requirements",
          businessRules: "Business rules",
          technicalDocumentation: "Technical documentation",
          componentization: "Componentization",
          testingFundamentals: "Testing fundamentals",
          tddWhenApplicable: "TDD when applicable",
          awsFundamentals: "AWS // Fundamentals",
        },
      },

      professional: {
        trajectoryMapped: "Trajectory mapped",
        trajectory:
          "My experience in healthcare and Clinical Engineering brings together real problems, processes, corporate systems and critical environments. This context accompanies my education in Systems Analysis and Development and the development of my software projects.",
        experienceTitle: "Professional experience",
        educationTitle: "Education",
        processTitle: "Engineering Process",
        workflowTitle: "Engineering Workflow",
        workflowDescription:
          "I start from the problem and usage context to define requirements, business rules and acceptance criteria. Implementation is carried out in small steps, supported by testing, validation and documentation before delivery. I use AI tools in defined roles: ChatGPT and Claude for refining ideas and reviewing, Gemini for research and documentation, and Claude Code for implementation in small slices. I define the scope, review each slice and only commit after the tests pass and I approve the change.",
        incrementalTitle: "Incremental Delivery",
        incrementalDescription:
          "I divide development into small, verifiable deliveries. Each cycle has a defined scope and acceptance criteria; I implement, test and validate the result before moving to the next delivery.",
        incrementalStatement:
          "Development advances through small, verifiable deliveries.",
        whenApplicable: "When applicable",
        tddWhenApplicable: "TDD when applicable.",
        tddDescription:
          "Tests guide implementation when behavior can be defined before the code.",
        experiences: {
          spdm: {
            track: "Engineering Clinical Operations",
            role: "Medical Equipment Technical Assistant",
            period: "Apr/2020 — present",
            summary:
              "Technical installation and support, initial failure diagnosis, equipment monitoring, user guidance, records, movement control and traceability. Knowledge of this domain inspired the development of MedAsset.",
          },
          umc: {
            track: "Critical Operations",
            role: "Nursing Technician",
            period: "May/2025 — Jan/2026",
            summary:
              "Use of corporate systems, recording and validation of information, work with sensitive data, organization, multidisciplinary communication and problem solving in a critical, high-demand environment.",
          },
          smr: {
            track: "Pre-hospital / Emergency Operations",
            role: "Emergency Responder",
            period: "Nov/2018 — Apr/2021",
            summary:
              "Pre-hospital care in urgent and emergency situations, initial victim assessment, clinical stabilization, application of care and safety protocols, and integrated work with rescue and healthcare teams.",
          },
        },
        skills: {
          technicalSupport: "Technical support",
          failureAnalysis: "Failure analysis",
          userTraining: "User training",
          records: "Information records",
          movementControl: "Movement control",
          traceability: "Traceability",
          corporateSystems: "Corporate systems",
          dataAccuracy: "Data accuracy",
          sensitiveInformation: "Sensitive information",
          organization: "Organization",
          multidisciplinaryCommunication: "Multidisciplinary communication",
          problemSolving: "Problem solving",
          highDemandEnvironment: "High-demand environment",
          criticalDecisionMaking: "Decision-making in critical contexts",
          protocolExecution: "Protocol execution",
          rapidAssessment: "Rapid scenario assessment",
          teamCommunication: "Team communication",
          safety: "Safety",
          prioritization: "Prioritization",
        },
        education: {
          ads: {
            course: "Technology in Systems Analysis and Development",
            status: "Completed in 2026",
          },
          nursing: {
            course: "Nursing Technician",
            status: "Completed",
          },
        },
        workflow: {
          discovery: "Discovery",
          requirements: "Requirements",
          businessRules: "Business rules",
          modeling: "Modeling",
          test: "Test",
          testing: "Testing",
          implementation: "Implementation",
          refactor: "Refactor",
          validation: "Validation",
          documentation: "Documentation",
          delivery: "Delivery",
        },
        workflowGroups: {
          discovery: "Discovery",
          define: "Define",
          build: "Build",
          verify: "Verify",
          document: "Document",
          deliver: "Deliver",
        },
        practices: {
          problem: "Problem",
          context: "Context",
          requirements: "Requirements",
          businessRules: "Business rules",
          acceptanceCriteria: "Acceptance criteria",
          modeling: "Modeling",
          documentation: "Documentation",
          smallDeliveries: "Small deliveries",
          implementation: "Implementation",
          componentization: "Componentization",
          tests: "Tests",
          validation: "Validation before advancing",
          refactor: "Refactor",
          technicalDocumentation: "Technical documentation",
          decisions: "Decisions",
          versionControl: "Git/GitHub",
          build: "Build",
          deploymentWhenApplicable: "Deploy when applicable",
        },
        incrementalCycle: {
          define: "Define",
          implement: "Implement",
          test: "Test",
          validate: "Validate",
          refine: "Refine",
          nextDelivery: "Next delivery",
        },
      },

      systemStatus: {
        title: "SYSTEM OVERVIEW",
        items: {
          languages: "Languages",
          missions: "Mission Files",
          engineering: "Engineering",
        },
        values: {
          bilingual: "PT / EN",
          threeProjects: "03 projects",
          matrixAndLog: "Matrix + Log",
        },
      },

      quickContact: {
        title: "QUICK ACCESS",
        navigationLabel: "Quick access",
        resumeLabel: "CV",
      },

      availability: {
        title: "Availability",
        rolesLabel: "Roles",
        workModesLabel: "Work mode",
        locationLabel: "Location",
        contactLabel: "Get in touch",
        roles: {
          fullStack: "Full Stack Developer",
          backEnd: "Back-end Developer",
          frontEnd: "Front-end Developer",
        },
        workModes: {
          onSite: "On-site",
          hybrid: "Hybrid",
          remote: "Remote",
        },
      },

      softSkills: {
        title: "Soft Skills",
        insightsLabel: "Human insights // 01",
        items: {
          problemSolving: "Problem Solving",
          adaptability: "Adaptability",
          teamwork: "Teamwork",
          communication: "Communication",
          proactivity: "Proactivity",
          emotionalIntelligence: "Emotional Intelligence",
        },
      },

      certifications: {
        title: "Education & Certifications",
        education: "Education",
        certification: "Certification",
        training: "Complementary training",
        recordsConfirmed: "Confirmed records",
        verificationPending: "Verification pending",
        empty:
          "Verified credentials are awaiting confirmed content for publication.",
      },

      healthTech: {
        condition: {
          title: "CONDITION",
          status: "STABLE",
          link: "HEALTH + TECH LINKED",
        },
        clinicalSignal: {
          signalLabel: "CLINICAL SIGNAL",
          signalCaption:
            "Healthcare experience applied to software engineering.",
          signalState: "SIGNAL // REGULAR",
        },
      },

      shell: {
        systemHeader: "System header",
        systemInterface: "Software operations interface",
        primaryWorkspace: "Primary operations interface",
        systemModules: "System modules",
        primaryNavigation: "Primary navigation",
        mobileNavigation: "Mobile navigation",
        skipToContent: "Skip to content",
        commandIndex: "Command index",
        systemOnline: "System online",
        operativeRecord: "Operator record",
        coreStack: "Core stack",
        identitySignature: "Understand // Build // Validate",
        operativeName: "Operator Josiane Gonçalves",
        visualChannel: "Visual channel",
        characterAlt:
          "Stylized representation of Josiane Gonçalves holding a laptop.",
        contactHud: "Contact node",
        contactChannels: "Contact channels",
        curriculum: "Résumé",
        downloadResume: "Download résumé PDF",
      },
    },
  },
};

const savedLanguage = localStorage.getItem("portfolio-language");

i18n.use(initReactI18next).init({
  resources,
  lng: savedLanguage ?? "pt",
  fallbackLng: "pt",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
