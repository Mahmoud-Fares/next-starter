import { FlatCompat } from '@eslint/eslintrc';
import checkFile from 'eslint-plugin-check-file';
// @ts-expect-error -- no types for this plugin
import drizzle from 'eslint-plugin-drizzle';
import nPlugin from 'eslint-plugin-n';
import { projectStructurePlugin } from 'eslint-plugin-project-structure';
import reactCompiler from 'eslint-plugin-react-compiler';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';

const compat = new FlatCompat({
   baseDirectory: import.meta.dirname,
});

export default tseslint.config(
   {
      ignores: ['.next', '**/*.css'],
   },
   // to prevent circular dependency issue
   // ...compat.extends('next/core-web-vitals', 'next/typescript'),
   ...compat.extends('next/typescript'),
   {
      files: ['**/*.ts', '**/*.tsx'],
      plugins: {
         drizzle,
         n: nPlugin,
         'react-hooks': reactHooks,
         'react-compiler': reactCompiler,
         'react-refresh': reactRefresh,
         'project-structure': projectStructurePlugin,
      },
      settings: {
         'project-structure/independent-modules-config-path':
            'independentModules.json',
      },
      extends: [
         ...tseslint.configs.recommended,
         ...tseslint.configs.recommendedTypeChecked,
         ...tseslint.configs.stylisticTypeChecked,
      ],
      rules: {
         // t3-rules
         '@typescript-eslint/array-type': 'off',
         '@typescript-eslint/consistent-type-definitions': 'off',
         '@typescript-eslint/consistent-type-imports': [
            'warn',
            { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
         ],
         '@typescript-eslint/no-unused-vars': [
            'warn',
            { argsIgnorePattern: '^_' },
         ],
         '@typescript-eslint/require-await': 'off',
         '@typescript-eslint/no-misused-promises': [
            'error',
            { checksVoidReturn: { attributes: false } },
         ],
         'drizzle/enforce-delete-with-where': [
            'error',
            { drizzleObjectName: ['db', 'ctx.db'] },
         ],
         'drizzle/enforce-update-with-where': [
            'error',
            { drizzleObjectName: ['db', 'ctx.db'] },
         ],

         // my custom rules
         'prefer-arrow-callback': 'error',
         'prefer-template': 'error',

         'n/no-process-env': ['error'],

         'react-hooks/rules-of-hooks': 'error',
         'react-hooks/exhaustive-deps': 'warn',
         'react-compiler/react-compiler': 'error',

         'react-refresh/only-export-components': [
            'warn',
            { allowConstantExport: true },
         ],

         'project-structure/independent-modules': 'error',
      },
   },
   {
      linterOptions: {
         reportUnusedDisableDirectives: true,
      },
      languageOptions: {
         parserOptions: {
            projectService: true,
         },
      },
   },
   {
      files: ['src/**/*.*'],
      plugins: {
         'check-file': checkFile,
      },
      rules: {
         'check-file/filename-naming-convention': [
            'error',
            {
               '**/*.{ts,tsx}': 'KEBAB_CASE',
            },
            {
               ignoreMiddleExtensions: true,
            },
         ],
         'check-file/folder-naming-convention': [
            'error',
            {
               'src/**': 'NEXT_JS_APP_ROUTER_CASE',
            },
         ],
      },
   }
);
