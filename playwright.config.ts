import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from '@playwright/test';

const archivoEnv = resolve(__dirname, '.env');
if (existsSync(archivoEnv)) {
  process.loadEnvFile(archivoEnv);
}

export default defineConfig({
  testDir: './tests/api',
  fullyParallel: true,
  forbidOnly: true,
  workers: 2,
  retries: 0,
  reporter: 'list',
});
