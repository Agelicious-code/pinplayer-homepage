PinPlayer 公式ホームページ — はじめての方向けガイド

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. まずホームページを見る
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1) ZIPファイルをスマートフォンまたはパソコンに保存します。
2) ZIPを「展開」または「解凍」します。
3) 中にある index.html を開くと、ホームページを確認できます。

※スマートフォンではファイルアプリから index.html を開けない場合があります。
その場合はパソコンで開くか、GitHub Pagesに公開してブラウザで確認してください。

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
2. ホームページの主な情報を書き換える
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

「site-data.js」というファイルを、メモ帳などのテキストエディタで開いてください。
このファイルの中の ""（ダブルクォーテーション）の間を書き換えます。

例：
version: "準備中",
↓
version: "1.0.0",

releaseDate: "未設定",
↓
releaseDate: "2027年1月15日",

releaseNotes: "公開時に掲載します",
↓
releaseNotes: "初回リリース。動画再生機能を追加しました。",

downloadUrl: "",
↓
downloadUrl: "https://ダウンロード先のURL",

contactEmail: "",
↓
contactEmail: "問い合わせ用メールアドレス",

まだ決まっていない情報は、そのままで構いません。
書き換えたら保存してください。

※「,（カンマ）」や ""（ダブルクォーテーション）を消さないようにしてください。
※説明文や機能紹介、FAQの質問・回答など、ページ本文を大きく変更したい場合は index.html を編集します。
※色や文字の大きさを変える場合は style.css を編集します。

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
3. ホームページをインターネットに公開する（GitHub Pages）
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

GitHub Pagesを使うと、ホームページのファイルをインターネット上に公開できます。
基本的な静的ホームページなら無料で利用できます。無料プランでは公開用リポジトリをPublicにする必要があります。
公開したファイルは誰でも閲覧できるため、住所・個人情報・パスワードなどは絶対に置かないでください。

【手順 A：GitHubアカウントを作る】
1) https://github.com/ を開きます。
2) Sign up からアカウントを作成します。
3) メールアドレス認証など、画面の案内に従います。

【手順 B：ホームページ用の置き場所を作る】
1) GitHubにログインします。
2) 画面右上の「＋」を押し、「New repository」を選びます。
3) Repository name に「pinplayer-homepage」と入力します。
4) Public を選びます。
5) 「Add a README file」にチェックを入れます。
6) 「Create repository」を押します。

【手順 C：ホームページのファイルをアップロード】
1) 作成した pinplayer-homepage リポジトリを開きます。
2) 「Add file」→「Upload files」を押します。
3) ZIPを解凍してできたフォルダの中身をアップロードします。
   index.html / style.css / script.js / site-data.js / README.txt / assets フォルダ
4) assetsフォルダの中に pinplayer-icon.webp が入っていることを確認します。
5) 「Commit changes」を押して保存します。

重要：ZIPファイルそのものではなく、解凍した中身をアップロードしてください。
index.html がリポジトリの一番上の階層にある状態にします。

【手順 D：公開を有効にする】
1) リポジトリ上部の「Settings」を押します。
2) 左側メニューの「Pages」を押します。
3) Build and deployment の Source を「Deploy from a branch」にします。
4) Branch を「main」、フォルダを「/(root)」にします。
5) 「Save」を押します。
6) 少し待ってから同じPages画面に表示される「Visit site」を押します。

これでホームページが公開されます。公開URLはGitHub Pagesの画面に表示されます。
反映には数分かかる場合があります。

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
4. 公開したホームページを更新する
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1) GitHubにログインし、pinplayer-homepageを開きます。
2) site-data.js を開き、鉛筆マーク（Edit）を押します。
3) バージョンや更新内容などを書き換えます。
4) 「Commit changes」を押して保存します。
5) 数分待ってから公開URLを再読み込みします。

ページの文章やFAQを変えるときは index.html を同じ方法で編集します。
画像を差し替える場合は assets フォルダ内の画像を置き換えます。

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
5. お問い合わせフォームについて
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

現在は「お問い合わせ受付準備中」と表示し、送信ボタンを無効にしています。
メールアドレスだけを書いても、フォームから問い合わせ内容を受け取ることはできません。

実際に受付を始めるときは、フォーム受付サービス（例：Formspreeなど）でフォームを作成し、発行された送信先URLをサイトに設定する必要があります。
この設定は後から一緒に行えます。

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
6. 困ったとき
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

・サイトが表示されない：index.html がリポジトリ直下にあるか、PagesのBranchが main / (root) か確認してください。
・画像が表示されない：assets フォルダと pinplayer-icon.webp の名前・場所を確認してください。
・変更が反映されない：数分待ってからページを再読み込みしてください。
・ファイルを壊してしまった：元のZIPを解凍し直して、ファイルをアップロードし直せます。

公式案内：
GitHub Pagesのサイト作成
https://docs.github.com/ja/pages/getting-started-with-github-pages/creating-a-github-pages-site

GitHub Pagesの公開元設定
https://docs.github.com/ja/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
