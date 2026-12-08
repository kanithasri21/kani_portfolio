import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base:'/kani_portfolio/'
  plugins: [react()],
});
