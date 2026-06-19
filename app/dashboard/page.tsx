import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth();

  // 세션이 없으면 로그인 페이지로
  if (!session) {
    redirect("/login");
  }

  return (
    <main className="container mx-auto p-8">
      <h2 className="text-2xl font-bold mb-4">내 대시보드</h2>
      <div className="bg-white rounded-lg p-6 shadow">
        <p className="text-gray-600">이메일: {session.user?.email}</p>
        <p className="text-gray-600">이름: {session.user?.name}</p>
      </div>
    </main>
  );
}
