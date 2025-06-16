import { NextResponse } from "next/server";

import { getLoginSession } from "@/lib/login/manage-login";

export async function GET() {
  const session = await getLoginSession();

  if (!session) {
    return NextResponse.json({ message: "Não autenticado" }, { status: 401 });
  }

  const user = {
    id: session,
    email: "teste@gmail.com",
    name: "Teste Usuário",
  };

  return NextResponse.json(user);
}
