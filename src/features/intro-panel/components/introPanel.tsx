import Image from "next/image";
import ReadMoreCard from "./ReadMoreCard";

export default function IntroPanel() {
  return (
    <section
      aria-labelledby="intro-title"
      className="grid-section-left grid-row-intro bg-brand"
    >
      <div className="content-column flex flex-col gap-8 py-8">
        <Image src="/logo.svg" alt="DEPT®" width={80} height={20} priority />

        <h1 id="intro-title" className="text-heading-3 leading-tight text-text-inverted">
          DEPT® weather planner
        </h1>

        <ReadMoreCard />
      </div>
    </section>
  );
}
