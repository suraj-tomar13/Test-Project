const path = require('path');

module.exports = {
  entry: './public/js/reconcillation/reconcillation.bundle.jsx',
  output: {
    path: path.resolve(__dirname, 'public/js/reconcillation'),
    filename: 'reconcillation.bundle.js',
    publicPath: '/assets/eximsecure/js/reconcillation/',
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env', '@babel/preset-react'],
          },
        },
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      },
    ],
  },
  resolve: {
    extensions: ['.js', '.jsx'],
  },
  externals: {
    // These will be provided by Frappe
    jquery: 'jQuery',
    frappe: 'frappe',
  },
  optimization: {
    minimize: process.env.NODE_ENV === 'production',
  },
  devtool: process.env.NODE_ENV === 'development' ? 'source-map' : false,
};