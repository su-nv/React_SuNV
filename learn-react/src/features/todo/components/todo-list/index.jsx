import "./style.css";

import React from "react";
import PropTypes from "prop-types";
import TodoItem from "../todo-item";

TodoList.propTypes = {
  todoList: PropTypes.array,
  handleDeleteTodo: PropTypes.func,
  handleEditTodo: PropTypes.func,
};

TodoList.defaultProps = {
  todoList: [],
  handleDeleteTodo: null,
  handleEditTodo: null,
};

function TodoList({ todoList, handleDeleteTodo, handleEditTodo,  selectedTodo }) {
  return (
    <ul
      className="p-0 mt-3"
      style={{ borderTop: "1px solid rgb(203, 201, 201)" }}
    >
      {todoList.map((todo) => (
        <TodoItem
          key={todo.id}
          todoItem={todo}
          handleDeleteTodo={handleDeleteTodo}
          handleEditTodo={handleEditTodo}
           selectedTodo={selectedTodo}
        />
      ))}
    </ul>
  );
}

export default TodoList;
