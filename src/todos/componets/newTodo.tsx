"use client";

import { FormEvent, useState } from "react";
import { IoTrashOutline } from "react-icons/io5";
import * as todosApi from "../helpers/todos";
import { useRouter } from "next/navigation";

export const NewTodo = () => {
  const router = useRouter();

  const [getDescription, setDescription] = useState("");

  const onSubmitHandler = async (e: FormEvent) => {
    e.preventDefault();

    if (getDescription.trim().length === 0) return;

    await todosApi.createTodo(getDescription.trim());
    setDescription("");
    router.refresh();
  };

  const deleteCompleted = async () => {
    const result = await todosApi.deleteCompletedTodo();

    if (result.status === 200) {
      router.refresh();
    } else {
      alert(result.message);
    }

  };

  return (
    <form onSubmit={onSubmitHandler} className="flex w-full">
      <input
        type="text"
        onChange={(e) => setDescription(e.target.value)}
        value={getDescription}
        className="w-6/12 -ml-10 pl-3 pr-3 py-2 rounded-lg border-2 border-gray-200 outline-none focus:border-sky-500 transition-all"
        placeholder="¿Qué necesita ser hecho?"
      />

      <button
        type="submit"
        className="flex items-center justify-center rounded ml-2 bg-sky-500 p-2 text-white hover:bg-sky-700 transition-all"
      >
        Crear
      </button>

      <span className="flex flex-1"></span>

      <button
        onClick={ () => deleteCompleted() }
        type="button"
        className="flex items-center justify-center rounded ml-2 bg-red-400 p-2 text-white hover:bg-red-700 transition-all"
      >
        <IoTrashOutline />
        <span className="ml-2">Borrar completados</span>
      </button>
    </form>
  );
};
