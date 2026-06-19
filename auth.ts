import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: { label: "이메일", type: "email" },
        password: { label: "비밀번호", type: "password" },
      },
      async authorize(credentials) {
        // DB에서 사용자 조회 (예시)
        const user = await getUserByEmail(credentials.email as string);
        if (!user) return null;

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role, // 커스텀 필드
        };
      },
    }),
  ],
  callbacks: {
    // JWT 생성/갱신 시 호출
    async jwt({ token, user }) {
      if (user) {
        // 최초 로그인 시 user 객체가 존재
        token.id = user.id;
        token.role = (user as { role?: string }).role;
      }
      return token;
    },
    // 세션 객체 생성 시 호출
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
      }
      return session;
    },
  },
  session: { strategy: "jwt" },
});
