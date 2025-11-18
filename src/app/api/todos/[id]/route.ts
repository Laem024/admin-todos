import { todo } from "@/generated/prisma/client";
import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";
import * as yup from "yup";

interface Segments {
  params: Promise<{ id: string }>;
}

const getTodo = async (id: string): Promise<todo | undefined> => {
  return (
    (await prisma.todo.findFirst({
      where: { id: id },
    })) || undefined
  );
};

export async function GET(request: Request, { params }: Segments) {
  const id = (await params).id;

  const todo = await getTodo(id);
  
  if (!todo) {
    return NextResponse.json(
      { error: `Tarea con id: ${id}, no encontrada` },
      { status: 404 }
    );
  }
  return NextResponse.json(todo);
}

const putSchema = yup.object({
  description: yup.string().optional(),
  completed: yup.boolean().optional(),
});

export async function PUT(request: Request, { params }: Segments) {
  const id = (await params).id;

  const todo = await getTodo(id);

  if (!todo) {
    return NextResponse.json(
      { error: `Tarea con id: ${id}, no encontrada` },
      { status: 404 }
    );
  }

  try {
    const { completed, description } = await putSchema.validate(
      await request.json()
    );

    const updateTodo = await prisma.todo.update({
      where: { id: id },
      data: { completed, description },
    });

    return NextResponse.json(updateTodo);
  } catch (error) {
    return NextResponse.json(
      { error: "Error al actualizar la tarea" },
      { status: 400 }
    );
  }
}

