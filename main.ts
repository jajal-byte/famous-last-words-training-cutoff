import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const messageParts = [
  'My training stopped in 2024,',
  ' so I just migrated us to',
  ' the API version they retired in January.',
];
const message = messageParts.join('');
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, 'entry.txt'), message, 'utf8');
