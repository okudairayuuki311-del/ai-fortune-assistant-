# Vercel 公開チェックリスト

デプロイ作業のたびに、上から順にチェックしてください。

## デプロイ前

- [ ] `npm run build` がローカルで成功する
- [ ] TypeScriptエラーが出ていない（`npm run build` の中で型チェックも実行されます）
- [ ] GitHubリポジトリに最新のコードがpush済みである
- [ ] `.env.local` をGitHubにpushしていない（`git status` / `git log` に `.env.local` が出てこないことを確認。`.gitignore` に `.env.local` と `.env*.local` が含まれています）
- [ ] `.env.local.example` に実際のキーが書かれていない（すべて空欄または説明コメントのみ）

## Vercelプロジェクト設定

- [ ] Vercelで対象のGitHubリポジトリをインポートしている
- [ ] Framework Preset が `Next.js` になっている
- [ ] `Settings > Environment Variables` に以下をすべて設定している

  | Name | 値の取得元 |
  |---|---|
  | `NEXT_PUBLIC_SUPABASE_URL` | Supabase `Settings > API` の Project URL |
  | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase `Settings > API` の anon public key |
  | `OPENAI_API_KEY` | OpenAI Platform で発行したAPIキー |
  | `OPENAI_MODEL`（任意） | 使用したいモデル名（未設定時は `gpt-4o-mini`） |

- [ ] 環境変数は `Production` / `Preview` / `Development` のうち、少なくとも `Production` にチェックが入っている

## デプロイ実行

- [ ] 「Deploy」を実行し、ビルドが成功する（失敗した場合はVercelのビルドログでエラー内容を確認する）
- [ ] デプロイ完了後に発行された本番URL（例: `https://your-app.vercel.app`）にアクセスできる

## デプロイ後にSupabase側を更新

- [ ] Supabase `Authentication > URL Configuration` の `Site URL` を本番URLに変更した
- [ ] `Redirect URLs` に `https://本番URL/**` を追加した（`http://localhost:3000/**` は開発用としてそのまま残す）

（詳細は [`docs/supabase-production-checklist.md`](supabase-production-checklist.md) を参照）

## 本番URLでの動作確認

- [ ] `/ja` `/vi` `/en` `/zh` いずれかの販売LPが表示される
- [ ] `/demo` が表示される（ログイン不要）
- [ ] 新規登録ができる
- [ ] ログインができる
- [ ] AI鑑定文が生成できる（実際に1件生成してAPIキーが有効なことを確認する）
- [ ] 履歴（`/history`）に保存され、再度開ける
- [ ] スマートフォンの画面幅で表示が崩れない

## 継続運用時

- [ ] コードをGitHubにpushするたびに、Vercelが自動で再デプロイすることを確認している
- [ ] 独自ドメインを設定した場合、そのドメインもSupabaseの `Redirect URLs` に追加している
