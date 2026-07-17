# Solo Street Guess Japan Game App

日本国内限定のGeoGuessr風ソロゲームです。

## 追加した要素

- スタート画面
- ラウンド結果画面
- 最終結果発表画面
- ランク表示 S/A/B/C/D
- ラウンドごとの履歴表示
- ベストスコア保存 localStorage
- 結果画面の演出とUI強化

## config.js

同じフォルダに以下のような `config.js` を置いてください。

```js
window.GOOGLE_MAPS_API_KEY = "YOUR_API_KEY_HERE";
```

## 起動例

```bash
npx http-server ./ -p 8080
```

ブラウザで以下を開きます。

```text
http://127.0.0.1:8080/
```

Google Cloud側のHTTPリファラーには以下を追加してください。

```text
http://127.0.0.1:8080/*
http://localhost:8080/*
http://10.192.110.233:8080/*
```
