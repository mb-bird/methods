# Zasmia 方法库（第一辑）

方法库是可独立部署的静态子站，入口 `/methods/`。内容定位为原创通用方法草稿，不是任何实际公司项目的部署记录、法律建议、已执行测试或正式公众号文章。

## 结构

- `index.html`：目录和三册手册入口
- `agent-engineering.html`：Java Agent 生产工程
- `knowledge-to-rule.html`：业务知识转化与验收
- `mcp-capability.html`：MCP 能力契约和兼容性
- `*-worksheet.md`：各册可复制的 Markdown 设计卡
- `methods.css`：共享响应式和打印样式
- `methods.js`：本地自查清单、复制与打印

## 如何维护

1. 复制同主题手册 HTML，在独立文件中修改标题、摘要、目录和章节。每个章节保留唯一锚点，目录链接对应；模板同时维护页面内文本与 Markdown 下载文件。
2. 示例应明确虚构，规则/测试结论需有出处、版本与适用边界。不要把内部项目、密钥、生产操作写进公开静态内容。
3. 给 `data-checklist` 使用独立且稳定的 slug；如果对旧清单增删顺序项，给它新 slug，避免旧浏览器进度错误匹配。
4. 在 `index.html` 增加书架卡并检查交叉链接，保持中文标题与简介准确。
5. 静态文件无安装依赖。预览时用站点根目录下的 HTTP 服务打开 `/methods/`；检查手机窄屏、章节跳转、清单刷新后保留、重置、复制、下载、打印。

清单状态仅存当前浏览器 localStorage；没有分析、网络传输、后端或账户功能。无法访问 localStorage 时本页仍可自查。复制不可用时可手动选择文本或下载 Markdown。目录与文章即使禁用 JavaScript 也可正常阅读。

草稿的 noindex 标签不提供访问控制；正式发布前确认正文和模板可公开，并决定是否删除 noindex。维护时不影响现有根主页。

## Independent Static Site

- Source: `mb-bird/zasmia@30119c9` (`origin/design/zasmia-rooms-20261229:methods/`)
- Shared assets: `zasmia-shared@v1.0.0` in `public/shared/`
- Publish: GitHub Actions (`pages.yml`) via `workflow_dispatch` with a reviewed 40-char commit SHA.
