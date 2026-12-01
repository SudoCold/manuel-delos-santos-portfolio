import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

// gh uses its existing credential store. No token is saved in this project.
const query = 'query { user(login: "SudoCold") { pinnedItems(first: 6, types: REPOSITORY) { nodes { ... on Repository { name url description stargazerCount primaryLanguage { name } } } } } }';
const result = JSON.parse(execFileSync('gh', ['api', 'graphql', '-f', `query=${query}`], {encoding: 'utf8'}));
if (result.errors) throw new Error(JSON.stringify(result.errors));
const projects = result.data.user.pinnedItems.nodes.map((repo) => ({
  name: repo.name, url: repo.url, description: repo.description,
  language: repo.primaryLanguage?.name || null, stars: repo.stargazerCount,
}));
writeFileSync(new URL('../data/projects.json', import.meta.url), JSON.stringify(projects, null, 2) + '\n');
console.log(`Updated ${projects.length} pinned repositories from SudoCold.`);
