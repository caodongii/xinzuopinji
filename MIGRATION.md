# 作品集迁移核验记录

2026-12-16 从 [Surge 原站](https://djw-portfolio.surge.sh/) 获取公开文件。本地和 GitHub Actions 分别取回并校验了全部文件。移除临时工作流后，提交 [87776fd](https://github.com/caodongii/xinzuopinji/commit/87776fdd931fbd3f8955a0b499d1b19d2b610825) 的 Git 目录树与本地快照一致，从该提交导出后 668 项再次通过校验。可在全新检出后运行 `python3 tools/check_site.py --original` 复核。

| 项目 | 结果 |
| --- | ---: |
| 清单路径 | 668 |
| 成功获取并通过 SHA-256 | 668 |
| 最终获取失败 | 0 |
| SHA-256 不一致 | 0 |
| 文件总字节数 | 446,321,077 |

原始文件包括 20 个 HTML、13 个 CSS、17 个 JS、300 个 WebP、236 个 JPG、20 个 PNG、19 个 SVG、9 个 GIF、13 个 MP4、5 个 MP3、7 个 TTF、4 个 WOFF2 和 5 个 PDF。图片和音视频保留原始字节。链接到外部站点的媒体仍依赖原服务。

## 下载重试

以下 6 项首次返回 HTTP 503，第二次获取成功且哈希一致。其他文件首次即通过。

- `olympicgpt-demo.html`
- `related-projects.css`
- `site-cursor.css`
- `stickers.css`
- `stickers.js`
- `styles.css`

## 页面与资源

静态检查识别到 543 个不同的本地页面及资源路径，均可解析。17 个 JavaScript 文件通过 Node 语法检查。ffprobe 识别了全部 13 个 MP4 的视频轨道和时长。

`case-dakar.html` 的社交分享元数据 `og:image` 指向 `reference-assets/case studies/tour-finder/hero.webp`。该文件不在清单内，直接访问原站返回 HTTP 404。分享时可能缺少封面，页面正文不使用该路径。为保持原始哈希，保留原引用。

在本地 HTTP 服务中使用 Chromium 分别以 1440 × 900 和 390 × 844 打开 20 个页面入口，共检查 40 次。未记录到本地 HTTP 错误、页面脚本异常或整页横向溢出。测试禁用 Service Worker 并阻止外部请求，未验证第三方媒体的可用性或全部交互。部分项目页的图片放大层在点击之前使用空的 src 占位。

## 外部媒体

从页面及脚本提取 8 个 Surge 外部域名的 66 个不同媒体文件链接，另有 1 个预连接域名。检查时 63 个文件响应 HEAD 200，米兰宣传片和京绣成片在 HEAD 超时后通过分段 GET 返回 206。共 65 个可访问，未逐条完整播放。

[《巴黎之旅》第一集成片](https://djw-media.surge.sh/paris-film-ch1.mp4) 在 HEAD 和 GET 两次检查中均返回 HTTP 404。该链接位于 `case-paris.html`，不在本地文件清单内。要恢复播放，可在原媒体站同路径补回视频，或获得有效地址后单独更新详情页。此次保留全部外链。
