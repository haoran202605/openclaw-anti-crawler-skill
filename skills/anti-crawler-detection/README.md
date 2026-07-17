# 反爬虫检测工具使用说明

## 功能介绍

这是一个全面的反爬虫检测工具，可以检测网页上常见的反爬虫机制和防护手段。

## 检测项目

### 1. 浏览器环境检测
- User-Agent
- Navigator 对象
- Screen 对象
- 语言设置
- 时区
- 平台信息

### 2. IP 地址信息检测
- IP 地址获取
- 地理位置（需要第三方 API）

### 3. HTTP 头信息检测
- Referer 头
- User-Agent 头
- Origin 头
- Cookie 设置
- Accept 头
- Accept-Language 头
- Accept-Encoding 头
- Cache-Control 头

### 4. JavaScript 能力检测
- Canvas API
- WebGL
- LocalStorage
- SessionStorage
- Cookies
- IndexedDB
- Service Worker
- Web Workers
- Geolocation
- Bluetooth
- Notification

### 5. 输入事件检测
- 鼠标移动事件
- 鼠标点击事件
- 鼠标按下/抬起事件
- 触摸开始/移动/结束事件

### 6. 时间检测能力
- Performance API
- Date 对象
- setTimeout/setInterval
- performance.now()

### 7. 反爬虫特征检测
- IP 地址检测
- 设备指纹检测
- 行为分析检测
- 挑战页面检测
- CAPTCHA 验证
- JavaScript Challenge
- Cloudflare Turnstile
- hCaptcha
- reCAPTCHA
- WAF 防火墙

### 8. 反爬虫脚本检测
- Bot 检测脚本
- Crawler 检测脚本
- 请求追踪脚本
- 行为分析脚本
- 指纹追踪脚本
- 鼠标追踪脚本
- 键盘追踪脚本
- 时序攻击检测脚本

## 使用方法

### 基本用法
```bash
node anti-crawler-detect.js <URL>
```

### 示例
```bash
node anti-crawler-detect.js https://www.example.com
node anti-crawler-detect.js https://baidu.com
node anti-crawler-detect.js https://github.com
```

## 输出说明

工具会输出详细的检测报告，包括：

- 每个检测项的通过/未通过状态
- 检测到的具体值或详细信息
- 反爬虫强度评估（低/中/高）
- 检测到的反爬虫技术列表
- 检测到的检测脚本列表

## 颜色标识

- **绿色** ✓ 通过的检测项
- **红色** ✗ 未通过的检测项
- **黄色** 警告或提示信息
- **蓝色** 标题和分隔线

## 检测原理

工具通过以下方式检测反爬虫机制：

1. **页面元素检测**：检查页面中是否存在反爬虫相关的元素（如 CAPTCHA、挑战页面等）
2. **脚本检测**：扫描页面中的 JavaScript 脚本，查找可疑的检测代码
3. **能力检测**：检测浏览器支持的各种 API 和功能
4. **事件检测**：检查是否监听鼠标、键盘等输入事件
5. **时序检测**：检测是否使用时序分析等技术

## 注意事项

1. 本工具需要在浏览器环境中运行才能获取完整信息
2. 部分检测项需要第三方 API 支持
3. 检测结果仅供参考，不能完全代表反爬虫的实际效果
4. 请遵守目标网站的 robots.txt 和使用条款

## 扩展建议

如果需要更详细的检测，可以考虑：

1. 使用浏览器自动化工具（如 Puppeteer、Selenium）进行真实交互
2. 添加更多的反爬虫技术检测（如行为分析、机器学习检测等）
3. 实现反爬虫绕过策略的检测
4. 生成详细的检测报告并保存为文件

## 技术支持

如有问题或建议，请提交 Issue 或 Pull Request。
