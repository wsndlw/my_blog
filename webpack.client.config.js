// webpack.client.config.js
// 打 "客户端 bundle"：浏览器加载用，负责注入 CSS + 做水合等

import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export default {
  mode: 'development', // 上线改 production

  // 入口
  entry: './src/client/index.js',


  output: {
    path: path.resolve(__dirname, 'dist/public'),
    filename: 'client.bundle.js',
    publicPath: '/static/'
  },

  target: 'web', // 浏览器

  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: 'babel-loader'
      },
      {
        test: /\.module\.css$/,
        use: [
          'style-loader', // 在浏览器里插入 <style>
          {
            loader: 'css-loader',
            options: {
              modules: {
                localIdentName: '[name]__[local]__[hash:base64:5]'
              }
            }
          }
        ]
      }
    ]
  },

  resolve: {
    extensions: ['.js', '.json']
  }
}
