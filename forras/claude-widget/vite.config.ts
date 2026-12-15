import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Egyetlen index.html készül, beágyazott betűkkel: dupla kattintásra is megnyílik, szerver nélkül.
export default defineConfig({ base: './', plugins: [react(), viteSingleFile()] });
