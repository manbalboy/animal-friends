#!/usr/bin/env node

const { spawnSync } = require('node:child_process');

const forwardedArgs = process.argv.slice(2).filter((arg) => arg !== '--run');
const jestBin = require.resolve('jest/bin/jest');

const result = spawnSync(process.execPath, [jestBin, '--runInBand', ...forwardedArgs], {
  env: process.env,
  stdio: 'inherit',
});

if (result.error) {
  throw result.error;
}

process.exit(result.status ?? 1);
