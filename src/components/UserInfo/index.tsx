"use client";

import { User2Icon } from "lucide-react";

import { useAuthStore } from "@/stores/auth-store";

export function UserInfo() {
  const user = useAuthStore((s) => s.user);

  if (!user) return null;

  return (
    <div className="flex items-center gap-3 bg-white/10 px-4 py-2 rounded shadow text-white">
      <User2Icon className="w-8 h-8 text-yellow-200" />
      <div>
        <div className="font-semibold">{user.name}</div>
        <div className="text-sm text-yellow-200">{user.email}</div>
      </div>
    </div>
  );
}
