/** Jest для клиента на Vite: код собирается Babel, DOM даёт jsdom. */
module.exports = {
  testEnvironment: 'jsdom',
  roots: ['<rootDir>/tests/unit'],
  transform: { '^.+\\.[jt]sx?$': 'babel-jest' },
  moduleNameMapper: {
    // CSS-модули отдают имя класса как есть, остальные стили не нужны.
    '\\.module\\.css$': 'identity-obj-proxy',
    '\\.css$': '<rootDir>/tests/mocks/styleMock.cjs',
    '\\.(svg|webp)$': '<rootDir>/tests/mocks/fileMock.cjs',
  },
  setupFilesAfterEnv: ['<rootDir>/tests/setup.js'],
  // Явно: полный отчёт по каждому тесту в консоли в любом окружении.
  reporters: ['default'],
};
