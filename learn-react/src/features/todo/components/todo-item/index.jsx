import React from 'react';
import PropTypes from 'prop-types';

TodoItem.propTypes = {
    todoItem: PropTypes.object,
    handleClearTodoItem: PropTypes.func,
    handleEditTodo: PropTypes.func
};

TodoItem.defaultsProps = {
    todoItem: {},
    handleClearTodoItem: null,
    handleEditTodo: null
};

function TodoItem({todoItem, handleDeleteTodo, handleEditTodo,  selectedTodo}) {

  const onDelete = (todo) => {
    if(!handleDeleteTodo) return;
    handleDeleteTodo(todo);

  }

  const onEdit = (todo) => {
    if(!handleDeleteTodo) return;
    handleEditTodo(todo);
  }

    return (
        <li className="d-flex align-items-center justify-content-between mt-2 align-baseline p-2"
      style={{
        borderRadius: "8px", 
        borderBottom: "0.5px solid rgb(250, 241, 241)",
        backgroundColor: selectedTodo !== null &&(selectedTodo.id === todoItem.id)  ? "rgb(219 230 246)" : "white",
      }}>
      <p className="title fw-bold my-0">{todoItem.name}</p>
      <div className="d-flex">
        <button className="btn btn-outline-primary me-3 edit" onClick={() => onEdit(todoItem)}>
          <i className="fa-regular fa-pen-to-square"></i>
        </button>
        <button className="btn btn-outline-danger clear" onClick={() => onDelete(todoItem)}>
          <i className="fa-regular fa-circle-xmark"></i>
        </button>
      </div>
    </li>
    );
}

export default TodoItem;