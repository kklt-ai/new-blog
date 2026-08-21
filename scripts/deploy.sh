#!/usr/bin/env bash
# 部署脚本：构建并将 dist 推送到 GitHub Pages
set -euo pipefail

REPO="kklt-ai/new-blog"

echo "==> 1/3 构建站点"
npm run build

echo "==> 2/3 推送源码到 main 分支"
git add -A
git commit -m "chore: 更新站点源码" || echo "（无变更可提交）"
git push -u origin main || true

echo "==> 3/3 推送构建产物到 gh-pages 分支"
# 将 dist 作为 gh-pages 分支内容
if git branch -a | grep -q "remotes/origin/gh-pages"; then
  git subtree push --prefix dist origin gh-pages --force
else
  git subtree split --prefix dist -b gh-pages
  git push -f origin gh-pages
  git branch -D gh-pages
fi

echo "==> 完成！访问 https://kklt-ai.github.io/new-blog/"
