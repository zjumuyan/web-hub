# 网址小站起步包

一个手机适配的静态导航首页，支持搜索和分类筛选。当前只收录已经制作好的巴黎攻略，没有示例收藏混在真实条目里。

仓库名可以自定，`web-hub`只是示例。页面使用相对路径，可以放在任意GitHub Pages项目仓库下。这个文件包不会创建仓库，也不包含任何GitHub授权或令牌。

## 文件说明

| 文件或目录 | 用途 |
| --- | --- |
| `index.html` | 导航首页 |
| `links.js` | 全部链接的数据；日常新增网址主要改这里 |
| `app.js` | 搜索、分类、链接校验和列表显示 |
| `styles.css` | 手机与电脑样式 |
| `favicon.svg` | 小站图标 |
| `paris/index.html` | 现有巴黎攻略，保持原文件内容 |
| `paris/paris_solo_pocket.pdf` | 巴黎攻略两页PDF |
| `.nojekyll` | 按静态文件发布，不需要Jekyll处理 |
| `AGENTS.md` | 给代码助手看的简短维护说明 |

## 上传到GitHub并发布

1. 在自己的GitHub账户下新建用于分享的网站仓库，名字例如`web-hub`。实际可用的Pages发布方式与访问权限，以你的账户和工作区设置为准。
2. 解压这个起步包，把**本目录里面的文件和`paris`文件夹**上传到仓库根目录。不要只上传ZIP，也不要把整个起步包目录再套一层上传。
3. 上传后，确认仓库根目录能直接看到`index.html`、`links.js`和`paris`目录；巴黎页面的仓库路径应为`paris/index.html`。
4. 在仓库的 **Settings → Pages** 中，选择 **Deploy from a branch**，分支选`main`，目录选`/(root)`，保存。不要把来源目录选成`paris`。
5. 等待部署成功，再打开Pages设置中给出的访问网址。默认项目站通常采用`https://<用户名>.github.io/<仓库名>/`的形式。
6. 用手机或未登录窗口检查首页搜索、巴黎攻略、PDF按钮和地图，再把Pages网址分享给朋友。仓库页面和`blob/main/index.html`源码页面都不是网站首页。

如果仓库已经有必须保留的首页，先确认目录安排再上传，避免覆盖同名文件。如果原站使用`/docs`或GitHub Actions发布，应放入它实际发布的目录，不能只照搬`main / (root)`设置。

`.nojekyll`可能在电脑文件管理器中被隐藏；当前起步包也可以作为普通静态HTML使用，不要因为找不到它而上传整个压缩包。

## 维护链接：只改links.js

`links.js`的格式是：把一个JSON数组赋给`window.WEB_HUB_LINKS`。数组里每个对象代表一个链接。

| 字段 | 内容 |
| --- | --- |
| `title` | 显示标题，必填 |
| `category` | 分类名称；新分类会自动显示在首页 |
| `description` | 一两句话说明内容 |
| `url` | 站内相对路径，或完整的HTTP／HTTPS网址 |
| `tags` | 便于搜索的关键词数组，可为空数组 |

新增条目时，在上一条对象后加英文逗号，再追加新对象。使用英文双引号；不要在数据中写函数、注释或多余的结尾逗号。

下面**只是外部链接格式示例，不在当前首页的数据里**。请把标题和网址改成你确实要分享的内容后再加入：

```json
{
  "title": "外部网址示例",
  "category": "参考",
  "description": "替换成这个网址实际提供的内容。",
  "url": "https://example.com/",
  "tags": ["关键词"]
}
```

新增自己的HTML页面时，把页面放在对应目录，例如`notes/index.html`，条目中写`"url": "./notes/index.html"`。相关图片、CSS和PDF也使用相对路径。

**不要把站内网址写成`/notes/index.html`。** 开头的斜杠会跳到域名根目录，可能越过你的仓库路径。也不要使用`../`跳出本小站目录。外部网址请使用完整的`https://…`，`http://…`也能识别；其他协议、带账号密码的网址以及不合适的相对路径会被隐藏。

提交`links.js`的修改并完成新部署后，朋友访问的网站才会更新。首页只有浏览、搜索和筛选，没有会写回GitHub的编辑后台。

## 让ChatGPT或Codex协助维护

将仓库地址和具体修改要求交给你使用的ChatGPT或Codex环境。**只有该环境实际具备相应仓库写权限时，才能代为提交修改。** GitHub连接的能力可能只是读取，不能因为已经连接就认定能自动提交；每次以实际授权和工具能力为准。

可以这样描述任务：

> 请在这个仓库的links.js里新增一个真实网址，标题为……，分类为……，URL为……。保留现有条目，检查相对路径、搜索和手机布局；如果当前环境有仓库写权限，按我的要求提交这次修改。

如果没有写权限，也可以让助手生成修改后的文件，再由你上传。此站不需要把GitHub访问令牌或其他密钥放进网页、数据文件或仓库内容。

## 简单检查

- 上传前可用浏览器打开`index.html`预览；主导航不依赖外部字体、框架或接口。
- 确认站内链接对应的文件真实存在，大小写与`links.js`一致。
- 有Node环境时，可以运行`node --check app.js`和`node --check links.js`检查语法。
- 巴黎攻略的真实地图、Google导航和外部购票页面需要联网；其具体使用说明保留在原页面中。
- 新页面只收录你打算公开分享的内容；访问者的搜索筛选不会修改仓库。

## 官方参考

- [GitHub：创建新仓库](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-new-repository)
- [GitHub Pages：配置发布来源](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [OpenAI：连接GitHub到ChatGPT及其能力说明](https://help.openai.com/en/articles/11145903-connecting-github-to-chatgpt)
