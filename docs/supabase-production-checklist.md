# Supabase 本番設定チェックリスト

本番公開（Vercelデプロイ）の前後で、Supabase側の設定を確認するためのチェックリストです。

## 1. プロジェクト情報の確認

- [ ] Supabaseダッシュボードの `Settings > API` を開く
- [ ] `Project URL` を確認する（`NEXT_PUBLIC_SUPABASE_URL` に使う値）
- [ ] `anon` `public` キーを確認する（`NEXT_PUBLIC_SUPABASE_ANON_KEY` に使う値）
- [ ] `service_role` キーは**どこにも使わない・コピーしない**（このアプリはRLSのみで保護しており、service_role keyはクライアント/サーバーどちらのコードにも登場しません）

## 2. SQLマイグレーションの実行

`SQL Editor` を開き、以下のファイルを**この順番**で実行する。

- [ ] `supabase/migrations/001_init.sql`
- [ ] `supabase/seed.sql`
- [ ] `supabase/migrations/002_premium.sql`
- [ ] `supabase/seed_premium.sql`
- [ ] `supabase/migrations/003_compatibility.sql`
- [ ] `supabase/migrations/004_calendar.sql`
- [ ] `supabase/migrations/005_profile_birth.sql`

実行後、`Table Editor` で以下のテーブルが作成されていることを確認する。

- [ ] `users_profile`
- [ ] `readings`
- [ ] `dictionary_terms`
- [ ] `reading_templates`
- [ ] `guide_contents`
- [ ] `social_post_templates`
- [ ] `divination_methods`
- [ ] `compatibility_readings`
- [ ] `fortune_calendar_results`

## 3. Authentication URL Configuration

`Authentication > URL Configuration` を開き、以下を設定する。

- [ ] `Site URL` にVercel本番URLを設定する（例: `https://your-app.vercel.app`）
- [ ] `Redirect URLs` に以下を**両方とも**追加する
  - `http://localhost:3000/**`
  - `https://本番ドメイン/**`（実際のVercel URLまたは独自ドメインに置き換える）
- [ ] 独自ドメインを設定した場合は、そのドメインも `Redirect URLs` に追加する

これを設定しないと、新規登録時の確認メール内リンクがローカルURL（`localhost:3000`）のまま生成され、本番環境で正しく機能しません。

## 4. RLS（Row Level Security）の確認

`Table Editor` の各テーブルを開き、右上に鍵アイコン（RLS有効）が表示されていることを確認する。`Authentication > Policies` からも一覧で確認できる。

- [ ] `users_profile` — RLS有効。`select` / `insert` / `update` とも `auth.uid() = user_id` で自分の行のみ
- [ ] `readings` — RLS有効。`select` / `insert` / `update` / `delete` とも `auth.uid() = user_id` で自分の行のみ
- [ ] `compatibility_readings` — RLS有効。`select` / `insert` / `delete` とも `auth.uid() = user_id` で自分の行のみ
- [ ] `fortune_calendar_results` — RLS有効。`select` / `insert` / `delete` とも `auth.uid() = user_id` で自分の行のみ
- [ ] `dictionary_terms` / `reading_templates` / `guide_contents` / `social_post_templates` / `divination_methods` — RLS有効。誰でも `select` 可能（マスタデータのため、ログインユーザー間で共有）

## 5. メール設定（任意だが推奨）

- [ ] `Authentication > Email Templates` で確認メールの文面を確認する（デフォルトのままでも動作します）
- [ ] 本格運用する場合は `Authentication > SMTP Settings` で独自の送信元ドメインを設定することを検討する（デフォルトのSupabase送信メールは1時間あたりの送信数に制限があります）

## 6. 動作確認

- [ ] Supabaseダッシュボードから直接、新規ユーザーが登録されているか（`Authentication > Users`）を確認できる
- [ ] `Table Editor` で `users_profile` に対応する行が作成されているか確認する
