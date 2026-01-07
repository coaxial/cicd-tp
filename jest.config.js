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
    [
      'jest-junit',
      {
        outputDirectory: './allure-results',
        outputName: 'junit.xml',
        classNameTemplate: '{classname}',
        titleTemplate: '{title}',
        ancestorSeparator: ' > ',
        usePathForSuiteName: true,
      },
    ],
  ],
  coverageDirectory: 'coverage',
};
