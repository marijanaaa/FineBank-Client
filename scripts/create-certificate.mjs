import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';

mkdirSync('certs', { recursive: true });
execFileSync(
  'dotnet',
  [
    'dev-certs',
    'https',
    '--export-path',
    'certs/localhost.pem',
    '--format',
    'Pem',
    '--no-password',
  ],
  { stdio: 'inherit' },
);
