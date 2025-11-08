import React from 'react'
import { Todo } from '../../public/model';
import { AiFillEdit, AiFillDelete } from "react-icons/ai";
import { MdDone } from "react-icons/md";
import "./style.css"

type Props = {
  todo: Todo;
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Array<Todo>>>;
};

const SingleTodo: React.FC<Props> = ({ todo, todos, setTodos }) => {
  return (
    <form className="todos_single">
      <span className="todos_single_text">{todo.todo}</span>

      <div>
        <span className="icon">
          {React.createElement(AiFillEdit as unknown as React.ComponentType)}
        </span>

        <span className="icon">
          {React.createElement(AiFillDelete as unknown as React.ComponentType)}
        </span>

        <span className="icon">
          {React.createElement(MdDone as unknown as React.ComponentType)}
        </span>
      </div>
    </form>
  );
};

export default SingleTodo;
