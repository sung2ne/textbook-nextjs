"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";
import { signOut } from "next-auth/react";

export function Header() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <header className="h-16 flex items-center px-6 border-b">
        <div className="w-24 h-8 bg-gray-200 animate-pulse rounded" />
      </header>
    );
  }

  return (
    <header className="h-16 flex items-center justify-between px-6 border-b">
      <Link href="/" className="font-bold text-xl">
        나의 블로그
      </Link>
      <nav className="flex items-center gap-4">
        {session ? (
          <>
            <span className="text-sm text-gray-600">
              {session.user?.name}님
            </span>
            <Link href="/dashboard" className="text-sm hover:underline">
              대시보드
            </Link>
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="text-sm text-red-600 hover:underline"
            >
              로그아웃
            </button>
          </>
        ) : (
          <>
            <Link href="/login" className="text-sm hover:underline">
              로그인
            </Link>
            <Link
              href="/register"
              className="text-sm px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              회원가입
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}
