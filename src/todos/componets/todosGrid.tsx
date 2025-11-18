"use client";

import { todo } from "@/generated/prisma/client";
import { TodoItems } from "./todoItems";
import * as todosApi from "../helpers/todos";
import { useRouter } from "next/navigation";

interface TodosGridProps {
  todos?: todo[];
}

export const TodosGrid = ({ todos = [] }: TodosGridProps) => {
  const router = useRouter();

  const toggleTodo = async (id: string, completed: boolean) => {
    const updatedTodo = await todosApi.updateTodo(id, completed);

    router.refresh();
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
      {todos.length > 0 ? (
        todos.map((todo) => (
          <TodoItems key={todo.id} todo={todo} toggleTodo={toggleTodo} />
        ))
      ) : (
        <p>No hay tareas disponibles.</p>
      )}
    </div>
  );
};
