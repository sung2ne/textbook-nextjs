import Image from "next/image";
import profilePic from "@/public/profile.jpg"; // 로컬 파일 import

export function LocalImageExample() {
  return (
    <Image
      src={profilePic}
      alt="프로필 사진"
      placeholder="blur" // 로컬 파일은 blurDataURL 자동 생성
      className="rounded-full"
    />
  );
}
