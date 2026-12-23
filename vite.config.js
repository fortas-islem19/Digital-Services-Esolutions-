import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base relatif : le dossier dist/ fonctionne à la racine d'un domaine comme dans un sous-dossier.
export default defineConfig({ base: './', plugins: [react()] });
