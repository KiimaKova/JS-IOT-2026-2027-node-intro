require('dotenv').config();

const args = process.argv.slice(2);
let name = '';

for (let i = 0; i < args.length; i++) {
  if (args[i].startsWith('--name=')) {
    name = args[i].split('=')[1];
  } else if (args[i] === '--name' && args[i + 1]) {
    name = args[i + 1];
  }
}

if (!name && process.env.NAME) {
  name = process.env.NAME;
}

if (!name) {
  name = 'unknown user';
}

console.log(`Hello ${name}!`);
