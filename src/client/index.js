import { hydrateRoot } from 'react-dom/client'
import Layout from "../shared/UI/Layout.js";
import PostDetail from "../shared/UI/PostDetail.js";
import PostList from "../shared/UI/PostList.js";
import PostForm from '../shared/UI/PostForm.js';



const initial = window.__INITIAL_DATA__ || {}


const rootEl = document.getElementById('root')

if (!rootEl) {
  console.error('#root not found, skip hydration.')
} else {
  let app = null

  switch (initial.pageType) {
    case 'list':
      app = (
        <Layout title="文章列表">
          <PostList posts={initial.data.posts || []} />
        </Layout>
      )
      break

    case 'detail':
      app = (
        <Layout title={initial.data.post?.title || '文章详情'}>
          <PostDetail post={initial.data.post} />
        </Layout>
      )
      break

    case 'create':
      app = (
        <Layout title="发布新文章">
          <PostForm mode="create" />
        </Layout>
      )
      break

    case 'edit':
      app = (
        <Layout title={initial.data.post?.title ? `编辑：${initial.data.post.title}` : '编辑文章'}>
          <PostForm mode="edit" post={initial.data.post} />
        </Layout>
      )
      break

    default:
      app = (
        <Layout title="未知页面类型">
          <p>未知页面类型：{String(initial.pageType)}</p>
        </Layout>
      )
  }

  hydrateRoot(rootEl, app)
}