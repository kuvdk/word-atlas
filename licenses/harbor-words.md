# 高中英语 3500 词条：来源与核验

这是本游戏的学习选集，**不是教育部、人教社或高考命题机构发布的“官方 3500 词表”**。收录基础常用词及少量专有名词，也收录环境保护、科学探究、公民生活、数字素养等高中阅读主题词。英式与美式拼写可能作为不同拼写单列；不能把“3500 个去重拼写”理解成“3500 个互不相关的概念”。每个中文提示仅选一两个常用义，不是完整词典。

## 来源与处理

- 源词典：[ECDICT](https://github.com/skywind3000/ECDICT/tree/39cfb9672c0906b63569e0453c2e6abfb9ab182a)，锁定提交 `39cfb9672c0906b63569e0453c2e6abfb9ab182a`；[原始 CSV](https://raw.githubusercontent.com/skywind3000/ECDICT/39cfb9672c0906b63569e0453c2e6abfb9ab182a/ecdict.csv) SHA-256 为 `d1ecbdf9ee2b920afb6f430ca6b6bb9f559588cf0dff86e04bd255f9390843cc`。
- 许可：MIT，Copyright (c) 2025 Linwei。本包随附[原文](ECDICT-MIT.txt)。项目对提取的释义有删节和改写，不表示源项目对游戏或教学安排的背书。
- 原始 CSV 内有 **3,677** 条标为 `gk` 的词头（这是源词典标签）。排除部分缩略语、拼写格式不适合训练的项、少数专有名词及老旧词项；优先保留编订条目及在语料库中有使用记录的常用词，筛选规则与排序可见构建脚本。
- 最终按来源分组：**3,424 条**来自筛选流程（其中 **737 条**明确重写常用中文提示），**76 条**来自编辑表（其中 **22 条**词头亦在原始 `gk` 表里，选入时去重；另 **54 条**不在原始标签内）。总计 **3,500 条**。
- 剩余源词典释义作规则清理：舍弃专业标签、英文互参和数字等，移除括注和词性缩写，最多选取两个短义。对高频多义词和粗筛后失真的词另行订正，如 `natural`“自然的；天生的”、`register`“登记；注册”、`carry`“携带；搬运”。专有名词按需要修正大小写，如 `August`、`Pacific`。
- 训练方式：中文识义、回忆拼写与查阅可使用整库；英文句子、语法或剧情题另行编写，不代表每个词都配有独立例句或录音。

## 重建

从项目根目录运行，需 Python 3.9+，无第三方 Python 包依赖：

```text
python tools/build-lexicon.py
```

默认下载锁定源到临时目录并验证 SHA-256，也可以指定已有原始数据：`python tools/build-lexicon.py --csv PATH_TO_ECDICT_CSV`。需同时保留 `tools/lexicon-glosses.txt` 和 `tools/lexicon-extension.txt`。生成文件不依赖网络：

```text
dist/harbor/lexicon.js
106795 bytes
SHA-256: 654ca3858b3b3c66d5bb6f18758059d24c6ad6757faca58b4016fb5b665795b9
```

实际重建输出：

```text
gk source=3677; eligible=3603; selected source=3424; curated extension=76; editorial glosses=737; entries=3500; unique_casefold=3500
lexicon.js SHA256=654ca3858b3b3c66d5bb6f18758059d24c6ad6757faca58b4016fb5b665795b9
```

构建脚本同时校验词头顺序 SHA-256（按英文词头逐行拼接）：bc1d7bbeabcd8580d437be51f5fdf799b670756d1df9e6e7496df524c33f1948。仅修订中文提示不会移动既有存档中的词条编号。

## 抽样及全表检查

用 Node 实际加载生成的脚本、读取 `window.HARBOR_LEXICON` 检查得到 `entries=3500, casefold_unique=3500, invalid=0`。无空词头、无缺失中文，提示中不含英文字母或数字，不能从提示原样抄到英语拼写。相近近义词仍可能有相似解释，不能据此认定只有一种英语翻译。教学活动应结合上下文使用。

| 词 | 实际卡面提示 | 检查意图 |
|---|---|---|
| August | 八月 | 专有名词首字母 |
| estimate | 估计 | 阅读常用动词 |
| perspective | 观点；视角 | 议论文词汇 |
| discrimination | 歧视；辨别 | 易混多义 |
| algorithm | 算法 | 信息技术 |
| consensus | 共识 | 讨论与合作 |
| weekday | 工作日 | 排除源词典的非目标义 |
| medical | 医学的；医疗的 | 关键形容词义 |
| feedback | 反馈 | 学习主题 |
| tough | 坚韧的；艰难的 | 常用形容词义 |


