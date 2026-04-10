Reactの学習目的で作成したTodoアプリです。

# 使用技術
React<br>
Vite<br>
Tailwind CSS<br>
TypeScript<br>
framer-motion（ドラッグ&ドロップ）

# 機能
タスクの追加・削除・完了切り替え<br>
ドラッグ&ドロップで並び替え<br>
LocalStorageにデータ保存

# 工夫した点
カスタムフック（useTodos）にロジックを切り出し、UIとロジックの分離を意識。<br>
framer-motionのReorder.Groupを使ったドラッグ&ドロップを実装。<br>
useStateの初期化関数でLocalStorageの読み込みを初回のみ実行するようにした。
