import { auth } from "@/auth";
import Link from "next/link";
import { signOut } from "@/auth";

export async function Header() {
  const session = await auth();

  async function handleLogout() {
    "use server";
    await signOut({ redirectTo: "/" });
  }

  return (
    <header className="sticky top-0 z-50 bg-white border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-gray-900">
          나의 블로그
        </Link>
        <nav className="flex items-center gap-6">
          <Link
            href="/posts"
            className="text-sm text-gray-600 hover:text-gray-900"
          >
            글 목록
          </Link>
          {session ? (
            <>
              <Link
                href="/posts/new"
                className="text-sm px-3 py-1.5 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                글 쓰기
              </Link>
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-600">
                  {session.user?.name}
                </span>
                <form action={handleLogout}>
                  <button
                    type="submit"
                    className="text-sm text-gray-500 hover:text-gray-700"
                  >
                    로그아웃
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className="text-sm text-gray-600 hover:text-gray-900"
              >
                로그인
              </Link>
              <Link
                href="/register"
                className="text-sm px-3 py-1.5 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                회원가입
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
