 import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function Todolist() {
  let [todos, setTodos] = useState([
    { task: "sampletask", id: uuidv4(), isdone: false }
  ]);
  let [newTodo, setNewTodo] = useState("");

  let addNewTask = () => {
    if (newTodo.trim() === "") return;
    setTodos((prevtodo) => [
      ...prevtodo,
      { task: newTodo, id: uuidv4(), isdone: false }
    ]);
    setNewTodo("");
  };

  let updatetodovalue = (event) => {
    setNewTodo(event.target.value);
  };

  let deleteTask = (id) => {
    setTodos((prevtodo) => prevtodo.filter((todo) => todo.id !== id));
  };

  let uppercaseAll = () => {
    setTodos((todos) =>
      todos.map((todo) => ({
        ...todo,
        task: todo.task.toUpperCase()
      }))
    );
  };

  let lowercaseAll = () => {
    setTodos((todos) =>
      todos.map((todo) => ({
        ...todo,
        task: todo.task.toLowerCase()
      }))
    );
  };

  let markDone = (id) => {
    setTodos((prevtodo) =>
      prevtodo.map((todo) =>
        todo.id === id ? { ...todo, isdone: true } : todo
      )
    );
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-gradient-to-br from-purple-200 via-pink-100 to-blue-200 p-4 sm:p-6">
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-purple-700 mb-6 animate-bounce text-center">
        ✨ My Todo List
      </h1>

      <div className="w-full max-w-md md:max-w-lg lg:max-w-2xl bg-white shadow-xl rounded-2xl p-4 sm:p-6 transition-all duration-300">
        
        <div className="flex flex-col sm:flex-row gap-2 mb-4">
          <input
            type="text"
            placeholder="Enter task here"
            value={newTodo}
            onChange={updatetodovalue}
            className="flex-1 border border-purple-400 px-3 py-2 sm:px-4 sm:py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm sm:text-base"
          />
          <button
            onClick={addNewTask}
            className="bg-purple-600 hover:bg-purple-700 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg shadow-md transition-transform duration-200 hover:scale-105 text-sm sm:text-base"
          >
            Add Task
          </button>
        </div>

        <hr className="my-4" />

        
        <h4 className="text-base sm:text-lg font-semibold text-gray-700 mb-2">
          Tasks
        </h4>
        <ul className="space-y-2">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex flex-col sm:flex-row items-start sm:items-center justify-between bg-purple-50 px-3 py-2 sm:px-4 sm:py-2 rounded-lg shadow-sm hover:shadow-md transition-all duration-200"
            >
              <span
                className={`transition-all duration-300 mb-2 sm:mb-0 ${
                  todo.isdone
                    ? "line-through text-gray-400"
                    : "text-gray-800"
                }`}
              >
                {todo.task}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => deleteTask(todo.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 sm:px-3 sm:py-1 rounded-md text-xs sm:text-sm transition-transform duration-200 hover:scale-105"
                >
                  Delete
                </button>
                <button
                  onClick={() => markDone(todo.id)}
                  className="bg-green-500 hover:bg-green-600 text-white px-2 py-1 sm:px-3 sm:py-1 rounded-md text-xs sm:text-sm transition-transform duration-200 hover:scale-105"
                >
                  Done
                </button>
              </div>
            </li>
          ))}
        </ul>

        
        <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mt-6">
          <button
            onClick={uppercaseAll}
            className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg shadow-md transition-transform duration-200 hover:scale-105 text-sm sm:text-base"
          >
            Uppercase All
          </button>
          <button
            onClick={lowercaseAll}
            className="bg-orange-500 hover:bg-orange-600 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg shadow-md transition-transform duration-200 hover:scale-105 text-sm sm:text-base"
          >
            Lowercase All
          </button>
        </div>
      </div>
    </div>
  );
}
