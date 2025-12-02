import pool from './pool.js'

export async function query(sql, params) {
  const [rows] = await pool.execute(sql, params)
  return rows
}

export async function getAllPosts() {
  return query(
    'SELECT id, title, content, created_at, updated_at FROM posts ORDER BY created_at DESC'
  )
}


export async function getPostById(id) {
  const rows = await query(
    'SELECT id, title, content, created_at, updated_at FROM posts WHERE id = ?', [id]
  )
  return rows[0] || null
}

export async function createPost({ title, content }) {
  const res = await query(
    'INSERT INTO posts (title, content) VALUES (?, ?)', [title, content]
  )
  //返回插入结果：insertId（新插入行的ID）；affectedRows（影响的行数）
  //返回插入结果
  // return res.affectedRows
  //插入后再获取一下内容
  return { title, content }
}

export async function updatePost(id, { title, content }) {
  const res = await query(
    'UPDATE posts SET title = ?, content = ? WHERE id = ?', [title, content, id]
  )
  //修改后再获取修改后的文章
  return getPostById(id);

  //返回影响的行数
  // return res.affectedRows
}

export async function deletePost(id) {
  const res = await query(
    'DELETE FROM posts WHERE id = ?', [id]
  )
  //返回删除结果
  return res.affectedRows
}


export default {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost
}