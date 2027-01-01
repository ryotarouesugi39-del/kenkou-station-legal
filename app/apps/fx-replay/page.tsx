import type { Metadata } from "next";
import Link from "next/link";
import { APP_NAME, APP_STORE_URL, Notice, Page, SELLER, Section, linkClass } from "./_components";

export const metadata: Metadata = {
  title: APP_NAME,
  description:
    "5分足を1本ずつ進めながら、売り・買い・決済を練習するFXのリプレイ練習アプリ（iPhone用・無料）。",
};

const FEATURES: { title: string; body: string }[] = [
  {
    title: "1本ずつ進めて練習",
    body: "5分足を1本ずつ進めながら、売り・買い・決済の判断を練習できます。",
  },
  {
    title: "時間足の切り替え",
    body: "5分・15分・1時間・4時間・日足を切り替えて、大きな流れと細かい動きを見比べられます。",
  },
  {
    title: "インジケーターと描画",
    body: "ボリンジャーバンドとMACDを表示できます。水平線・トレンドライン・フィボナッチなどをチャートに引けます。",
  },
  {
    title: "日付を隠してランダムに開始",
    body: "日付を隠し、ランダムな場所から始められるので、先の値動きを知らない状態で練習できます。",
  },
  {
    title: "成績を自動で記録",
    body: "勝率、PF（プロフィットファクター）、最大含み損などを自動で記録します。",
  },
  {
    title: "2種類のチャート",
    body: "本物の値動きをまねた架空チャートと、自分で用意したCSVファイルのチャートで練習できます。",
  },
];

const LINKS = [
  { href: "/apps/fx-replay/support", label: "サポート・お問い合わせ" },
  { href: "/apps/fx-replay/privacy", label: "プライバシーポリシー" },
];

export default function FxReplayPage() {
  return (
    <Page back={{ href: "/", label: "トップに戻る" }}>
      <h1 className="mb-2 text-2xl font-bold">{APP_NAME}</h1>
      <p className="mb-8 text-sm text-slate-500">iPhoneアプリ・無料　/　販売元：{SELLER}</p>

      <p className="mb-10 leading-relaxed">
        5分足を1本ずつ進めながら、売り・買い・決済を練習するFXのリプレイ練習アプリです。
      </p>

      <Section title="できること">
        <ul className="grid gap-3 sm:grid-cols-2">
          {FEATURES.map((f) => (
            <li key={f.title} className="rounded-lg border border-slate-200 p-4">
              <p className="mb-1 font-semibold text-slate-800">{f.title}</p>
              <p className="text-sm">{f.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <section className="mb-10 rounded-lg border border-slate-200 p-6">
        <h2 className="mb-3 text-lg font-semibold">ダウンロード</h2>
        {APP_STORE_URL ? (
          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-700"
          >
            App Storeで見る →
          </a>
        ) : (
          <p className="text-slate-600">App Storeにて近日公開</p>
        )}
      </section>

      <div className="mb-10">
        <Notice />
      </div>

      <ul className="space-y-3">
        {LINKS.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className={linkClass}>
              {l.label} →
            </Link>
          </li>
        ))}
      </ul>
    </Page>
  );
}
