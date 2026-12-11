import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 5173
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets'
  },
  plugins: [
    {
      // The licence of the exporter's ISO Coated v2 profile asks for its text
      // in every build that holds the profile.
      name: 'pdfx-icc-profile-licenses',
      generateBundle() {
        this.emitFile({
          type: 'asset',
          fileName: 'ICC-PROFILE-LICENSES.md',
          source: readFileSync(
            new URL(
              '../ICC-PROFILE-LICENSES.md',
              import.meta.resolve('@imgly/pdfx-exporter')
            )
          )
        });
      }
    }
  ]
});
