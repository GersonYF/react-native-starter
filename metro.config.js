const path = require('path');

module.exports = function (webpackConfig) {
  webpackConfig.module.rules.push({
    test: /\.js$/,
    exclude: /node_modules\/(?!expo-router|react-native-reanimated)/,
    use: {
      loader: 'babel-loader',
      options: {
        presets: ['babel-preset-expo'],
      },
    },
  });

  // Resolve @/ alias for web
  webpackConfig.resolve.alias = {
    ...webpackConfig.resolve.alias,
    '@': path.resolve(__dirname, 'src'),
  };

  return webpackConfig;
};
