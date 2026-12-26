import { execFileSync } from 'node:child_process';

import { hasLocation } from '../lib/photoMetadata.ts';

const git = (...args: string[]) => execFileSync('git', args, { maxBuffer: 512 * 1024 * 1024 });

const staged = git('diff', '--cached', '--name-only', '--diff-filter=d', '-z').toString().split('\0').filter(Boolean);

const problems = staged.flatMap((file) => {
  if (/\.jpe?g$/i.test(file)) {
    // read from the index, because the copy on disk may differ from what is committed
    return hasLocation(git('show', `:${file}`)) ? [`${file} contains the location where it was taken`] : [];
  }
  return file.startsWith('public/photos/') ? [`${file} is not a .jpg, so its location data cannot be checked`] : [];
});

if (problems.length > 0) {
  console.error(`Commit stopped:\n${problems.map((problem) => `- ${problem}`).join('\n')}`);
  console.error('Save it as a .jpg without location data, run "git add" on it again, then commit.');
  process.exit(1);
}
