import { nitro } from 'nitro/vite';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import viteReact from '@vitejs/plugin-react';
import { devtools } from '@tanstack/devtools-vite';
import viteTsConfigPaths from 'vite-tsconfig-paths';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';

const config = defineConfig({
  plugins: [
    // Default port 42069 can fall in the range WSL mirrored networking reserves on Windows.
    // Keep in sync with eventBusConfig in src/routes/__root.tsx.
    devtools({ eventBusConfig: { port: 24069 } }),
    nitro(),
    viteTsConfigPaths({
      projects: ['./tsconfig.json'],
    }),
    tailwindcss(),
    tanstackStart(),
    viteReact({
      babel: {
        plugins: ['babel-plugin-react-compiler'],
      },
    }),
  ],
});

export default config;
