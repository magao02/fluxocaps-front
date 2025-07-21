"use client";

import { useAuthUser } from "@/hooks/useAuthUser";

export function AuthInitializer() {
  useAuthUser();

  return null;
}
