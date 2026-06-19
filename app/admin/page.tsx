import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function AdminPage() {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  // role이 "admin"이 아니면 403 페이지로
  if ((session.user as { role?: string })?.role !== "admin") {
    redirect("/403");
  }

  return (
    <main>
      <h2>관리자 페이지</h2>
      <p>관리자 전용 콘텐츠입니다.</p>
    </main>
  );
}
