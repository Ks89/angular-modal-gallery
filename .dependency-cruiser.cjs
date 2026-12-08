/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: 'no-circular',
      severity: 'error',
      from: {},
      to: { circular: true }
    }
  ],
  options: {
    // Scan only TypeScript sources inside projects, including type-only imports.
    includeOnly: '^projects/.*\\.ts$',
    exclude: '(^|/)(node_modules|dist|@ks89|coverage|out-tsc|aot|docs|\\.[^/]+)(/|$)',
    tsPreCompilationDeps: true,
    tsConfig: { fileName: 'tsconfig.json' }
  }
};
