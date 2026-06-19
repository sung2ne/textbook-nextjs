"use server";

import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { z } from "zod";

// 입력 유효성 검사 스키마
const registerSchema = z.object({
  name: z.string().min(2, "이름은 2자 이상이어야 합니다"),
  email: z.string().email("올바른 이메일 형식이 아닙니다"),
  password: z.string().min(8, "비밀번호는 8자 이상이어야 합니다"),
});

export type ActionResult = {
  error?: string;
  success?: boolean;
};

export async function registerUser(
  formData: FormData
): Promise<ActionResult> {
  const raw = {
    name: formData.get("name") as string,
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };

  // 유효성 검사
  const parsed = registerSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.errors[0].message };
  }

  const { name, email, password } = parsed.data;

  // 이미 존재하는 이메일인지 확인
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return { error: "이미 사용 중인 이메일입니다" };
  }

  // 비밀번호 해싱 (salt rounds: 12)
  const hashedPassword = await bcrypt.hash(password, 12);

  // 사용자 생성
  await prisma.user.create({
    data: { name, email, password: hashedPassword },
  });

  redirect("/login?registered=true");
}
