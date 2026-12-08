import type { Metadata } from "next";
import Link from "next/link";
import { APP_NAME, Page, linkClass } from "./_components";

export const metadata: Metadata = {
  title: APP_NAME,
};

const APP_STORE_URL = "https://apps.apple.com/app/id6838006421";

const LINKS = [
  { href: "/omiyagezukan/support", label: "サポート・お問い合わせ" },
  { href: "/omiyagezukan/privacy", label: "プライバシーポリシー" },
];

export default function OmiyagezukanPage() {
  return (
    <Page back={{ href: "/", label: "トップに戻る" }}>
      <h1 className="mb-2 text-2xl font-bold">{APP_NAME}</h1>
      <p className="mb-8 text-sm text-slate-500">iPhoneアプリ</p>

      <p className="mb-8 leading-relaxed">
        日本のお土産を集める図鑑アプリです。お土産のパッケージを撮ると、写っている文字から商品を見つけて図鑑に登録できます。もらったお土産も、自分で買ったお土産も記録できます。無料・広告なしでご利用いただけます。
      </p>

      <section className="mb-10 rounded-lg border border-slate-200 p-6">
        <h2 className="mb-3 text-lg font-semibold">ダウンロード</h2>
        <p className="mb-4 text-slate-600">iPhoneアプリ（無料・広告なし）</p>
        <a
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-700"
        >
          App Storeで見る →
        </a>
      </section>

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
