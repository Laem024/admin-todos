import { todo } from "@/generated/prisma/client";
import prisma from "@/lib/prisma";
import { NewTodo, TodosGrid } from "@/todos";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Listado de ToDos",
  description: "Gestiona tus tareas con la API RESTful",
};

let todos : todo[] = [];

export default async function RestTodosPage() {

  try {
  todos = await prisma.todo.findMany({ orderBy: { description: "asc" } });
  } catch (error) {
    console.error("Error fetching todos:", error);
  }

  return (
    <div className="p-4">
      <div className="w-full px-5 mx-5 mb-5">
        <NewTodo />
      </div>
      <TodosGrid todos={todos} />
    </div>
  );
}
