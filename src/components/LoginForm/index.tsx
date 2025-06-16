"use client";

import clsx from "clsx";
import { LogInIcon } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useActionState, useEffect } from "react";
import { toast } from "react-toastify";

import { InputText } from "@/components/InputText";
import { Button } from "@/components/Button";
import { loginAction } from "@/actions/login/login-action";

export function LoginForm() {
  const initialState = {
    email: "",
    errors: [],
  };
  const [state, action, isPending] = useActionState(loginAction, initialState);
  const router = useRouter();
  const searchParams = useSearchParams();
  const userChanged = searchParams.get("userChanged");
  const created = searchParams.get("created");

  useEffect(() => {
    if (state.errors.length > 0) {
      toast.dismiss();
      state.errors.forEach((e) => toast.error(e));
    }
  }, [state]);

  useEffect(() => {
    if (userChanged === "1") {
      toast.dismiss();
      toast.success("Seu usuário foi modificado. Faça login novamente.");
      const url = new URL(window.location.href);

      url.searchParams.delete("userChanged");
      router.replace(url.toString());
    }

    if (created === "1") {
      toast.dismiss();
      toast.success("Seu usuário criado.");
      const url = new URL(window.location.href);

      url.searchParams.delete("created");
      router.replace(url.toString());
    }
  }, [userChanged, created, router]);

  return (
    <div
      className={clsx(
        "flex items-center justify-center",
        "text-center max-w-sm mt-16 mb-32 mx-auto",
      )}
    >
      <form action={action} className="flex-1 flex flex-col gap-6">
        <InputText
          required
          data-testid="login-email"
          defaultValue={state.email}
          disabled={isPending}
          labelText="E-mail"
          name="email"
          placeholder="Seu e-mail"
          type="email"
        />

        <InputText
          required
          data-testid="login-password"
          disabled={isPending}
          labelText="Senha"
          name="password"
          placeholder="Sua senha"
          type="password"
        />

        <Button
          className="mt-4"
          data-testid="login-submit"
          disabled={isPending}
          type="submit"
        >
          <LogInIcon />
          Entrar
        </Button>

        <p className="text-sm/tight">
          <Link href="/user/new">Criar minha conta</Link>
        </p>
      </form>
    </div>
  );
}
