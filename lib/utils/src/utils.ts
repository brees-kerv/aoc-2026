import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Works from both src/ and dist/, so the repo root is always three levels up.
const dataDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../data');

/** Reads a file from the repo's `data` directory, e.g. `readFileIntoArray("day01/example.txt")`. */
export const readFileIntoArray = (dataFile: string): string[] => {
    const data = fs.readFileSync(path.join(dataDir, dataFile), 'utf8');
    const dataArray = data.split('\n');
    return dataArray;
};
