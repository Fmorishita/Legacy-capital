import type { NextRequest } from "next/server";
import { cartaNavidad } from "@/lib/carta-navidad";

export async function GET(req: NextRequest, { params }: { params: Promise<{ nombre?: string[] }> }) {
  return cartaNavidad(req, (await params).nombre, "es");
}
