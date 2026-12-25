import type { Metadata } from "next";
import { AccountSystemBlog } from "@/components/mirage-landing/account-system-blog";

export const metadata: Metadata = {
  title: "¿Qué pedimos al crear tu cuenta? · Blog · UABC.app",
  description: "En un grupo no oficial de UABC salió un comentario sobre el correo y la contraseña. Qué pedimos al crear una cuenta y qué no.",
};

export default function AccountSystemBlogPage() {
  return <AccountSystemBlog />;
}
