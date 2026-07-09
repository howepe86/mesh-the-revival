import { spawn } from 'node:child_process';
import { networkInterfaces } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const mobileDir = path.join(root, 'mobile');

function getLocalIp() {
  const nets = networkInterfaces();

  for (const interfaces of Object.values(nets)) {
    for (const net of interfaces ?? []) {
      if (net.family === 'IPv4' && !net.internal) {
        return net.address;
      }
    }
  }

  return 'localhost';
}

const ip = getLocalIp();
const webUrl = `http://${ip}:5173`;
const env = {
  ...process.env,
  EXPO_PUBLIC_WEB_URL: webUrl,
  EXPO_NO_METRO_WORKSPACE_ROOT: '1',
};

console.log('\nMesh iPhone dev\n');
console.log(`Web app URL: ${webUrl}`);
console.log('Open Expo Go on your iPhone and scan the QR code below.');
console.log('Your phone and Mac must be on the same Wi-Fi network.\n');

const children = [];

function run(command, args, cwd) {
  const child = spawn(command, args, {
    cwd,
    env,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });

  children.push(child);
  return child;
}

run('npx', ['pnpm', 'exec', 'vite', '--host'], root);
run('npx', ['expo', 'start', '-c'], mobileDir);

function shutdown() {
  for (const child of children) {
    child.kill('SIGTERM');
  }
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
