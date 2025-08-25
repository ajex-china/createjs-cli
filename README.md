# createjs_cli

基于 createjs+ts+vite 的工程脚手架

方便createjs工程化开发，由于支持ts，也可以像AS3一样用OOP的思想开发。

## fla 修改步骤

1.发布设置
![alt text](fla_config.png)

2.js 修改

```
})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;
```

改为

```
})();
export default AdobeAn;
```

头上

```
(function (cjs, an) {
```

改为

```
import createjs from "createjs-ts";

const AdobeAn = {};
(function (cjs, an) {
  cjs = createjs;
  an = AdobeAn;
```

## 如何运行
安装依赖
```
npm i
```

本地环境运行

```
npm run dev
```

生产环境打包

```
npm run build
```

测试：安装依赖=》本地环境运行

上线：生产环境打包