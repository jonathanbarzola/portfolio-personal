import {
  siSnowflake, siPython, siLangchain, siLanggraph, siClaude, siMeta, siApacheairflow, siApachespark,
  siDatabricks, siNodedotjs, siGithub, siBitbucket, siJenkins, siOpensearch, siModelcontextprotocol,
} from 'simple-icons';

/* Logo de cada tecnología del stack. La clave es el texto exacto que aparece en cv.ts. */
export const icons: Record<string, { path: string }> = {
  OpenSearch: siOpensearch,
  'Claude (AWS Bedrock)': siClaude,
  Llama: siMeta,
  LangChain: siLangchain,
  LangGraph: siLanggraph,
  MCP: siModelcontextprotocol,
  Airflow: siApacheairflow,
  Spark: siApachespark,
  Snowflake: siSnowflake,
  Databricks: siDatabricks,
  GitHub: siGithub,
  Bitbucket: siBitbucket,
  Jenkins: siJenkins,
  Python: siPython,
  'Node.js': siNodedotjs,
};
