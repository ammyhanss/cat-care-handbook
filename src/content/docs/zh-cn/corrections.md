---
title: 更正与变更
description: 已合并的变更摘要，以及如何报告错误。本页不是诊疗说明。
en: Corrections and changes
last_updated: "2026-12-22"
last_verified: "2026-12-22"
---

<!-- nonclaim --> 本页记录网站怎么改过，以及读者怎么指出错误。它不新增疾病上的医学陈述。

## 已合并的变更

- [第 1 号拉取请求](https://github.com/ammyhanss/cat-care-handbook/pull/1) 建立多语网站：繁体中文在根路径，加上 English、简体中文、日本語，以及 GitHub Pages 的 `/cat-care-handbook`。慢性龈口炎和猫传染性腹膜炎是当时已查文献的页。其余六种病先以草稿放上。
- [第 2 号拉取请求](https://github.com/ammyhanss/cat-care-handbook/pull/2) 让每项医学陈述用 `[^来源id|位置]` 对到文献，并重写慢性龈口炎和猫传染性腹膜炎。审阅状态维持已查文献。
- [第 3 号拉取请求](https://github.com/ammyhanss/cat-care-handbook/pull/3) 把慢性肾病、下泌尿道疾病、甲状腺功能亢进、糖尿病、上呼吸道感染和牙吸收，从草稿写成四种语言的已查文献页。不含剂量。
- [第 4 号拉取请求](https://github.com/ammyhanss/cat-care-handbook/pull/4) 加上新手养猫指南，使用和疾病页相同的引用规则。
- [第 5 号拉取请求](https://github.com/ammyhanss/cat-care-handbook/pull/5) 加上本储存库自己绘制的示意 SVG。图不是指南或期刊图的描摹。
- [第 6 号拉取请求](https://github.com/ammyhanss/cat-care-handbook/pull/6) 依 2026 年的慢性肾病与牙科指南，复查慢性肾病和牙吸收四种语言的页。2016 年的 ISFM 慢性肾病指南不再被引用。状态仍是已查文献。
- [第 8 号拉取请求](https://github.com/ammyhanss/cat-care-handbook/pull/8) 按 2026 年 AAHA 猫糖尿病管理指南（J Am Anim Hosp Assoc 2026;62:65–93），复查四种语言的糖尿病页。2018 年狗与猫合并的糖尿病指南不再被这页引用。状态仍是已查文献。不含剂量。
- [第 9 号拉取请求](https://github.com/ammyhanss/cat-care-handbook/pull/9) 在四种语言的下泌尿道疾病页加上天气、季节与冬天照护的已引用说明。季节与天气的观察结果不一致，放在“目前证据有限”。状态仍是已查文献。不含剂量。

## 怎么报告错误

请开一个 issue。内容错误用[内容错误模板](https://github.com/ammyhanss/cat-care-handbook/issues/new?template=content-error.yml)。模板文件在储存库的 `.github/ISSUE_TEMPLATE/content-error.yml`。请写出页面、页上的 `[^来源id|位置]`、哪一句不对，以及更正要用的文献和位置。第 3 级来源不能单独支持一项陈述。

来源需要更新时，用[来源更新模板](https://github.com/ammyhanss/cat-care-handbook/issues/new?template=source-update.yml)。新的疾病用[新疾病模板](https://github.com/ammyhanss/cat-care-handbook/issues/new?template=new-disease.yml)。

不要把默沙东兽医手册、WikiVet、iCatCare 或其他 NC、ND 文章的原文贴进 issue。引用自己的句子，并指出文献的章节、页、表或图。
