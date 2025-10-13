/* eslint-disable @typescript-eslint/no-require-imports */
// eslint-disable-next-line no-undef
const path = require("path");
// eslint-disable-next-line no-undef
module.exports = {
  mode: "production",
  entry: "./src/code.ts",
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: "ts-loader",
        exclude: /node_modules/,
      },
    ],
  },
  resolve: {
    extensions: [".tsx", ".ts", ".js"],
  },
  output: {
    filename: "code.js",
    // eslint-disable-next-line no-undef
    path: path.resolve(__dirname, "."),
  },
};
