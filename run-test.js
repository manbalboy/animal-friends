const { spawnSync } = require('child_process');

console.log('Running test...');
const args = ['jest', 'tests/screens/DetailScreen.test.tsx'];
const options = {
  stdio: 'pipe', // capture output
  shell: true,
};

const result = spawnSync('npx', args, options);
console.log(result.stdout.toString().substring(0, 5000));
console.log('STDERR=================');
console.log(result.stderr.toString().substring(0, 5000));
process.exit(result.status ?? 1);
