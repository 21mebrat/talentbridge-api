export type AppConfig = {
  nodeEnv: string;
  name: string;
  pwd: string;
  frontendDomain: string | undefined;
  backendDomain: string;
  corsOrigins: string[];
  port: number;
  apiPrefix: string;
  fallbackLanguage: string;
  headerLanguage: string;
};