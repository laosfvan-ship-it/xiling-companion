# Render 免费部署

使用一个 Render 账号及连接的 Git 仓库，将本项目部署为免费 Web Service。仓库不能包含 `.env` 等密钥；`render.yaml` 中 `DEEPSEEK_API_KEY` 为服务端密钥占位，需在 Render 控制台配置。部署使用 `npm run build` 和 `npm start`，监听 Render 指定的 `PORT`。

`LLM_PUBLIC_ENABLED` 默认关闭。设置服务端密钥、评估用量限制后可将其设为 `true`；现有简单限流仅在单实例内有效，代理后可能将多名访客视为同一来源，不能作为可靠的防滥用或费用上限。不要将密钥加入 Git 或网页。

Render 免费服务空闲后会休眠，首个请求可能较慢；国内浏览器和微信访问情况需用真实用户网络测试。没有视觉模型密钥时，拍照入口保留手动选择点位的降级体验。
