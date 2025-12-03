import React, { useState } from "react";
import PropTypes from "prop-types";
import TodoList from "./components/todo-list";

function TodoFeature() {
  //Local storage
  const key = "todo_list";

  const saveData = (data) => {
    window.localStorage.removeItem(key);
    window.localStorage.setItem(key, JSON.stringify(data));
    setTodoList(data);
  };

  const getData = () => {
    return  JSON.parse(window.localStorage.getItem(key)) || [];
  };
//---------------------------------

  const [todoList, setTodoList] = useState(() => {
    return getData();
  });
  const [value, setValue] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [selectedTodo, setSelectedTodo] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("submit");
    if (!value) {
      setHasError(true);
      return;
    }

    if (!isEditing) {
      //Add
      handleAddTodo();
    } else {
      //Edit
      const updatedTodoList = todoList.map((todo) =>
        todo.id === selectedTodo.id ? { ...todo, name: value } : todo
      );

      saveData(updatedTodoList);
      setIsEditing(false);
      setValue("");
    }
    setSelectedTodo(null);
    setHasError(false);
  };

  const handleAddTodo = () => {
    const newTodo = {
      id: Date.now(),
      name: value,
    };
    const newTodoList = [...todoList, newTodo];
    saveData(newTodoList);
    setValue("");
  };

  const handleDeleteTodoList = () => {
    saveData([]);
    setValue("");
    setSelectedTodo(null);
    setIsEditing(false);
  };

  const handleDeleteTodo = (todoItem) => {
    console.log(11);

    const newTodoList = todoList.filter((todo) => todo.id !== todoItem.id);
    saveData(newTodoList);
    setValue("");
    setSelectedTodo(null);
    setIsEditing(false);
  };

  const onClickEditTodo = (todoItem) => {
    console.log(todoItem);
    setValue(todoItem.name);
    setIsEditing(true);
    setSelectedTodo(todoItem);
  };

  return (
    <div className="container bg-light p-3">
      <h2 className="title text-center">To Do List</h2>
      <form onSubmit={handleSubmit}>
        <div className="d-flex">
          <input
            className="col"
            type="text"
            placeholder="Name..."
            name="todoText"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          <button
            className={`btn ${isEditing ? "btn-primary" : "btn-success"}`}
            style={{ width: "100px" }}
          >
            {isEditing ? "Save Item" : "Add Item"}
          </button>
        </div>
        <div>
          <p className="opacity-0" id="error" style={{ color: "red" }}>
            {hasError ? "Value is not empty" : ""}
          </p>
        </div>
      </form>

      <TodoList
        todoList={todoList}
        handleDeleteTodo={handleDeleteTodo}
        handleEditTodo={onClickEditTodo}
        selectedTodo={selectedTodo}
      />

      <div className="text-center">
        <button
          className="btn btn-outline-success"
          id="clearAll"
          onClick={handleDeleteTodoList}
        >
          Clear Items
        </button>
      </div>
    </div>
  );
}

export default TodoFeature;
