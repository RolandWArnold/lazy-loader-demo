const path = require('path');
const { merge } = require('webpack-merge');
const webpack = require('webpack');
const common = require('./webpack.common.js');

module.exports = merge(common, {
  mode: 'development',
  devtool: 'inline-source-map',
  plugins: [
    new webpack.EnvironmentPlugin({
      NODE_ENV: 'development',
      PUBLIC_URL: '',
      API_BASE_URL: 'http://localhost:4445',
    }),
    new webpack.ProvidePlugin({
      process: 'process/browser',
    }),
  ],
  devServer: {
    static: { directory: path.resolve(__dirname, '../dist') },
    open: false,
    port: 4445,
    headers: { 'Access-Control-Allow-Origin': '*' },
  },
});
