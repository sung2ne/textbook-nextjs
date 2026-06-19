import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  return (
    <div>
      <h2>대시보드</h2>
      <p>안녕하세요, {session.user?.name}님!</p>
      <p>이메일: {session.user?.email}</p>
    </div>
  );
}
