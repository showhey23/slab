# CCAF 学習コンテンツ 出典レジストリ

このファイルは `ccaf/` 配下の教材が依拠する情報源の管理台帳である。
**教材中のすべての事実記述は、ここに登録された出典 ID を持たなければならない。**

最終更新：2026-12-30

---

## 1. 情報源の格付け

教材では出典を 3 階層で区別し、HTML 上でもバッジで可視化する。

| 階層 | 記号 | 定義 | 教材での扱い |
|---|---|---|---|
| **一次（試験）** | `P-EXAM` | Anthropic が発行する試験ガイド PDF、および Pearson VUE / Anthropic Partner Academy の試験運営ページ | **試験の正解はこれが決める。**他の情報源と矛盾する場合も試験ガイドを優先する |
| **一次（製品）** | `P-DOC` | Anthropic 公式の製品ドキュメント・ヘルプセンター・ポリシー・公式ブログ（一次発信） | 背景理解と現行仕様の確認に使う。試験ガイドと食い違う場合は**両論併記**する |
| **二次** | `S` | 個人ブログ、合格体験記、サードパーティのまとめ記事・問題集 | **事実の根拠には使わない。**受験体験の傾向としてのみ、二次であることを明示して引用する |

### 二次情報の取り扱い規則

1. 二次情報を単独の根拠として教材に書かない。必ず「二次情報」と明記する。
2. 二次情報が一次情報と矛盾する場合、**一次情報を採用し、矛盾していること自体を教材に記載する**（§4 参照）。
3. 二次情報から得た「体験談・傾向」は、事実（Fact）と筆者の意見（Opinion）を分けて記載する。
4. 二次情報の練習問題を転載しない。設問は本教材のオリジナルとする。

---

## 2. 一次情報（試験）— P-EXAM

| ID | 出典 | 版・日付 | 取得日 | 主に何を確定したか |
|---|---|---|---|---|
| `P-EXAM-01` | Claude Certified Associate – Foundations Exam Guide<br>[PDF](https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161305/Claude_Certified_Associate_-_Foundations_Exam_Guide_Updated_Dec_7.pdf) | **Version 1.1 / 2026-12-07 発効** | 2026-12-11 | Associate の6ドメイン・19目標・出題形式・採点・規則・公式サンプル問題3問 |
| `P-EXAM-02` | Claude Certified Architect – Foundations Exam Guide<br>[PDF](https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf) | **Version 1.2 / 2026年12月** | 2026-12-11 | Architect の5ドメイン・26タスクステートメント・6シナリオ・公式サンプル問題・In/Out of Scope |
| `P-EXAM-07` | 【旧版】Associate Exam Guide | Version 1.0 / July 2026 | 2026-08-26 | 教材に残した旧版のサンプル問題3問と、その解説の根拠 |
| `P-EXAM-08` | 【旧版】Architect Exam Guide | Version 0.2 / June 30 2026 | 2026-08-26 | 差分の照合用 |
| `P-EXAM-09` | Claude Certified Developer – Foundations Exam Guide<br>[PDF](https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161303/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf) | Version 1.1 | 2026-12-11 | 入口ページの案内（問題数・配点） |
| `P-EXAM-10` | Claude Certified Developer – Professional Exam Guide<br>[PDF](https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161300/Claude_Certified_Developer-Professional_Exam_Guide.pdf) | Version 1.0（2026-11 新設） | 2026-12-11 | 同上 |
| `P-EXAM-11` | Claude Certified Architect – Professional Exam Guide<br>[PDF](https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161304/Claude_Certified_Architect_-_Professional_Exam_Guide_Updated_Dec_7.pdf) | Version 1.1 | 2026-12-11 | 同上 |
| `P-EXAM-12` | Who can take a Claude certification exam — Anthropic Partner Academy<br>[https://anthropic-partners.skilljar.com/page/certification-eligibility](https://anthropic-partners.skilljar.com/page/certification-eligibility) | — | 2026-12-11 | 受験資格 |
| `P-EXAM-13` | 本人確認書類について — ピアソンVUE（日本語ページ）<br>[https://www.pearsonvue.com/jp/ja/test-takers/tutorial/identification-1.html](https://www.pearsonvue.com/jp/ja/test-takers/tutorial/identification-1.html) | 2026-09-15 更新 | 2026-12-30 | 国内受験の身分証、ローマ字登録と日本語書類の読み合わせ、年末年始の休業 |
| `P-EXAM-14` | Associate 試験ガイド（日本語版）<br>[PDF](https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161301/Claude_Certified_Associate_-_Foundations_Exam_Guide_Updated_Dec_7_Japanese.pdf) | バージョン1.1 | 2026-12-30 | 日本語の用語 |
| `P-EXAM-15` | Architect 試験ガイド（日本語版）<br>[PDF](https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161299/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2_Japanese.pdf) | 1.2（2026年12月） | 2026-12-30 | 日本語の用語 |
| `P-EXAM-04` | Claude Certification Program by Anthropic — Pearson VUE<br>[https://www.pearsonvue.com/us/en/anthropic.html](https://www.pearsonvue.com/us/en/anthropic.html) | — | 2026-12-11 | 4試験の**正式な試験コード**、再受験待機期間、テストセンターの変更期限 |
| `P-EXAM-05` | Earn your Claude certification — Anthropic Partner Academy<br>[https://anthropic-partners.skilljar.com/page/partner-certifications](https://anthropic-partners.skilljar.com/page/partner-certifications) | — | 2026-12-11 | 4試験の対象ロール・価格・Associate はパートナー階層要件に算入されない旨 |
| `P-EXAM-06` | FAQ – Certifications — Anthropic Partner Academy<br>[https://anthropic-partners.skilljar.com/page/faq-certifications](https://anthropic-partners.skilljar.com/page/faq-certifications) | — | 2026-12-11 | **受験資格（パートナー限定）**、年齢要件、更新プロセス、階層別割引、提供言語 |

**2026-12-30 の確認**：公式ページの PDF が 2026-12-25 に差し替わった。5試験の英語版を旧ファイルと単語単位で照合し、**差は配慮申請の URL 1か所だけ**だった（出題範囲・配点・版の表記は同じ）。リンクは新しい URL に替えた。`P-EXAM-04`・`05`・`06` も同日に読み直し、価格・合格点・再受験・期限に変更はない。

### P-EXAM から確定した事実

**5試験の構成**（`P-EXAM-05`、各試験ガイド）

| 試験 | コード | 価格 | 問題数 | 試験ガイド |
|---|---|---|---|---|
| Claude Certified Associate – Foundations | `CCAO-F` | $99 | 70（採点60） | v1.1。パートナー階層要件に**算入されない** |
| Claude Certified Developer – Foundations | `CCDV-F` | $125 | 70 | v1.1 |
| Claude Certified Developer – Professional | `CCDV-P` | $175 | 70 | v1.0（2026-11 新設） |
| Claude Certified Architect – Foundations | `CCAR-F` | $125 | 60 | v1.2 |
| Claude Certified Architect – Professional | `CCAR-P` | $175 | 70 | v1.1 |

**全試験共通**（`P-EXAM-05`／`P-EXAM-06`、2026-12-11 確認）
- 120分 / スケールドスコア 100–1,000 / 合格 720 / 有効期限 12か月 / 前提資格なし
- 結果は合否＋スケールドスコア＋**ドメイン別正答率**
- 期限内の更新は無料・非監督のアセスメント。内容が大きく変わったときは本試験の再受験を求められうる
- 再受験の待機：14日 / 30日 / 90日、ローリング12か月で4回
- 言語は**英語・日本語**（予約時に選ぶ。氏名はローマ字で登録）
- 変更・取り消し：OnVUE は1時間前、テストセンターは48時間前まで
- 2026-11-12 から、Partner Academy の SSO で Pearson に入り、Pearson で支払う
- 割引：Registered・Certified は定価、Select・Preferred・Global Premier は50%引き、Global Premier の全額引きは 2026-12-31 で終わり、以後は50%引き
- 公式の模擬試験は提供されていない

**日本で受けるとき**（2026-12-30 確認）
- 氏名はローマ字。自分で変えられるのは**年1回**（`P-EXAM-06`。旧記述「1回だけ」を訂正）
- 英語で予約した後に日本語へ変えるには、取り消して予約し直す。翻訳ツールは使えない（`P-EXAM-06`）
- 国内の身分証は、顔写真付きの政府発行のもの1点（有効期限内の原本、デジタル不可）。ローマ字登録と日本語書類は読み合わせで確認（`P-EXAM-13`。ピアソン共通の案内で、試験ごとに違いうる）
- 2026-12-29〜2027-01-03 は、国内テストセンターと日本語対応監督員の OnVUE が休業（`P-EXAM-13`）。**この期間を過ぎたら教材の行を直す**
- 未確認：日本語で受ける場合に第二言語の時間延長を使えるか。本番の訳語が日本語版ガイドと同じか

**受験資格**（`P-EXAM-06`／`P-EXAM-12`）：Claude Partner Network の加盟組織に所属し、会社のメールアドレスで登録する。18歳以上

---

## 3. 一次情報（製品）— P-DOC

> **注意：** `docs.claude.com` は `platform.claude.com/docs` へ 302 リダイレクトされる（2026-08-26 確認）。教材内のリンクは新ドメインを使う。

### 3.1 モデル・料金・API

| ID | 出典 | 取得日 | 確定した事実 |
|---|---|---|---|
| `P-DOC-01` | Models overview<br>[https://platform.claude.com/docs/en/models/overview](https://platform.claude.com/docs/en/models/overview) | 2026-12-11 | 現行ラインナップ、コンテキスト長、レイテンシ序列、モデルID |
| `P-DOC-02` | Pricing<br>[https://platform.claude.com/docs/en/about-claude/pricing](https://platform.claude.com/docs/en/about-claude/pricing) | 2026-12-11 | 単価、バッチ50%割引、プロンプトキャッシュ倍率 |
| `P-DOC-03` | Batch processing<br>[https://platform.claude.com/docs/en/build-with-claude/batch-processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing) | 2026-12-11 | バッチAPIの制限・期限・`custom_id`・結果順序 |
| `P-DOC-04` | Tool use with Claude<br>[https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview) | 2026-12-11 | `tool_use` / `tool_result` の往復、`tool_choice`、クライアント/サーバーツールの区別 |
| `P-DOC-05` | Prompting best practices<br>[https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) | 2026-12-11 | プロンプト技法の公式リファレンス（明確・文脈・例示・XML構造・ロール・思考・エージェント系） |
| `P-DOC-06` | Prompt engineering overview<br>[https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview) | 2026-12-11 | プロンプトエンジニアリング着手前の前提（成功基準の定義・評価の用意） |

**モデルラインナップ**（`P-DOC-01`、2026-12-30 時点。Opus 5.6・Sonnet 5.6 は 2026-12-21 公開）

| モデル | Claude API ID | コンテキスト | 最大出力 | 入力 $/MTok | 出力 $/MTok | 相対レイテンシ |
|---|---|---|---|---|---|---|
| Claude Fable 5.2 | `claude-fable-5-2` | 1M | 128K | $8 | $40 | Moderate |
| Claude Opus 5.6 | `claude-opus-5-6` | 1M | 128K | $4 | $20 | Moderate |
| Claude Sonnet 5.6 | `claude-sonnet-5-6` | 1M | 128K | $2 | $10 | Fast |
| Claude Haiku 5.5 | `claude-haiku-5-5` | 1M | 128K | $0.10〜 | $0.50〜 | Fastest |

既定の effort（API）：Fable 5.2 は `high`、Opus 5.6・Sonnet 5.6・Haiku 5.5 は `medium`。Fable 5.2・Opus 5.6・Sonnet 5.6 は thinking が常に有効。

教材には価格とコンテキスト長を載せない（試験ガイド v1.1 が、数値の暗記を問わないと明記したため）。

| ID | 追加した出典（2026-12-11 取得） | 確定した事実 |
|---|---|---|
| `P-DOC-07` | [Context windows — Claude Platform Docs](https://platform.claude.com/docs/en/build-with-claude/context-windows) | ツール定義もコンテキストウィンドウを使う。長くなるほど精度が落ちる |
| `P-DOC-18` | [Customize Code Review — Claude Code Docs](https://code.claude.com/docs/en/code-review-customize) | REVIEW.md はコードレビューだけの指示。CLAUDE.md は全作業の前提 |
| `P-DOC-37` | [Use skills in Claude — Claude Help Center](https://support.claude.com/en/articles/12512180-use-skills-in-claude) | Skills は全プランで使え、コード実行が要る。共有は Team / Enterprise |
| `P-DOC-38` | [Use incognito chats — Claude Help Center](https://support.claude.com/en/articles/12260368-use-incognito-chats) | シークレットチャットは履歴・メモリに残らない。既定30日保持。Project では使えない |
| `P-DOC-39` | [Change the model, effort, and thinking settings — Claude Help Center](https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings) | effort の5段階、thinking が常に有効なモデル |
| `P-DOC-41` | [Define tools — Claude Platform Docs](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools) | `tool_choice` の `any`・強制は Fable 5.2・Opus 5.6・5.5・Sonnet 5.6・5.5 などで 400 エラー（2026-12-30 確認）。Haiku 5.5 は対応 |
| `P-DOC-42` | [Handling stop reasons — Claude Platform Docs](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons) | `schema_enforcement_failed`：出力がスキーマと一致しなかったとき。応答を捨て、ツールは実行しない（2026-12-30 取得） |
| `P-DOC-43` | [Troubleshooting structured outputs — Claude Platform Docs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs/troubleshooting) | まれにスキーマと一致しない。5.5 より後のモデルは上の stop reason で知らせることがある。拒否・打ち切りでも崩れる（2026-12-30 取得） |

`P-DOC-15` は Hooks guide（https://code.claude.com/docs/en/hooks-guide）も参照した。

公式のコスト最適化指針（`P-DOC-02`、2026-12-30 確認）：まず **Opus 5.6** から始め、effort を下げる・Sonnet 5.6・Haiku 5.5 を試して、**仕事1件あたりの費用**で比べる。旧記述（単純な仕事は Haiku、多くは Sonnet、最も複雑なものは Opus）は現行のページに無い。
プロンプトキャッシュの読み取りは、Fable 5.2 が基準の 0.025 倍、Opus 5.6・5.5 と Sonnet 5.6・5.5 が 0.05 倍、その他は 0.1 倍。Haiku 5.5 は 100,000 トークンを超えるプロンプトで単価が上がる。

**バッチAPI**（`P-DOC-03`）
- 入力・出力とも**標準価格の50%**
- 1バッチあたり 100,000 リクエストまたは 256 MB のいずれか先に到達する方が上限
- 多くは1時間以内に完了するが、**24時間で期限切れ**。結果は作成から**29日間**取得可能
- 結果は**任意の順序**で返る → `custom_id`（1–64文字、`^[a-zA-Z0-9_-]{1,64}$`）で突合すること
- バッチで**使えない**パラメータ（2026-12-11 更新）：`stream: true`、`speed`（Fast mode）、`fallbacks`、`max_tokens: 0`、Async tools（`tool_result` の `status`、`wait_20261101`）

### 3.2 Claude Code

| ID | 出典 | 取得日 | 確定した事実 |
|---|---|---|---|
| `P-DOC-10` | How Claude remembers your project（memory）<br>[https://code.claude.com/docs/en/memory](https://code.claude.com/docs/en/memory) | 2026-12-11 | CLAUDE.md 階層・`@import`・`.claude/rules/` の `paths` フロントマター・`/memory` |
| `P-DOC-11` | Extend Claude with skills<br>[https://code.claude.com/docs/en/skills](https://code.claude.com/docs/en/skills) | 2026-12-11 | SKILL.md フロントマター全項目、`context: fork`、スキルの配置場所と優先順位 |
| `P-DOC-12` | CLI reference<br>[https://code.claude.com/docs/en/cli-reference](https://code.claude.com/docs/en/cli-reference) | 2026-12-11 | `-p/--print`、`--output-format`、`--json-schema`、`--resume`、`--fork-session` 等 |
| `P-DOC-13` | Connect Claude Code to tools via MCP<br>[https://code.claude.com/docs/en/mcp](https://code.claude.com/docs/en/mcp) | 2026-12-11 | MCP スコープ3種と保存先、環境変数展開、ツール名前空間 |
| `P-DOC-14` | Create custom subagents<br>[https://code.claude.com/docs/en/sub-agents](https://code.claude.com/docs/en/sub-agents) | 2026-12-11 | サブエージェント定義の配置と優先順位、継承するもの/しないもの、Explore サブエージェント |
| `P-DOC-15` | Hooks reference<br>[https://code.claude.com/docs/en/hooks](https://code.claude.com/docs/en/hooks) | 2026-12-11 | 全フックイベント名、ブロック・改変が可能なイベントと方法 |
| `P-DOC-16` | Configure permissions<br>[https://code.claude.com/docs/en/permissions](https://code.claude.com/docs/en/permissions) | 2026-12-11 | パーミッションモード一覧、plan モードの挙動 |
| `P-DOC-17` | Explore the context window<br>[https://code.claude.com/docs/en/context-window](https://code.claude.com/docs/en/context-window) | 2026-12-11 | セッション開始時に何がコンテキストへ載るか、`/compact` |

**CLAUDE.md 階層**（`P-DOC-10`、広い順＝読み込み順）

| スコープ | 場所 | 共有範囲 |
|---|---|---|
| Managed policy | `/Library/Application Support/ClaudeCode/CLAUDE.md`（macOS）/ `/etc/claude-code/CLAUDE.md`（Linux・WSL）/ `C:\Program Files\ClaudeCode\CLAUDE.md`（Windows） | 組織全体・**個別設定で除外不可** |
| User | `~/.claude/CLAUDE.md` | 自分のみ（全プロジェクト） |
| Project | `./CLAUDE.md` または `./.claude/CLAUDE.md` | チーム（バージョン管理経由） |
| Local | `./CLAUDE.local.md` | 自分のみ（当該プロジェクト）・`.gitignore` 推奨 |

- `@path/to/file` インポートは**最大4ホップ**まで再帰可能
- 目安サイズは**1ファイル200行未満**。4 MiB を超えるファイルはスキップされる
- `.claude/rules/*.md` は YAML フロントマターの `paths:` グロブで**条件付き読み込み**が可能。`paths` なしのルールは無条件に読み込まれる
- ユーザーレベルルール `~/.claude/rules/` はプロジェクトルールより先に読み込まれる（＝プロジェクト側が優先）

**MCP スコープ**（`P-DOC-13`）

| スコープ | 適用範囲 | バージョン管理で共有 | 保存先 |
|---|---|---|---|
| Local（既定） | 現在のプロジェクトのみ | いいえ | `~/.claude.json` |
| Project | 現在のプロジェクトのみ | **はい** | プロジェクトルートの `.mcp.json` |
| User | 全プロジェクト | いいえ | `~/.claude.json` |

- 優先順位：Local → Project → User → プラグイン → claude.ai コネクタ（`claude -p`・Agent SDK・VS Code ではコネクタがプラグインより上）。組織の管理設定で配るサーバーは最優先
- **tool search が既定で有効**：起動時はツール名とサーバーの説明だけを読み、定義は要るときに読む
- `${VAR}` による環境変数展開に対応。`${VAR:-default}` の既定値構文も使える
- プロジェクトスコープの `.mcp.json` サーバーは**対話セッションでの承認が必要**

**SKILL.md フロントマター（抜粋）**（`P-DOC-11`）
`name` / `description` / `when_to_use` / `argument-hint` / `arguments` / `disable-model-invocation` / `user-invocable` / `allowed-tools` / `disallowed-tools` / `model` / `effort` / `context`（`fork`。既定でバックグラウンド実行）/ `agent` / `background` / `hooks` / `paths` / `shell` / `metadata` / `license` / `compatibility`

### 3.3 Claude Agent SDK

| ID | 出典 | 取得日 | 確定した事実 |
|---|---|---|---|
| `P-DOC-20` | Agent SDK overview<br>[https://code.claude.com/docs/en/agent-sdk/overview](https://code.claude.com/docs/en/agent-sdk/overview) | 2026-12-11 | Agent SDK の位置づけ、CLI / Client SDK / Managed Agents との使い分け |
| `P-DOC-21` | Subagents in the SDK<br>[https://code.claude.com/docs/en/agent-sdk/subagents](https://code.claude.com/docs/en/agent-sdk/subagents) | 2026-12-11 | `AgentDefinition` の全フィールド、`allowedTools` への Agent 追加、継承しないもの |
| `P-DOC-22` | Work with sessions<br>[https://code.claude.com/docs/en/agent-sdk/sessions](https://code.claude.com/docs/en/agent-sdk/sessions) | 2026-12-11 | `resume` / `continue` / `fork_session`(`forkSession`) の違い |

**`AgentDefinition` のフィールド**（`P-DOC-21`）
必須：`description`、`prompt`
任意：`tools`、`disallowedTools`、`model`、`skills`、`memory`、`mcpServers`、`initialPrompt`、`maxTurns`、`autoCompactWindow`（TypeScript のみ）、`background`、`omitClaudeMd`（TypeScript のみ）、`effort`、`permissionMode`

2026-12-11 に追加で確認：サブエージェントは既定で**バックグラウンド**で動く。会話を写す **fork**（`subagent_type: "fork"`）だけは親の会話を引き継ぐ。入れ子は既定で3層まで

**サブエージェントが受け取るもの／受け取らないもの**（`P-DOC-21`）

| 受け取る | 受け取らない |
|---|---|
| 自身のシステムプロンプト（`AgentDefinition.prompt`）と Agent ツールのプロンプト文字列 | 親の会話履歴・ツール結果 |
| プロジェクト CLAUDE.md（`settingSources` 経由） | 親のシステムプロンプト |
| ツール定義（親から継承、または `tools` の部分集合） | プリロードされたスキル内容（`skills` に列挙した場合を除く） |

> "The only content you pass from parent to subagent is the Agent tool's prompt string, so include any file paths, error messages, or decisions the subagent needs directly in that prompt."

### 3.4 Claude（claude.ai）製品機能 — Associate 向け

| ID | 出典 | 取得日 | 確定した事実 |
|---|---|---|---|
| `P-DOC-30` | What are Projects?<br>[https://support.claude.com/en/articles/9517075-what-are-projects](https://support.claude.com/en/articles/9517075-what-are-projects) | 2026-12-11 | Projects の定義、ナレッジベース、カスタム指示、プラン別制限、共有 |
| `P-DOC-31` | What are artifacts and how do I use them?<br>[https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them) | 2026-12-11 | Artifacts の生成条件、対象コンテンツ種別、公開・共有、プラン要件 |
| `P-DOC-32` | Use connectors to extend Claude's capabilities<br>[https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities) | 2026-12-11 | コネクタの権限継承、プラン別可用性、組織管理者による制御 |
| `P-DOC-33` | Use Google Workspace connectors<br>[https://support.claude.com/en/articles/10166901-use-google-workspace-connectors](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) | 2026-12-11 | Gmail / Drive / Calendar 連携、コネクタデータをモデル学習に使わない旨 |
| `P-DOC-34` | Use Claude's chat search and memory<br>[https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context) | 2026-12-11 | メモリはトピック単位で保存、プロジェクトごとに独立したメモリ空間、設定でのオン/オフ |
| `P-DOC-35` | Use research on Claude<br>[https://support.claude.com/en/articles/11088861-use-research-on-claude](https://support.claude.com/en/articles/11088861-use-research-on-claude) | 2026-12-11 | Research の適用範囲と所要時間、有料プラン限定 |
| `P-DOC-36` | When should I use web search, extended thinking, and research?<br>[https://support.claude.com/en/articles/11095361-when-should-i-use-web-search-extended-thinking-and-research](https://support.claude.com/en/articles/11095361-when-should-i-use-web-search-extended-thinking-and-research) | 2026-12-11 | 3機能の使い分け基準（ツール呼び出し回数・所要時間・タスク性質） |

**主要な確定事実**

- **Projects**（`P-DOC-30`）：独立したチャット履歴とナレッジベースを持つワークスペース。カスタム指示を設定可能。**無料プランは最大5プロジェクト**。有料プランは RAG により容量が最大10倍。共有は **Team / Enterprise 限定**（閲覧のみ／編集可）
- **Artifacts**（`P-DOC-31`、2026-12-11 更新）：作ったものは Artifacts の一覧に自動で保存され、別の会話からも探せる（旧記述「サイドバーに残すには Publish が必要」は古い）。チャットでの作成・編集にはコード実行とファイル作成の設定が要る。全プランで利用できる
- **コネクタ**（`P-DOC-32`）：**接続先サービスの権限をユーザーごとに継承する**。「If someone can't access a specific file, channel, or record in the source system, the connector can't reach it from Claude either.」Team/Enterprise のオーナーは組織全体でアクション制限が可能
- **メモリ**（`P-DOC-34`、2026-12-11 更新）：チャット中にトピック単位で保存。Project ごとにメモリがあり、**ほかの Project のメモリは使われない**。ただし Project の外のメモリとは行き来があり、切り離すには「Use account memory」を切る（旧記述「独立したメモリ空間」は不正確）。会話単位で切る・一時停止・リセットができる
- **使い分け**（`P-DOC-36`）：Web search＝1–2ツール呼び出しの事実確認／Extended thinking＝Web データ不要の複雑な推論／Research＝5回以上のツール呼び出しを伴う1–3分の包括的調査（上位モードは最大45分）

### 3.5 ポリシー — Associate ドメイン6 向け

| ID | 出典 | 取得日 | 確定した事実 |
|---|---|---|---|
| `P-DOC-40` | Anthropic Usage Policy<br>[https://www.anthropic.com/legal/aup](https://www.anthropic.com/legal/aup) | 2026-12-11 | 禁止用途カテゴリ、高リスク用途要件、AI 利用開示義務 |

**高リスク領域の要件**（`P-DOC-40`、2026-12-11 に現行の文面で確認）
1. **適任者による確認**：修正する権限を持つ、その分野を評価できる人が、届ける前・決める前に実質的に確認する。法律で免許が要る業務では免許を持つ人
2. **開示**：助言を受ける人・判断の対象になる人に、AI を使ったことを伝える（製品名・モデル名は不要）
3. 物理的な動作を伴う場合は、人による停止と、出力に依存しない安全の上限

対象：法務、医療、金融、与信、保険、住宅、雇用、教育と資格、医療へのアクセス、公的給付、法的地位。**以前の対象にあった「報道」は現行の一覧に無い。**
一般の利用者向けチャットボットは、各チャットの冒頭**または製品の画面**で AI であることを示す。
「結果を人間が生成したものとして提示する」という旧記述は、現行の文面では「人間とやりとりしていると誤認させること」の禁止である。

---

## 4. 一次情報どうしの差分・注意点

教材ではこれらを「**試験ガイドの記述**」と「**現行ドキュメントの記述**」として両論併記する。
**試験の解答は必ず試験ガイド側を採る。**

| # | 論点 | 試験ガイド（P-EXAM） | 現行ドキュメント（P-DOC） | 教材での扱い |
|---|---|---|---|---|
| D-1 | サブエージェント起動ツール名 | `Task` ツール。`allowedTools` に `"Task"` を含める必要がある（`P-EXAM-02` TS 1.3） | **v2.1.63 で `"Task"` から `"Agent"` へ改名**。現行 SDK は `tool_use` に `"Agent"` を出すが、`system:init` のツール一覧では今も `"Task"` と出る（`permission_denials` の記述は現行のページで確認できず、削除した）（`P-DOC-21`） | 試験では **Task** を選ぶ。実務では両方を照合する必要がある旨を注記 |
| D-2 | カスタムスラッシュコマンド | `.claude/commands/`（プロジェクト）と `~/.claude/commands/`（個人）（`P-EXAM-02` TS 3.2） | **カスタムコマンドはスキルに統合済み。**`.claude/commands/deploy.md` と `.claude/skills/deploy/SKILL.md` はどちらも `/deploy` を作る。既存の `.claude/commands/` はそのまま動作する（`P-DOC-11`） | 試験では `.claude/commands/` が正解。統合の事実は補足として記載 |
| D-3 | バッチAPIとツール呼び出し | 「The batch API does not support multi-turn tool calling within a single request（リクエスト中にツールを実行して結果を返せない）」（`P-EXAM-02` TS 4.5） | 「Tool use, including all server tools」「Multi-turn conversations」はバッチ可能（`P-DOC-03`） | **矛盾ではない。**バッチ不可なのは*クライアント側*ツールの往復。サーバーツールは Anthropic 側で実行されるため可。この読み分けを明示 |
| D-4 | バッチの処理時間 | 「up to 24-hour processing window, no guaranteed latency SLA」（`P-EXAM-02`） | 「most batches finishing in less than 1 hour」だが**24時間で期限切れ**（`P-DOC-03`） | 設計判断の根拠は「SLA がないこと」。試験ガイドの記述と整合 |
| D-5 | MCP スコープの数 | プロジェクト（`.mcp.json`）と ユーザー（`~/.claude.json`）の**2つ**を提示（`P-EXAM-02` TS 2.4） | **Local / Project / User の3つ。**Local が既定（`P-DOC-13`） | 試験の設問は2択構造で問われる。3つ目（Local）の存在は補足 |
| D-6 | スケジュール変更期限 | OnVUE は1時間前、テストセンターは48時間前（`P-EXAM-01` §9） | 同じ（`P-EXAM-04`） | **解消。**旧版の「24時間前」は古い |
| D-7 | 結果通知の粒度 | Associate・Architect とも、合否＋スコア＋ドメイン別正答率（`P-EXAM-01`／`P-EXAM-02` v1.2） | — | **解消。**S-02 の報告は現行の試験ガイドと一致する |
| D-8 | モデル階層 | v1.1 は「モデルの階層と effort」とだけ述べ、名前を挙げない（`P-EXAM-01` D3） | Fable 5.2 / Opus 5.6 / Sonnet 5.6 / Haiku 5.5（`P-DOC-01`） | 仕事に合う階層を選ぶ考え方で教える |
| D-9 | `tool_choice` の強制 | `any` と特定ツールの強制で、必ずツールを呼ばせる（`P-EXAM-02` TS 2.3・4.3） | **Fable 5.2・Opus 5.6・Sonnet 5.6 などでは 400 エラー**。`auto`＋strict か structured outputs を使う（`P-DOC-41`） | 試験では試験ガイド。教科書とクイズの解説に注記 |
| D-10 | スキルの `allowed-tools` | ツールを**制限する**（`P-EXAM-02` TS 3.2） | **確認なしで使ってよい**ツールの指定。制限は `disallowed-tools`（`P-DOC-11`） | 同上 |
| D-11 | `/memory` | 読み込まれたファイルを確かめる（`P-EXAM-02` TS 3.1） | 一覧と編集。読み込み状況は `/context`（`P-DOC-10`・`P-DOC-17`） | 差分表に記載 |
| D-12 | MCP ツールの定義 | 接続時にすべて見つかり、コンテキストを使う（`P-EXAM-02` TS 2.4・5.1） | Claude Code は tool search で後から読む（`P-DOC-13`） | 差分表と 5.1 に記載 |
| D-13 | スキーマ準拠 | tool_use＋JSON スキーマが最も確実で、構文エラーをなくせる（`P-EXAM-02` TS 4.3） | strict・structured outputs でも**まれに一致しない**（`P-DOC-42`・`P-DOC-43`） | 試験では試験ガイド。実装では `stop_reason` を確かめる |

### Associate 試験ガイド v1.0 → v1.1 の差分（`P-EXAM-07` vs `P-EXAM-01`、2026-12-11 照合）

- 7ドメイン → **6ドメイン**（D1 15 / D2 20 / D3 15 / D4 18 / D5 15 / D6 17）。旧 D7 は D1「診断と反復」と D5「設定の劣化」に分かれた
- 60問 → **70問**（採点60＋非採点10）
- 増えた論点：effort、コード実行、Skills、メモリとシークレットチャット、Delegation の基準、引き渡せるワークフロー、設定の劣化、方針の不足と教育の不足の区別
- 価格・コンテキスト長・レート制限などの数値の暗記は問わないと明記
- 公式サンプル問題3問が差し替わった。**現行の3問は転載せず、論点だけを教材に反映した。**教材に残る「公式サンプル問題」は旧版 v1.0 のもの

### Architect 試験ガイド v0.2 → v1.2 の差分（`P-EXAM-08` vs `P-EXAM-02`、2026-12-11 照合）

- ドメイン・配点・6シナリオ・60問は変更なし
- TS 3.1：permission rules と hooks（強制される設定）、指示との選び分け
- TS 3.6：`--max-turns`、`--max-budget-usd`、`--system-prompt`、`--append-system-prompt`、`REVIEW.md`
- TS 5.1：スライディングウィンドウ、ツール定義のコンテキスト消費
- 出題形式の「1つの正答＋3つの誤答」の明記が消え、結果にドメイン別正答率が加わった

### Architect 試験ガイド v0.1 → v0.2 の差分（`P-EXAM-08` vs 旧 v0.1）

機械照合の結果、**出題範囲に変更なし**。
- 5ドメイン・26タスクステートメント（1.1–1.7 / 2.1–2.5 / 3.1–3.6 / 4.1–4.6 / 5.1–5.6）が完全一致
- v0.2 の箇条書き 301 件すべてが v0.1 に存在
- v0.2 で新規追加されたのは **「Exam Details at a Glance」表（受験ロジスティクス）**のみ。v0.1 は "Anthropic, PBC · Confidential" 表記の内部ドラフトで、この表を持たなかった

---

## 5. 二次情報 — S

**以下はいずれも Anthropic の公式見解ではない。**教材では「二次情報」バッジを付し、事実の根拠には用いない。

| ID | 出典 | 取得日 | 引用する範囲 |
|---|---|---|---|
| `S-01` | re:cinq Blog「Claude Certified Architect (Foundations) Exam: A Study Guide and How I Passed」<br>[https://re-cinq.com/blog/claude-certified-architect-foundations-exam](https://re-cinq.com/blog/claude-certified-architect-foundations-exam) | 2026-12-11 | 受験体験（設問の言い回し、CI/CD の出題感） |
| `S-02` | Very Good Ventures「Passing the Claude Certified Architect Exam: A 738 Story」<br>[https://verygood.ventures/blog/passing-the-claude-certified-architect-exam/](https://verygood.ventures/blog/passing-the-claude-certified-architect-exam/) | 2026-12-11 | 受験体験（スコア内訳、ブロック構造） |
| `S-03` | Matthew Purcell「The Claude certification exams: an honest review」<br>[https://www.linkedin.com/pulse/claude-certification-exams-honest-review-matthew-purcell-byo2e](https://www.linkedin.com/pulse/claude-certification-exams-honest-review-matthew-purcell-byo2e) | 2026-12-11 | **Associate 受験体験**（所要時間、設問のペルソナ設定、難易度の感触）。⚠ 著者は自作の模擬試験を販売しており**利益相反がある** |
| `S-04` | alphajinsei「Claude certification 全冠 #ClaudeCode」<br>[https://qiita.com/alphajinsei/items/b8e54e2c6a860df8808f](https://qiita.com/alphajinsei/items/b8e54e2c6a860df8808f) | 2026-12-11 | **Associate を含む4試験の受験体験**（スコア、難易度序列、他試験との出題範囲の違い） |
| `S-05` | サーバーワークスエンジニアブログ「Claude認定資格が4種類に拡大 — Associate/Developer/Architect Foundations/Architect Professional を試験ガイドから比較する」（2026-07-09）<br>[https://blog.serverworks.co.jp/anthropic-claude-certification-overview-2026-07-09](https://blog.serverworks.co.jp/anthropic-claude-certification-overview-2026-07-09) | 2026-12-11 | 4試験の比較。**一次情報の再掲部分（配点・価格・階層加算）の照合に使用** |
| `S-06` | 佐藤賢治「Anthropic公式資格「CCAO-F」の勉強を始めた話 ― Claudeと一緒に合格ロードマップを作った」（note・2026-07-13）<br>[https://note.com/horizon_it00/n/n1f377d65406d](https://note.com/horizon_it00/n/n1f377d65406d) | 2026-12-11 | **未合格者による学習計画の記録**（合格体験記ではない点に注意）。日本語話者にとっての英語の壁 |
| `S-07` | Claudeの資格をMuseで勉強して取りました — 狩野慎一郎 (note)<br>[https://note.com/kano_shinichiro/n/ndbaba06e0d82](https://note.com/kano_shinichiro/n/ndbaba06e0d82) | 2026-12-30 | 5試験を日本語で受験（835／882／768／736／793点）。所要時間、訳の印象、会場 |
| `S-08` | Claude認定アーキテクト（CCAR-F）の勉強方法 — sal-blog<br>[https://sal-blog.com/claude-certified-architect-foundations/](https://sal-blog.com/claude-certified-architect-foundations/) | 2026-12-30 | CCAR-F 862点（2026-11-02、日本語・テストセンター）。氏名の変更、画面、学習法。⚠ Udemy で模擬試験を販売 |
| `S-09` | ClaudeはClaudeで学べ〜CCAR-F合格体験記 — dora_e_m (note)<br>[https://note.com/dora_e_m/n/n2638806e904c](https://note.com/dora_e_m/n/n2638806e904c) | 2026-12-30 | CCAR-F 888点（日本語・テストセンター）。訳の印象、会場の検索 |
| `S-10` | CCAR-Fをオンライン受験してきました — rgbkids (Qiita・2026-12-07)<br>[https://qiita.com/rgbkids/items/1d81307286b387450b0e](https://qiita.com/rgbkids/items/1d81307286b387450b0e) | 2026-12-30 | CCAR-F 合格（オンライン、受験言語の記載なし）。チェックインと監督 |
| `S-11` | CCAR-P 日本語受験してきました — takeshi_Qiita (Qiita)<br>[https://qiita.com/takeshi_Qiita/items/a84c8eab09c878071daa](https://qiita.com/takeshi_Qiita/items/a84c8eab09c878071daa) | 2026-12-30 | CCAR-P 837点（日本語、改訂前）。訳の印象 |
| `S-12` | Claude認定資格を全冠（5冠）したので所感と勉強法をご紹介 — NRI atlax blogs (2026-11-30)<br>[https://atlaxblogs.nri.co.jp/entry/20261130](https://atlaxblogs.nri.co.jp/entry/20261130) | 2026-12-30 | 5試験に合格（2026-11）。難易度の順、学習法 |
| `S-13` | I passed Claude Certified Architect Foundations — Szymon Paluch<br>[https://szymonpaluch.com/blog/posts/claude-certified-architect-exam](https://szymonpaluch.com/blog/posts/claude-certified-architect-exam) | 2026-12-30 | CCAR-F 合格（2026-07-15、英語・オンライン）。⚠ 対策教材を販売 |
| `S-14` | CCAO-F exam experiences — CertSafari<br>[https://www.certsafari.com/exam-experiences/anthropic/claude-certified-associate-foundations](https://www.certsafari.com/exam-experiences/anthropic/claude-certified-associate-foundations) | 2026-12-30 | CCAO-F の匿名投稿のうち、2026-12-07 以降の受験分。⚠ 匿名で、運営は対策問題サイト |

### S-07〜S-14 の扱い（2026-12-30 追加）

- 教材では、公式情報と分けた点線の枠「NOTES｜受験者の体験談（未検証）」だけに載せる。**事実の根拠には使わない**
- 証言が割れる点（訳の質、難易度の順、複数選択の有無）は、割れていること自体を書く
- 問題の内容にふれる記述は、守秘義務に配慮して載せない
- 本文を読めず、使わなかった記事：Medium の3件（tuethu.lt、sridharcloud、ihor.sasovets）、Devoteam、TheScrumMaster

### S-01 からの引用（二次）

- *事実主張*：Git および CI/CD パイプラインのコマンドが、練習問題から想像するより高頻度で出題された
- *事実主張*：スコア返却は「公式には5日以上」だが、筆者の場合はより早く返ってきた
- *意見*：「模擬試験と本番の最大の差は難易度ではなく**言い回し**だった」。修飾語が長文中に埋め込まれるため、選択肢を選ぶ前に修飾語を特定すること
- **2026-12-11 の確認**：記事が Pearson 移行後の内容に更新され、「公式の模擬試験は廃止」「結果は終了時に画面で分かる」と書かれている。上の返却日数と次の目安は、移行前の体験
- *意見*：練習試験で 900/1000 を安定して超えるまで本番を予約しないほうがよい
- *意見*：読むだけでなく、実際に動かして壊す演習のほうが定着する

### S-02 からの引用（二次）

- *事実主張*：筆者のスコアは 738（合格 720）。60問中44問正解（73%）
- *事実主張*：**4ブロック × 15問**の構成で、各ブロックが6本のシナリオプールから抽選された1本に紐づく
- *事実主張*：ドメイン別内訳が返却された（Agentic Architecture 78% / Context Management 73% / Tool Design 70% / Claude Code Configuration 69%）
- *事実主張*：結果は通常7〜10日で届く
- *意見*：「練習ツールが問題を使い回すなら、上がっていくスコアは理解ではなく**その問題プールの記憶**を測っている」

### S-03 からの引用（二次・Associate）

> ⚠ **利益相反の明示：** 著者は Claude 認定向けの模擬試験を自ら販売している。「準備を省くな」という趣旨の主張は、自社商品の販売動機と切り離せない。教材では**この点を明示したうえで**引用する。

- *事実主張*：Associate に合格。スコア **967/1000**、所要**約60分**（制限120分）
- *事実主張*：設問の多くが**非技術のペルソナ**を設定して提示される（"a knowledge worker"、"a marketing associate" など）
- *意見*：「難しくはない — 967 を取って1時間で終えた — が、居眠りしながら通せる試験でもない」
- *意見*：4試験のなかで Anthropic 公式の無償コースが**もっとも効く**のが Associate である
- *意見*：技術者であっても、非技術の試験だからという理由で準備をまったく省くべきではない

### S-04 からの引用（二次・Associate）

- *事実主張*：CCAO-F のスコアは **901**（2026-08-11 受験）。4試験の最高点は CCDV-F の 911 で、旧記述「CCAO-F が最高点」は誤り
- *事実主張*：CCAO-F だけは模擬試験を使わずに受験した（ほかの3試験は市販の問題集を使用）
- *事実主張*：「他の資格は claude code、messages api 等が主題でしたが、**この資格だけ claude.ai が出題範囲に入っている**」
- *意見*：体感難易度は `CCDV-F < CCAR-F, CCAO-F < CCAR-P`（CCAO-F は易しい側）
- *意見*：「**判断に迷う問題が多かったです**」。設問がコンサルタント／セラー寄りの語彙で書かれている

### S-05 からの引用（二次・Associate）

- *意見*：Associate の重心は「プロンプトを書く技術そのものより、**Claude の出力をどう評価し、業務にどう組み込むか**にある」
- **一次情報との照合結果**：配点・60問は**旧版 v1.0 のもの**で、現行の v1.1 とは一致しない。価格 $99、120分、合格 720、階層の要件に加算されない点は現行とも一致（2026-12-11 照合）

### S-06 からの引用（二次・Associate）

> **注意：** 著者自身が「私はまだ合格していません。この記事は合格体験記ではなく、**試験開始直後の新資格にどう立ち向かうか**を記録した勉強開始の記録です」と明記している。合格実績の裏付けはない。

- *意見*：日本語話者にとって**英語が最大の障壁**であり、「消去法の徹底」で対応しうる
- *意見*：公式模試が存在しない時期のため、Claude に模擬問題を生成させて弱点ドメインを特定する進め方をとった

### 二次情報のうち、一次情報と矛盾するもの（教材で採用しない）

| 二次情報の主張 | 出典 | 一次情報 | 判定 |
|---|---|---|---|
| 「Certification expires **six months** after passing（認定は6ヶ月で失効）」 | `S-02` | **12ヶ月**（`P-EXAM-01` §14 / `P-EXAM-02` / `P-EXAM-06`） | **誤り。**教材では 12ヶ月を採用し、この誤情報が流通していること自体を注意喚起する |
| 「不合格なら**6か月間**再受験できない」 | `S-02` | 1回目の不合格のあと**14日**（`P-EXAM-02`／`P-EXAM-06`） | **誤り。**2026-12-11 の再確認で追加 |
| 「partial grading for some questions（一部の設問で部分点がある）」 | サードパーティ対策サイト `claudecertifiedarchitects.com`（2026-08-26 に発信元を特定。**S 番号は付与しない**＝教材で引用しない情報源） | Architect：v1.2 は業務の場面に基づく選択式とだけ書く（`P-EXAM-02`）／Associate：「each item states how many responses to select」（`P-EXAM-01`） | **裏付けなし。**Associate の複数回答形式を部分点と誤認した可能性。教材には採らない |
| Architect でドメイン別正答率が返却される | `S-02` | v1.2 の試験ガイドも、ドメイン別正答率を返すと書く（`P-EXAM-02`） | **現行の一次情報と一致** |

---

## 6. 使用しなかった情報源

以下は検索で発見したが、**教材の根拠には使用しない**。

- Udemy の対策コース・模擬試験パック（商用サードパーティ、内容の検証不能）
- `claudecertificationguide.com`、`claudecertifiedarchitects.com`、`certificationpractice.com`、`spectrumailab.com`、`flashgenius.net`、`cloud-authority.com`、各種 Medium 記事等のまとめサイト
  - 理由：一次情報の再掲であり独自の検証価値がない、または出典が明示されていない
  - 例外的に、受験体験として固有の情報を持つ `S-01`・`S-02` のみを二次情報として採用した

---

## 7. 再検証のルール

- Anthropic の製品仕様は変化が速い。**`P-DOC` 系は3ヶ月ごとに再確認**する
- 試験ガイドが改版されたら、**§4 の差分照合を再実行**する
- **2026-12-11 に、`P-DOC` と `S` の全件を再確認した**（旧版の試験ガイド `P-EXAM-07`・`08` を除く）。`P-DOC-02`・`05`・`11`・`13`・`14`・`15` は長いため、`S` は引用した箇所を中心に、教材で使う部分だけを読んだ
- **2026-12-30 に再確認したもの**：`P-EXAM-01`・`02`・`04`〜`06`・`09`〜`11`、`P-DOC-01`・`02`・`39`・`41`、教材の差分表の各行（`P-DOC-03`・`11`・`13`・`17`・`21` は該当箇所だけ）、`P-DOC-30`（新版 Projects の箇所だけ）。そのほかは 2026-12-11 のまま
- 教材 HTML には出典 ID と取得日を埋め込み、再検証時にどのページを直すべきかを追跡可能にする
