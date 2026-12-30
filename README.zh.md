# <img src="demo/logo.png" alt="Logo" width="50"> 中国传统颜色在线手册

<table>
  <tr>
    <td width="250" align="center">
      <a href="https://sass.huamiangan.ai/"><img src="demo/workaider.png" alt="WorkAider AI API 中转站：首充赠送 5 元额度" width="230"></a>
    </td>
    <td>
      <sub>赞助商</sub>
      <p><b><a href="https://sass.huamiangan.ai/">WorkAider AI API 中转站｜首充即送 5 元额度</a></b></p>
      <p><b>模型绝不掺水，倍率明明白白。</b></p>
      <p>国内直连，无需翻墙。一个 API 入口，轻松调用 GPT、Claude、Gemini、Grok 四大主流模型系列。</p>
      <ul>
        <li>GPT 计费倍率低至 0.08×</li>
        <li>Claude 缓存命中率高达 99.9%</li>
      </ul>
      <p>🎁 首次充值，额外赠送 5 元额度！</p>
      <p>💬 中转交流 QQ 群：1136186286</p>
      <p>👉 <a href="https://sass.huamiangan.ai/">https://sass.huamiangan.ai/</a></p>
    </td>
  </tr>
</table>

> <a href="https://dongdongpark.com"><img src="src/assets/img/dongdongpark.png" alt="动动乐园" width="20" align="top"></a> **创作者的最新力作：[动动乐园](https://dongdongpark.com)** · 摄像头体感小游戏，打开浏览器就能玩

[English Version](README.md)

[访问地址](https://colors.ichuantong.cn)

<img src="demo/pc.png" alt="PC UI" width="600">

## 特性

- 使用 React 构建
- 支持 PWA

<img src="demo/pwa.jpg" alt="PWA Logo" width="300">

- 适配移动端展现 (Mobile First)

<img src="demo/m.png" alt="Mobile UI" width="300">

- 颜色选中高亮
- 颜色分类
- 可复制 HEX
- 可收藏喜欢的颜色
- 搭配显示诗词
- 可生成壁纸/图片卡片，屏幕多大，截图就有多大 (暂不稳定，欢迎[反馈](https://github.com/zerosoul/chinese-colors/issues))。

<img src="demo/wallpaper.png" alt="screen shot" width="300">

<img src="demo/card.png" alt="card image" width="200">
## 技术栈

- [create-react-app](https://github.com/facebook/create-react-app): 大家都在用的 react 项目构建架子
- [react](https://reactjs.org): 最流行的前端 UI 构建语言
- [styled-components](https://styled-components.com): react 中 css 解决方案，CSS-IN-JS 最佳实践
- eslint + prettier: 为了更好地编码
- [html2canvas](http://html2canvas.hertzen.com/)
- [pinyin](https://github.com/hotoo/pinyin): 汉字转拼音
- [react-copy-to-clipboard](https://github.com/nkbt/react-copy-to-clipboard): 开启复制功能
- [iconfont.cn](https://iconfont.cn): 阿里系的图标库，很丰富，很方便
- [https://www.transparenttextures.com/](https://www.transparenttextures.com/): 非常好看的纹理背景图
- [今日诗词](https://www.jinrishici.com)
- 感谢伟大的互联网，感谢各种开源作品

## 本地开发

克隆到本地：`git clone https://github.com/zerosoul/chinese-colors.git`

初始化：`cd chinese-colors && npm install`

运行：`npm run start`

访问: `http://localhost:8099/`

## Docker 部署
构建镜像: `docker build -t chinese-colors-node .`

部署docker: `docker run -d -p 58099:3006 --name chinese-colors-node chinese-colors-node `

访问: `http://localhost:58099`

## 支持

<a href="https://www.producthunt.com/posts/chinese-color?utm_source=badge-featured&utm_medium=badge&utm_souce=badge-chinese-color" target="_blank">
  <img src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=167119&theme=dark" alt="Chinese Traditional Color - Chinese Color Cheatsheet Online! " />
</a>

## 更新日志

[更新日志](CHANGELOG.md)

## 赞赏

<img src="demo/reward.jpg" alt="打赏二维码" width="200">

## 参考

- 颜色数据来源：[中国传统颜色](http://blog.sina.com.cn/s/blog_5c3b139d0101deia.html)
- UI 参考：[一个日本传统颜色网站](http://nipponcolors.com/)
