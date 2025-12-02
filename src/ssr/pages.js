import React from "react";
import { renderToString } from 'react-dom/server'
import Layout from "../shared/UI/Layout.js";
import PostDetail from "../shared/UI/PostDetail.js";
import PostList from "../shared/UI/PostList.js";
import PostForm from "../shared/UI/PostForm.js";

export function renderPage({ title, appHtml, initialData, pageType }) {
  const initialDataScript = `window.__INITIAL_DATA__ = ${JSON.stringify({
    pageType,
    data: initialData
  })};`

  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title}</title>
</head>
<body>
  <div id="root">${appHtml}</div>
  <script>${initialDataScript}</script>
  <script src="/static/client.bundle.js" defer></script>
</body>
</html>`
}

export function renderListPage({ posts }) {
  const appHtml = renderToString(
    <Layout title='文章列表'>
      <PostList posts={posts} />
    </Layout>
  )

  return renderPage({
    title: '文章列表',
    appHtml,
    initialData: { posts },
    pageType: 'list'
  })
}

export function renderDetailPage({ post }) {
  const appHtml = renderToString(
    <Layout title={post?.title || '文章详情'}>
      <PostDetail post={post} />
    </Layout>
  )

  return renderPage({
    title: ` ${post?.title || '文章详情'}`,
    appHtml,
    initialData: { post },
    pageType: 'detail'
  })

}
//发布页
export function renderNewPostPage() {
  const appHtml = renderToString(
    <Layout title="发布新文章">
      <PostForm mode="create" />
    </Layout>
  )

  return renderPage({
    title: '发布新文章',
    appHtml,
    initialData: {},
    pageType: 'create'
  })
}

// 编辑页
export function renderEditPostPage({ post }) {
  const pageTitle = post?.title ? `编辑：${post.title}` : '编辑文章'

  const appHtml = renderToString(
    <Layout title={pageTitle}>
      <PostForm mode="edit" post={post} />
    </Layout>
  )

  return renderPage({
    title: pageTitle,
    appHtml,
    initialData: { post },
    pageType: 'edit'
  })
}