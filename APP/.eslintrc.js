module.exports = {
  root: true,
  extends: ['@react-native', 'prettier'],
  ignorePatterns: ['node_modules/', 'android/', 'ios/'],
  parserOptions: {
    project: './tsconfig.json',
    tsconfigRootDir: __dirname,
  },
};
