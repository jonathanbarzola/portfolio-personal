/*
 * Todo el contenido del sitio vive aquí.
 * - Cada texto tiene versión `es` y `en`.
 * - Lo que va entre **dobles asteriscos** se subraya con el marcador amarillo.
 */

export type Lang = 'es' | 'en';
export type Text = Record<Lang, string>;

const same = (s: string): Text => ({ es: s, en: s });

export const person = {
  first: 'Jonathan',
  last: 'Barzola',
  role: 'AI Engineer',
  place: { es: 'Lima, Perú', en: 'Lima, Peru' } as Text,
  email: 'jbarzolalino@gmail.com',
  credly: 'https://www.credly.com/users/jonathan-barzola/badges/credly',
  linkedin: 'https://www.linkedin.com/in/jonathanbarzola/',
};

export const about: Text = {
  es: 'Diseño soluciones de IA generativa en AWS y las llevo a producción. Tres años en ingeniería de datos y uno en IA, los dos últimos en BBVA.',
  en: 'I design generative AI solutions on AWS and take them to production. Three years in data engineering and one in AI, the last two at BBVA.',
};

/* Cada respuesta es una cita del CV; `to` es el id del elemento que la respalda. */
export const questions: { q: Text; a: { t: Text; to: string }[] }[] = [
  {
    q: { es: '¿Qué has construido con IA generativa?', en: 'What have you built with generative AI?' },
    a: [
      { t: { es: 'EVA, un asistente de RR. HH. sobre arquitectura RAG', en: 'EVA, an HR assistant on a RAG architecture' }, to: 'eva' },
      { t: { es: 'Credibot, que valida documentos de préstamos', en: 'Credibot, which validates loan documents' }, to: 'credibot' },
      { t: { es: 'FX Tracker, que extrae datos de audios de mesas FX', en: 'FX Tracker, which extracts data from FX desk audio' }, to: 'fx' },
    ],
  },
  {
    q: { es: '¿Cuánto has ahorrado?', en: 'How much have you saved?' },
    a: [
      { t: { es: 'S/1.5 M al año con Credibot', en: 'S/1.5M a year with Credibot' }, to: 'credibot' },
      { t: { es: '300K USD en Snowflake, un 20 % del costo', en: 'USD 300K on Snowflake, 20% of the cost' }, to: 'snowflake' },
      { t: { es: 'S/200K anuales proyectados para 2027 con EVA', en: 'S/200K a year projected for 2027 with EVA' }, to: 'eva' },
    ],
  },
  {
    q: { es: '¿A qué escala has trabajado?', en: 'At what scale have you worked?' },
    a: [
      { t: { es: 'Un data lake de más de 8.4 PB y 30,000 tablas', en: 'A data lake of over 8.4 PB and 30,000 tables' }, to: 'ada' },
      { t: { es: 'Pipelines de datos para más de 9 países', en: 'Data pipelines for more than 9 countries' }, to: 'pipelines' },
    ],
  },
  {
    q: { es: '¿Cómo evalúas un LLM?', en: 'How do you evaluate an LLM?' },
    a: [
      { t: { es: 'RAGAS, LLM-as-a-Judge, golden datasets y regresión', en: 'RAGAS, LLM-as-a-Judge, golden datasets and regression' }, to: 'evals' },
      { t: { es: 'Trazas, latencia y tokens con LangSmith y Langfuse', en: 'Traces, latency and tokens with LangSmith and Langfuse' }, to: 'llmops' },
    ],
  },
  {
    q: { es: '¿Has formado a otros?', en: 'Have you trained others?' },
    a: [
      { t: { es: '30 ingenieros de BBVA, todos certificados en AWS', en: '30 BBVA engineers, all of them AWS certified' }, to: 'certificate' },
    ],
  },
];

export interface Item { id: string; figure: Text; title: Text; label: Text; points: Text[]; link?: { href: string; t: Text } }
export interface Role { company: string; logo: string; title: string; team: string; dates: Text; items: Item[] }

export const roles: Role[] = [
  {
    company: 'BBVA Perú',
    logo: '/logos/bbva.svg',
    title: 'AI Engineer',
    team: 'AI Solutions, AI Transformation',
    dates: { es: 'Oct 2025 – Actualidad', en: 'Oct 2025 – Present' },
    items: [
      {
        id: 'credibot',
        figure: { es: 'S/1.5 M', en: 'S/1.5M' },
        title: same('Credibot'),
        label: { es: 'de ahorro anual en validación de préstamos', en: 'saved per year on loan validation' },
        points: [
          { es: 'Diseñé e implementé una solución GenAI que automatiza la validación documental de préstamos y **reemplaza un servicio de terceros**.', en: 'I designed and built a GenAI solution that automates loan document validation and **replaces a third-party service**.' },
          { es: 'Desarrollé la arquitectura para clasificar, extraer y validar solicitudes en lenguaje natural, con contraste automático de datos en la Mesa de Control.', en: 'I developed the architecture that classifies, extracts and validates requests in natural language, with automatic data cross-checks at the Control Desk.' },
        ],
      },
      {
        id: 'eva',
        figure: { es: '7,000 → 400 h', en: '7,000 → 400 h' },
        title: same('Employee Virtual Assistant (EVA)'),
        label: { es: 'de búsquedas manuales de los colaboradores', en: 'of manual searching by employees' },
        points: [
          { es: 'Diseñé e implementé un asistente GenAI en Google Chat sobre una **arquitectura RAG** que ingesta los artículos de RR. HH. desde ServiceNow y responde en lenguaje natural.', en: 'I designed and built a GenAI assistant in Google Chat on a **RAG architecture** that ingests HR articles from ServiceNow and answers in natural language.' },
          { es: 'Ahorro proyectado de S/200K anuales para 2027. El NPS de Talento y Cultura pasó de 4.4 a 4.6.', en: 'Projected savings of S/200K a year for 2027. The Talent & Culture NPS went from 4.4 to 4.6.' },
        ],
      },
      {
        id: 'fx',
        figure: { es: '$4.2 MM', en: '$4.2M' },
        title: same('FX Tracker'),
        label: { es: 'USD en ventas proyectadas para 2027', en: 'USD in projected sales for 2027' },
        points: [
          { es: 'Diseñé la arquitectura E2E y lideré el proyecto **de PoC a producción en 2Q**, coordinando equipos multidisciplinarios.', en: 'I designed the end-to-end architecture and led the project **from PoC to production in 2Q**, coordinating multidisciplinary teams.' },
          { es: 'Desarrollé la transcripción y extracción automática de variables comerciales desde audios de Mesas FX, primera explotación exitosa de datos no estructurados en el grupo BBVA.', en: 'I engineered the automatic transcription and extraction of commercial variables from FX desk audio, the first successful use of unstructured data in the BBVA group.' },
          { es: 'Presenté la visión arquitectónica ante líderes senior y obtuve su respaldo.', en: 'I presented the architectural vision to senior leaders and won their backing.' },
        ],
      },
    ],
  },
  {
    company: 'BBVA Perú',
    logo: '/logos/bbva.svg',
    title: 'Data Engineer',
    team: 'Data Engineering, Engineering & Data',
    dates: { es: 'Dic 2024 – Oct 2025', en: 'Dec 2024 – Oct 2025' },
    items: [
      {
        id: 'ada',
        figure: { es: '+8.4 PB', en: '8.4+ PB' },
        title: { es: 'Migración cloud a gran escala (ADA)', en: 'Large-scale cloud migration (ADA)' },
        label: { es: 'y más de 30,000 tablas migradas a AWS', en: 'and over 30,000 tables moved to AWS' },
        points: [
          { es: 'Implementé **la mayor migración analítica en la historia de BBVA**, de on-premise a AWS multi-AZ.', en: 'I implemented **the largest analytics migration in BBVA’s history**, from on-premise to multi-AZ AWS.' },
          { es: 'Orquesté el procesamiento de un data lake global y habilité la ingesta y limpieza de los datos no estructurados que hoy alimentan la estrategia de IA generativa del banco.', en: 'I orchestrated processing for a global data lake and enabled the ingestion and cleaning of the unstructured data that now feeds the bank’s generative AI strategy.' },
        ],
        link: {
          href: 'https://aws.amazon.com/blogs/industries/part-1-bbva-building-a-multi-region-multi-country-global-data-and-ml-platform-at-scale/',
          t: { es: 'La plataforma, en el blog de AWS', en: 'The platform, on the AWS blog' },
        },
      },
    ],
  },
  {
    company: 'Rappi',
    logo: '/logos/rappi.svg',
    title: 'Cloud Data Engineer',
    team: 'Big Data Team',
    dates: { es: 'Dic 2023 – Dic 2024', en: 'Dec 2023 – Dec 2024' },
    items: [
      {
        id: 'snowflake',
        figure: { es: '−20 %', en: '−20%' },
        title: { es: 'Plataforma Snowflake', en: 'Snowflake platform' },
        label: { es: 'de costos, equivalente a 300K USD', en: 'in costs, equal to USD 300K' },
        points: [
          { es: 'Administré la plataforma (roles, accesos y troubleshooting) y reduje costos **optimizando clusters y queries**.', en: 'I ran the platform (roles, access and troubleshooting) and cut costs by **optimizing clusters and queries**.' },
          { es: 'Participé en el rediseño de la arquitectura de roles, mejorando la gobernanza, el linaje y la seguridad de la información.', en: 'I took part in redesigning the role architecture, improving data governance, lineage and security.' },
        ],
      },
      {
        id: 'tickets',
        figure: { es: '−83 %', en: '−83%' },
        title: { es: 'Automatización de soporte', en: 'Support automation' },
        label: { es: 'de tiempo en procesar un ticket', en: 'in time to process a ticket' },
        points: [
          { es: 'Automaticé flujos de soporte en Python con Slack y JIRA: **de entre 30 min y 1 h a 5 min** en promedio.', en: 'I automated support flows in Python with Slack and JIRA: **from 30–60 min down to 5 min** on average.' },
        ],
      },
      {
        id: 'pipelines',
        figure: { es: '+9 países', en: '9+ countries' },
        title: { es: 'Pipelines y analítica', en: 'Pipelines and analytics' },
        label: { es: 'con datos disponibles y de calidad', en: 'with available, quality data' },
        points: [
          { es: 'Diseñé y mantuve **pipelines automatizados**: DocumentDB y PgSQL → DMS → S3 → Snowpipe → Snowflake.', en: 'I designed and maintained **automated pipelines**: DocumentDB and PgSQL → DMS → S3 → Snowpipe → Snowflake.' },
          { es: 'Desarrollé dashboards en Power BI para equipos LATAM.', en: 'I built Power BI dashboards for LATAM teams.' },
        ],
      },
      {
        id: 'onboarding',
        figure: { es: '−30 %', en: '−30%' },
        title: { es: 'Procesos del equipo', en: 'Team processes' },
        label: { es: 'de tiempo de onboarding', en: 'in onboarding time' },
        points: [
          { es: 'Documenté y estandaricé los procesos clave del equipo.', en: 'I documented and standardized the team’s key processes.' },
        ],
      },
    ],
  },
];

const credly = (id: string) => `https://www.credly.com/badges/${id}/public_url`;

/* `badge` es el nombre del archivo en src/assets/badges.
   `expired: true` muestra la certificación como no vigente. */
export const certs: { level: Text; items: { name: string; badge: string; url?: string; years?: string; expired?: boolean }[] }[] = [
  {
    level: same('AWS Professional'),
    items: [
      { name: 'Generative AI Developer', badge: 'genai', url: credly('52587a1a-9b46-4aeb-bdd0-d7a3cea51c88'), years: '2026–2029' },
      { name: 'Solutions Architect', badge: 'sap', url: credly('a991c321-1fc5-4f5e-b13d-32b96b268b6e'), years: '2026–2029' },
    ],
  },
  {
    level: same('AWS Associate'),
    items: [
      { name: 'Machine Learning Engineer', badge: 'mle', url: credly('388d1adb-05b5-4982-827a-dc5f84891891'), years: '2025–2029' },
      { name: 'Data Engineer', badge: 'de', url: credly('f63a664e-f4e2-4360-b315-2f241aea72be'), years: '2025–2029' },
      { name: 'Solutions Architect', badge: 'saa', url: credly('d5e0bbf8-da90-4ad3-9602-058dcb3c5fc8'), years: '2023–2026', expired: true },
    ],
  },
  {
    level: same('AWS Foundational'),
    items: [
      { name: 'AI Practitioner', badge: 'aip', url: credly('71988cb9-3b08-4646-9545-86fec82f9ab1'), years: '2025–2029' },
      { name: 'Cloud Practitioner', badge: 'cp', url: credly('a6bb70ac-9a2a-4bfe-9dcf-df45a6ba5534'), years: '2022–2029' },
    ],
  },
  {
    level: same('Snowflake'),
    items: [
      { name: 'SnowPro Advanced: Architect', badge: 'snow-arch', url: credly('60c3d9bf-7bd7-4d8e-bc5f-ee64fd6fa2e8'), years: '2023–2025', expired: true },
      { name: 'SnowPro Core', badge: 'snow-core', url: credly('f6387e49-f3ff-4144-9931-a1a188e72df8'), years: '2023–2025', expired: true },
    ],
  },
  {
    level: same('Microsoft'),
    items: [
      { name: 'Azure AI Fundamentals', badge: 'azure-ai', url: credly('167ccd86-d62e-418c-ab53-a006d95d73d1'), years: '2023' },
    ],
  },
];

export const teaching: Text = {
  es: 'También diseñé y lideré Certificate, un programa intensivo de AWS para el equipo técnico de BBVA. **Se certificaron los 30 ingenieros que participaron.**',
  en: 'I also designed and led Certificate, an intensive AWS program for BBVA’s technical team. **All 30 engineers who took part got certified.**',
};
export const teachingDates: Text = { es: 'Dic 2025 – Ene 2026', en: 'Dec 2025 – Jan 2026' };

export const stack: { id: string; name: Text; items: string[] }[] = [
  { id: 'rag', name: same('GenAI / RAG'), items: ['Naive, Advanced & Agentic RAG', 'OpenSearch', 'pgvector', 'Pinecone', 'Embeddings (Titan, OpenAI, Cohere)', 'Hybrid Search (BM25 + Dense)', 'Reranking', 'Contextual Retrieval', 'Semantic & Recursive Chunking'] },
  { id: 'agents', name: { es: 'LLMs y agentes', en: 'LLMs & agents' }, items: ['Claude (AWS Bedrock)', 'GPT', 'Llama', 'LangChain', 'LangGraph', 'LlamaIndex', 'MCP', 'Function Calling / Tool Use', 'Multi-Agent Systems', 'Bedrock Guardrails'] },
  { id: 'evals', name: { es: 'Evaluación', en: 'Evaluation' }, items: ['RAGAS', 'LLM-as-a-Judge', 'Faithfulness', 'Answer Relevancy', 'Context Precision & Recall', 'Tool Calling Accuracy', 'Agent Trajectory Evaluation', 'Golden Datasets', 'Regression Testing'] },
  { id: 'data', name: { es: 'Ingeniería de datos', en: 'Data engineering' }, items: ['ETL/ELT Pipelines', 'Airflow', 'dbt', 'Spark', 'Snowflake', 'Redshift', 'S3 Data Lakes', 'Databricks', 'Snowpipe', 'Unstructured Data Processing'] },
  { id: 'llmops', name: same('DevOps / LLMOps'), items: ['CI/CD', 'GitHub', 'Azure DevOps', 'Bitbucket', 'Jenkins', 'LangSmith', 'Langfuse', 'LLM Observability (Traces, Latency, Token Usage)', 'Unit Testing', 'Static Code Analysis'] },
  { id: 'code', name: { es: 'Lenguajes', en: 'Languages' }, items: ['Python', 'SQL', 'Node.js'] },
];

export const education: { title: Text; school: string; dates: Text }[] = [
  { title: { es: 'Computación e Informática, titulado', en: 'Computing and Informatics, degree' }, school: 'I.E.S.T.P. José Carlos Mariátegui', dates: { es: 'Ene 2021 – Ene 2023', en: 'Jan 2021 – Jan 2023' } },
  { title: same('Cloud Computing'), school: 'Foundation Forge & Amazon Web Services', dates: { es: 'May 2022 – May 2023', en: 'May 2022 – May 2023' } },
  { title: same('Full Stack Developer'), school: 'Beca Jóvenes Bicentenario, MTPE, CERTUS', dates: { es: 'Oct 2022 – Feb 2023', en: 'Oct 2022 – Feb 2023' } },
];

export const ui = {
  description: { es: 'Jonathan Barzola, AI Engineer en Lima. IA generativa, agentes y RAG en AWS, con certificaciones AWS de nivel Professional.', en: 'Jonathan Barzola, AI Engineer in Lima. Generative AI, agents and RAG on AWS, with AWS Professional certifications.' },
  skip: { es: 'Saltar al contenido', en: 'Skip to content' },
  experience: { es: 'Experiencia', en: 'Experience' },
  certs: { es: 'Certificaciones', en: 'Certifications' },
  stack: same('Stack'),
  education: { es: 'Educación', en: 'Education' },
  contact: { es: 'Contacto', en: 'Contact' },
  ask: { es: 'Pregúntale a mi CV', en: 'Ask my CV' },
  allBadges: { es: 'Todas mis insignias en Credly', en: 'All my badges on Credly' },
  verify: { es: 'Verificar en Credly', en: 'Verify on Credly' },
  expired: { es: 'Expirada', en: 'Expired' },
  markdown: { es: 'CV en Markdown', en: 'CV as Markdown' },
  copy: { es: 'Copiar correo', en: 'Copy email' },
  copied: { es: 'Copiado', en: 'Copied' },
} satisfies Record<string, Text>;
