import { cache } from "react";
import { prisma } from "@/lib/prisma";

// React cache로 같은 slug의 중복 DB 조회 방지
const getPost = cache(async (slug: string) => {
  return prisma.post.findUnique({
    where: { slug },
    include: { author: { select: { id: true, name: true } } },
  });
});
