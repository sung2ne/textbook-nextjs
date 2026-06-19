import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "이메일", type: "email" },
        password: { label: "비밀번호", type: "password" },
      },
      async authorize(credentials) {
        // 실제 프로덕션에서는 DB에서 사용자를 조회하고
        // 비밀번호를 bcrypt로 검증해야 합니다.
        // 여기서는 간단한 예시로 하드코딩합니다.
        if (
          credentials.email === "user@example.com" &&
          credentials.password === "password123"
        ) {
          return {
            id: "1",
            name: "홍길동",
            email: "user@example.com",
          };
        }
        // null을 반환하면 로그인 실패
        return null;
      },
    }),
  ],
  pages: {
    signIn: "/login", // 커스텀 로그인 페이지 경로
  },
  session: {
    strategy: "jwt", // JWT 전략 사용
  },
});
