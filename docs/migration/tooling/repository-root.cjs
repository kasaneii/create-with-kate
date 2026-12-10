const path = require('path');
const cp = require('child_process');
const root = path.resolve(__dirname, '../../..');
const git = args => cp.execFileSync('git', args, {cwd: root, encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe']}).trim();
if (path.resolve(process.cwd()).toLowerCase() !== root.toLowerCase()) throw Error('Run audit tooling from the portfolio repository root.');
if (path.resolve(git(['rev-parse', '--show-toplevel'])).toLowerCase() !== root.toLowerCase()) throw Error('Repository root mismatch.');
if (git(['remote', 'get-url', 'origin']) !== 'https://github.com/kasaneii/create-with-kate.git') throw Error('Unexpected repository remote.');
if (git(['branch', '--show-current']) !== 'migration/framer-to-nextjs') throw Error('Use the authorized migration branch.');
module.exports = root;
