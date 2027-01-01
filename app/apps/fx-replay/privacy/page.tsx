import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import {
  APP_NAME,
  PRIVACY_ENACTED,
  PRIVACY_UPDATED,
  Page,
  SELLER,
  Section,
  linkClass,
} from "../_components";

export const metadata: Metadata = {
  title: `プライバシーポリシー | ${APP_NAME}`,
};

export default function FxReplayPrivacyPage() {
  return (
    <Page>
      <h1 className="mb-2 text-2xl font-bold">プライバシーポリシー</h1>
      <p className="mb-1 text-sm text-slate-500">対象アプリ：{APP_NAME}（iPhoneアプリ）</p>
      <p className="mb-10 text-sm text-slate-500">
        制定日：{PRIVACY_ENACTED}　/　最終更新日：{PRIVACY_UPDATED}
      </p>

      <p className="mb-8 leading-relaxed">
        {siteConfig.operatorName}（{SELLER}、以下「当社」）は、iPhoneアプリ「{APP_NAME}」（以下「本アプリ」）における利用者の情報の取り扱いを、以下のとおり定めます。
      </p>

      <Section title="1. 収集する情報">
        <p>本アプリは、利用者の情報を収集しません。当社のサーバーや第三者に情報を送信することもありません。</p>
      </Section>

      <Section title="2. アカウント">
        <p>本アプリの利用に、アカウント登録やログインは必要ありません。</p>
      </Section>

      <Section title="3. 端末の中に保存される情報">
        <p>次の情報は、利用者のiPhoneの中だけに保存され、外部に送信されることはありません。</p>
        <ul className="list-disc space-y-1 pl-6">
          <li>利用者が読み込んだCSVファイル（価格データ）</li>
          <li>練習の成績（勝率、PF、最大含み損など）</li>
        </ul>
        <p>これらのデータは、本アプリを削除すると消去されます。</p>
      </Section>

      <Section title="4. 本ポリシーの変更">
        <p>本ポリシーを変更する場合は、このページで告知し、最終更新日を更新します。</p>
      </Section>

      <Section title="5. お問い合わせ">
        <p>
          {siteConfig.operatorName}（{SELLER}）
          <br />
          メール：
          <a href={`mailto:${siteConfig.contactEmail}`} className={linkClass}>
            {siteConfig.contactEmail}
          </a>
        </p>
        <p>
          <Link href="/apps/fx-replay/support" className={linkClass}>
            サポートページ →
          </Link>
        </p>
      </Section>
    </Page>
  );
}
