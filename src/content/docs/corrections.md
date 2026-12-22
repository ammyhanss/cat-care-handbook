---
title: 更正與變更
description: 已合併的變更摘要，以及如何回報錯誤。本頁不是診療說明。
en: Corrections and changes
last_updated: "2026-12-22"
last_verified: "2026-12-22"
---

<!-- nonclaim --> 本頁記錄網站怎麼改過，以及讀者怎麼指出錯誤。它不新增疾病上的醫學陳述。已查文獻不是獸醫已審。這句話是給有那個標記的頁用的。本頁本身沒有那個標記。

## 已合併的變更

- [第 1 號拉取請求](https://github.com/ammyhanss/cat-care-handbook/pull/1) 建立多語網站：繁體中文在根路徑，加上 English、简体中文、日本語，以及 GitHub Pages 的 `/cat-care-handbook`。慢性齦口炎和貓傳染性腹膜炎是當時已查文獻的頁。其餘六種病先以草稿放上。
- [第 2 號拉取請求](https://github.com/ammyhanss/cat-care-handbook/pull/2) 讓每項醫學陳述用 `[^來源id|位置]` 對到文獻，並重寫慢性齦口炎和貓傳染性腹膜炎。審核狀態維持已查文獻。
- [第 3 號拉取請求](https://github.com/ammyhanss/cat-care-handbook/pull/3) 把慢性腎病、下泌尿道疾病、甲狀腺機能亢進、糖尿病、上呼吸道感染和牙吸收，從草稿寫成四種語言的已查文獻頁。不含劑量。
- [第 4 號拉取請求](https://github.com/ammyhanss/cat-care-handbook/pull/4) 加上新手養貓指引，使用和疾病頁相同的引用規則。
- [第 5 號拉取請求](https://github.com/ammyhanss/cat-care-handbook/pull/5) 加上本儲存庫自己繪製的示意 SVG。圖不是指南或期刊圖的描摹。
- [第 6 號拉取請求](https://github.com/ammyhanss/cat-care-handbook/pull/6) 依 2026 年的慢性腎病與牙科指南，重查慢性腎病和牙吸收四種語言的頁。2016 年的 ISFM 慢性腎病指南不再被引用。狀態仍是已查文獻。
- [第 8 號拉取請求](https://github.com/ammyhanss/cat-care-handbook/pull/8) 依 2026 年 AAHA 貓糖尿病管理指南（J Am Anim Hosp Assoc 2026;62:65–93），重查四種語言的糖尿病頁。2018 年狗與貓合併的糖尿病指南不再被這頁引用。狀態仍是已查文獻。不含劑量。
- [第 9 號拉取請求](https://github.com/ammyhanss/cat-care-handbook/pull/9) 在四種語言的下泌尿道疾病頁加上天氣、季節與冬天照護的已引用說明。季節與天氣的觀察結果不一致，放在「目前證據有限」。狀態仍是已查文獻。不含劑量。

## 怎麼回報錯誤

請開一個 issue，不要只在別處留言。內容錯誤用[內容錯誤範本](https://github.com/ammyhanss/cat-care-handbook/issues/new?template=content-error.yml)。範本檔在儲存庫的 `.github/ISSUE_TEMPLATE/content-error.yml`。請寫出頁面、頁上的 `[^來源id|位置]`、哪一句不對，以及更正要用的文獻和位置。第 3 級來源不能單獨支持一項陳述。

來源需要更新時，用[來源更新範本](https://github.com/ammyhanss/cat-care-handbook/issues/new?template=source-update.yml)。新的疾病用[新疾病範本](https://github.com/ammyhanss/cat-care-handbook/issues/new?template=new-disease.yml)。

不要把默沙東獸醫手冊、WikiVet、iCatCare 或其他 NC、ND 文章的原文貼進 issue。引用自己的句子，並指出文獻的章節、頁、表或圖。
