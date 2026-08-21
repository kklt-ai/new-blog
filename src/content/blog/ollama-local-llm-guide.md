---
title: '本地跑大模型指南：Ollama 十分钟上手'
description: '不想用 API、担心隐私、想免费玩大模型？用 Ollama 在本地跑开源模型，十分钟搞定，零门槛。'
pubDate: 2026-08-10
tags: ['本地部署', '开源模型', '实操教程']
cover: ''
---

# 本地跑大模型指南：Ollama 十分钟上手

用 ChatGPT 要注册、要付费、数据还要传云端。有没有办法在**自己电脑上**跑一个大模型？

有，而且非常简单——用 **Ollama**。

## 什么是 Ollama？

Ollama 是一个本地大模型运行工具，帮你省去所有环境配置的痛苦。装好后你只需要一条命令，就能把开源模型下载到本地跑起来。

## 安装

去 [ollama.com](https://ollama.com) 下载对应系统（macOS / Windows / Linux）的安装包，一路下一步即可。

macOS 用户也可以直接：

```bash
brew install ollama
```

## 跑起第一个模型

安装完成后，打开终端输入：

```bash
ollama run llama3.1
```

第一次运行会自动下载模型（几个 GB，看网速），之后就能直接在终端里对话了。

### 国内用户加速

模型默认从官方仓库下载，国内可能很慢。可以设置镜像：

```bash
export OLLAMA_HOST=0.0.0.0
```

> 提示：国内网络环境建议配置代理，或使用国内模型镜像站。

## 常用命令速查

```bash
ollama list              # 查看已下载的模型
ollama pull qwen2.5      # 只下载不运行
ollama run qwen2.5:7b    # 运行指定版本
ollama rm llama3.1       # 删除模型
ollama ps                # 查看正在运行的模型
```

## 选哪个模型？

| 模型 | 特点 | 适合 |
| --- | --- | --- |
| qwen2.5:7b | 中文能力强 | 中文写作、翻译 |
| llama3.1:8b | 综合均衡 | 通用问答 |
| deepseek-r1:7b | 推理强 | 数学、逻辑题 |
| gemma2:9b | 轻量快 | 低配机器 |

**电脑配置建议**：8GB 内存可跑 7B 量化版；16GB 以上推荐 14B；32GB 以上可以上 70B 或更大。

## 进阶：接入本地 API

Ollama 自带 API，地址是 `http://localhost:11434`。任何支持 OpenAI 格式的客户端（如 Chatbox、Cherry Studio），把 API 地址改成它就能用。

```bash
# 测试 API
curl http://localhost:11434/api/generate -d '{
  "model": "qwen2.5:7b",
  "prompt": "你好，用一句话介绍你自己"
}'
```

## 总结

本地跑大模型：**免费、离线、隐私安全**。Ollama 把门槛降到了最低，强烈建议每个人都试试。

下一篇：怎么用 AI 辅助写代码，效率翻倍的工作流。
