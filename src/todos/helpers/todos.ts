import { todo } from "@/generated/prisma/client";

interface deleteResponse {
  message: string;
  status: number;
}

export const updateTodo = async (
  id: string,
  completed: boolean
): Promise<todo> => {
  const body = { completed };

  const todo = await fetch(`/api/todos/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  }).then((res) => res.json());

  return todo;
};

export const createTodo = async (description: string): Promise<todo> => {
  const body = { description };

  const todo = await fetch("/api/todos/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  }).then((res) => res.json());

  return todo;
};

export const deleteCompletedTodo = async (): Promise<deleteResponse> => {
  return await fetch(`/api/todos/`, {
    method: "DELETE",
  }).then(async (res) => {
    if (res.ok) {
      const data = await res.json();
      return { message: data.message, status: res.status };
    } else {
      const errorData = await res.json();
      return { message: errorData.error, status: res.status };
    }
  });
};
