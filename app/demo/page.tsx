import Link from "next/link";
import { CosmicBackground } from "@/components/ui/CosmicBackground";
import { LuckScoreBadge } from "@/components/ui/LuckScoreBadge";
import { LuckLineChart } from "@/components/charts/LuckLineChart";
import { CompatibilityRadar } from "@/components/charts/CompatibilityRadar";

const SAMPLE_YEARLY = [
  { month: "1月", score: 62, message: "土台作りに向いた月です。" },
  { month: "2月", score: 58, message: "無理をせず、体調管理を優先しましょう。" },
  { month: "3月", score: 71, message: "新しいことを始めるのに向いています。" },
  { month: "4月", score: 78, message: "人間関係が広がりやすい時期です。" },
  { month: "5月", score: 85, message: "今年の中でも特に運気が高まる月です。" },
  { month: "6月", score: 74, message: "落ち着いて計画を実行しましょう。" },
  { month: "7月", score: 69, message: "焦らず現状維持を意識しましょう。" },
  { month: "8月", score: 65, message: "無理な決断は避けるのが無難です。" },
  { month: "9月", score: 82, message: "努力が実りやすいタイミングです。" },
  { month: "10月", score: 76, message: "恋愛・対人運が上向きます。" },
  { month: "11月", score: 70, message: "堅実な行動が吉と出ます。" },
  { month: "12月", score: 88, message: "1年の締めくくりにふさわしい好調期です。" },
];

const SAMPLE_COMPATIBILITY = {
  overall: 78,
  values: 80,
  love: 82,
  marriage: 74,
  communication: 86,
  moneySense: 68,
  future: 76,
};

export default function DemoPage() {
  return (
    <div className="relative min-h-screen px-4 py-10">
      <CosmicBackground />

      <div className="max-w-3xl mx-auto space-y-8 relative">
        <header className="flex items-center justify-between">
          <p className="font-bold text-gold-300 tracking-wide">AI占いアシスタント</p>
          <div className="flex items-center gap-3 text-sm">
            <Link href="/login" className="text-navy-200 hover:text-gold-300">
              ログイン
            </Link>
            <Link href="/login?mode=signup" className="premium-btn !px-4 !py-2">
              アカウント作成
            </Link>
          </div>
        </header>

        <div className="text-center space-y-2">
          <span className="inline-block text-xs tracking-[0.3em] text-gold-400 uppercase">Demo</span>
          <h1 className="text-2xl md:text-3xl font-bold text-navy-50">
            これはサンプル画面です
          </h1>
          <p className="text-sm text-navy-300 max-w-xl mx-auto">
            実際のAI生成は行っていません。ここに表示されているのはすべてサンプルデータです。
            実際にご利用いただくと、お客様ごとの相談内容にあわせた鑑定文が生成されます。
          </p>
        </div>

        {/* 鑑定結果サンプル */}
        <section className="glass-card border-t border-gold-400/20 space-y-4">
          <p className="text-xs text-gold-400 uppercase tracking-wide">鑑定結果サンプル・恋愛鑑定</p>
          <h2 className="text-lg font-semibold text-navy-50">田中 花子 様の鑑定結果</h2>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4 justify-items-center">
            <LuckScoreBadge score={82} label="総合スコア" size={72} />
            <LuckScoreBadge score={88} label="恋愛運" size={64} />
            <LuckScoreBadge score={70} label="仕事運" size={64} />
            <LuckScoreBadge score={65} label="金運" size={64} />
            <LuckScoreBadge score={79} label="人間関係" size={64} />
            <LuckScoreBadge score={74} label="健康運" size={64} />
          </div>

          <p className="text-sm text-navy-100 leading-relaxed">
            全体的に穏やかで安定した運気が流れている時期です。特に恋愛面では新しい出会いや、
            既にお付き合いのある方との関係が深まりやすい傾向があります。今週は自分の気持ちを
            素直に伝えることを意識すると、良い流れにつながる可能性があります。
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <p className="text-xs font-semibold text-gold-300 mb-1">開運アクション</p>
              <p className="text-sm text-navy-100">ラッキーカラー：紫／ラッキーナンバー：7／方位：東</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <p className="text-xs font-semibold text-gold-300 mb-1">注意ポイント</p>
              <p className="text-sm text-navy-100">感情的な返事を急がないようにしましょう。</p>
            </div>
          </div>
        </section>

        {/* 年間運勢グラフ */}
        <section className="glass-card border-t border-gold-400/20 space-y-3">
          <p className="text-xs text-gold-400 uppercase tracking-wide">年間運勢サンプル</p>
          <h2 className="text-lg font-semibold text-navy-50">2026年の運勢グラフ</h2>
          <LuckLineChart data={SAMPLE_YEARLY} />
          <p className="text-xs text-navy-300">良い月：5月・9月・12月　注意月：2月・8月（サンプル）</p>
        </section>

        {/* 相性診断サンプル */}
        <section className="glass-card border-t border-gold-400/20 space-y-3">
          <p className="text-xs text-gold-400 uppercase tracking-wide">相性診断サンプル</p>
          <h2 className="text-lg font-semibold text-navy-50">
            田中 花子 <span className="text-gold-400">×</span> 鈴木 太郎
          </h2>
          <div className="flex justify-center">
            <LuckScoreBadge score={SAMPLE_COMPATIBILITY.overall} label="総合相性" size={88} />
          </div>
          <CompatibilityRadar
            scores={SAMPLE_COMPATIBILITY}
            labels={{
              values: "価値観",
              love: "恋愛相性",
              marriage: "結婚相性",
              communication: "会話",
              moneySense: "金銭感覚",
              future: "将来性",
            }}
          />
          <p className="text-sm text-navy-100">
            お互いの違いを補いやすい関係で、会話を通じてより深く理解しあえる相性です。
          </p>
        </section>

        {/* 運勢カレンダーサンプル */}
        <section className="glass-card border-t border-gold-400/20 space-y-3">
          <p className="text-xs text-gold-400 uppercase tracking-wide">運勢カレンダーサンプル</p>
          <h2 className="text-lg font-semibold text-navy-50">今月の運勢カレンダー（抜粋）</h2>
          <div className="flex flex-wrap gap-2">
            {[
              { day: 3, type: "good" },
              { day: 7, type: "love" },
              { day: 10, type: "money" },
              { day: 12, type: "caution" },
              { day: 15, type: "good" },
              { day: 20, type: "work" },
            ].map((d) => (
              <div
                key={d.day}
                className={`w-12 h-12 rounded-lg flex items-center justify-center text-sm font-semibold border ${
                  d.type === "good"
                    ? "bg-gold-400/20 border-gold-400/50 text-gold-200"
                    : d.type === "caution"
                      ? "bg-red-500/10 border-red-400/30 text-red-200"
                      : "bg-white/[0.03] border-white/10 text-navy-200"
                }`}
              >
                {d.day}
                <span
                  className={`w-1.5 h-1.5 rounded-full ml-0.5 ${
                    d.type === "love"
                      ? "bg-pink-400"
                      : d.type === "money"
                        ? "bg-gold-300"
                        : d.type === "work"
                          ? "bg-blue-400"
                          : "bg-transparent"
                  }`}
                />
              </div>
            ))}
          </div>
          <p className="text-xs text-navy-300">吉日・恋愛日・金運日・仕事日・注意日を色分けして表示します（サンプル）</p>
        </section>

        {/* 鑑定書PDFサンプル導線 */}
        <section className="glass-card border-t border-gold-400/20 space-y-3 text-center">
          <p className="text-xs text-gold-400 uppercase tracking-wide">鑑定書PDFサンプル</p>
          <h2 className="text-lg font-semibold text-navy-50">お客様に渡せる鑑定書</h2>
          <div className="mx-auto max-w-xs rounded-xl border-2 border-gold-400/50 bg-white/5 p-6">
            <p className="text-gold-300 text-xs tracking-[0.3em] uppercase mb-2">✦ Premium Fortune Report ✦</p>
            <p className="text-navy-50 font-semibold">田中 花子 様の鑑定書</p>
            <p className="text-navy-300 text-xs mt-1">総合鑑定・タロットカード</p>
          </div>
          <p className="text-sm text-navy-300">
            表紙・総合スコア・年間運勢グラフ・ラッキー要素・DM返信文などを含む、
            A4印刷対応の鑑定書PDFをそのままお客様にお渡しできます。実際のサンプルはアカウント作成後にご確認いただけます。
          </p>
        </section>

        {/* CTA */}
        <section className="text-center space-y-3 pb-6">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/login?mode=signup" className="premium-btn">
              アカウント作成
            </Link>
            <a
              href="mailto:okudairayuuki311@gmail.com?subject=デモ利用のご相談"
              className="inline-flex items-center justify-center rounded-xl border border-gold-400/40 px-5 py-3 text-sm text-gold-300 hover:bg-gold-400/10 transition"
            >
              デモ利用相談
            </a>
          </div>
          <a
            href="mailto:okudairayuuki311@gmail.com?subject=お問い合わせ"
            className="inline-block text-sm text-navy-300 underline hover:text-gold-300"
          >
            お問い合わせ
          </a>
        </section>
      </div>
    </div>
  );
}
