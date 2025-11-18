import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";
import * as yup from "yup";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const limit = Number(searchParams.get("limit") ?? "10");
  const offset = Number(searchParams.get("offset") ?? "0");

  if (isNaN(limit)) {
    return NextResponse.json(
      { error: "limit debe ser un número" },
      { status: 400 }
    );
  }
  if (isNaN(offset)) {
    return NextResponse.json(
      { error: "offset debe ser un número" },
      { status: 400 }
    );
  }

  const todos = await prisma.todo.findMany({
    take: limit,
    skip: offset,
  });

  return NextResponse.json(todos);
}

const postSchema = yup.object({
  description: yup.string().required(),
  completed: yup.boolean().optional().default(false),
});

export async function POST(request: Request) {
  try {
    const { description, completed } = await postSchema.validate(
      await request.json()
    );

    const todo = await prisma.todo.create({ data: { description, completed } });

    return NextResponse.json(todo);
  } catch (error) {
    return NextResponse.json(
      { error: "Error al crear la tarea" },
      { status: 400 }
    );
  }
}

export async function DELETE() {
  try {
    await prisma.todo.deleteMany({ where: { completed: true } });

    return NextResponse.json(
      { message: "Tareas completadas borradas correctamente" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Error al borrar las tareas completadas: \n\n" + error },
      { status: 400 }
    );
  }
}
