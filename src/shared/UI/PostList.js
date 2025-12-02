import React from 'react'
import * as classes from './PostList.module.css'

export default function PostList({ posts }) {

  const handleEdit = (id) => {
    if (typeof window === 'undefined') return
    window.location.href = `/posts/${id}/edit`
  }


  const handleDelete = async (id) => {
    if (typeof window === 'undefined') return

    if (!window.confirm('确认删除该文章吗？')) return

    try {
      const res = await fetch(`/api/posts/${id}`, {
        method: 'DELETE'
      })

      let data = null
      try {
        data = await res.json()
      } catch (e) {
      }
      if (!res.ok) {
        const msg = (data && data.error)
          ? `删除失败：${data.error}`
          : `删除失败，状态码：${res.status}`
        alert(msg)
        return
      }

      window.location.reload()
    } catch (err) {
      alert('删除失败：' + err.message)
    }
  }


  //列表为空
  if (!posts || posts.length === 0) {
    return <p className={classes.empty}>暂无文章，点击“发布文章”发布一篇吧！</p>
  }

  const postsList = posts.map(item => {
    return (<li key={item.id} className={classes.item}>
      <div className={classes.itemTitleRow}>
        <a href={`/posts/${item.id}`} className={classes.itemTitle}>
          {item.title}
        </a>
      </div>
      <div className={classes.itemInfo}>
        {item.created_at &&
          `创建时间：${new Date(item.created_at).toLocaleString('zh-CN')}`}
      </div>
      <div className={classes.btns}>
        <button className={classes.edit} onClick={() => handleEdit(item.id)}>编辑</button>
        <button className={classes.del} onClick={() => handleDelete(item.id)}>删除</button>
      </div>
    </li>)
  })







  return (
    <ul className={classes.list}>
      {postsList}
    </ul>
  )
}
