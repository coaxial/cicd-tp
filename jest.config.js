module.exports = {
  testEnvironment: 'node',
  reporters: [
    'default',
    [
      'jest-html-reporters',
      {
        publicPath: './test-report',
        filename: 'test-report.html',
        openReport: false,
        expand: true,
      },
    ],
  ],
  coverageDirectory: 'coverage',
};
