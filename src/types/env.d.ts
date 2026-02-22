import 'process';

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      PORT: number;
    }
  }
}
