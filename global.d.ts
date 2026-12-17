// globals.d.ts
declare namespace NodeJS {
  interface ProcessEnv {
    NEXT_PUBLIC_MAP_SERVER_URL: string;
    NEXT_PUBLIC_API_URL: string;
    NODE_ENV: 'dev' | 'prod' | 'test';
  }
}