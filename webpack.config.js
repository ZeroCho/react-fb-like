const path = require('path');

const rules = [
  { test: /\.jsx?$/, exclude: /node_modules/, use: 'babel-loader' },
];

module.exports = [
  { name: 'library', entry: './src/ReactFBLike.jsx', filename: 'react-fb-like.js' },
  { name: 'demo', entry: './src/Demo.jsx', filename: 'demo.js' },
].map(({ name, entry, filename }) => ({
  name,
  mode: 'production',
  entry,
  devtool: 'source-map',
  resolve: { extensions: ['.js', '.jsx', '.json'] },
  module: { rules },
  output: {
    path: path.join(__dirname, 'dist'),
    filename,
    library: name === 'library' ? { type: 'commonjs2' } : undefined,
  },
}));
