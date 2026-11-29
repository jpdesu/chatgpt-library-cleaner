# ChatGPT Library Cleaner

A simple Chrome/Brave extension for bulk deleting items from the ChatGPT Library with a configurable delay.

## Usage

1. Open the ChatGPT Library page.
2. A **Library Cleaner** panel appears in the upper-right corner.
3. Click **Start** to begin bulk deletion.
4. The extension selects items, deletes them, waits for the configured delay, and continues automatically.
5. Click **Stop** at any time to stop the process.

The default wait time is 10 seconds. You can change it by editing `WAIT_SECONDS` near the top of `library-cleaner.js`.

## Features

- Bulk selects and deletes Library items
- Waits between deletion cycles
- Stops when an unexpected state is detected
- Simple Start / Stop controls
- Works on the current and previous ChatGPT Library URLs

## Installation

1. Download this repository as a ZIP.
2. Extract the ZIP.
3. Open `chrome://extensions/` or `brave://extensions/`.
4. Enable **Developer mode**.
5. Click **Load unpacked**.
6. Select the extracted folder.
7. Open the ChatGPT Library page.

## Built with AI

This extension was created with AI-assisted vibe coding.

ChatGPT changes frequently, so this extension may need adjustments over time. If that happens, you can use this project as a simple base and ask an AI to help adapt the code to the current ChatGPT interface.

At the moment, the extension is designed for English and Japanese ChatGPT interfaces. If you use another language, you may be able to adapt the text detection with the help of AI.

## Disclaimer

This project is provided as-is, without warranty or support. Use it at your own risk.

It is released under the MIT License, so you are free to use, modify, and adapt it within the terms of that license.

## License

MIT License. See `LICENSE` for details.

---

# 日本語

ChatGPT Libraryの項目を、設定した待機時間を挟みながら一括削除するChrome・Brave用のシンプルな拡張機能です。

## 使い方

1. ChatGPT Libraryを開きます。
2. 画面右上に **Library Cleaner** パネルが表示されます。
3. **Start** を押すと一括削除を開始します。
4. 項目を一括選択して削除し、設定された待機時間の後、自動で次の削除を続けます。
5. **Stop** を押すと、いつでも処理を停止できます。

初期の待機時間は10秒です。変更する場合は、`library-cleaner.js` 上部の `WAIT_SECONDS` を変更します。

## 機能

- Libraryの項目を一括選択して削除
- 削除サイクルの間に待機時間を設定
- 想定外の状態を検出した場合は停止
- シンプルなStart / Stopボタン
- 現在と旧形式のChatGPT Library URLに対応

## インストール

1. このリポジトリをZIPでダウンロードします。
2. ZIPを展開します。
3. `chrome://extensions/` または `brave://extensions/` を開きます。
4. **デベロッパーモード**を有効にします。
5. **パッケージ化されていない拡張機能を読み込む**をクリックします。
6. 展開したフォルダを選択します。
7. ChatGPT Libraryを開きます。

## AIで作成

この拡張機能は、AIを活用したバイブコーディングによって作成されています。

ChatGPTは仕様変更が頻繁に行われるため、今後コードの調整が必要になる場合があります。その場合は、このプロジェクトをベースにしてAIへコードを渡し、現在のChatGPT画面に合わせて改変して使う方法もあります。

現状は英語UIと日本語UI向けです。他の言語を使用している場合は、AIと相談しながら文字検出部分を自分の環境に合わせて調整できる可能性があります。

## 免責事項

本プロジェクトは無保証・サポートなしの現状渡しです。利用は自己責任でお願いします。

MIT Licenseで公開しているため、ライセンスの範囲内で自由に利用・改変できます。

## ライセンス

MIT Licenseです。詳細は `LICENSE` を参照してください。
