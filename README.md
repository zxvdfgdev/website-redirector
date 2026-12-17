# website-redirector

链接跳转器：输入网址或带 `?url=` 参数，在**当前标签页**跳转到目标网站，**不打开任何新标签页**。

A link redirector that opens the target website in the same tab, never a new tab.

## 用法

- 打开页面，输入网址，点「前往」
- 直接带参数：`index.html?url=https://example.com`
- 没写 `https://` 会自动补上
- `javascript:` 等危险协议会被拦截

## 原理

只用 `location.replace()` 同标签页导航，不用 `window.open`，不用 `target="_blank"`。

Keywords: website-redirector, link redirector, url redirect, same tab redirect
