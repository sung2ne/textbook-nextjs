import { describe, it, expect } from "vitest";
import { slugify } from "./utils";

describe("slugify", () => {
  it("영문을 소문자로 변환한다", () => {
    expect(slugify("Hello World")).toBe("hello-world");
  });

  it("특수문자를 하이픈으로 대체한다", () => {
    expect(slugify("Next.js 14")).toBe("nextjs-14");
  });
});
