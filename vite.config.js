import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configuração do Vite: o plugin do React habilita JSX e o "Fast Refresh"
// (a página atualiza sozinha ao salvar um arquivo, sem perder o estado).
export default defineConfig({
  plugins: [react()],
});
