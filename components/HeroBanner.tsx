import Image from "next/image";

export function HeroBanner({ imageUrl }: { imageUrl: string }) {
  return (
    <div className="relative w-full h-64 md:h-96">
      <Image
        src={imageUrl}
        alt="히어로 배너"
        fill
        className="object-cover"
        priority // 중요한 이미지는 즉시 로드
      />
    </div>
  );
}
