export type Lang = "pt" | "en";

export type Project = {
  title: string;
  description: string;
  details?: string;
  stack: string[];
  image?: string;
  site?: string;
  repo?: string;
  status?: string;
  featured?: boolean;
};

export type Content = {
  meta: { title: string; description: string };
  nav: {
    about: string;
    experience: string;
    projects: string;
    skills: string;
    contact: string;
    language: string;
  };
  hero: {
    role: string;
    summary: string;
    photoAlt: string;
    facts: { label: string; value: string }[];
    cv: string;
    cvLabel: string;
    email: string;
    scroll: string;
  };
  about: { title: string; text: string; flagsLabel: string };
  experience: {
    title: string;
    sub: string;
    jobs: {
      org: string;
      role: string;
      place: string;
      dates: string;
      bullets: string[];
      logo?: string;
      logoPadding?: string;
      country: string;
    }[];
    logoAlt: string;
  };
  projects: {
    title: string;
    imageAlt: string;
    moreTitle: string;
    codeLabel: string;
    siteLabel: string;
    items: Project[];
  };
  skills: { title: string; groups: { name: string; items: string[] }[] };
  education: {
    title: string;
    eduLabel: string;
    langLabel: string;
    edu: { title: string; detail: string; dates: string }[];
    languages: { name: string; level: string }[];
  };
  github: {
    title: string;
    repos: string;
    languages: string;
    soon: string;
    empty: string;
    cta: string;
  };
  contact: {
    title: string;
    sub: string;
    cta: string;
    copy: string;
    copied: string;
    cv: string;
    cvLabel: string;
    photoAlt: string;
  };
  footer: { top: string };
};

const GITHUB = "https://github.com/yuri-g1";

export const content: Record<Lang, Content> = {
  pt: {
    meta: {
      title: "Yuri Gabriel | Desenvolvedor Full Stack",
      description:
        "Yuri Gabriel, desenvolvedor full stack: front-end, back-end, APIs e bancos de dados.",
    },
    nav: {
      about: "Sobre",
      experience: "Experiência",
      projects: "Projetos",
      skills: "Stack",
      contact: "Fale comigo",
      language: "Idioma",
    },
    hero: {
      role: "Full Stack Engineer",
      summary:
        "Desenvolvedor Full Stack com 4 anos construindo aplicações web em produção com React, Next.js, Node.js e TypeScript para empresas europeias. Entreguei mais de 10 aplicações de ponta a ponta numa empresa romena, de back-ends em Node.js a sites com mais de 500 páginas. Também sou o único desenvolvedor front-end de uma plataforma B2B norueguesa de crédito para bancos, já em produção, e desenvolvedor front-end de uma plataforma EdTech norueguesa de leitura para crianças e professores.",
      photoAlt: "Foto de Yuri Gabriel",
      facts: [
        { label: "Experiência", value: "4+ anos" },
        { label: "Foco", value: "Front-end e Back-end" },
        { label: "Idiomas", value: "Português nativo, Inglês fluente" },
        { label: "Modelo", value: "Remoto ou presencial" },
      ],
      cv: "/cv/Yuri_Gabriel_Resume_PT.pdf",
      cvLabel: "Baixar CV",
      email: "E-mail",
      scroll: "Role para ver mais",
    },
    about: {
      title: "Sobre mim",
      flagsLabel:
        "Bandeiras de Brasil, Romênia, Noruega, Holanda, Estados Unidos e Reino Unido",
      text: "Sou desenvolvedor full stack. Há 4 anos entrego, de forma remota, landing pages e produtos completos para empresas internacionais na Romênia, na Noruega, na Holanda e em outros países. Nesse período, também trabalhei bastante com desenvolvimento e manutenção de sistemas, integração de APIs e modelagem de bancos de dados.",
    },
    experience: {
      title: "Experiência",
      logoAlt: "Logo da",
      sub: "Trabalho remoto para empresas na Romênia e na Noruega: uma agência web, uma fintech de crédito e uma plataforma EdTech.",
      jobs: [
        {
          org: "Vasonim",
          logo: "/logos/vasonim.png",
          country: "ro",
          role: "Desenvolvedor Full Stack",
          place: "Bucareste, Romênia · Remoto",
          dates: "Jan 2023 - Atual",
          bullets: [
            "Desenvolvi o back-end em Node.js do allcove.ro: um webhook do Contentful dispara a revalidação sob demanda do Next.js, as páginas atualizam em até 5 segundos após a publicação e o cliente gerencia mais de 200 mídias sozinho; também exibe avaliações do Google em tempo real pela Places API.",
            "Criei no Airtable um sistema de reserva de armazéns para um cliente de logística: transportadoras de toda a Europa agendam horários no próprio idioma em vez de chegar sem aviso.",
            "Criei um scraper de produtos em JavaScript server-side para o Google Sheets, usado diariamente pela equipe de uma loja online: detecta a plataforma da loja (Shopify, Wix, própria) e extrai fotos e dados a partir de uma URL, substituindo um cadastro manual que levava horas.",
            "Elevei a nota de Performance do Lighthouse no mobile de uma média de 40 para 90+ em todos os templates do havenfort-logistics.com, site com mais de 500 páginas e elementos 3D, com WebP/AVIF, cache em CDN, code splitting, lazy loading e SSR/SSG do Next.js.",
            "Entreguei mais de 10 projetos em Next.js, React e TypeScript, incluindo lojas Shopify e 3D com Three.js e GSAP, com SEO técnico e otimização para mecanismos de resposta e generativos (AEO, GEO) auditados em todos.",
          ],
        },
        {
          org: "Symetrisk",
          logo: "/logos/symetrisk.png",
          country: "no",
          role: "Desenvolvedor Front-end",
          place: "Oslo, Noruega · Remoto",
          dates: "Fev 2025 - Jun 2026",
          bullets: [
            "Construí toda a interface em React, Next.js e TypeScript como único desenvolvedor front-end num time de 3 pessoas: mais de 20 telas para bancos, tomadores e analistas de crédito, incluindo a visão das conexões entre bancos e empresas com um gráfico por conexão.",
            "Identifiquei mais de 100 falhas de permissão na API em 16 meses de testes de regressão semanais, reportei cada uma ao desenvolvedor back-end e retestei a correção; depois automatizei os testes de API com Playwright.",
            "Reduzi a busca e o carregamento da lista de tomadores de 6s para 2,5s com debounce e paginação no servidor, planejada com o back-end.",
            "Implementei métricas de crédito (Equity Ratio, Net Interest-Bearing Debt, NIBD-to-EBITDA, Interest Coverage, Security Coverage) calculadas no front-end com dados do Brønnøysund Register, com filtros para triar clientes por métrica.",
            "Publiquei hotfixes em produção (AWS CodeBuild, invalidação de cache do CloudFront) e editei dados de teste no banco para validar correções da API.",
          ],
        },
        {
          org: "Langory",
          logo: "/logos/langory.png?v=5",
          country: "no",
          role: "Desenvolvedor Front-end & QA",
          place: "Oslo, Noruega · Remoto",
          dates: "Out 2024 - Out 2025",
          bullets: [
            "Implementei interfaces em React, Next.js e TypeScript para dois públicos: telas por faixa etária para crianças (5-12) e por tema para professores.",
            "Redesenhei a landing page e corrigi bugs de responsividade em toda a plataforma.",
            "Auditei e corrigi problemas de acessibilidade no modo de leitura para dislexia e nos temas de cor.",
            "Fiz testes de API e carga no Postman para medir quantos usuários liam histórias ao mesmo tempo; revisei histórias geradas por IA quanto à coerência.",
          ],
        },
      ],
    },
    projects: {
      title: "Projetos",
      moreTitle: "Outros projetos",
      imageAlt: "Imagem do projeto",
      codeLabel: "Código",
      siteLabel: "Ver o site",
      items: [
        {
          title: "YourShelf",
          featured: true,
          description:

            "App full stack em que usuários montam uma estante com filmes, jogos, livros e álbuns, e amigos deixam recomendações nela.",
          details:

            "API REST em Node.js, Express e MongoDB (16 endpoints, senhas com hash scrypt, sessões em cookie, rate limiting, máquina de estados de amizade) e front-end em Next.js/React, publicado no Render e na Vercel.",
          stack: ["Node.js", "REST APIs", "Next.js (SSR/SPA)", "React.js", "JavaScript", "CSS", "Vercel"],
          image: "/yourshelf.png",
          site: "https://yourshelf-xi.vercel.app",
          repo: `${GITHUB}/yourshelf`,
        },
        {
          title: "Validador SAP",
          featured: true,
          description:

            "Automação (RPA) em Node.js + Playwright em uso diário numa empresa global de energia offshore: valida em média 1.000 notas fiscais por dia no SAP.",
          details:

            "Extrai dados com OCR (Tesseract.js) e pdftotext e envia divergências para revisão manual. Reduziu um dia inteiro de conferência manual a minutos.",
          stack: ["Node.js", "Playwright", "RPA", "JavaScript"],
          image: "/sap-validator.png",
        },
        {
          title: "Snoozy",
          featured: true,
          description:
            "Extensão para o Chrome que mostra quanto tempo você passa em cada site e te cutuca com uma preguiça sonolenta quando a pausa vira procrastinação.",
          details:
            "Conta o tempo por domínio, deixa você marcar sites como produtivos ou distrativos, gera relatórios diários e semanais e tem um modo foco que bloqueia distrações. Tudo fica no seu computador por padrão.",
          stack: ["TypeScript", "Next.js (SSR/SPA)", "React.js", "Tailwind CSS", "Vercel"],
          image: "/snoozy.png",
          site: "https://snoozy-lp.vercel.app/",
          status: "Em desenvolvimento",
        },
        {
          title: "Sistema de agendamento logístico",
          description:

            "Sistema de reserva de armazéns no Airtable para um cliente de logística: transportadoras de toda a Europa agendam horários no próprio idioma em vez de chegar sem aviso.",
          image: "/logistics-scheduling.png",
          stack: ["Airtable"],
        },
        {
          title: "yuri-g1.github.io",
          description:
            "Este portfólio. Página única bilíngue com React 19, Vite e animações com Motion, pensada primeiro para o celular.",
          stack: ["React.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
          repo: `${GITHUB}/yuri-g1.github.io`,
        },
        {
          title: "GitHub Stats API",
          description:
            "Serviço em Node que consulta a API do GitHub e entrega repositórios e linguagens em um JSON simples para este site.",
          stack: ["Node.js", "REST APIs", "GitHub"],
          status: "Em desenvolvimento",
        },
      ],
    },
    skills: {
      title: "Stack",
      groups: [
        {
          name: "Front-end",
          items: [
            "HTML",
            "CSS",
            "JavaScript",
            "TypeScript",
            "React",
            "Next.js (SSR/SSG)",
            "Remix",
            "Vite",
            "Tailwind CSS",
            "Three.js",
            "GSAP",
            "Shopify",
            "SEO",
            "AEO",
            "GEO",
          ],
        },
        {
          name: "Back-end",
          items: [
            "Node.js",
            "Express",
            "REST APIs",
            "MongoDB",
            "SQL",
            "MySQL",
            "Contentful",
            "Webhooks",
            "AWS (CodeBuild, CloudFront, CloudWatch)",
            "RPA",
          ],
        },
        {
          name: "Testes & QA",
          items: [
            "Playwright",
            "Postman",
            "Testes de API",
            "Lighthouse",
            "WCAG",
          ],
        },
        {
          name: "Ferramentas",
          items: [
            "Git",
            "GitHub",
            "Figma",
            "Vercel",
            "Cloudflare",
            "Airtable",
            "Scrum",
            "Kanban",
          ],
        },
      ],
    },
    education: {
      title: "Formação",
      eduLabel: "Formação acadêmica",
      langLabel: "Idiomas",
      edu: [
        {
          title: "Bacharelado em Engenharia de Software",
          detail: "Cursando, Brasil",
          dates: "2026 - 2030",
        },
        {
          title: "Sociedade Brasileira de Cultura Inglesa (SBCI)",
          detail: "Inglês, nível Plus 4",
          dates: "Jul 2022 - Dez 2027",
        },
      ],
      languages: [
        { name: "Português", level: "Nativo" },
        { name: "Inglês", level: "Fluente" },
      ],
    },
    github: {
      title: "No GitHub",
      repos: "Repositórios públicos",
      languages: "Linguagens mais usadas",
      soon: "Em breve",
      empty: "As estatísticas aparecem aqui assim que a API estiver no ar.",
      cta: "Ver GitHub",
    },
    contact: {
      title: "Vamos construir algo juntos?",
      sub: "Aberto a projetos freelance e novas oportunidades. Respondo rápido.",
      cta: "Fale comigo",
      copy: "Copiar e-mail",
      copied: "Copiado",
      cv: "/cv/Yuri_Gabriel_Resume_PT.pdf",
      cvLabel: "Baixar CV",
      photoAlt: "Foto de Yuri Gabriel",
    },
    footer: { top: "Voltar ao topo" },
  },
  en: {
    meta: {
      title: "Yuri Gabriel | Full Stack Engineer",
      description:
        "Yuri Gabriel, full stack engineer: front-end, back-end, APIs and databases.",
    },
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      skills: "Stack",
      contact: "Get in touch",
      language: "Language",
    },
    hero: {
      role: "Full Stack Engineer",
      summary:
        "Full Stack Engineer with 4 years building production web applications with React, Next.js, Node.js and TypeScript for European companies. Delivered 10+ applications end to end at a Romanian company, from Node.js back-ends to 500+ page sites. Also sole front-end developer of a Norwegian B2B lending platform for banks, now in production, and front-end developer of a Norwegian EdTech reading platform for children and teachers.",
      photoAlt: "Photo of Yuri Gabriel",
      facts: [
        { label: "Experience", value: "4+ years" },
        { label: "Focus", value: "Front-end and Back-end" },
        { label: "Languages", value: "Native Portuguese, fluent English" },
        { label: "Work setup", value: "Remote or on-site" },
      ],
      cv: "/cv/Yuri_Gabriel_Resume_EN.pdf",
      cvLabel: "Download CV",
      email: "Email",
      scroll: "Scroll to see more",
    },
    about: {
      title: "About me",
      flagsLabel:
        "Flags of Brazil, Romania, Norway, the Netherlands, the United States and the United Kingdom",
      text: "I'm a full stack engineer. For 4 years I've remotely shipped complete landing pages and products for international companies in Romania, Norway, the Netherlands and beyond. Along the way, I've also done a lot of system development and maintenance, API integration and database modeling.",
    },
    experience: {
      title: "Experience",
      logoAlt: "Logo of",
      sub: "Remote work for companies in Romania and Norway: a web agency, a fintech lending platform and an EdTech platform.",
      jobs: [
        {
          org: "Vasonim",
          logo: "/logos/vasonim.png",
          country: "ro",
          role: "Full Stack Engineer",
          place: "Bucharest, Romania · Remote",
          dates: "Jan 2023 - Present",
          bullets: [
            "Developed the Node.js back-end of allcove.ro: a Contentful webhook triggers Next.js on-demand revalidation, so pages update within 5 seconds of publishing and the client manages 200+ media assets without a developer; also shows live Google reviews through the Places API.",
            "Built a warehouse booking system on Airtable for a logistics client: carriers from across Europe book slots in their own language instead of arriving unannounced.",
            "Created a product scraper in server-side JavaScript for Google Sheets, used daily by an online store team: it detects the store platform (Shopify, Wix, custom) and pulls photos and product data from a URL, replacing manual entry that took hours for a handful of products.",
            "Raised Lighthouse Performance on mobile from an average of 40 to 90+ across all page templates of havenfort-logistics.com, a 500+ page site with 3D elements, using WebP/AVIF, CDN caching, code splitting, lazy loading and Next.js SSR/SSG.",
            "Delivered 10+ client projects in Next.js, React and TypeScript, including Shopify stores and 3D in Three.js and GSAP, with technical SEO and answer/generative engine optimization (AEO, GEO) audited on every project.",
          ],
        },
        {
          org: "Symetrisk",
          logo: "/logos/symetrisk.png",
          country: "no",
          role: "Front-end Developer",
          place: "Oslo, Norway · Remote",
          dates: "Feb 2025 - Jun 2026",
          bullets: [
            "Built the entire UI in React, Next.js and TypeScript as the sole front-end developer in a 3-person team: 20+ screens for banks, borrowers and credit scorers, including a bank-company connections view with a chart per connection.",
            "Identified 100+ API permission flaws over 16 months of weekly regression tests, reported each to the back-end developer and re-tested the fix; later automated the API tests in Playwright.",
            "Cut borrower search and list load time from 6s to 2.5s with debounced search and server-side pagination, planned with the back-end developer.",
            "Implemented credit metrics (Equity Ratio, Net Interest-Bearing Debt, NIBD-to-EBITDA, Interest Coverage, Security Coverage) calculated in the front-end from Brønnøysund Register data, with filters to screen clients by each metric.",
            "Deployed production hotfixes (AWS CodeBuild, CloudFront cache invalidation) and edited test data in the database to verify API fixes.",
          ],
        },
        {
          org: "Langory",
          logo: "/logos/langory.png?v=5",
          country: "no",
          role: "Front-end Developer & QA",
          place: "Oslo, Norway · Remote",
          dates: "Oct 2024 - Oct 2025",
          bullets: [
            "Implemented interfaces in React, Next.js and TypeScript for two audiences: age-based views for children (5-12) and theme-based ones for teachers.",
            "Redesigned the landing page and fixed UI responsiveness bugs across the platform.",
            "Audited and fixed accessibility issues in the dyslexia-friendly reading mode and color themes.",
            "Ran API and load tests in Postman to find how many users could read stories at once without overload; reviewed AI-generated stories for coherence.",
          ],
        },
      ],
    },
    projects: {
      title: "Projects",
      moreTitle: "More projects",
      imageAlt: "Project image",
      codeLabel: "Code",
      siteLabel: "Visit site",
      items: [
        {
          title: "YourShelf",
          featured: true,
          description:

            "Full stack app where users keep a shelf of movies, games, books and albums, and friends leave recommendations on it.",
          details:

            "REST API in Node.js, Express and MongoDB (16 endpoints, scrypt-hashed passwords, session cookies, rate limiting, friend-request state machine) and a Next.js/React front-end, deployed on Render and Vercel.",
          stack: ["Node.js", "REST APIs", "Next.js (SSR/SPA)", "React.js", "JavaScript", "CSS", "Vercel"],
          image: "/yourshelf.png",
          site: "https://yourshelf-xi.vercel.app",
          repo: `${GITHUB}/yourshelf`,
        },
        {
          title: "SAP Validator",
          featured: true,
          description:

            "Node.js + Playwright automation (RPA) in daily use at a global offshore energy company: validates 1,000 invoices/day on average against SAP.",
          details:

            "Extracts data with OCR (Tesseract.js) and pdftotext and sends mismatches to manual review. Cut a full day of manual checks to minutes.",
          stack: ["Node.js", "Playwright", "RPA", "JavaScript"],
          image: "/sap-validator.png",
        },
        {
          title: "Snoozy",
          featured: true,
          description:
            "A Chrome extension that shows how much time you spend on each site and nudges you with a sleepy sloth when a break turns into procrastination.",
          details:
            "Tracks time per domain, lets you label sites as productive or distracting, builds daily and weekly reports and has a focus mode that blocks distractions. Everything stays on your computer by default.",
          stack: ["TypeScript", "Next.js (SSR/SPA)", "React.js", "Tailwind CSS", "Vercel"],
          image: "/snoozy.png",
          site: "https://snoozy-lp.vercel.app/",
          status: "In progress",
        },
        {
          title: "Logistics Scheduling System",
          description:

            "Warehouse booking system on Airtable for a logistics client: carriers from across Europe book slots in their own language instead of arriving unannounced.",
          image: "/logistics-scheduling.png",
          stack: ["Airtable"],
        },
        {
          title: "yuri-g1.github.io",
          description:
            "This portfolio. A bilingual single page built with React 19, Vite and Motion animations, designed mobile-first.",
          stack: ["React.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
          repo: `${GITHUB}/yuri-g1.github.io`,
        },
        {
          title: "GitHub Stats API",
          description:
            "A Node service that queries the GitHub API and returns repositories and languages as a simple JSON for this site.",
          stack: ["Node.js", "REST APIs", "GitHub"],
          status: "In progress",
        },
      ],
    },
    skills: {
      title: "Stack",
      groups: [
        {
          name: "Front-end",
          items: [
            "HTML",
            "CSS",
            "JavaScript",
            "TypeScript",
            "React",
            "Next.js (SSR/SSG)",
            "Remix",
            "Vite",
            "Tailwind CSS",
            "Three.js",
            "GSAP",
            "Shopify",
            "SEO",
            "AEO",
            "GEO",
          ],
        },
        {
          name: "Back-end",
          items: [
            "Node.js",
            "Express",
            "REST APIs",
            "MongoDB",
            "SQL",
            "MySQL",
            "Contentful",
            "Webhooks",
            "AWS (CodeBuild, CloudFront, CloudWatch)",
            "RPA",
          ],
        },
        {
          name: "Testing & QA",
          items: [
            "Playwright",
            "Postman",
            "API testing",
            "Lighthouse",
            "WCAG",
          ],
        },
        {
          name: "Tools",
          items: [
            "Git",
            "GitHub",
            "Figma",
            "Vercel",
            "Cloudflare",
            "Airtable",
            "Scrum",
            "Kanban",
          ],
        },
      ],
    },
    education: {
      title: "Education",
      eduLabel: "Academic",
      langLabel: "Languages",
      edu: [
        {
          title: "B.S. in Software Engineering",
          detail: "In progress, Brazil",
          dates: "2026 - 2030",
        },
        {
          title: "Sociedade Brasileira de Cultura Inglesa (SBCI)",
          detail: "English, Level Plus 4",
          dates: "Jul 2022 - Dec 2027",
        },
      ],
      languages: [
        { name: "Portuguese", level: "Native" },
        { name: "English", level: "Fluent" },
      ],
    },
    github: {
      title: "On GitHub",
      repos: "Public repositories",
      languages: "Most used languages",
      soon: "Coming soon",
      empty: "Stats will show up here as soon as the API is live.",
      cta: "View GitHub",
    },
    contact: {
      title: "Let's build something together?",
      sub: "Open to freelance projects and new opportunities. I reply fast.",
      cta: "Get in touch",
      copy: "Copy email",
      copied: "Copied",
      cv: "/cv/Yuri_Gabriel_Resume_EN.pdf",
      cvLabel: "Download CV",
      photoAlt: "Photo of Yuri Gabriel",
    },
    footer: { top: "Back to top" },
  },
};
