import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base path defaults to '/' for standard static hosts (Vercel, Netlify).
// Set VITE_BASE_PATH (e.g., '/cyber-chronicles/') when deploying to a subpath like GitHub Pages.
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react()],
});
