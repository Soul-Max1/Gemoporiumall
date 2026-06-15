import dotenv from 'dotenv';
import { spawn } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: resolve(__dirname, '.env') });

const binaryName = process.platform === 'win32' ? 'pocketbase.exe' : 'pocketbase';
const binaryPath = resolve(__dirname, binaryName);

const args = process.argv.slice(2);

const child = spawn(binaryPath, args, {
  cwd: __dirname,
  stdio: 'inherit',
  shell: false,
});

child.on('close', (code) => {
  process.exit(code);
});

child.on('error', (err) => {
  console.error('Failed to run PocketBase binary:', err.message);
  process.exit(1);
});
