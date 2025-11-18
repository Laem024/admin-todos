import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {

    await prisma.todo.deleteMany(); //delete * from todos

    await prisma.todo.createMany({
        data: [
            { description: "Piedra del alma", completed: true },
            { description: "Piedra del poder", completed: false },
            { description: "Piedra del tiempo", completed: false },
            { description: "Piedra del espacio", completed: false },
            { description: "Piedra del realidad", completed: false },
        ]
    });

    return NextResponse.json({ message: "Seeded database successfully" });
}