import Image from "next/image";

export default function Footer() {
  return (
    <footer
      aria-label="Site footer"
      className="bg-grey-900 flex items-center justify-center py-16"
    >
      <Image src="/logo.svg" alt="DEPT®" width={80} height={20} />
    </footer>
  );
}
