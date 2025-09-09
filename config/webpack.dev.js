const path = require('path');
const openBrowser = require('react-dev-utils/openBrowser');
const { merge } = require('webpack-merge');
const webpack = require('webpack');
const common = require('./webpack.common.js');


const LOCALHOST_PORT = 4444;

module.exports = env => {
  let { NODE_ENV } = env;

  if (NODE_ENV === undefined) {
    NODE_ENV = 'development';
  }

  return merge(common, {
    plugins: [
     // Replace process.env.X usages at build time:
     new webpack.EnvironmentPlugin({
       NODE_ENV,                     // 'development' here
       DEBUG: false,
       PUBLIC_URL: '',               // add any keys your src/config.js reads:
       API_BASE_URL: 'http://localhost:4445',
     }),
    // Provide a browser-safe `process` object so `process` itself exists
     new webpack.ProvidePlugin({
       process: 'process/browser',
     }),
    ],
    mode: 'development',
    devtool: 'inline-source-map',
    devServer: {
      static: {
        directory: path.resolve(__dirname, '../dist'),
      },
      open: true,
      port: LOCALHOST_PORT,
      proxy: [
        {
          context: ['/children'],
          target: 'http://localhost:4445',
          pathRewrite: { '^/children': '' },
          changeOrigin: true,
        },
      ],
      historyApiFallback: true,
    },
    module: {
      rules: [
        {
          test: /public\/index\.html$/,
          loader: 'string-replace-loader',
          options: {
            multiple: [
              {
                search: 'react.production.min.js',
                replace: 'react.development.js',
              },
              {
                search: 'react-dom.production.min.js',
                replace: 'react-dom.development.js',
              },
            ],
          },
        },
        {
          test: /\.(html)$/,
          use: {
            loader: 'html-loader',
          },
        },
      ],
    },
  });
};

if (openBrowser(`http://localhost:${LOCALHOST_PORT}`)) {
  // eslint-disable-next-line no-console
  console.log('Browser tab opened...');
}
