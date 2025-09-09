const path = require('path');
const filesystem = require('fs');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const InterpolateHtmlPlugin = require('interpolate-html-plugin');

module.exports = {
  entry: {
    app: './src/index.jsx',
  },

  plugins: [
    new CleanWebpackPlugin(),
    new HtmlWebpackPlugin({
      title: 'Production',
      template: path.resolve(__dirname, '../public', 'index.html'),
    }),
    new InterpolateHtmlPlugin({ PUBLIC_URL: process.env.PUBLIC_URL || '' }),
  ],

  externals: {
    // Use external version of React
    react: 'React',
    'react-dom': 'ReactDOM',
    'react-dom/client': 'ReactDOM',
  },

  output: {
    filename: '[name].bundle.js',
    path: path.resolve(__dirname, '../dist'),
    publicPath: '/',
  },

  resolve: {
    extensions: ['.jsx', '.js'],
    alias: {
      common: path.resolve(__dirname, '../src/common'),
      components: path.resolve(__dirname, '../src/components'),
      pages: path.resolve(__dirname, '../src/pages'),
      scss: path.resolve(__dirname, '../src/scss'),
      assets: path.resolve(__dirname, '../src/assets'),
    },
  },

  module: {
    rules: [
      // Fonts
      {
        test: /\.(woff|woff2|eot|ttf|otf)$/,
        loader: 'file-loader',
      },

      // Plain CSS (e.g., from node_modules like SLDS)
      {
        test: /\.css$/i,
        use: ['style-loader', 'css-loader'],
      },

      {
        test: /\.scss$/i,
        use: [
          'style-loader',
          { loader: 'css-loader', options: { sourceMap: true } },
          {
            loader: 'sass-loader',
            options: {
              sourceMap: true,
              // Use modern Dart Sass (embedded) to silence legacy warnings
              implementation: require('sass-embedded'),
            },
          },
        ],
      },
      {
        test: /\.sass$/i, // ONLY for the indented syntax (no braces/semicolons)
        use: [
          'style-loader',
          { loader: 'css-loader', options: { sourceMap: true } },
          {
            loader: 'sass-loader',
            options: {
              sourceMap: true,
              implementation: require('sass-embedded'),
              sassOptions: { indentedSyntax: true },
            },
          },
        ],
      },

      // // SCSS / Sass (your app styles)
      // {
      //   test: /\.s[ac]ss$/i, // only .scss/.sass, not .css
      //   use: [
      //     'style-loader',
      //     'css-loader',
      //     'sass-loader', // No options needed
      //   ],
      // },

      // Images
      {
        test: [/\.svg$/, /\.bmp$/, /\.gif$/, /\.jpe?g$/, /\.png$/],
        loader: require.resolve('url-loader'),
        options: {
          limit: 10000,
          name: 'static/media/[name].[hash:8].[ext]',
        },
      },

      // JS / JSX via Babel
      {
        test: /\.(js|jsx|mjs)$/,
        include: path.resolve(filesystem.realpathSync(process.cwd()), 'src'),
        loader: require.resolve('babel-loader'),
      },
    ],
  },
};
