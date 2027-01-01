import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { APP_NAME, Notice, Page, SELLER, Section, linkClass } from "../_components";

export const metadata: Metadata = {
  title: `サポート | ${APP_NAME}`,
};

const FAQ: { q: string; a: string }[] = [
  {
    q: "実際に取引できますか？",
    a: "できません。本アプリは売買の練習専用で、注文や入出金の機能はありません。",
  },
  {
    q: "架空チャートは本物の相場ですか？",
    a: "いいえ。本物の値動きをまねてアプリが作ったチャートで、実際の相場ではありません。",
  },
  {
    q: "自分のデータで練習できますか？",
    a: "はい。自分で用意したCSVファイルを読み込んで練習できます。読み込んだデータはiPhoneの中だけに保存されます。",
  },
  {
    q: "アプリを削除すると成績はどうなりますか？",
    a: "成績はiPhoneの中だけに保存しているため、アプリを削除すると消えます。",
  },
  {
    q: "料金やログインは必要ですか？",
    a: "無料でご利用いただけます。アカウント登録やログインも必要ありません。",
  },
];

export default function FxReplaySupportPage() {
  return (
    <Page>
      <h1 className="mb-2 text-2xl font-bold">サポート・お問い合わせ</h1>
      <p className="mb-10 text-sm text-slate-500">{APP_NAME}（iPhoneアプリ）</p>

      <p className="mb-10 leading-relaxed">
        「{APP_NAME}」は、5分足を1本ずつ進めながら、売り・買い・決済を練習するFXのリプレイ練習アプリです。時間足の切り替え、ボリンジャーバンド・MACDの表示、水平線・トレンドライン・フィボナッチなどの描画ができ、成績は自動で記録されます。
      </p>

      <section className="mb-10 rounded-lg border border-slate-200 p-6">
        <h2 className="mb-3 text-lg font-semibold">お問い合わせ</h2>
        <div className="space-y-3 leading-relaxed text-slate-700">
          <p>
            不具合・ご要望などは、下記までメールでお送りください。お使いのiPhoneの機種・iOSのバージョン・アプリのバージョンを書いていただけると、対応がスムーズです。
          </p>
          <dl className="space-y-2">
            <div className="flex gap-2">
              <dt className="w-16 shrink-0 text-slate-500">販売元</dt>
              <dd>
                {siteConfig.operatorName}（{SELLER}）
              </dd>
            </div>
            <div className="flex gap-2">
              <dt className="w-16 shrink-0 text-slate-500">メール</dt>
              <dd>
                <a href={`mailto:${siteConfig.contactEmail}`} className={linkClass}>
                  {siteConfig.contactEmail}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <Section title="よくある質問">
        {FAQ.map(({ q, a }) => (
          <div key={q} className="mb-4">
            <p className="mb-1 font-semibold text-slate-800">Q. {q}</p>
            <p>A. {a}</p>
          </div>
        ))}
      </Section>

      <div className="mb-10">
        <Notice />
      </div>

      <p className="text-sm">
        <Link href="/apps/fx-replay/privacy" className={linkClass}>
          プライバシーポリシー →
        </Link>
      </p>
    </Page>
  );
}
