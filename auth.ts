import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";

export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [Google(/*...*/), GitHub(/*...*/)],
  session: { strategy: "database" }, // 어댑터 사용 시 database 전략 권장
});
