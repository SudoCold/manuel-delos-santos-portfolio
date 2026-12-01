import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
import { renderProjects } from './src/projects.js';

export default defineConfig({
  plugins: [{
    name: 'portfolio-content',
    transformIndexHtml(html) {
      const projects = JSON.parse(readFileSync(new URL('./data/projects.json', import.meta.url), 'utf8'));
      return html.replace('<!-- PROJECTS -->', renderProjects(projects))
        .replaceAll('__PROJECT_COUNT__', String(projects.length).padStart(2, '0'));
    },
  }],
});
