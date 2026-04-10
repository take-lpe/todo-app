import { useTodos } from "./useTodos";
import { Reorder } from "framer-motion";
import  type { Todo } from "./type";

export const App = () => {
  const {
    todos,
    setTodos,
    inputTodo,
    setInputTodo,
    addTodo,
    deleteTodoBtn,
    toggleTodoCompleted,
  } = useTodos();

  return (
    <div className="max-w-md mx-auto mt-10 p-4">
      <h1 className="text-2xl font-bold mb-6">Todoアプリ</h1>
      <form onSubmit={addTodo} className="flex gap-2 mb-4">
        <input
          type="text"
          value={inputTodo}
          onChange={(e) => setInputTodo(e.target.value)}
          className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded text-sm"
        >
          追加
        </button>
      </form>
      <Reorder.Group axis="y" values={todos} onReorder={setTodos}>
        {todos.map((todo: Todo) => (
          <Reorder.Item
            key={todo.id}
            value={todo}
            className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg mb-2"
          >
            <p
              className={`flex-1 text-sm ${todo.completed ? "line-through text-gray-400" : "text-gray-800"}`}
            >
              {todo.text}
            </p>
            <button
              onClick={() => toggleTodoCompleted(todo.id)}
              className={`text-xs px-3 py-1 rounded ${todo.completed ? "bg-gray-100 hover:bg-gray-200 text-gray-500" : "bg-gray-100 hover:bg-gray-200 text-green-700"}`}
            >
              {todo.completed ? "未完了" : "完了！"}
            </button>
            <button
              onClick={() => deleteTodoBtn(todo.id)}
              className="text-xs bg-red-100 hover:bg-red-200 text-red-700 px-3 py-1 rounded"
            >
              削除
            </button>
          </Reorder.Item>
        ))}
      </Reorder.Group>
    </div>
  );
};
