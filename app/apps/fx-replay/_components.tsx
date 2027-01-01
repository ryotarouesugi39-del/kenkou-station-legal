import Link from "next/link";

export const APP_NAME = "FXリプレイ練習";
/** プライバシーポリシーの日付（内容を変えたら最終更新日を更新する） */
export const PRIVACY_ENACTED = "2027年1月1日";
export const PRIVACY_UPDATED = "2027年1月1日";
/** App Storeで公開したらURLを入れる（空のあいだは「近日公開」と表示） */
export const APP_STORE_URL = "";

export const SELLER = "TOIMAN, K.K.";

export const linkClass = "text-blue-700 hover:underline break-all";

export function Page({
  children,
  back = { href: "/apps/fx-replay", label: `${APP_NAME}トップに戻る` },
}: {
  children: React.ReactNode;
  back?: { href: string; label: string };
}) {
  return (
    <main className="mx-auto max-w-3xl px-5 py-12 text-slate-800 sm:px-6 sm:py-16">
      <p className="mb-8">
        <Link href={back.href} className="text-sm text-slate-500 hover:underline">
          ← {back.label}
        </Link>
      </p>
      {children}
    </main>
  );
}

export function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-9">
      <h2 className="mb-3 text-lg font-semibold">{title}</h2>
      <div className="space-y-3 leading-relaxed text-slate-700">{children}</div>
    </section>
  );
}

/** 練習用であること・架空チャートであることの注意書き（3ページ共通） */
export function Notice() {
  return (
    <div className="rounded-lg border border-amber-300 bg-amber-50 p-5 text-sm leading-relaxed text-slate-700">
      <p className="mb-1 font-semibold text-slate-800">ご注意</p>
      <ul className="list-disc space-y-1 pl-5">
        <li>本アプリはFXの売買を練習するためのアプリです。実際の取引（注文・入出金）はできません。</li>
        <li>本アプリは投資の助言や売買の推奨を行いません。</li>
        <li>架空チャートは、値動きをまねてアプリが作ったもので、実際の相場ではありません。</li>
        <li>練習の成績は、実際の取引の結果を示すものではありません。</li>
      </ul>
    </div>
  );
}
