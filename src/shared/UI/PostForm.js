import React from 'react'
import * as classes from './PostForm.module.css'

export default function PostForm({ mode = 'create', post }) {
  //同时用于修改和创建，所以需要判断
  const isEdit = mode === 'edit'

  if (isEdit && !post) {
    return (
      <div className={classes.card}>
        <h2 className={classes.title}>文章不存在</h2>
        <p className={classes.muted}>
          无法编辑：文章可能已经被删除，或者链接不正确。
        </p>
        <a href="/" className={classes.backLink}>
          ← 返回文章列表
        </a>
      </div>
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (typeof window === 'undefined') return

    const form = e.target
    const title = (form.title.value || '').trim()
    const content = (form.content.value || '').trim()

    if (!title || !content) {
      window.alert('标题和内容不能为空')
      return
    }

    const isEditMode = isEdit && post && post.id
    const url = isEditMode ? `/api/posts/${post.id}` : '/api/posts'
    const method = isEditMode ? 'PUT' : 'POST'

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ title, content })
      })

      let data = null
      try {
        data = await res.json()
      } catch (err) {
      }

      if (!res.ok) {
        const msg =
          data && data.error
            ? `保存失败：${data.error}`
            : `保存失败，状态码：${res.status}`
        window.alert(msg)
        return
      }

      const id = data && data.id ? data.id : isEditMode ? post.id : null

      if (id) {
        window.location.href = `/posts/${id}`
      } else {

        window.location.href = '/'
      }
    } catch (err) {
      window.alert('保存失败：' + err.message)
    }
  }


  const handleCancel = () => {
    if (typeof window === 'undefined') return
    if (isEdit && post && post.id) {
      window.location.href = `/posts/${post.id}`
    } else {
      window.location.href = '/'
    }
  }

  return (
    <div className={classes.card}>
      <h2 className={classes.title}>{isEdit ? '编辑文章' : '发布新文章'}</h2>

      {isEdit && post && (
        <p className={classes.muted}>
          正在编辑文章 #{post.id}
          {post.created_at
            ? ` · 创建时间 ${new Date(post.created_at).toLocaleString('zh-CN')}`
            : ''}
        </p>
      )}

      <form className={classes.form} onSubmit={handleSubmit}>
        <div className={classes.group}>
          <label htmlFor="title" className={classes.label}>
            标题
          </label>
          <input
            id="title"
            name="title"
            type="text"
            maxLength={255}
            required
            className={classes.input}
            defaultValue={isEdit && post ? post.title : ''}
            placeholder="请输入文章标题"
          />
        </div>

        <div className={classes.group}>
          <label htmlFor="content" className={classes.label}>
            内容
          </label>
          <textarea
            id="content"
            name="content"
            required
            className={classes.textarea}
            defaultValue={isEdit && post ? post.content : ''}
            placeholder="支持多行内容"
          />
        </div>

        <div className={classes.actions}>
          <button
            type="button"
            className={classes.cancel}
            onClick={handleCancel}
          >取消</button>
          <button type="submit" className={classes.submit}>
            {isEdit ? '保存修改' : '发布文章'}
          </button>
        </div>
      </form>

    </div>
  )
}