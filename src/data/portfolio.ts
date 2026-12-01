export type Lang = "pt" | "en";

export interface RichTextSegment {
  text: string;
  highlight?: boolean;
}

export interface FeaturedProject {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  flow: string[];
  tags: string[];
  repoUrl: string;
  badge: string;
}

export interface SecondaryProject {
  id: string;
  title: string;
  description: string;
  tags: string[];
  repoUrl: string;
  liveUrl?: string;
}

export interface StackCategory {
  title: string;
  items: string[];
}

export interface Certification {
  name: string;
  issuer: string;
}

export interface ExperienceRole {
  title: string;
  period: string;
  bullets: RichTextSegment[][];
}

export interface ExperienceCompany {
  id: string;
  company: string;
  monogram: string;
  location: string;
  period: string;
  stack: string[];
  roles: ExperienceRole[];
}

export interface CaseStudyFlowLayer {
  layer: string;
  nodes: string[];
}

export interface CaseStudy {
  id: string;
  tabLabel: string;
  badge: string;
  title: string;
  context: string;
  metrics: {
    value: string;
    label: string;
  }[];
  flowLayers: CaseStudyFlowLayer[];
  beforeTitle: string;
  beforePoints: string[];
  afterTitle: string;
  afterPoints: string[];
  tags: string[];
}

export interface PortfolioContent {
  nav: {
    cases: string;
    projects: string;
    stack: string;
    about: string;
    experience: string;
    contact: string;
  };
  hero: {
    availability: string;
    greeting: string;
    roleLine: string;
    intro: RichTextSegment[];
    ctaCases: string;
    ctaCv: string;
    workedAtLabel: string;
    currentFocusLabel: string;
    currentRoleTitle: string;
    snapshotTitle: string;
    metrics: {
      value: string;
      label: string;
    }[];
    terminalLine: string;
  };
  cases: {
    eyebrow: string;
    title: string;
    subtitle: string;
    architectureLabel: string;
    items: CaseStudy[];
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    githubLinkLabel: string;
    featuredBadge: string;
    prevLabel: string;
    nextLabel: string;
    viewRepoLabel: string;
    liveDemoLabel: string;
    featured: FeaturedProject[];
    secondary: SecondaryProject[];
  };
  stack: {
    eyebrow: string;
    title: string;
    subtitle: string;
    categories: StackCategory[];
    certificationsTitle: string;
    certifications: Certification[];
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: RichTextSegment[][];
    highlightsTitle: string;
    highlights: {
      label: string;
      value: string;
    }[];
  };
  experience: {
    eyebrow: string;
    title: string;
    subtitle: string;
    companies: ExperienceCompany[];
    educationTitle: string;
    education: {
      degree: string;
      institution: string;
      period: string;
    };
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    copyEmail: string;
    copiedEmail: string;
    downloadCv: string;
    footerNote: string;
  };
}

export const PROFILE = {
  name: "Luite Emanuel",
  fullName: "Luite Emanuel Dias Oliveira",
  handle: "luiteemanuel",
  location: "Goianésia, GO · Brasil",
  email: "luiteemanuel@hotmail.com",
  linkedinUrl: "https://www.linkedin.com/in/luite-emanuel/",
  githubUrl: "https://github.com/luiteemanuel",
  avatarSrc: "./images/avatar.jpg",
  cvUrl: "./curriculo-luite-emanuel.pdf",
  companiesShort: ["Capitani Group", "SESATECH", "Proffer", "Rox Partner", "Prodata"],
};

export const PORTFOLIO_DATA: Record<Lang, PortfolioContent> = {
  pt: {
    nav: {
      cases: "cases",
      projects: "projetos",
      stack: "stack",
      about: "sobre",
      experience: "experiência",
      contact: "contato",
    },
    hero: {
      availability: "Engenheiro de Dados Sênior @ Capitani Group",
      greeting: "Oi! Eu sou o Luite Emanuel :)",
      roleLine: "Engenheiro de Dados Sênior · Arquiteto de Dados · Tech Lead",
      intro: [
        { text: "Construo " },
        { text: "plataformas de dados escaláveis", highlight: true },
        { text: ", arquiteturas " },
        { text: "serverless na AWS e GCP", highlight: true },
        { text: " e aplicações de " },
        { text: "IA Generativa", highlight: true },
        { text: " — do pipeline e API em Go/Python até a infraestrutura com Terraform." },
      ],
      ctaCases: "Ver cases",
      ctaCv: "Baixar CV (PDF)",
      workedAtLabel: "Experiência em",
      currentFocusLabel: "Atuação atual",
      currentRoleTitle: "Engenheiro de Dados Sênior @ Capitani Group · Remoto",
      snapshotTitle: "impact_snapshot.json",
      metrics: [
        {
          value: ">95%",
          label: "redução no tempo de deploy por cliente (30 min → < 1 min)",
        },
        {
          value: "~1 sem",
          label: "plataforma event-driven do zero (Kafka, Airflow, dbt, DuckDB)",
        },
        {
          value: "3 clouds",
          label: "arquiteturas produtivas em AWS, GCP e Azure + Terraform",
        },
      ],
      terminalLine: "$ stack --core python go sql airflow bigquery terraform",
    },
    cases: {
      eyebrow: "01 // cases em produção",
      title: "Arquiteturas & Cases reais",
      subtitle:
        "Soluções desenhadas e colocadas em produção em empresas grandes e startups — do zero-touch on-premise ao Data Lakehouse open source.",
      architectureLabel: "fluxo da arquitetura",
      items: [
        {
          id: "proffer-gcp",
          tabLabel: "Proffer · GCP Serverless",
          badge: "FarmaTech · Arquitetura Solo · GCP",
          title: "Plataforma Serverless de Ingestão & ETL Multi-ERP",
          context:
            "Migração e reconstrução completa da operação de extração para 200+ farmácias — do instalador on-premise até o Data Lake na GCP.",
          metrics: [
            { value: "30m → <1m", label: "implantação por cliente (>95% mais rápido)" },
            { value: "100h → ~3h", label: "rollout e atualização para 200 farmácias" },
            { value: "1 img → 5 Jobs", label: "Cloud Run Jobs genéricos p/ todos os ERPs" },
            { value: "0 deploys", label: "onboarding de novos clientes (metadata-driven)" },
          ],
          flowLayers: [
            {
              layer: "Edge / On-Premise",
              nodes: [
                "Instalador C# (1-clique)",
                "Thin Client Python",
                "ERPs (Postgres / MySQL / SQL Server / Firebird)",
              ],
            },
            {
              layer: "Ingestão & Mensageria (GCP)",
              nodes: [
                "API Go (Cloud Run + JWT)",
                "Signed URLs → GCS Staging",
                "Pub/Sub + DLQ",
                "Worker Polars/PyArrow → Parquet Bronze",
              ],
            },
            {
              layer: "Orquestração & Observabilidade",
              nodes: [
                "Eventarc + Cloud Workflows + Scheduler",
                "5 Cloud Run Jobs (Terraform)",
                "MongoDB Metadata-Driven",
                "BigQuery + Dashboard SLA",
              ],
            },
          ],
          beforeTitle: "Antes (Arquitetura Legada)",
          beforePoints: [
            "Setup manual de ~30 min via AnyDesk/TeamViewer (100h de equipe para 200 clientes).",
            "Thick client (~60 MB) com credenciais e regras de negócio presas no config.json local.",
            "Dependência instável do Agendador de Tarefas do Windows.",
            "Visibilidade zero: falhas só eram descobertas quando a farmácia reclamava.",
          ],
          afterTitle: "Depois (Arquitetura GCP Serverless)",
          afterPoints: [
            "Instalador C# GUI de 1 clique com persistência invisível no Startup Registry e auto-update via GCS.",
            "Credenciais e janelas de execução centralizadas no MongoDB (SchedulerValidator + memória efêmera).",
            "API em Go, Signed URLs, Pub/Sub com DLQ e workers colunares em Polars gravando Parquet.",
            "1 imagem Docker servindo 5 perfis de Cloud Run Jobs (small, heavy, long, restricted via VPC, poller) + Terraform e Cloud Build.",
          ],
          tags: [
            "Go",
            "Python",
            "Polars",
            "C#/.NET",
            "Cloud Run",
            "Pub/Sub & DLQ",
            "Eventarc",
            "Cloud Workflows",
            "MongoDB",
            "BigQuery",
            "Terraform",
            "Cloud Build",
          ],
        },
        {
          id: "tim-medallion",
          tabLabel: "TIM Brasil · Medallion",
          badge: "Telecom (TIM Brasil · via SESATECH) · 100% Open Source",
          title: "Modernização de Pipeline de Topologia de Rede (Medallion)",
          context:
            "Reestruturação de pipeline analítico sobre 4 fontes Oracle de inventário e topologia de rede para eliminar gargalos de runtime e acoplamento.",
          metrics: [
            { value: "~10x", label: "redução esperada de latência sem JOINs em runtime" },
            { value: "até 90%", label: "menos I/O usando Parquet colunar vs CSV" },
            { value: "100%", label: "open source sem vendor lock-in + linhagem no Git" },
            { value: "5 semanas", label: "roadmap estruturado de entrega em 7 fases" },
          ],
          flowLayers: [
            {
              layer: "Extração & Storage",
              nodes: [
                "4 Fontes Oracle (Inventário & Topologia)",
                "Apache Airflow (Orquestração)",
                "MinIO On-Premise (S3-compatible · Parquet)",
              ],
            },
            {
              layer: "Camadas Medallion (dbt Core)",
              nodes: [
                "RAW (Cópia fiel particionada)",
                "BRONZE (Limpeza, tipos & testes)",
                "SILVER (JOINs SQL & classificação)",
                "GOLD (Marts flat e indexados)",
              ],
            },
            {
              layer: "Consumo Desacoplado",
              nodes: [
                "Oracle DW_GOLD (Schema isolado)",
                "Streamlit (apenas SELECT simples)",
                "dbt Docs + Alertas Airflow",
              ],
            },
          ],
          beforeTitle: "Antes (Acoplado ao Front-end)",
          beforePoints: [
            "4 queries pesadas no Oracle produtivo + 4 merges em Python a cada acesso no painel.",
            "509 linhas de Python misturando SQL inline, regras de negócio e HTML no Streamlit.",
            "Sem testes automatizados nem linhagem — falhas silenciosas difíceis de rastrear.",
            "Novos dashboards precisavam replicar a lógica e disputavam carga com a produção.",
          ],
          afterTitle: "Depois (Medallion 100% Open Source)",
          afterPoints: [
            "Camadas Raw → Bronze → Silver → Gold em Parquet particionado no MinIO on-premise.",
            "Regras de negócio, testes (not_null, unique) e linhagem centralizados no dbt Core em Git.",
            "Orquestração no Apache Airflow (retries, histórico e alertas) empacotada via Docker Compose.",
            "Schema DW_GOLD isolado permitindo ao Streamlit executar apenas SELECT * em marts prontos.",
          ],
          tags: [
            "Medallion Architecture",
            "MinIO",
            "Apache Airflow",
            "dbt Core",
            "Parquet",
            "Oracle DW",
            "Docker Compose",
            "Python",
            "Streamlit",
          ],
        },
        {
          id: "aws-lakehouse",
          tabLabel: "Data Lakehouse · AWS + Trino",
          badge: "Data Lakehouse · AWS + Open Source",
          title: "Arquitetura Lakehouse Federada para Múltiplos Produtos",
          context:
            "Desenho de plataforma analítica e operacional combinando ingestão por mensageria, processamento distribuído em camadas Medallion e exposição unificada via API Gateway.",
          metrics: [
            { value: "Medallion", label: "Bronze → Silver → Gold sobre Amazon S3" },
            { value: "Federado", label: "consultas distribuídas via Trino + Hive Metastore" },
            { value: "Dual-path", label: "Lakehouse analítico + Elasticsearch operacional" },
            { value: "Multi-app", label: "gateway único via Kong API servindo vários produtos" },
          ],
          flowLayers: [
            {
              layer: "Ingestão & Busca Operacional",
              nodes: [
                "Fontes & Eventos",
                "RabbitMQ (Broker)",
                "Elasticsearch (Indexação rápida)",
              ],
            },
            {
              layer: "Lakehouse & Processamento",
              nodes: [
                "Amazon S3 (Bronze/Raw)",
                "Apache Airflow + Apache Spark",
                "Camadas Silver & Gold",
              ],
            },
            {
              layer: "Catálogo & Exposição",
              nodes: [
                "Hive Metastore (Data Catalog)",
                "Trino (Query Engine)",
                "Kong API Gateway → Aplicações",
              ],
            },
          ],
          beforeTitle: "Desafio",
          beforePoints: [
            "Múltiplas aplicações consumindo dados analíticos e operacionais de fontes heterogêneas.",
            "Necessidade de desacoplar armazenamento, processamento pesado e camada de consulta.",
            "Falta de catálogo centralizado de metadados e governança de acesso unificada.",
          ],
          afterTitle: "Solução Arquitetural",
          afterPoints: [
            "Ingestão orientada a eventos via RabbitMQ alimentando S3 (Bronze/Raw) e Elasticsearch.",
            "Orquestração no Apache Airflow + processamento distribuído no Apache Spark (Silver e Gold).",
            "Metadados catalogados no Hive Metastore e consultados com baixa latência via Trino.",
            "Exposição padronizada por trás do Kong API Gateway para múltiplos produtos consumidores.",
          ],
          tags: [
            "Amazon S3",
            "Apache Spark",
            "Apache Airflow",
            "RabbitMQ",
            "Elasticsearch",
            "Hive Metastore",
            "Trino",
            "Kong API",
          ],
        },
      ],
    },
    projects: {
      eyebrow: "02 // código & open source",
      title: "Projetos pessoais",
      subtitle:
        "Pipelines em nuvem, infraestrutura como código, apps desktop em Rust e produtos full-stack com IA.",
      githubLinkLabel: "github.com/luiteemanuel",
      featuredBadge: "Em destaque",
      prevLabel: "Anterior",
      nextLabel: "Próximo",
      viewRepoLabel: "Ver repositório",
      liveDemoLabel: "Abrir app",
      featured: [
        {
          id: "dw-melhorplano",
          title: "DW-melhorplano",
          subtitle: "Data Warehouse em Star Schema na AWS com Terraform",
          description:
            "Pipeline ETL completo para consolidar dados de vendas e clientes em um Data Warehouse modelado em Star Schema (tabela fato + dimensões), com toda a infraestrutura AWS provisionada via Terraform.",
          flow: ["CSV", "AWS S3", "Glue Crawler", "PySpark ETL", "Redshift DW"],
          tags: ["Terraform", "AWS S3", "AWS Glue", "PySpark", "Redshift"],
          repoUrl: "https://github.com/luiteemanuel/DW-melhorplano",
          badge: "Data Warehouse · IaC",
        },
        {
          id: "realtime-dados",
          title: "project-realtimeDados",
          subtitle: "Ingestão e alertas meteorológicos em tempo real na AWS",
          description:
            "Arquitetura orientada a eventos na AWS para coletar dados da API Tomorrow.io via Lambda Producer, transmitir em streaming pelo Kinesis Data Streams, processar alertas instantâneos e persistir para análises em lote.",
          flow: ["EventBridge", "Lambda", "Kinesis Stream", "Alertas", "ETL Batch"],
          tags: ["AWS Kinesis", "Lambda", "API Gateway", "Python", "CloudWatch"],
          repoUrl: "https://github.com/luiteemanuel/project-realtimeDados",
          badge: "Streaming · Serverless",
        },
        {
          id: "goat-calendar",
          title: "goat-calendar",
          subtitle: "Agenda desktop multi-conta para Linux em Tauri 2 + Rust",
          description:
            "Aplicação desktop nativa que unifica calendários do Google Workspace e Microsoft/Outlook (OAuth2 ou feeds ICS) em uma grade única com cores por conta, detecção de conflitos e notificações.",
          flow: ["Google OAuth", "Outlook / ICS", "Rust Core", "Tauri 2", "React UI"],
          tags: ["Rust", "Tauri 2", "React", "OAuth2", "Linux"],
          repoUrl: "https://github.com/luiteemanuel/goat-calendar",
          badge: "Desktop · Rust",
        },
      ],
      secondary: [
        {
          id: "goat-finance",
          title: "Goat Finance",
          description:
            "Gerenciador financeiro pessoal com dashboard patrimonial, controle de cartões e faturas, e assistente com Gemini AI incluindo leitura de recibos (OCR).",
          tags: ["TypeScript", "Next.js", "Gemini AI"],
          repoUrl: "https://github.com/luiteemanuel/Goat-Finance",
          liveUrl: "https://goat-finance-cyan.vercel.app",
        },
        {
          id: "goat-dieta",
          title: "Goat Dieta",
          description:
            "App de rastreamento nutricional com cálculo Mifflin-St Jeor (Basal/TDEE) e estimativa inteligente de calorias e macronutrientes por descrição em texto.",
          tags: ["JavaScript", "React", "AI"],
          repoUrl: "https://github.com/luiteemanuel/Goat-dieta",
          liveUrl: "https://goat-dieta.vercel.app",
        },
        {
          id: "minio-spark",
          title: "project-minio-spark",
          description:
            "Ambiente local de Data Lakehouse combinando armazenamento compatível com S3 (MinIO) e processamento distribuído de dados com Apache Spark.",
          tags: ["Python", "Apache Spark", "MinIO", "Data Lake"],
          repoUrl: "https://github.com/luiteemanuel/project-minio-spark",
        },
      ],
    },
    stack: {
      eyebrow: "03 // arsenal técnico",
      title: "Stack & Certificações",
      subtitle:
        "Ferramentas que uso no dia a dia para projetar plataformas confiáveis, rápidas e econômicas.",
      categories: [
        {
          title: "Engenharia de Dados",
          items: [
            "BigQuery, Dataform & Datastream",
            "Apache Airflow & Cloud Composer",
            "Spark, PySpark & Databricks",
            "dbt, Polars & DuckDB",
            "Data Mesh, Kafka & Pub/Sub",
          ],
        },
        {
          title: "Cloud & Infraestrutura",
          items: [
            "GCP (Composer, Datastream, Cloud Run)",
            "AWS (S3, Kinesis, Glue, Lambda, EKS)",
            "Azure (Fabric, Synapse, Data Factory)",
            "Terraform, Docker & Linux",
            "Azure DevOps & GitHub Actions",
          ],
        },
        {
          title: "Backend, APIs & Web",
          items: [
            "Python (FastAPI, Flask, Django)",
            "Go (chi, JWT/OAuth2, Swagger)",
            "Node.js, TypeScript & React",
            "C# / .NET & Shell Script",
            "OpenTelemetry & Observabilidade",
          ],
        },
        {
          title: "IA Generativa & Agentes",
          items: [
            "NL-to-SQL com governança",
            "LangChain & pipelines RAG",
            "LLMs locais (Qwen / Ollama)",
            "Model Context Protocol (MCP)",
            "APIs de LLM & Gemini",
          ],
        },
        {
          title: "Bancos de Dados",
          items: [
            "PostgreSQL & Oracle Database",
            "BigQuery & Redshift",
            "MongoDB & DynamoDB",
            "SQL Server & MySQL",
            "Delta Lake & Parquet/Arrow",
          ],
        },
      ],
      certificationsTitle: "Certificações & Badges",
      certifications: [
        { name: "Apache Airflow & Airflow 3 Fundamentals", issuer: "Astronomer" },
        { name: "Azure Data Fundamentals (DP-900)", issuer: "Microsoft" },
        { name: "Azure Fundamentals (AZ-900)", issuer: "Microsoft" },
        { name: "Derive Insights from BigQuery Data", issuer: "Google Cloud" },
        { name: "Scrum Foundations (SFPC)", issuer: "CertiProf" },
      ],
    },
    about: {
      eyebrow: "04 // quem sou",
      title: "Sobre mim",
      paragraphs: [
        [
          { text: "Sou natural de " },
          { text: "Goianésia, Goiás", highlight: true },
          { text: ", e bacharel em Sistemas de Informação pela Universidade Estadual de Goiás (UEG). Comecei minha carreira criando sites em PHP/WordPress e cuidando de bancos PostgreSQL em sistemas de gestão pública — experiência que me deu base sólida em " },
          { text: "regras de negócio, SQL e operação em produção", highlight: true },
          { text: "." },
        ],
        [
          { text: "Nos últimos anos me especializei em " },
          { text: "Engenharia de Dados, Arquitetura Cloud e Liderança Técnica", highlight: true },
          { text: ". Gosto de resolver o problema de ponta a ponta: desde migrações multi-cloud (AWS para GCP) e otimização de custos (FinOps), até APIs em Go, workers colunares em Polars e instaladores zero-touch." },
        ],
        [
          { text: "Atualmente atuo como Engenheiro de Dados Sênior na " },
          { text: "Capitani Group", highlight: true },
          { text: " desenvolvendo uma plataforma " },
          { text: "Data Mesh na GCP", highlight: true },
          { text: ", e sigo construindo projetos open-source explorando sistemas distribuídos, Rust/Tauri e IA Generativa aplicada." },
        ],
      ],
      highlightsTitle: "resumo_rápido.yml",
      highlights: [
        { label: "Base", value: "Goianésia, GO · Brasil" },
        { label: "Formação", value: "Sistemas de Informação · UEG" },
        { label: "Atuação atual", value: "Engenheiro de Dados Sênior @ Capitani Group" },
        { label: "Foco", value: "Data Mesh · Serverless · IA Aplicada" },
      ],
    },
    experience: {
      eyebrow: "05 // trajetória",
      title: "Minha experiência",
      subtitle: "Evolução contínua de analista de sistemas e dados até Tech Lead e Arquiteto.",
      companies: [
        {
          id: "capitani-group",
          company: "Capitani Group",
          monogram: "CG",
          location: "Remoto",
          period: "Nov 2026 — Atual",
          stack: [
            "GCP",
            "Data Mesh",
            "Cloud Composer",
            "Dataform",
            "BigQuery",
            "Datastream",
            "Cloud Storage",
            "Pub/Sub",
            "Terraform",
            "Azure DevOps",
          ],
          roles: [
            {
              title: "Engenheiro de Dados Sênior",
              period: "Nov 2026 — Atual",
              bullets: [
                [
                  { text: "Atuo no desenvolvimento de uma plataforma de dados em " },
                  { text: "GCP baseada em Data Mesh", highlight: true },
                  { text: ", com organização por domínios e zonas " },
                  { text: "Raw, Clean e Trusted", highlight: true },
                  { text: "." },
                ],
                [
                  { text: "Trabalho com " },
                  { text: "Cloud Composer/Airflow, Dataform, BigQuery, Datastream, Cloud Storage e Pub/Sub", highlight: true },
                  { text: " para orquestração, CDC, transformação e publicação de dados orientada a eventos." },
                ],
                [
                  { text: "Atuo com governança e segurança de dados — " },
                  { text: "IAM cross-project, Service Accounts e Policy Tags", highlight: true },
                  { text: " — além de qualidade de dados, CI/CD e IaC com " },
                  { text: "Terraform, Python, SQL e Azure DevOps", highlight: true },
                  { text: "." },
                ],
              ],
            },
          ],
        },
        {
          id: "sesatech",
          company: "SESATECH",
          monogram: "SE",
          location: "Rio de Janeiro · Remoto",
          period: "Jan 2025 — Nov 2026",
          stack: [
            "Python",
            "FastAPI",
            "Kafka",
            "Airflow",
            "dbt",
            "DuckDB",
            "AWS",
            "Terraform",
            "LangChain",
            "React",
          ],
          roles: [
            {
              title: "Team Leader de Dados",
              period: "Jan 2026 — Nov 2026",
              bullets: [
                [
                  { text: "Liderei tecnicamente a squad definindo " },
                  { text: "arquitetura, padrões de código, code reviews e roadmap", highlight: true },
                  { text: " da plataforma de dados." },
                ],
                [
                  { text: "Desenvolvi soluções end-to-end — de pipelines e APIs a aplicações web com " },
                  { text: "Python, FastAPI, React e TypeScript", highlight: true },
                  { text: "." },
                ],
                [
                  { text: "Estruturei esteiras de CI/CD, containers e automação de ambientes com " },
                  { text: "Azure DevOps, Docker, Shell Script e Git", highlight: true },
                  { text: "." },
                ],
              ],
            },
            {
              title: "Engenheiro de Dados Sênior",
              period: "Jan 2025 — Jan 2026",
              bullets: [
                [
                  { text: "Desenhei e entreguei em cerca de " },
                  { text: "uma semana", highlight: true },
                  { text: " a arquitetura inicial de uma plataforma orientada a eventos com " },
                  { text: "FastAPI, Kafka, MinIO, Airflow, dbt e DuckDB", highlight: true },
                  { text: "." },
                ],
                [
                  { text: "Construí uma solução " },
                  { text: "NL-to-SQL sobre Oracle", highlight: true },
                  { text: " com LLM local (Qwen/Ollama) e LangChain, aplicando governança e controle de acesso aos dados." },
                ],
                [
                  { text: "Estruturei o Data Lake em camadas Raw, Silver e Gold (incluindo case Medallion 100% open source na " },
                  { text: "TIM Brasil", highlight: true },
                  { text: " com MinIO, Airflow e dbt) e ingestão real-time na AWS com Kinesis Firehose, Lambda, S3 e DynamoDB." },
                ],
              ],
            },
          ],
        },
        {
          id: "proffer",
          company: "Proffer",
          monogram: "PR",
          location: "Brasil · Remoto",
          period: "Out 2022 — Jan 2025",
          stack: [
            "Go",
            "Python",
            "Polars",
            "GCP",
            "BigQuery",
            "Dataform",
            "Cloud Run",
            "Pub/Sub",
            "C#/.NET",
            "Terraform",
          ],
          roles: [
            {
              title: "Engenheiro de Dados · Engenheiro Sênior · Tech Lead",
              period: "Out 2022 — Jan 2025",
              bullets: [
                [
                  { text: "Desenhei e subi sozinho a migração " },
                  { text: "AWS → GCP serverless orientada a eventos", highlight: true },
                  { text: " com Cloud Run, Pub/Sub (com DLQ), Eventarc, Workflows e 1 imagem Docker única servindo 5 Cloud Run Jobs genéricos via Terraform." },
                ],
                [
                  { text: "Projetei a Proffer Extractor API em " },
                  { text: "Go (chi, JWT/OAuth2, MongoDB, BigQuery)", highlight: true },
                  { text: ", worker colunar em Python/Polars/PyArrow e orquestração metadata-driven (zero deploys para novos clientes)." },
                ],
                [
                  { text: "Criei um instalador zero-touch em C#/.NET que reduziu o setup por farmácia de ~30 min para " },
                  { text: "menos de 1 min (>95% de ganho)", highlight: true },
                  { text: " — baixando o esforço de 200 clientes de 100h para ~3h." },
                ],
                [
                  { text: "Desenvolvi o dashboard de health-check e SLAs integrado ao BigQuery (Flask, HTMX, Tailwind, Chart.js), além de pipelines em " },
                  { text: "Airflow, Databricks e Spark", highlight: true },
                  { text: "." },
                ],
              ],
            },
          ],
        },
        {
          id: "rox-partner",
          company: "Rox Partner",
          monogram: "RX",
          location: "Remoto",
          period: "Nov 2024 — Dez 2024",
          stack: ["Apache Airflow", "Databricks", "n8n", "Azure Synapse", "Microsoft Fabric"],
          roles: [
            {
              title: "Engenheiro de Dados (Projeto Temporário)",
              period: "Nov 2024 — Dez 2024",
              bullets: [
                [
                  { text: "Troubleshooting avançado e otimização de DAGs no " },
                  { text: "Apache Airflow", highlight: true },
                  { text: " e jobs no Databricks." },
                ],
                [
                  { text: "Automação de integrações de marketing (Facebook Ads e LinkedIn Ads) com " },
                  { text: "n8n e webhooks", highlight: true },
                  { text: ", além de manutenção em Azure Synapse e Microsoft Fabric." },
                ],
              ],
            },
          ],
        },
        {
          id: "prodata",
          company: "Prodata Informática",
          monogram: "PD",
          location: "Goianésia, GO",
          period: "Mar 2021 — Out 2023",
          stack: ["PostgreSQL", "SQL", "Python", "Power BI", "JasperReports"],
          roles: [
            {
              title: "Analista de Sistemas · Dados Pleno",
              period: "Mar 2021 — Out 2023",
              bullets: [
                [
                  { text: "Consultas complexas, validações e saneamento diário em " },
                  { text: "PostgreSQL", highlight: true },
                  { text: " para ERP de Gestão Pública (arrecadação, folha, orçamento, licitações e NF-e)." },
                ],
                [
                  { text: "Criação de relatórios em JasperReports, rotinas de ETL em Python e painéis gerenciais no " },
                  { text: "Power BI", highlight: true },
                  { text: "." },
                ],
              ],
            },
          ],
        },
        {
          id: "criativa",
          company: "Criativa Digital",
          monogram: "CD",
          location: "Goianésia, GO",
          period: "Mar 2020 — Mar 2022",
          stack: ["WordPress", "PHP", "MySQL", "Figma"],
          roles: [
            {
              title: "Desenvolvedor Web Freelancer",
              period: "Mar 2020 — Mar 2022",
              bullets: [
                [
                  { text: "Desenvolvimento e customização de sites e temas em " },
                  { text: "WordPress, PHP e MySQL", highlight: true },
                  { text: ", com prototipagem de interfaces no Figma." },
                ],
              ],
            },
          ],
        },
      ],
      educationTitle: "Formação Acadêmica",
      education: {
        degree: "Bacharelado em Sistemas de Informação",
        institution: "Universidade Estadual de Goiás (UEG)",
        period: "Concluído em Jun. 2023",
      },
    },
    contact: {
      eyebrow: "06 // vamos conversar",
      title: "Bora construir algo juntos?",
      subtitle:
        "Aberto a conversas sobre arquitetura de dados, plataformas cloud, IA aplicada e novos desafios técnicos.",
      copyEmail: "Copiar e-mail",
      copiedEmail: "E-mail copiado!",
      downloadCv: "Baixar CV em PDF",
      footerNote: "Feito por Luite Emanuel com Next.js & Tailwind CSS · Goianésia, GO",
    },
  },
  en: {
    nav: {
      cases: "cases",
      projects: "projects",
      stack: "stack",
      about: "about",
      experience: "experience",
      contact: "contact",
    },
    hero: {
      availability: "Senior Data Engineer @ Capitani Group",
      greeting: "Hi! I'm Luite Emanuel :)",
      roleLine: "Senior Data Engineer · Data Architect · Tech Lead",
      intro: [
        { text: "I build " },
        { text: "scalable data platforms", highlight: true },
        { text: ", " },
        { text: "serverless architectures on AWS & GCP", highlight: true },
        { text: ", and " },
        { text: "Generative AI", highlight: true },
        { text: " solutions — from Go/Python services to Terraform infrastructure." },
      ],
      ctaCases: "View case studies",
      ctaCv: "Download CV (PDF)",
      workedAtLabel: "Previously & now",
      currentFocusLabel: "Current role",
      currentRoleTitle: "Senior Data Engineer @ Capitani Group · Remote",
      snapshotTitle: "impact_snapshot.json",
      metrics: [
        {
          value: ">95%",
          label: "faster client onboarding (30 min → < 1 min with zero-touch installer)",
        },
        {
          value: "~1 wk",
          label: "event-driven data platform from scratch (Kafka, Airflow, dbt, DuckDB)",
        },
        {
          value: "3 clouds",
          label: "production workloads across AWS, GCP & Azure with Terraform",
        },
      ],
      terminalLine: "$ stack --core python go sql airflow bigquery terraform",
    },
    cases: {
      eyebrow: "01 // production case studies",
      title: "Production Architectures & Cases",
      subtitle:
        "End-to-end platforms designed and shipped for enterprise clients and startups — from zero-touch edge extractors to 100% open-source Lakehouses.",
      architectureLabel: "architecture flow",
      items: [
        {
          id: "proffer-gcp",
          tabLabel: "Proffer · GCP Serverless",
          badge: "PharmaTech · Solo Architecture · GCP",
          title: "Serverless Multi-ERP Ingestion & ETL Platform",
          context:
            "End-to-end migration and re-architecture of the data extraction pipeline for 200+ pharmacies — from a 1-click desktop installer to a serverless GCP Data Lake.",
          metrics: [
            { value: "30m → <1m", label: "per-client deployment (>95% faster)" },
            { value: "100h → ~3h", label: "rollout & upgrade effort across 200 clients" },
            { value: "1 img → 5 Jobs", label: "generic Cloud Run Jobs across all ERPs" },
            { value: "0 deploys", label: "to onboard new clients (metadata-driven)" },
          ],
          flowLayers: [
            {
              layer: "Edge / On-Premise",
              nodes: [
                "C# 1-Click Installer",
                "Python Thin Client",
                "ERPs (Postgres / MySQL / SQL Server / Firebird)",
              ],
            },
            {
              layer: "Ingestion & Messaging (GCP)",
              nodes: [
                "Go API (Cloud Run + JWT)",
                "Signed URLs → GCS Staging",
                "Pub/Sub + DLQ",
                "Polars/PyArrow Worker → Parquet Bronze",
              ],
            },
            {
              layer: "Orchestration & Observability",
              nodes: [
                "Eventarc + Cloud Workflows + Scheduler",
                "5 Cloud Run Jobs (Terraform)",
                "MongoDB Metadata-Driven",
                "BigQuery + SLA Dashboard",
              ],
            },
          ],
          beforeTitle: "Before (Legacy Setup)",
          beforePoints: [
            "Manual ~30-min setup over AnyDesk/TeamViewer (100 team hours per 200 clients).",
            "Heavy ~60 MB thick client embedding database credentials and rules in local config.json.",
            "Fragile dependency on Windows Task Scheduler for recurring extractions.",
            "Zero visibility: failures were only caught when the pharmacy reported missing data.",
          ],
          afterTitle: "After (Serverless GCP Architecture)",
          afterPoints: [
            "1-click C# GUI installer with silent Startup Registry persistence and GCS auto-updates.",
            "Credentials and schedule windows centralized in MongoDB (SchedulerValidator + in-memory only).",
            "Go API, Signed URLs, Pub/Sub with DLQ, and columnar Polars workers writing Parquet.",
            "Single Docker image powering 5 Cloud Run Job profiles (small, heavy, long, VPC-restricted, poller) via Terraform & Cloud Build.",
          ],
          tags: [
            "Go",
            "Python",
            "Polars",
            "C#/.NET",
            "Cloud Run",
            "Pub/Sub & DLQ",
            "Eventarc",
            "Cloud Workflows",
            "MongoDB",
            "BigQuery",
            "Terraform",
            "Cloud Build",
          ],
        },
        {
          id: "tim-medallion",
          tabLabel: "TIM Brasil · Medallion",
          badge: "Telecom (TIM Brasil · via SESATECH) · 100% Open Source",
          title: "Network Topology Pipeline Modernization (Medallion)",
          context:
            "Re-engineering an analytical pipeline across 4 Oracle inventory and network topology sources to eliminate runtime bottlenecks and front-end coupling.",
          metrics: [
            { value: "~10x", label: "expected latency drop by removing runtime JOINs" },
            { value: "up to 90%", label: "less I/O using columnar Parquet vs CSV" },
            { value: "100%", label: "open source with zero lock-in + Git lineage" },
            { value: "5 weeks", label: "structured 7-phase delivery roadmap" },
          ],
          flowLayers: [
            {
              layer: "Extraction & Storage",
              nodes: [
                "4 Oracle Sources (Inventory & Topology)",
                "Apache Airflow (Orchestration)",
                "On-Premise MinIO (S3-compatible · Parquet)",
              ],
            },
            {
              layer: "Medallion Layers (dbt Core)",
              nodes: [
                "RAW (Partitioned snapshot)",
                "BRONZE (Casting, cleanup & tests)",
                "SILVER (SQL JOINs & status rules)",
                "GOLD (Flat indexed marts)",
              ],
            },
            {
              layer: "Decoupled Consumption",
              nodes: [
                "Oracle DW_GOLD (Isolated schema)",
                "Streamlit (simple SELECT only)",
                "dbt Docs + Airflow Alerts",
              ],
            },
          ],
          beforeTitle: "Before (Coupled to UI)",
          beforePoints: [
            "4 heavy production Oracle queries + 4 Python merges on every dashboard load.",
            "509 lines of Python mixing inline SQL, business rules, and HTML generation in Streamlit.",
            "No automated data tests or lineage — silent failures were hard to trace.",
            "New dashboards had to duplicate transformation logic and competed with production DB.",
          ],
          afterTitle: "After (100% Open-Source Medallion)",
          afterPoints: [
            "Raw → Bronze → Silver → Gold layers stored as partitioned Parquet on on-premise MinIO.",
            "All business logic, quality tests (not_null, unique), and lineage versioned in dbt Core + Git.",
            "Apache Airflow orchestration (retries, run history, alerts) packaged in Docker Compose.",
            "Isolated DW_GOLD schema allowing Streamlit to run simple SELECT * queries on reusable marts.",
          ],
          tags: [
            "Medallion Architecture",
            "MinIO",
            "Apache Airflow",
            "dbt Core",
            "Parquet",
            "Oracle DW",
            "Docker Compose",
            "Python",
            "Streamlit",
          ],
        },
        {
          id: "aws-lakehouse",
          tabLabel: "Data Lakehouse · AWS + Trino",
          badge: "Data Lakehouse · AWS + Open Source",
          title: "Federated Multi-Product Data Lakehouse",
          context:
            "Platform architecture combining event-driven ingestion, distributed Medallion processing on Amazon S3, and unified API exposure for multiple consumer apps.",
          metrics: [
            { value: "Medallion", label: "Bronze → Silver → Gold on Amazon S3" },
            { value: "Federated", label: "distributed SQL via Trino + Hive Metastore" },
            { value: "Dual-path", label: "analytical Lakehouse + operational Elasticsearch" },
            { value: "Multi-app", label: "unified Kong API Gateway for downstream products" },
          ],
          flowLayers: [
            {
              layer: "Ingestion & Operational Search",
              nodes: [
                "Event Sources",
                "RabbitMQ (Broker)",
                "Elasticsearch (Fast indexing)",
              ],
            },
            {
              layer: "Lakehouse & Processing",
              nodes: [
                "Amazon S3 (Bronze/Raw)",
                "Apache Airflow + Apache Spark",
                "Silver & Gold Layers",
              ],
            },
            {
              layer: "Catalog & Exposure",
              nodes: [
                "Hive Metastore (Data Catalog)",
                "Trino (Query Engine)",
                "Kong API Gateway → Consumer Apps",
              ],
            },
          ],
          beforeTitle: "Challenge",
          beforePoints: [
            "Multiple downstream applications consuming analytical and operational data from varied sources.",
            "Need to decouple storage, heavy distributed compute, and querying without vendor lock-in.",
            "Lack of a centralized metadata catalog and unified API exposure layer.",
          ],
          afterTitle: "Architectural Solution",
          afterPoints: [
            "Event-driven ingestion through RabbitMQ feeding both Amazon S3 (Bronze/Raw) and Elasticsearch.",
            "Apache Airflow orchestration + Apache Spark distributed jobs promoting data to Silver and Gold.",
            "Metadata governance in Hive Metastore queried at low latency via Trino.",
            "Standardized consumption behind Kong API Gateway serving multiple downstream products.",
          ],
          tags: [
            "Amazon S3",
            "Apache Spark",
            "Apache Airflow",
            "RabbitMQ",
            "Elasticsearch",
            "Hive Metastore",
            "Trino",
            "Kong API",
          ],
        },
      ],
    },
    projects: {
      eyebrow: "02 // code & open source",
      title: "Personal projects",
      subtitle:
        "Cloud data pipelines, infrastructure as code, Rust desktop apps, and AI-powered web tools.",
      githubLinkLabel: "github.com/luiteemanuel",
      featuredBadge: "Featured",
      prevLabel: "Previous",
      nextLabel: "Next",
      viewRepoLabel: "View repo",
      liveDemoLabel: "Live app",
      featured: [
        {
          id: "dw-melhorplano",
          title: "DW-melhorplano",
          subtitle: "Star Schema AWS Data Warehouse provisioned with Terraform",
          description:
            "End-to-end ETL pipeline consolidating sales and customer CSV datasets into a Star Schema Data Warehouse (fact + dimension tables), with the entire AWS stack provisioned automatically via Terraform.",
          flow: ["CSV", "AWS S3", "Glue Crawler", "PySpark ETL", "Redshift DW"],
          tags: ["Terraform", "AWS S3", "AWS Glue", "PySpark", "Redshift"],
          repoUrl: "https://github.com/luiteemanuel/DW-melhorplano",
          badge: "Data Warehouse · IaC",
        },
        {
          id: "realtime-dados",
          title: "project-realtimeDados",
          subtitle: "Real-time & batch weather data ingestion on AWS",
          description:
            "Event-driven AWS architecture collecting weather metrics from the Tomorrow.io API via Lambda Producer, streaming through Kinesis Data Streams for real-time alerts and downstream batch analytics.",
          flow: ["EventBridge", "Lambda", "Kinesis Stream", "Alerts", "Batch ETL"],
          tags: ["AWS Kinesis", "Lambda", "API Gateway", "Python", "CloudWatch"],
          repoUrl: "https://github.com/luiteemanuel/project-realtimeDados",
          badge: "Streaming · Serverless",
        },
        {
          id: "goat-calendar",
          title: "goat-calendar",
          subtitle: "Multi-account Linux desktop calendar built with Tauri 2 + Rust",
          description:
            "Native desktop calendar uniting Google Workspace and Microsoft/Outlook (OAuth2 or published ICS feeds) into one unified grid with per-account colors, conflict detection, and notifications.",
          flow: ["Google OAuth", "Outlook / ICS", "Rust Core", "Tauri 2", "React UI"],
          tags: ["Rust", "Tauri 2", "React", "OAuth2", "Linux"],
          repoUrl: "https://github.com/luiteemanuel/goat-calendar",
          badge: "Desktop · Rust",
        },
      ],
      secondary: [
        {
          id: "goat-finance",
          title: "Goat Finance",
          description:
            "Personal finance manager with net-worth dashboards, credit card statement tracking, and a Gemini AI assistant featuring receipt OCR.",
          tags: ["TypeScript", "Next.js", "Gemini AI"],
          repoUrl: "https://github.com/luiteemanuel/Goat-Finance",
          liveUrl: "https://goat-finance-cyan.vercel.app",
        },
        {
          id: "goat-dieta",
          title: "Goat Dieta",
          description:
            "Nutrition tracker using Mifflin-St Jeor BMR/TDEE calculations and AI-powered calorie & macro estimation from natural language meal logs.",
          tags: ["JavaScript", "React", "AI"],
          repoUrl: "https://github.com/luiteemanuel/Goat-dieta",
          liveUrl: "https://goat-dieta.vercel.app",
        },
        {
          id: "minio-spark",
          title: "project-minio-spark",
          description:
            "Local Data Lakehouse sandbox pairing S3-compatible object storage (MinIO) with distributed Apache Spark transformations.",
          tags: ["Python", "Apache Spark", "MinIO", "Data Lake"],
          repoUrl: "https://github.com/luiteemanuel/project-minio-spark",
        },
      ],
    },
    stack: {
      eyebrow: "03 // technical toolkit",
      title: "Stack & Certifications",
      subtitle:
        "Technologies I rely on daily to design reliable, cost-efficient, and observable systems.",
      categories: [
        {
          title: "Data Engineering",
          items: [
            "BigQuery, Dataform & Datastream",
            "Apache Airflow & Cloud Composer",
            "Spark, PySpark & Databricks",
            "dbt, Polars & DuckDB",
            "Data Mesh, Kafka & Pub/Sub",
          ],
        },
        {
          title: "Cloud & Infrastructure",
          items: [
            "GCP (Composer, Datastream, Cloud Run)",
            "AWS (S3, Kinesis, Glue, Lambda, EKS)",
            "Azure (Fabric, Synapse, Data Factory)",
            "Terraform, Docker & Linux",
            "Azure DevOps & GitHub Actions",
          ],
        },
        {
          title: "Backend, APIs & Web",
          items: [
            "Python (FastAPI, Flask, Django)",
            "Go (chi, JWT/OAuth2, Swagger)",
            "Node.js, TypeScript & React",
            "C# / .NET & Shell Script",
            "OpenTelemetry & Observability",
          ],
        },
        {
          title: "Generative AI & Agents",
          items: [
            "Governed NL-to-SQL",
            "LangChain & RAG pipelines",
            "Local LLMs (Qwen / Ollama)",
            "Model Context Protocol (MCP)",
            "LLM APIs & Gemini",
          ],
        },
        {
          title: "Databases",
          items: [
            "PostgreSQL & Oracle Database",
            "BigQuery & Redshift",
            "MongoDB & DynamoDB",
            "SQL Server & MySQL",
            "Delta Lake & Parquet/Arrow",
          ],
        },
      ],
      certificationsTitle: "Certifications & Badges",
      certifications: [
        { name: "Apache Airflow & Airflow 3 Fundamentals", issuer: "Astronomer" },
        { name: "Azure Data Fundamentals (DP-900)", issuer: "Microsoft" },
        { name: "Azure Fundamentals (AZ-900)", issuer: "Microsoft" },
        { name: "Derive Insights from BigQuery Data", issuer: "Google Cloud" },
        { name: "Scrum Foundations (SFPC)", issuer: "CertiProf" },
      ],
    },
    about: {
      eyebrow: "04 // background",
      title: "About me",
      paragraphs: [
        [
          { text: "I'm from " },
          { text: "Goianésia, Goiás, Brazil", highlight: true },
          { text: ", and hold a Bachelor's degree in Information Systems from State University of Goiás (UEG). I started out building PHP/WordPress sites and managing production PostgreSQL databases for public-sector ERPs — giving me strong roots in " },
          { text: "business logic, SQL tuning, and operational reliability", highlight: true },
          { text: "." },
        ],
        [
          { text: "Over the past years I specialized in " },
          { text: "Data Engineering, Cloud Architecture, and Technical Leadership", highlight: true },
          { text: ". I enjoy owning systems end-to-end: from multi-cloud migrations (AWS to GCP) and FinOps optimization to Go APIs, Polars columnar workers, and zero-touch installers." },
        ],
        [
          { text: "Today I work as a Senior Data Engineer at " },
          { text: "Capitani Group", highlight: true },
          { text: " building a " },
          { text: "Data Mesh platform on GCP", highlight: true },
          { text: ", while exploring open-source tooling around distributed systems, Rust/Tauri, and applied GenAI." },
        ],
      ],
      highlightsTitle: "quick_profile.yml",
      highlights: [
        { label: "Base", value: "Goianésia, GO · Brazil" },
        { label: "Education", value: "B.S. in Information Systems · UEG" },
        { label: "Current role", value: "Senior Data Engineer @ Capitani Group" },
        { label: "Focus", value: "Data Mesh · Serverless · Applied AI" },
      ],
    },
    experience: {
      eyebrow: "05 // career timeline",
      title: "Experience",
      subtitle: "Continuous progression from systems & data analyst to Tech Lead and Architect.",
      companies: [
        {
          id: "capitani-group",
          company: "Capitani Group",
          monogram: "CG",
          location: "Remote",
          period: "Nov 2026 — Present",
          stack: [
            "GCP",
            "Data Mesh",
            "Cloud Composer",
            "Dataform",
            "BigQuery",
            "Datastream",
            "Cloud Storage",
            "Pub/Sub",
            "Terraform",
            "Azure DevOps",
          ],
          roles: [
            {
              title: "Senior Data Engineer",
              period: "Nov 2026 — Present",
              bullets: [
                [
                  { text: "Developing a " },
                  { text: "GCP Data Mesh platform", highlight: true },
                  { text: " structured by business domains across " },
                  { text: "Raw, Clean, and Trusted", highlight: true },
                  { text: " zones." },
                ],
                [
                  { text: "Working with " },
                  { text: "Cloud Composer/Airflow, Dataform, BigQuery, Datastream, Cloud Storage, and Pub/Sub", highlight: true },
                  { text: " for orchestration, CDC, transformation, and event-driven data publishing." },
                ],
                [
                  { text: "Driving data governance and security — " },
                  { text: "cross-project IAM, Service Accounts, and Policy Tags", highlight: true },
                  { text: " — alongside data quality, CI/CD, and IaC with " },
                  { text: "Terraform, Python, SQL, and Azure DevOps", highlight: true },
                  { text: "." },
                ],
              ],
            },
          ],
        },
        {
          id: "sesatech",
          company: "SESATECH",
          monogram: "SE",
          location: "Rio de Janeiro · Remote",
          period: "Jan 2025 — Nov 2026",
          stack: [
            "Python",
            "FastAPI",
            "Kafka",
            "Airflow",
            "dbt",
            "DuckDB",
            "AWS",
            "Terraform",
            "LangChain",
            "React",
          ],
          roles: [
            {
              title: "Data Team Lead",
              period: "Jan 2026 — Nov 2026",
              bullets: [
                [
                  { text: "Led technical direction for the squad, owning " },
                  { text: "architecture, engineering standards, code reviews, and roadmap", highlight: true },
                  { text: "." },
                ],
                [
                  { text: "Built end-to-end solutions from data pipelines and APIs to web apps using " },
                  { text: "Python, FastAPI, React, and TypeScript", highlight: true },
                  { text: "." },
                ],
                [
                  { text: "Established CI/CD, containerization, and environment automation with " },
                  { text: "Azure DevOps, Docker, Shell Script, and Git", highlight: true },
                  { text: "." },
                ],
              ],
            },
            {
              title: "Senior Data Engineer",
              period: "Jan 2025 — Jan 2026",
              bullets: [
                [
                  { text: "Designed and shipped in roughly " },
                  { text: "one week", highlight: true },
                  { text: " the initial architecture of an event-driven platform with " },
                  { text: "FastAPI, Kafka, MinIO, Airflow, dbt, and DuckDB", highlight: true },
                  { text: "." },
                ],
                [
                  { text: "Built a governed " },
                  { text: "NL-to-SQL solution on Oracle", highlight: true },
                  { text: " using a local LLM (Qwen/Ollama) and LangChain with strict data access controls." },
                ],
                [
                  { text: "Structured Raw/Silver/Gold Data Lakes (including a 100% open-source Medallion pipeline for " },
                  { text: "TIM Brasil", highlight: true },
                  { text: " with MinIO, Airflow, and dbt) plus real-time AWS ingestion with Kinesis Firehose, Lambda, S3, and DynamoDB." },
                ],
              ],
            },
          ],
        },
        {
          id: "proffer",
          company: "Proffer",
          monogram: "PR",
          location: "Brazil · Remote",
          period: "Oct 2022 — Jan 2025",
          stack: [
            "Go",
            "Python",
            "Polars",
            "GCP",
            "BigQuery",
            "Dataform",
            "Cloud Run",
            "Pub/Sub",
            "C#/.NET",
            "Terraform",
          ],
          roles: [
            {
              title: "Data Engineer · Senior Data Engineer · Tech Lead",
              period: "Oct 2022 — Jan 2025",
              bullets: [
                [
                  { text: "Designed and shipped solo the " },
                  { text: "AWS → GCP serverless event-driven migration", highlight: true },
                  { text: " using Cloud Run, Pub/Sub (with DLQ), Eventarc, Workflows, and 1 Docker image serving 5 generic Cloud Run Jobs via Terraform." },
                ],
                [
                  { text: "Architected the Proffer Extractor API in " },
                  { text: "Go (chi, JWT/OAuth2, MongoDB, BigQuery)", highlight: true },
                  { text: ", a columnar Python/Polars/PyArrow worker, and metadata-driven orchestration (zero deploys for new clients)." },
                ],
                [
                  { text: "Built a zero-touch C#/.NET installer cutting per-pharmacy setup from ~30 min to " },
                  { text: "under 1 min (>95% reduction)", highlight: true },
                  { text: " — lowering rollout effort across 200 clients from 100h to ~3h." },
                ],
                [
                  { text: "Created a BigQuery-backed SLA & health-check dashboard (Flask, HTMX, Tailwind, Chart.js) plus " },
                  { text: "Airflow, Databricks, and Spark", highlight: true },
                  { text: " workloads." },
                ],
              ],
            },
          ],
        },
        {
          id: "rox-partner",
          company: "Rox Partner",
          monogram: "RX",
          location: "Remote",
          period: "Nov 2024 — Dec 2024",
          stack: ["Apache Airflow", "Databricks", "n8n", "Azure Synapse", "Microsoft Fabric"],
          roles: [
            {
              title: "Data Engineer (Temporary Project)",
              period: "Nov 2024 — Dec 2024",
              bullets: [
                [
                  { text: "Performed advanced troubleshooting and optimization of " },
                  { text: "Apache Airflow", highlight: true },
                  { text: " DAGs and Databricks jobs." },
                ],
                [
                  { text: "Automated Facebook Ads and LinkedIn Ads marketing integrations using " },
                  { text: "n8n and webhooks", highlight: true },
                  { text: ", and maintained Azure Synapse / Microsoft Fabric pipelines." },
                ],
              ],
            },
          ],
        },
        {
          id: "prodata",
          company: "Prodata Informática",
          monogram: "PD",
          location: "Goianésia, GO · Brazil",
          period: "Mar 2021 — Oct 2023",
          stack: ["PostgreSQL", "SQL", "Python", "Power BI", "JasperReports"],
          roles: [
            {
              title: "Systems & Data Analyst",
              period: "Mar 2021 — Oct 2023",
              bullets: [
                [
                  { text: "Maintained complex queries, validations, and production integrity in " },
                  { text: "PostgreSQL", highlight: true },
                  { text: " for a public-sector ERP covering tax, payroll, procurement, and e-invoicing." },
                ],
                [
                  { text: "Built JasperReports outputs, Python ETL routines, and management dashboards in " },
                  { text: "Power BI", highlight: true },
                  { text: "." },
                ],
              ],
            },
          ],
        },
        {
          id: "criativa",
          company: "Criativa Digital",
          monogram: "CD",
          location: "Goianésia, GO · Brazil",
          period: "Mar 2020 — Mar 2022",
          stack: ["WordPress", "PHP", "MySQL", "Figma"],
          roles: [
            {
              title: "Freelance Web Developer",
              period: "Mar 2020 — Mar 2022",
              bullets: [
                [
                  { text: "Built and customized agency websites using " },
                  { text: "WordPress, PHP, and MySQL", highlight: true },
                  { text: " alongside Figma UI prototypes." },
                ],
              ],
            },
          ],
        },
      ],
      educationTitle: "Education",
      education: {
        degree: "Bachelor's Degree in Information Systems",
        institution: "State University of Goiás (UEG)",
        period: "Completed Jun 2023",
      },
    },
    contact: {
      eyebrow: "06 // get in touch",
      title: "Let's build something together?",
      subtitle:
        "Always happy to chat about data architecture, cloud platforms, applied AI, and technical leadership.",
      copyEmail: "Copy email",
      copiedEmail: "Email copied!",
      downloadCv: "Download CV (PDF)",
      footerNote: "Built by Luite Emanuel with Next.js & Tailwind CSS · Goianésia, Brazil",
    },
  },
};
