import Image from "next/image";

export default function HomeImage({ src, alt = "", sizes }: { src: string; alt?: string; sizes: string }) {
  return <Image src={src} alt={alt} sizes={sizes} fill className="object-cover" />;
}
