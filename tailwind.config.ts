# 依存パッケージ(npm install で復元できるので、Gitには上げない)
node_modules/

# Next.js のビルド結果と生成ファイル
.next/
out/
next-env.d.ts
*.tsbuildinfo

# ローカルの環境変数(鍵を含むので上げない。.env.example は雛形なのでOK)
.env
.env.local
.env.*.local
!.env.example

# Vercel のローカル設定
.vercel

# その他
.DS_Store
*.pem
npm-debug.log*
