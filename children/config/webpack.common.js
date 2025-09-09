const path = require('path');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const InterpolateHtmlPlugin = require('interpolate-html-plugin');

module.exports = {
  entry: {
    childOne: './ChildOne/src/index.js',
    childTwo: './ChildTwo/src/index.js',
    childThree: './ChildThree/src/index.js',
    childFour: './ChildFour/src/index.js',
  },

  plugins: [
    new CleanWebpackPlugin(),
    new HtmlWebpackPlugin({
      filename: 'childOne.html',
      template: path.resolve(__dirname, '../public', 'child-one-index.html'),
    }),
    new HtmlWebpackPlugin({
      filename: 'childTwo.html',
      template: path.resolve(__dirname, '../public', 'child-two-index.html'),
    }),
    new HtmlWebpackPlugin({
      filename: 'childThree.html',
      template: path.resolve(__dirname, '../public', 'child-three-index.html'),
    }),
    new HtmlWebpackPlugin({
      filename: 'childFour.html',
      template: path.resolve(__dirname, '../public', 'child-four-index.html'),
    }),
    new InterpolateHtmlPlugin({ PUBLIC_URL: '' }),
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
  },

  resolve: {
    // mainFields: ['browser', 'main', 'module'], //https://github.com/graphql/graphql-js/issues/1272#issuecomment-371067400
    extensions: ['.mjs', '.jsx', '.js', '.tsx', '.ts'],
    alias: {
      common: path.resolve(__dirname, '../common'),
      scss:   path.resolve(__dirname, '../scss'),
    },
  },

  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        include: [
          path.resolve(__dirname, '../common'),
          path.resolve(__dirname, '../ChildOne/src'),
          path.resolve(__dirname, '../ChildTwo/src'),
          path.resolve(__dirname, '../ChildThree/src'),
          path.resolve(__dirname, '../ChildFour/src'),
          path.resolve(__dirname, '../shared'),
        ],
        loader: 'babel-loader',
      },
      {
        test: /\.mjs$/,
        include: /node_modules/,
        type: 'javascript/auto',
      },
      {
        test: /\.(ts|tsx)?$/,
        exclude: /node_modules/,
        use: [
          {
            loader: 'ts-loader',
          },
        ],
      },
      {
        test: /\.(woff|woff2|eot|ttf|otf)$/,
        loader: 'file-loader',
      },
      {
        test: [/\.svg$/, /\.bmp$/, /\.gif$/, /\.jpe?g$/, /\.png$/],
        loader: require.resolve('url-loader'),
        options: {
          limit: 10000,
          name: 'static/media/[name].[hash:8].[ext]',
        },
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

      // {
      //   test: /\.s?[ac]ss$/,
      //   use: ['style-loader', 'css-loader', 'sass-loader'],
      // },
    ],
  },
};
