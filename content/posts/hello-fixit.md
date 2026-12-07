---
title: "你好，FixIt"
date: 2026-12-07T21:00:00+08:00
draft: false
tags: ["Hugo", "FixIt"]
categories: ["起步"]
summary: "第一篇文章：这个博客由 Hugo 和 FixIt 主题驱动，记录一下它长什么样。"
---

欢迎来到这个博客！它由 [Hugo](https://gohugo.io/) 静态站点生成器和 [FixIt](https://fixit.lruihao.cn/zh-cn/) 主题搭建。

<!--more-->

## 这套站点包含什么

- **归档 / 分类 / 标签**：顶部菜单可以直接访问。
- **全文搜索**：右上角放大镜，基于 Fuse.js 的本地搜索。
- **暗色模式**：跟随系统自动切换，也可以手动切换。
- **数学公式**：内置 KaTeX 支持。

## Markdown 示例

一些常用语法预览：

```go
package main

import "fmt"

func main() {
    fmt.Println("Hello, FixIt!")
}
```

> 这是一段引用文字。

| 功能   | 状态 |
| ------ | ---- |
| 搜索   | ✅   |
| 暗色   | ✅   |
| 评论   | 未启用 |

## 提示短代码

FixIt 提供了丰富的短代码，比如提示框：

{{< admonition tip "小提示" >}}
用 `hugo new content posts/xxx.md` 可以快速创建新文章。
{{< /admonition >}}

## 下一步

1. 把 [hugo.toml](file:///Users/w/Documents/CODE/V2026/blog-hugo/hugo.toml) 里的站点标题、作者、社交链接改成你自己的。
2. 在 `content/posts/` 下继续写文章。
3. 准备部署时修改 `baseURL` 为你的正式域名。
