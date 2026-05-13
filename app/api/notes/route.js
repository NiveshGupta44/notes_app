import { connectDB } from "@/lib/db";
import { Note } from "@/models/notes";

export async function GET() {
  try {
    await connectDB();
    const notes = await Note.find().sort({ createdAt: -1 });

    return Response.json(notes, { status: 200 });
  } catch (error) {
    return Response.json({ error: "GET failed" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    await connectDB();
    const { title, content } = await req.json();

    const note = await Note.create({ title, content });

    return Response.json(note, { status: 201 });
  } catch (error) {
    return Response.json({ error: "POST failed" }, { status: 500 });
  }
}