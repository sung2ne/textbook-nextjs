import Image from "next/image";

// 10x10 픽셀 회색 placeholder (Base64)
const BLUR_DATA_URL =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAFUlEQVR42mNkYPhfz0AEYBxVSF+FABJaAyhbSUEDAAAAAElFTkSuQmCC";

export function ExternalImageExample({ imageUrl }: { imageUrl: string }) {
  return (
    <Image
      src={imageUrl}
      alt="외부 이미지"
      width={800}
      height={450}
      placeholder="blur"
      blurDataURL={BLUR_DATA_URL}
      className="w-full rounded-lg"
    />
  );
}
