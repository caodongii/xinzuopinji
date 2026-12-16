# 丁佳伟 · 个人作品集

[线上作品集](https://djw-portfolio.surge.sh/) · 用户体验与 AI 创意设计

入口是根目录的 [index.html](index.html)。无需构建，克隆后在仓库根目录运行以下命令即可预览。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

打开 [本地首页](http://127.0.0.1:8000/)。部分图片、视频和第三方内容需要联网。

- [维护与 AI 交接指南](AGENTS.md) 介绍了首页、详情页、交互和缓存的修改位置。
- [迁移报告](MIGRATION.md) 记录了 668 个文件的核对结果、重试记录与原站已有的链接问题。
- 初次验收可运行 `python3 tools/check_site.py --original`。日常修改后运行 `python3 tools/check_site.py` 检查资源路径。
