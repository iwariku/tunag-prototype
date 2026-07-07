# CLAUDE.md

## 1. Project Overview

本プロジェクトは、メンバーのリアルタイムな状態（ステータス）を可視化するポートフォリオアプリ（MVP1）である。

チーム内において、「休憩中の人に不要な連絡（電話など）をしてしまい、お互いの作業が中断する」という課題を解決することを最優先とする。

単なる状態管理ではなく、**「コミュニケーションコストの削減」**と、それによる **「本来の業務に集中できる時間の最大化」** を実現するプロダクトとして設計する。

---

## 2. Core Concept

### コミュニケーションコストの削減

- 誰が休憩中かをひと目で把握できるようにし、不要な声掛けや電話を未然に防ぐ。

### 生産性の向上

- 作業中断を減らすことで、業務に集中できる時間を増やす。

---

## 3. Tech Stack

- **Framework:** Next.js App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS

---

## 4. Architecture

`app` と `features` のみで構成するシンプルなフォルダ構造を採用する。

```text
src
├── app
└── features
```

### app

- 画面表示・アプリケーション初期化を担当する。
- `app/page.tsx` で画面を表示し、状態（`useState`）を保持・管理する。

### features

- ユーザーに関する機能・アクション・表示用情報をカプセル化する。

```text
features
└── user
    ├── types.ts
    ├── mock
    │   └── mock.ts
    ├── actions
    │   └── updateUserStatus.ts
    ├── constants
    │   ├── statusDisplay.ts
    │   └── industryDisplay.ts
    └── components
        ├── UserCard.tsx
        ├── StatusEditModal.tsx
        ├── SelectStatusButton.tsx
        └── IndustryTabs.tsx
```

#### types.ts

- ドメイン型（`User` / `UserStatus` / `Industry`）を定義する。データソース中立に配置し、コンポーネントが「mock」パスに依存しない構造とする。

#### mock/mock.ts

- デモユーザーの初期データを管理する。`types.ts` から型を import する。

#### actions/updateUserStatus.ts

- ユーザーのステータス更新ロジックを純粋関数として実装する。
- 将来サーバーアクションへの置換を想定したシグネチャとする。

#### constants/statusDisplay.ts

- ステータス毎の表示情報（ラベル・カード色・バッジ色）を集約する。
- `Record<UserStatus, StatusDisplay>` 型で全ステータスの網羅性を型レベルで保証する。

#### constants/industryDisplay.ts

- 業種毎の表示情報（タブラベル）を集約する。
- 業種毎に選択可能なステータス（`SELECTABLE_STATUSES_MAP`）を定義する。
- `Record<Industry, ...>` 型で全業種の網羅性を型レベルで保証する。

#### components/

- `UserCard.tsx`: スタッフ情報を表示するカード（クリックでステータス変更モーダルを開く）
- `StatusEditModal.tsx`: ステータス変更モーダル（仮選択 → 更新ボタンで確定。ユーザーの業種に応じた選択肢のみ表示する）
- `SelectStatusButton.tsx`: モーダル内のステータス選択ボタン
- `IndustryTabs.tsx`: 業種切り替えタブ（飲食・物流・美容）

---

## 5. Main Screens

### Dashboard (`app/page.tsx`)

スタッフ一覧画面（メイン画面）

#### 表示項目

- 名前
- 状態（ステータス）
- 最終更新時間

#### 業種タブ

- 画面右上（タイトルと同じ行の右側）に業種タブ（飲食・物流・美容）を横並びで表示する。
- タブをクリックすると、その業種のユーザーカード一覧に切り替わる。
- デフォルトの選択業種は「飲食」とする。

#### インタラクション

- ユーザーカードをクリックすることで、そのスタッフのステータスを更新できる。

---

## 6. Status Types

汎用的な3つの状態に加え、物流業種向けの「運転中」を採用する。「在席（出勤中）」をデフォルトとし、ユーザーは例外状態（休憩中・休み・運転中）のみを切り替える設計とする。

```ts
export type UserStatus = 'available' | 'break' | 'holiday' | 'driving';
```

### 表示文言

| Status    | Label  | カード色 |
| --------- | ------ | -------- |
| available | 出勤   | 緑       |
| break     | 休憩中 | オレンジ |
| holiday   | 休み   | 青       |
| driving   | 運転中 | 赤       |

### 業種（Industry）

ユーザーは3つの業種のいずれかに属する。

```ts
export type Industry = 'restaurant' | 'logistics' | 'beauty';
```

| Industry   | Label |
| ---------- | ----- |
| restaurant | 飲食  |
| logistics  | 物流  |
| beauty     | 美容  |

### 業種毎の選択可能ステータス

- 飲食・美容: 出勤 / 休憩中 / 休み
- 物流: 出勤 / 休憩中 / 休み / 運転中

「運転中」は物流のユーザーのみ選択できる（飲食・美容のステータス変更モーダルには表示しない）。

---

## 7. Frontend Constraints

- バックエンド実装・API実装は禁止。
- データ更新はフロントエンドのローカル状態（`useState` など）のみで行う。
- データは `features/user/mock/mock.ts` のモックデータを使用する。

---

## 8. React Rules

- `useEffect` の使用は禁止。
- モックデータを初期値とした `useState` のみで状態管理を完結させる。

---

## 9. コミュニケーション規約

- 日本語で応答する（コード・変数名は英語とする）。
- 簡潔に回答し、自明な説明は省略する。
- 複雑なタスクでは実装前に計画を提示し、承認後に着手する。

---

## 10. コードスタイル規約

- 関数型アプローチを優先し、副作用を最小化する。
- 厳密な型付けを行う（`any` は使用せず `unknown` を使用する）。
- エラーは握りつぶさず、意味のあるメッセージ付きで処理する。
- コンポーネントや関数は `export const` を使用し、アロー関数で記述する。
- Props 型は明示する。

---

## 11. Git規約

- 確認なしに自動コミット・自動 Push を行わない。

---

## 12. 禁止事項

- README やドキュメントを勝手に生成・変更しない。
- テストコードを確認なしに削除・コメントアウトしない。
- 既存の動作するコードを理由なくリファクタリングしない。

---

## 13. Goal

本アプリは、「誰が休憩中か」を極めてシンプルに可視化することで、チーム内の不要な作業中断を減らし、業務効率化とストレスのないコミュニケーションを実現することを目的とする。
