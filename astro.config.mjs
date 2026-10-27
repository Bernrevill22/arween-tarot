
import { defineConfig } from 'astro/config';

export default defineConfig({
  build: {
    assets: 'assets' // Esto cambia el nombre de la carpeta prohibida "_astro" a "assets"
  }
});