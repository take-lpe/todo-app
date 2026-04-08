1.Todoアプリ
Reactの学習目的で作成したTodoアプリです。

2.使用技術
React
Vite
Tailwind CSS
framer-motion（ドラッグ&ドロップ）

3.機能
タスクの追加・削除・完了切り替え
ドラッグ&ドロップで並び替え
LocalStorageにデータ保存

4.工夫した点
カスタムフック（useTodos）にロジックを切り出し、UIとロジックの分離を意識。
framer-motionのReorder.Groupを使ったドラッグ&ドロップを実装。
useStateの初期化関数でLocalStorageの読み込みを初回のみ実行するようにした。
