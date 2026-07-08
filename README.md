# AI Fortune Assistant / AI占いアシスタント

初心者占い師・副業希望者・オンライン鑑定士のための、多言語対応AI占い鑑定文生成WEBアプリです。
お客様の相談内容から、鑑定文・SNS投稿文・お客様への返信文をAIが自動で作成します。

対応言語（UI表示・AI出力ともに独立して切り替え可能）:
- 日本語 (ja) / Tiếng Việt (vi) / English (en) / 简体中文 (zh)

## 主な機能

- 占術ジャンル別（西洋占星術・タロット・四柱推命など10種）の鑑定文・スコア・年間運勢グラフ生成（`/dashboard`, `/methods`）
- 鑑定結果の可視化（総合スコア・カテゴリ別スコア・年間運勢グラフ・ラッキー要素・注意ポイント）（`/readings/[id]`）
- 鑑定書PDF出力（印刷用ページ、ブラウザの印刷機能でPDF保存）（`/readings/[id]/report`）
- 相性診断（お二人の相性をスコア・レーダーチャートで診断、結果画面・鑑定書出力・履歴に対応）（`/compatibility`, `/compatibility/[id]`）
- 運勢カレンダー（今日・今月・今年の運勢、月間カレンダー色分け表示、履歴一覧）（`/calendar`）
- 用語辞典・初心者ガイド・鑑定文テンプレート・SNS投稿文/返信文生成・履歴管理
- ログイン不要の営業・デモ用ページ（`/demo`）

## 技術構成

- フロントエンド: Next.js (App Router) + TypeScript
- UI: Tailwind CSS
- DB / 認証: Supabase (Postgres + Auth + RLS)
- AI: OpenAI API (Chat Completions, デフォルト `gpt-4o-mini`)
- デプロイ: Vercel を想定

## セットアップ手順

### 1. 依存関係のインストール

```bash
npm install
```

### 2. Supabase プロジェクトの準備

1. [Supabase](https://supabase.com) で新しいプロジェクトを作成します。
2. プロジェクトの `Settings > API` から `Project URL` と `anon public key` を控えます。
3. `Authentication > Providers` で Email 認証が有効になっていることを確認します（デフォルトで有効です）。

### 3. 環境変数の設定

`.env.local.example` をコピーして `.env.local` を作成し、値を埋めてください。

```bash
cp .env.local.example .env.local
```

```
NEXT_PUBLIC_SUPABASE_URL=あなたのSupabase Project URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=あなたのSupabase anon key
OPENAI_API_KEY=あなたのOpenAI APIキー
```

### 4. SQL マイグレーションの適用

Supabase ダッシュボードの `SQL Editor` を開き、以下のファイルの内容を**順番に**実行してください。

1. `supabase/migrations/001_init.sql` — 基本テーブル作成・RLSポリシー設定
2. `supabase/seed.sql` — 初期データ（用語辞典・ガイド・テンプレート）投入
3. `supabase/migrations/002_premium.sql` — 占術ジャンル(`divination_methods`)テーブル、`readings`へのスコア・鑑定書関連カラム追加
4. `supabase/seed_premium.sql` — 占術ジャンル10種×4言語の初期データ投入
5. `supabase/migrations/003_compatibility.sql` — 相性診断(`compatibility_readings`)テーブル・RLS
6. `supabase/migrations/004_calendar.sql` — 運勢カレンダー(`fortune_calendar_results`)テーブル・RLS
7. `supabase/migrations/005_profile_birth.sql` — `users_profile`に生年月日・性別を追加（新規登録時の入力、ダッシュボードの「今日の運勢」自動表示に使用）

CLIを使う場合は以下でも適用できます（Supabase CLIとログイン済みのプロジェクトリンクが必要です）。

```bash
supabase db push
psql "$DATABASE_URL" -f supabase/seed.sql
psql "$DATABASE_URL" -f supabase/seed_premium.sql
```

### 5. OpenAI API の設定

[OpenAI Platform](https://platform.openai.com) でAPIキーを発行し、`.env.local` の `OPENAI_API_KEY` に設定してください。
使用モデルは `lib/openai.ts` の `OPENAI_MODEL`（デフォルト `gpt-4o-mini`）で、環境変数 `OPENAI_MODEL` を設定することで変更できます。

### 6. 開発サーバーの起動

```bash
npm run dev
```

`http://localhost:3000` にアクセスすると、ブラウザの言語設定に応じて `/ja` `/vi` `/en` `/zh` のいずれかの販売LPへ自動的に案内されます。

### 7. GitHubへのアップロード

PCの電源を切ってもアプリが使えるように、本番運用にはGitHub＋Vercelの構成を使います。

1. [GitHub](https://github.com) で新しいリポジトリを作成します（Public/Privateどちらでも可）。**READMEやgitignoreは追加しない**（既にこのプロジェクトに含まれているため）。
2. このプロジェクトのフォルダで、以下を実行してGitHubへpushします。

```bash
cd C:\Users\User\ai-fortune-assistant
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/あなたのユーザー名/リポジトリ名.git
git push -u origin main
```

`.env.local` は `.gitignore` に含まれているため、APIキーなどの秘密情報はGitHubにアップロードされません。

### 8. Vercelへのデプロイ

1. [Vercel](https://vercel.com) にGitHubアカウントでログインします。
2. 「Add New...」→「Project」から、先ほど作成したGitHubリポジトリを選択してインポートします。
3. `Environment Variables` の設定画面で、`.env.local` と同じ変数を登録します（必須3つ＋任意1つ）。

   | Name | Value |
   |---|---|
   | `NEXT_PUBLIC_SUPABASE_URL` | Supabaseの Project URL |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabaseの anon public key |
   | `OPENAI_API_KEY` | OpenAIのAPIキー |
   | `OPENAI_MODEL`（任意） | 使用したいOpenAIモデル名（未設定時は `gpt-4o-mini`） |

4. 「Deploy」をクリックしてデプロイを開始します（数分で完了します）。
5. デプロイ完了後に発行される本番URL（例: `https://your-app.vercel.app`）を控えます。
6. Supabaseダッシュボードの `Authentication > URL Configuration` を開き、以下を設定してください（メール確認リンクなどが正しく本番URLに戻ってくるようにするため）。
   - `Site URL`: 本番URL（例: `https://your-app.vercel.app`）
   - `Redirect URLs`: 以下を両方とも追加
     - `http://localhost:3000/**`（ローカル開発用）
     - `https://your-app.vercel.app/**`（本番用、実際のドメインに置き換える）

詳細な手順は [`docs/supabase-production-checklist.md`](docs/supabase-production-checklist.md) と [`docs/vercel-deploy-checklist.md`](docs/vercel-deploy-checklist.md) にチェックリスト形式でまとめています。デプロイ作業時はそちらも参照してください。

### 9. 本番URLでの動作確認

デプロイ後、以下を実際にブラウザで確認してください。

- [ ] 本番URLにアクセスし、`/ja` `/vi` `/en` `/zh` いずれかの販売LPが表示される
- [ ] 新規登録ができる
- [ ] ログインができる
- [ ] ダッシュボードが表示される
- [ ] 鑑定文が生成できる（OpenAI APIキーの利用上限に注意）
- [ ] 履歴（`/history`）に保存され、通常鑑定・相性診断それぞれのタブから開ける
- [ ] 相性診断（`/compatibility`）が生成・表示できる
- [ ] 鑑定書PDF（`/readings/[id]/report`, `/compatibility/[id]/report`）の印刷ボタンでPDF保存ができる
- [ ] 運勢カレンダー（`/calendar`）で今日・今月・今年の運勢が生成できる
- [ ] スマートフォンの画面幅でもレイアウトが崩れない

以降、コードを変更してGitHubにpushするたびに、Vercelが自動的に再デプロイします。

### 10. 独自ドメインの設定（任意）

Vercelプロジェクトの `Settings > Domains` から独自ドメインを追加できます。追加した場合は、手順8-6と同様にSupabaseの `URL Configuration` にもそのドメインを追加してください。

### 11. 営業・デモ用ページ

ログイン不要で見せられるデモページを `/demo` に用意しています。実際のAI生成は行わず、サンプルの鑑定結果・運勢カレンダー・相性診断・鑑定書PDF導線を静的に表示します。Facebookやココナラでの営業・問い合わせ対応時にこのURLをそのまま共有できます。

### 12. 管理者向け：ユーザーのプラン・利用回数を手動変更する

決済・管理画面は未実装のため、当面はSupabaseの管理画面から手動で運用してください。

1. Supabaseダッシュボードの `Table Editor` を開き、`users_profile` テーブルを選択します。
2. 対象ユーザーの行を探します（`user_id` は `Authentication > Users` のメールアドレスと突き合わせて特定できます）。
3. `plan` 列を `free` / `basic` / `pro` / `admin` などに変更します（値は自由な文字列のため、運用ルールに合わせて決めてください）。
4. `monthly_generation_limit` 列で月間生成回数の上限を変更します。
5. `monthly_generation_count` 列でその月の利用回数を確認できます（`usage_month` が変わると自動的に0にリセットされます、`lib/profile.ts` の `checkAndIncrementUsage` を参照）。

## UI表示言語とAI出力言語の違い

このアプリでは「画面の表示言語（UI言語）」と「AIが生成する鑑定文の言語（AI出力言語）」を別々に選べます。

- UI言語: `/settings` またはログイン前は自動判定（Cookie・ブラウザ言語）で切り替わります。
- AI出力言語: ダッシュボードの鑑定作成フォームで、生成のたびに選択できます。

例えば、日本人ユーザーが日本語UIのまま、ベトナム語の鑑定文を作成する、といった使い方ができます。

## 言語追加方法

新しい言語を追加する場合は、以下を変更してください。

1. `types/i18n.ts` の `Locale` 型・`LOCALES`・`LOCALE_LABELS`・`APP_NAME` に追加言語を追加
2. `lib/i18n.ts` の `translations` に新しい言語のキー一式を追加
3. `lib/constants.ts` の各 `OptionDef` の `label` に新しい言語のラベルを追加
4. `lib/lp-content.ts` に新しい言語のLPコンテンツを追加し、`app/(marketing)/<lang>/page.tsx` を作成
5. `lib/prompts/*.ts` の `LANGUAGE_NAME` / スタイル指示に新しい言語を追加
6. `lib/safety.ts` の `BANNED_PATTERNS` / `REPLACEMENT_PHRASE` に新しい言語の禁止表現・言い換え表現を追加
7. `supabase/seed.sql` に新しい言語の `dictionary_terms` / `guide_contents` / `reading_templates` / `social_post_templates` を追加
8. `supabase/seed_premium.sql` に新しい言語の `divination_methods`（占術ジャンルの説明）を追加

## データ範囲について

`supabase/seed.sql` には代表的な6カテゴリ（恋愛・復縁・結婚・仕事・金運・総合運）× 4言語分の初期データのみ収録しています。
片思い・転職・人間関係・家庭などの残りのカテゴリは、同じINSERT文のパターンに沿って行を追加することで拡張できます。

## 注意事項

- AI生成コンテンツは、指示書に基づき「必ず当たる」「絶対に」「100%」などの断定的・不安を煽る表現を避けるようシステムプロンプトで指示しており、生成後にも言語別の禁止表現フィルタ（`lib/safety.ts`）を通しています。ただし完全な保証はできないため、実運用前に生成内容を必ず目視確認してください。
- 医療・法律・投資に関する断定的なアドバイスは行わない方針です。
- 現時点では決済・課金機能は未実装です。`users_profile` に `plan` / `monthly_generation_limit` / `monthly_generation_count` / `usage_month` カラムを用意しており、無料枠（デフォルト月30回）を超えると生成APIが429エラーを返す仕組みのみ用意しています。将来的に有料プランを追加する際は、この仕組みの上に決済連携を追加してください。
- 本番運用前に、Supabaseの `Authentication` メールテンプレート・送信元ドメイン設定を確認してください。
- 相性診断（`/compatibility`）と運勢カレンダー（`/calendar`）の結果は、通常の鑑定履歴とは別のテーブル（`compatibility_readings` / `fortune_calendar_results`）に保存されます。相性診断の履歴は `/history` の「相性診断」タブと結果画面（`/compatibility/[id]`）から、運勢カレンダーの履歴は `/calendar` ページ内の履歴一覧から、それぞれ再表示・削除ができます。
- 鑑定書PDF出力（`/readings/[id]/report`, `/compatibility/[id]/report`）はブラウザの印刷機能を使ったA4サイズの印刷用ページです。「印刷する / PDF保存」ボタンから、印刷ダイアログの「送信先」を「PDFに保存」に変更して保存してください。
