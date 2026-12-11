import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vitest/config';
import Icons from 'unplugin-icons/vite';
import { NodeGlobalsPolyfillPlugin } from '@esbuild-plugins/node-globals-polyfill';


export default defineConfig({
  plugins: [
    sveltekit(),
    Icons({
      compiler: 'svelte',
    })
  ],
  // allows vite access to top level markdown dirs (./trees)
  server: {
    fs: {
      allow: ['./']
    }
  },
  test: {
    include: ['test/unit/**/*.spec.ts'],
    // logs the suite preamble once, before any test file runs
    globalSetup: ['test/before.ts']
  },
  // to get 'gray-matter' working...
  // from: https://github.com/jonschlinkert/gray-matter/issues/143#issuecomment-1119218579
  optimizeDeps: {
    // a hand placed build: served as it is, so a new build is never hidden by a cached bundle
    exclude: ['@wikibonsai/markgraphs'],
    esbuildOptions: {
      // Node.js global to browser globalThis
      define: {
        global: 'globalThis'
      },
      // Enable esbuild polyfill plugins
      plugins: [
        NodeGlobalsPolyfillPlugin({
          buffer: true
        })
      ]
    }
  }
});
