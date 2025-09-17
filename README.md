# URL Parser Utils

一个功能强大的 URL 解析工具，用于解析 URL 组件，兼容 H5 和 APP 环境。

## 安装

```npm install url-parser-utils```

## Node.js 版本兼容性

本库需要支持 ECMAScript 2015 (ES6) 特性的 Node.js 版本。推荐使用的 Node.js 版本包括：

- Node.js 12.x (维护中的 LTS)
- Node.js 14.x (活跃的 LTS)
- Node.js 16.x (活跃的 LTS)
- Node.js 18.x (当前版本)

最低要求版本为 Node.js 12.0.0。对于更早的 Node.js 版本，某些功能可能无法正常工作。

## 环境兼容性

### 浏览器支持
- Chrome 45+
- Firefox 42+
- Safari 10+
- Edge 13+
- Internet Explorer 11+ (需要 polyfills)

### 移动端环境
- iOS WebView 10+
- Android WebView 4.4.4+
- React Native 0.60+
- Cordova/PhoneGap 应用

### 服务器环境
- Node.js 12.0.0+
- Express.js
- Koa.js
- 其他 Node.js 框架

### 混合应用框架
- Ionic 4+
- Capacitor
- NativeScript

## 功能特性

- 解析 URL 组件（协议、主机名、端口、路径、查询参数、哈希值）
- 兼容 H5 和 APP 环境
- 轻量级且解析速度快
- 无外部依赖
- 支持复杂查询字符串解析
- 支持相对和绝对 URL

## 详细使用方法

### 基础用法

```javascript
const urlParser = require('url-parser-utils');

// 解析 URL
const parsedUrl = urlParser.parse('https://example.com:8080/path?param1=value1&param2=value2#section');

console.log(parsedUrl);
// 输出:
// {
//   protocol: 'https:',
//   hostname: 'example.com',
//   port: '8080',
//   pathname: '/path',
//   query: {
//     param1: 'value1',
//     param2: 'value2'
//   },
//   hash: '#section'
// }
```
### 解析查询参数

```javascript
const urlParser = require('url-parser-utils');

// 解析带复杂查询参数的 URL
const parsedUrl = urlParser.parse('https://example.com/search?q=url+parser&page=1&category=tech&tags=js&tags=node');

console.log(parsedUrl.query);
// 输出:
// {
//   q: 'url parser',
//   page: '1',
//   category: 'tech',
//   tags: ['js', 'node']
// }
```

### 处理相对路径 URL

```javascript
const urlParser = require('url-parser-utils');

// 解析相对路径 URL
const parsedUrl = urlParser.parse('/api/users?id=123&name=john');

console.log(parsedUrl);
// 输出:
// {
//   pathname: '/api/users',
//   query: {
//     id: '123',
//     name: 'john'
//   }
// }
```
### 将 URL 对象转换为字符串

```javascript
const urlParser = require('url-parser-utils');

// 创建 URL 对象
const urlObject = {
  protocol: 'https:',
  hostname: 'example.com',
  port: '8080',
  pathname: '/api/data',
  query: {
    page: '1',
    limit: '10',
    sort: 'name'
  },
  hash: '#results'
};

// 转换为 URL 字符串
const urlString = urlParser.stringify(urlObject);
console.log(urlString);
// 输出: "https://example.com:8080/api/data?page=1&limit=10&sort=name#results"
```

### 在浏览器环境中使用

```html
<!DOCTYPE html>
<html>
<head>
  <title>URL Parser Utils Example</title>
  <script src="node_modules/url-parser-utils/index.js"></script>
</head>
<body>
  <script>
    // 解析当前页面 URL
    const currentUrl = window.location.href;
    const parsedUrl = urlParser.parse(currentUrl);
    
    console.log('当前页面 URL 信息:', parsedUrl);
  </script>
</body>
</html>
```

### 在 React 项目中使用

```jsx
import React, { useState } from 'react';
import urlParser from 'url-parser-utils';

const UrlParserComponent = () => {
  const [url, setUrl] = useState('');
  const [parsedResult, setParsedResult] = useState(null);

  const handleParse = () => {
    try {
      const result = urlParser.parse(url);
      setParsedResult(result);
    } catch (error) {
      console.error('URL 解析失败:', error);
    }
  };

  return (
    <div>
      <h2>URL 解析工具</h2>
      <input
        type="text"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="请输入 URL"
      />
      <button onClick={handleParse}>解析 URL</button>
      
      {parsedResult && (
        <div>
          <h3>解析结果:</h3>
          <pre>{JSON.stringify(parsedResult, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

export default UrlParserComponent;
```

### 在 Express.js 中间件中使用

```javascript
const express = require('express');
const urlParser = require('url-parser-utils');
const app = express();

// 自定义中间件，解析请求 URL
app.use((req, res, next) => {
  const fullUrl = `${req.protocol}://${req.get('host')}${req.originalUrl}`;
  req.parsedUrl = urlParser.parse(fullUrl);
  next();
});

app.get('/api/example', (req, res) => {
  // 现在可以在 req.parsedUrl 中访问解析后的 URL 组件
  res.json({
    message: 'URL 解析成功',
    parsedUrl: req.parsedUrl,
    queryParams: req.parsedUrl.query
  });
});

app.listen(3000, () => {
  console.log('服务器运行在端口 3000');
});
```
## API 参考

### parse(url)
解析 URL 字符串并返回包含其组件的对象。

**参数:**
- `url` (string): 要解析的 URL

**返回值:**
- 包含 URL 组件的对象

### stringify(urlObject)
将 URL 对象转换回字符串。

**参数:**
- `urlObject` (object): 包含 URL 组件的对象

**返回值:**
- 格式化的 URL 字符串

## 贡献指南

1. Fork 此仓库
2. 创建您的特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交您的更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启一个 Pull Request

## 许可证

该项目基于 MIT 许可证 - 详情请见 [LICENSE](LICENSE) 文件。

## 技术支持

如需技术支持，请在 [GitHub 仓库](https://github.com/alex1045998323/url-parser-utils/issues) 中开启一个 issue。
