# よりみち部（開発中）

学生団体同士が活動を知り合い、地域を越えて交流するためのサイトです。現在掲載しているのは学生団体たまこまちです。団体・宿の情報は公式紹介ページ（https://kokotamaya.com/about/）を参照しています。開催日未確認のイベントや募集、活動レポートは掲載していません。本サイトは学校公式サイトではありません。

## 設計方針

- 一般公開情報は静的生成・キャッシュを基本にし、Firestoreの読み取りを抑えます。予約・決済は扱いません。
- Firestoreの各文書は共通の`id`, `status`, `createdAt`, `updatedAt`を持ちます。団体との関連は各文書の`organizationId`、宿との関連は団体の`accommodationIds`で参照します。
- 一般閲覧では`published`のみ取得し、管理操作はFirebase Authenticationに加えてサーバー側で管理者ロールを検証します。Security Rulesも同じ方針で書き込みを制限します。
- Firebase未接続時も確認済みの初期データで公開ページを開発できる構成です。活動だよりはFirebaseに接続し、団体・施設の紹介は静的データを使用しています。
- 検索インデックスは開発中無効です。正式公開の際に`app/layout.tsx`のrobots設定を変更します。

## ディレクトリ構成

```text
app/                 App Routerページ、共通CSS、後続のAPI/管理画面
components/          共通ヘッダー、フッター、後続のUI部品
lib/                 型、初期掲載データ、後続のFirebase/検証処理
public/              静的アセット
```

## Firestoreデータモデル

全コレクションは`id: string`, `status: 'draft' | 'published' | 'archived'`, `createdAt`, `updatedAt`を共通で持ちます。日時はFirestore Timestampに統一する予定です。

| Collection | 主なフィールド | 関連 |
| --- | --- | --- |
| `organizations` | name, region, prefecture, summary, philosophy, activities[], heroImage, website, socialLinks, contact | `accommodationIds[]` |
| `accommodations` | name, location, address, access, priceGuide, longStayPrice, checkIn, checkOut, highSchoolPolicy, guardianConsent, facilities, images[], updatedInfoAt | `organizationId` |
| `events` | title, startsAt, endsAt, location, category, participationFee, audience, deadline, notes, applicationUrl, image | `organizationId` |
| `recruitments` | title, activity, location, period, requirements, deadline, applicationMethod | `organizationId` |
| `articles` | title, excerpt, body, publishedAt, image, slug | `organizationId` |
| `announcements` | title, body, publishedAt | — |
| `users` | uid, role, organizationIds[] | Firebase Auth UID; server-verified role |

外部URLは`https:`のみを許可する入力検証を行い、リッチHTMLは保存・描画しない方針です。施設の未確認情報は「要確認」とします。トップページの観光ポスター風イラストは画像生成で制作し、`public/images/`に配置しています。人物交流・学生宿・地域への旅の各場面を個別の画像にし、JPEGに圧縮しています。所在地が未確認の間は画像上に拠点位置を描きません。実データ移行時は画像管理先の費用条件を確認します。

## 実装計画

1. 要件・データモデル・ディレクトリ構成を整理（本README）
2. 共通デザインシステムを構築
3. 活動内容を確認した学生団体を掲載したトップページを実装（現在）
4. 団体・宿の詳細ページと団体一覧を実装。未確認のイベント・募集は空表示
5. レスポンシブ・アクセシビリティを仕上げる
6. Firebaseクライアント/サーバー接続と環境変数設定
7. Firebase Auth、管理画面、入力検証、プレビューを実装
8. Security Rules、公開/非公開制御、権限確認を実装
9. ビルド・型/Lintとセキュリティ確認
10. Vercelでテストデプロイ（将来移行しやすいようNext.js標準機能を中心に構成）

## セットアップ

必要環境: Node.js 20以降、npm。

```bash
cp .env.example .env.local
npm install
npm run dev
```

現在のトップページはFirebase設定なしで動作します。Firebaseを接続する段階で、Firebase ConsoleでWebアプリを作成し、`.env.local`に`NEXT_PUBLIC_FIREBASE_*`の値を設定します。Admin SDK用の秘密鍵はサーバー限定環境変数`FIREBASE_PRIVATE_KEY`等に登録し、`NEXT_PUBLIC_`を付けないでください。活動だよりを利用する場合のFirestore設定は下記を参照してください。管理者はFirebase Authenticationで登録し、許可された管理者UID/ロールをサーバー側で検証する設計です。

## デプロイ

VercelにGitHubリポジトリを接続し、Framework PresetをNext.jsにします。環境変数はVercel側にも設定してデプロイします。別ホストへ移行する場合はNode.js対応環境で`npm run build && npm run start`を実行できます。

## 現在の実装範囲

- 観光ポスター風トップページ、生成イラスト4点、共通ヘッダー/フッター、レスポンシブ対応
- たまこまちの団体一覧・詳細、ここたまやの宿泊施設一覧・詳細
- 公式紹介ページで確認できた活動内容と所在地を掲載。料金・宿泊条件は「要確認」
- 開催日時の確認できるイベント、公式募集、活動レポートは未掲載
- 開発中のnoindex設定
- 活動だよりはFirebase Authentication・Firestore・Security Rulesを使用します。団体・宿などの総合管理画面とsitemap/robotsは未実装です。

## 活動だより

公開ページは `/updates`。閲覧はログイン不要です。投稿者は「投稿者ログイン」からメールアドレスとパスワードを入力します。本文は500文字、写真は1枚まで。JPEG・PNG・WebPは端末で縮小してJPEGに変換します。

WebアプリのFirebase設定から `NEXT_PUBLIC_FIREBASE_PROJECT_ID` と `NEXT_PUBLIC_FIREBASE_API_KEY` を取得し、ローカルは `.env.local`、公開環境はビルド時の環境変数に指定してください。接続先は `yorimitibu-feed-2512`。Firestoreでは `updates` の公開投稿を新しい順に10件ずつ取得します。権限はFirestore Security Rulesが書き込み時にも検証します。

新しい管理者を追加するには、Firebase Authenticationでメール・パスワードのユーザーを登録し、そのUIDをドキュメントIDにして `users/{UID}` に文字列 `role: admin` を設定します。権限を持つ人は全掲載団体の投稿を公開・削除できます。パスワード設定メールはログイン欄からリクエストできます。ルールとインデックスを更新するコマンドは `firebase deploy --only firestore --project yorimitibu-feed-2512` です。

## 学生団体と運営による発信

活動だより、イベント、活動レポートは、それぞれのページの「投稿者ログイン」から投稿できます。運営の管理者は全発信元を選択できます。学生団体の担当者はFirebase Authenticationに登録し、対応する `users/{UID}` に文字列 `role: editor` と配列 `organizationIds: ["tamakomachi"]` を設定してください。担当者は割り当てられた団体名義で投稿・削除できます。運営名義は `portal` です。新しい団体を追加する際は団体データとFirestore Rulesの発信元IDリストを更新してください。

イベントは `events`、レポートは `articles` に保存します。イベントの入力時刻と表示時刻は日本時間です。開催予定と過去の区分は開催開始日時を基準にしています。
