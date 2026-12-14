import * as path from "node:path";
import type { Configuration } from "webpack";
import HtmlWebpackPlugin from "html-webpack-plugin";

import type {} from "webpack-dev-server";

const config: Configuration = {
  entry: { main: "./src/index.ts" },
  output: {
    path: path.resolve(import.meta.dirname, "dist"),
    clean: true,
    publicPath: "/",
  },
  devServer: {
    host: "localhost",
    hot: true,
  },
  stats: "minimal",
  plugins: [
    new HtmlWebpackPlugin({
      template: "./public/index.html",
    }),
  ],
  module: {
    rules: [
      {
        test: /\.(ts|tsx)$/i,
        loader: "babel-loader",
        exclude: /node_modules/,
      },
    ],
  },
  resolve: {
    extensions: [".tsx", ".ts", ".jsx", ".js"],
    alias: {
      "@shared": path.resolve(import.meta.dirname, "src", "shared"),
      "@services": path.resolve(import.meta.dirname, "src", "services"),
    },
  },
};

export default config;
