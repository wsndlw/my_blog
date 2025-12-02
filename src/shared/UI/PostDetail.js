import React from 'react'
import * as classes from './PostDetail.module.css'

export default function PostDetail({ post }) {
  if (!post) return <p className={classes.empty}>未找到该文章，请查看其他文章。</p>

  const editTime = []
  if (post.created_at) {
    editTime.push(`创建：${new Date(post.created_at).toLocaleString('zh-CN')}`)
  }
  if (post.updated_at && post.updated_at !== post.created_at) {
    editTime.push(`更新：${new Date(post.updated_at).toLocaleString('zh-CN')}`)
  }
  const editTimeText = editTime.join(' ')
  return (
    <div className={classes.wrapper}>
      <h2 className={classes.title}>{post.title}</h2>
      <p className={classes.Time}>{editTimeText}</p>
      <div className={classes.content}>{post.content}</div>
    </div>
  )
}
