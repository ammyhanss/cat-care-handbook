---
title: 訂正と変更
description: マージ済みの変更の要約と、誤りを報告する方法。このページは診療の説明ではありません。
en: Corrections and changes
last_updated: "2026-12-22"
last_verified: "2026-12-22"
---

<!-- nonclaim --> このページは、サイトがどう変わったかと、読者が誤りを指摘する方法を記録します。病気についての新しい医学的記述は加えません。

## マージ済みの変更

- [プルリクエスト 1](https://github.com/ammyhanss/cat-care-handbook/pull/1) は多言語のサイトを作りました。繁体字中国語がルート、ほかに English、简体中文、日本語。GitHub Pages の base は `/cat-care-handbook` です。慢性歯肉口内炎と猫伝染性腹膜炎が、当時文献確認済みのページでした。ほかの六つの病気は下書きから始まりました。
- [プルリクエスト 2](https://github.com/ammyhanss/cat-care-handbook/pull/2) は、医学的記述を `[^出典id|該当箇所]` で文献に結びつけるようにし、慢性歯肉口内炎と猫伝染性腹膜炎を書き直しました。状態は文献確認済みのままです。
- [プルリクエスト 3](https://github.com/ammyhanss/cat-care-handbook/pull/3) は、慢性腎臓病、下部尿路疾患、甲状腺機能亢進症、糖尿病、上部気道感染症、歯の吸収を、下書きから四言語の文献確認済みページにしました。用量はありません。
- [プルリクエスト 4](https://github.com/ammyhanss/cat-care-handbook/pull/4) は、はじめて猫を飼う人への案内を加え、疾病ページと同じ引用規則を使いました。
- [プルリクエスト 5](https://github.com/ammyhanss/cat-care-handbook/pull/5) は、このリポジトリで描いた模式 SVG を加えました。指針や雑誌の図のトレースではありません。
- [プルリクエスト 6](https://github.com/ammyhanss/cat-care-handbook/pull/6) は、2026 年の慢性腎臓病と歯科の指針に対して、慢性腎臓病と歯の吸収を四言語で見直しました。2016 年の ISFM 慢性腎臓病指針は、もう引用していません。状態は文献確認済みのままです。
- [プルリクエスト 8](https://github.com/ammyhanss/cat-care-handbook/pull/8) は、2026 年の AAHA 猫糖尿病管理ガイドライン（J Am Anim Hosp Assoc 2026;62:65–93）に対して、糖尿病のページを四言語で見直しました。2018 年の犬と猫をまとめた糖尿病ガイドラインは、このページではもう引用していません。状態は文献確認済みのままです。用量はありません。
- [プルリクエスト 9](https://github.com/ammyhanss/cat-care-handbook/pull/9) は、下部尿路疾患のページに、天候、季節、冬の介護についての引用付きの説明を四言語で加えました。季節と天候の観察結果は一致しないため、「現時点では根拠が限られる」に置いています。状態は文献確認済みのままです。用量はありません。

## 誤りを報告する方法

issue を開いてください。内容の誤りは[内容誤りのテンプレート](https://github.com/ammyhanss/cat-care-handbook/issues/new?template=content-error.yml)を使います。リポジトリ内のファイルは `.github/ISSUE_TEMPLATE/content-error.yml` です。ページ、ページ上の `[^出典id|該当箇所]`、間違っている文、訂正に使う文献と該当箇所を書いてください。等級 3 の出典だけでは記述を支えられません。

出典の更新は[出典更新のテンプレート](https://github.com/ammyhanss/cat-care-handbook/issues/new?template=source-update.yml)です。新しい病気は[新しい病気のテンプレート](https://github.com/ammyhanss/cat-care-handbook/issues/new?template=new-disease.yml)です。

Merck Veterinary Manual、WikiVet、iCatCare、その他の NC または ND の文章を、issue に貼らないでください。このサイトの文を引き、文献の節、頁、表、または図を示してください。
