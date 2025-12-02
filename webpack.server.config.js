// webpack.server.config.js
// 打 "服务端 bundle"：给 Node 跑的 SSR + Express

import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export default {
  mode: 'development', // 如果上线可以改成 'production'
  // 入口：你本来的 server 入口，我们现在用它作为 webpack 入口
  entry: './src/server/server.js',

  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'server.cjs',
    libraryTarget: 'commonjs2' // 方便 Node 加载
  },

  target: 'node', // 告诉 webpack：这是给 Node 环境用的

  externalsPresets: { node: true }, // 不要乱处理 Node 内置模块（fs/path 等）

  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: 'babel-loader' // 让 Babel 处理 import / JSX 等
      },
      {
        test: /\.module\.css$/,
        // 服务端只需要 CSS Modules 的类名映射，不需要真正生成 CSS
        use: [
          {
            loader: 'css-loader',
            options: {
              modules: {
                localIdentName: '[name]__[local]__[hash:base64:5]',
                exportOnlyLocals: true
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
