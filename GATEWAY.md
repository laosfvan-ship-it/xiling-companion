# 伴游问答网关

`POST /api/companion/supplement` 接收 `current_poi_id` 与 `question`，先匹配精选讲解；未命中时按 `LLM_PROVIDER_ORDER` 调用已配置的模型，并标记生成内容。没有配置、模型异常或超时会返回保守的离线兜底。

`POST /api/companion/vision` 使用 Google Gemini 视觉接口匹配点位，需要在服务端另行配置 `GOOGLE_API_KEY`（可选 `GOOGLE_VISION_MODEL`）。用户点击“识别照片”后图片才会发送给服务端和视觉服务；未配置、超时或无法确定时，页面提供手动候选。支持 2.8 MB 内的 JPEG、PNG、WebP 图片，模型结果需用户核对，不代表实地定位。

在托管平台的服务端环境变量中配置 `.env.example` 所列选项。密钥只能放在密钥管理中，不应写入代码、静态网页或 Git；修改运行环境后需重新部署。默认 `LLM_PUBLIC_ENABLED=false`，公开站点启用模型时设为 `true`。可按需为 OpenAI、Google、GLM、Moonshot 配置密钥并将厂商加入路由顺序。

接口使用同源检查和单运行实例内的简单频率限制；这不是跨实例的全局配额或可靠的费用上限。对外运营前应在托管平台另设持久化限流、用量预算和监控。模型生成的内容仅供参考，不能替代资料核验。

本地构建和检查：`node scripts/build-worker.mjs`，`npm test`。构建输出 `dist/server/` 不提交；服务端工作入口包含现有网页和音频资源。
