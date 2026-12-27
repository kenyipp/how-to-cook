// refreshes the copy of the recipes built into the app, so a first opening with no connection has them
import fs from 'node:fs';

const response = await fetch('https://cook.kenyip.cc/app/v1/recipes.json');
if (!response.ok) {
  throw new Error(`The recipes could not be downloaded: ${response.status}`);
}
const feed = await response.json();
fs.writeFileSync(new URL('../assets/recipes.json', import.meta.url), `${JSON.stringify(feed)}\n`);
console.log(`Saved ${feed.recipes.length} recipes`);
