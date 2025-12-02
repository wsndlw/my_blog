import React from 'react'
import * as classes from './Layout.module.css'

export default function Layout({ title = 'SSR Blog', children }) {
  return (
    <div className={classes.container}>
      <header className={classes.header}>
        <h1 className={classes.title}>{title}</h1>
        <div className={classes.actions}>
          <a href="/" className={classes.btnList + ' ' + classes.btnBase}>
            文章列表
          </a>
          <a href="/posts/new" className={classes.btnDistri + ' ' + classes.btnBase}>
            发布文章
          </a>
        </div>
      </header>

      <div className={classes.children}>{children}</div>
    </div>
  )
}
