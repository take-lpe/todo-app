import { useEffect, useState } from "react";

export const useTodos = () => {
  const [todos, setTodos] = useState(() => {
    const saveTodos = JSON.parse(localStorage.getItem("todos"));
    if (saveTodos && saveTodos.length > 0) {
      return saveTodos;
    } else {
      return [{ id: 0, text: "仮タスク1", completed: false }];
    }
  });

  const [inputTodo, setInputTodo] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (e) => {
    e.preventDefault();

    if (!inputTodo) return;

    const newTodo = {
      id: crypto.randomUUID(),
      text: inputTodo,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInputTodo("");
  };

  const deleteTodoBtn = (id) => {
    const result = todos.filter((todo) => todo.id !== id);
    setTodos(result);
  };

  const toggleTodoCompleted = (id) => {
    const result = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    });

    const sortedResult = [...result].sort((a, b) => {
      return a.completed - b.completed;
    });

    setTodos(sortedResult);
  };
  return {
    todos,
    setTodos,
    inputTodo,
    setInputTodo,
    addTodo,
    deleteTodoBtn,
    toggleTodoCompleted,
  };
};
