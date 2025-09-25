const { NxAppWebpackPlugin } = require('@nx/webpack/app-plugin');
const { NxReactWebpackPlugin } = require('@nx/react/webpack-plugin');

module.exports = {
  plugins: [
    new NxAppWebpackPlugin(),
    new NxReactWebpackPlugin({
      svgr: true,
    }),
  ],
};
