import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// React'in automatic JSX runtime'ini etkinleştirir.
// Böylece her JSX dosyasında `import React from 'react'` yazmak gerekmez.
export default defineConfig({
  plugins: [react()],
});
