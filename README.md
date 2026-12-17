# website-redirector

链接跳转器 + 全程同标签页工具：从 Google 到 GitHub 到任意链接，**全程一个标签页，永不打开新标签页**。

A link redirector plus same-tab tools: every link opens in the same tab, never a new tab.

## 👉 打开链接跳转器

**[点这里打开跳转器（同标签页）](https://zxvdfgdev.github.io/website-redirector/)**

GitHub 会去掉链接的 `target` 属性，所以 README 里的链接本来就在当前标签页打开，不会开新标签。如果你的浏览器还是开了新标签，先点书签工具「同标签打开」再点这个链接（见用法二），或者复制地址到地址栏：`https://zxvdfgdev.github.io/website-redirector/`

## 为什么光靠跳转器不够

目标网页控制不了「别人点链接时开不开新标签」。Google、GitHub 页面上的链接带 `target="_blank"` 时，浏览器会在新标签打开，跳转器页面无法阻止。所以要全程同标签，必须在源头页面（你正在看的那一页）动手。下面三种用法：

## 用法一：跳转器（管一跳）

- 打开页面，输入网址，点「前往」
- 直接带参数：`https://zxvdfgdev.github.io/website-redirector/?url=https://example.com`
- 没写 `https://` 会自动补上；`javascript:` 等危险协议会被拦截
- 只用 `location.replace()` 同标签导航，不用 `window.open` / `target="_blank"`

## 用法二：书签小工具（不用装扩展）

1. 打开在线页面，把「同标签打开」按钮拖到书签栏
2. 在任意页面（Google、GitHub 都行）先点一下这个书签
3. 之后点任何链接都同标签打开；中键、Ctrl/Cmd+点击也被改成同标签；`window.open` 也被拦截改成同标签
4. 跳到新页面后要再点一次书签（书签只对当前页有效）

## 用法三：Userscript（自动生效，推荐）

浏览器支持扩展的话：

1. 装 Tampermonkey 或 Violentmonkey
2. 打开 https://zxvdfgdev.github.io/website-redirector/same-tab.user.js ，点安装
3. 之后所有页面自动生效，不用每次点书签

## 限制

- 跨域 iframe 里面的链接管不了（浏览器不让碰别的域名的页面内部）
- 浏览器自己强制开新标签的管不了（比如某些下载、支付/登录弹窗、浏览器菜单里的「在新标签打开」）
- 书签版换页后要重新点；userscript 版没这个问题

Keywords: website-redirector, link redirector, url redirect, same tab, no new tab, bookmarklet, userscript
