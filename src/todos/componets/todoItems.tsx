"use client";

import { todo } from "@/generated/prisma/client";

import styles from "./TodoItems.module.css";
import { IoCheckboxOutline, IoSquareOutline } from "react-icons/io5";

interface TodoItemsProps {
  todo: todo;
  toggleTodo: (id: string, completed: boolean) => Promise<todo | void>;
}

export function TodoItems({ todo, toggleTodo }: TodoItemsProps) {
  return (
    <div className={todo.completed ? styles.todoDone : styles.todoPending}>
      <div className="flex flex-col sm:flex-row justify-start items-center gap-4">
        <div
          onClick={() => toggleTodo(todo.id, !todo.completed)}
          className="flex p-2 rounded-md cursor-pointer hover:opacity-60 bg-blue-100"
        >
          {todo.completed ? (
            <IoCheckboxOutline size={30} />
          ) : (
            <IoSquareOutline size={30} />
          )}
        </div>
        <div className="text-center sm:text-left">{todo.description}</div>
      </div>
    </div>
  );
}
