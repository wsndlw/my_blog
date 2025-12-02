import express from 'express'
import path from 'path'
import createPostsRouter from './routes/api.js'
import { renderDetailPage, renderListPage, renderNewPostPage, renderEditPostPage } from '../ssr/pages.js'
import * as pm from './db/postModel.js'

const app = express()

app.use(express.json())

const projectRoot = process.cwd()

const staticDir = path.resolve(projectRoot, 'dist', 'public')

app.use('/static', express.static(staticDir))

//发布页
app.get('/posts/new', (req, res) => {
  try {
    const html = renderNewPostPage()
    res.send(html)
  } catch (err) {
    res.status(500).send('500 - Internal Server Error')
  }
})

//文章列表
app.get('/', async (req, res) => {
  try {
    const posts = await pm.getAllPosts()
    const html = renderListPage({ posts })
    res.send(html)
  } catch (err) {
    console.error('SSR list page error:', err)
    res.status(500).send('500 - Internal Server Error')
  }
})

//详情页
app.get('/posts/:id', async (req, res) => {
  try {
    const id = Number.parseInt(req.params.id, 10)
    if (!Number.isFinite(id) || id <= 0) { return res.status(400).send('参数错误') }

    const post = await pm.getPostById(id)
    const html = renderDetailPage({ post })
    res.send(html)
  } catch (err) {
    console.error('SSR detail page error:', err)
    res.status(500).send('500 - Internal Server Error')
  }
})

//编辑页
app.get('/posts/:id/edit', async (req, res) => {
  try {
    const id = Number(req.params.id)
    if (!Number.isFinite(id) || id <= 0) { return res.status(400).send('参数错误') }

    const post = await pm.getPostById(id)
    const html = renderEditPostPage({ post })
    res.send(html)
  } catch (err) {
    res.status(500).send('500 - Internal Server Error')

  }
})
app.use('/api', createPostsRouter(pm))

export default app