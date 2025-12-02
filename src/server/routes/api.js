import express from 'express'

class ValidationError extends Error { }
export default function createPostsRouter(pm) {
  const router = express.Router()

  function normalizeInput(body) {
    const title = (body.title || '').trim()
    const content = (body.content || '').trim()
    if (!title) throw new ValidationError('标题不能为空')
    if (!content) throw new ValidationError('内容不能为空')
    return { title, content }
  }

  //获取文章列表
  router.get('/posts', async (req, res) => {
    try {

      const posts = await pm.getAllPosts()
      return res.json(posts);
    } catch (err) {
      return res.status(500).json({ error: '列表查询失败', detail: err.message })
    }
  })

  //查看文章详情
  router.get('/posts/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id)
      if (!id) return res.status(400).json({ error: '参数错误' })  //id不对
      const result = await pm.getPostById(id)      //返回
      if (!result) return res.status(404).json({ error: '未找到文章' })   //返回null则没找到文章
      return res.json(result)
    } catch (err) {
      return res.status(500).json({ error: '详情查询失败', detail: err.message })
    }
  })

  //发布文章
  router.post('/posts', async (req, res) => {
    try {
      const { title, content } = normalizeInput(req.body)
      const result = await pm.createPost({ title, content })
      return res.status(201).json(result)

    } catch (err) {
      if (err instanceof ValidationError) { return res.status(400).json({ error: err.message }) }
      return res.status(500).json({ error: '文章发布失败', detail: err.message })
    }
  })

  //更新文章
  router.put('/posts/:id', async (req, res) => {
    try {
      const id = Number.parseInt(req.params.id)
      if (!Number.isFinite(id) || id <= 0) { return res.status(400).json({ error: '参数错误：id 必须为正整数' }) }
      const { title, content } = normalizeInput(req.body)
      const result = await pm.updatePost(id, { title, content })
      if (result === 0) return res.status(404).json({ error: '未找到该文章' })
      return res.json(result)

    } catch (err) {
      if (err instanceof ValidationError) { return res.status(400).json({ error: err.message }) }
      return res.status(500).json({ error: '文章更新失败', detail: err.message })
    }
  })

  //删除文章
  router.delete('/posts/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id)
      if (!id) return res.status(400).json({ error: '参数错误' })
      const result = await pm.deletePost(id)
      if (result === 0) return res.status(404).json({ error: '未找到该文章' })
      return res.json({ success: true })
    } catch (err) {
      return res.status(500).json({ error: '文章删除失败', detail: err.message })

    }
  })
  return router
}

