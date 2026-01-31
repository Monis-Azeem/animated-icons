import typescript from '@rollup/plugin-typescript';
import { terser } from 'rollup-plugin-terser';
import json from '@rollup/plugin-json';

export default {
  input: 'src/index.ts',
  output: [
    {
      file: 'dist/animated-icons.js',
      format: 'umd',
      name: 'AnimatedIcons',
      sourcemap: true
    },
    {
      file: 'dist/animated-icons.esm.js',
      format: 'es',
      sourcemap: true
    },
    {
      file: 'dist/animated-icons.min.js',
      format: 'umd',
      name: 'AnimatedIcons',
      plugins: [terser()]
    }
  ],
  plugins: [
    json(),
    typescript({
      tsconfig: './tsconfig.json'
    })
  ]
};
