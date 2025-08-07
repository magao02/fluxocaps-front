import { LoginForm } from "@/components/LoginForm";
import { Suspense } from "react";

export default async function AdminLoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  )
}
