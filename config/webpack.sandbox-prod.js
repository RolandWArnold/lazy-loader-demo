const path = require('path');
const { merge } = require('webpack-merge');
const webpack = require('webpack');
const common = require('./webpack.common.js');

module.exports = env => {
  let { NODE_ENV } = env;

  if (NODE_ENV === undefined) {
    NODE_ENV = 'production-sandbox';
  }

  return merge(common, {
    plugins: [
      new webpack.EnvironmentPlugin({
        DEBUG: false,
      }),
    ],
    mode: 'production',

    output: {
      path: path.resolve(__dirname, '../sandbox-dist'),
    },
  });
};
