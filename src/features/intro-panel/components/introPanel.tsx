import Image from "next/image";
import ReadMoreCard from "./ReadMoreCard";

export default function IntroPanel() {
  return (
    <section
      aria-labelledby="intro-title"
      className="col-span-4 grid grid-cols-subgrid bg-brand lg:col-span-8 lg:row-start-1"
    >
      <div className="col-span-4 px-4 flex flex-col gap-8 py-8 lg:col-start-3 lg:col-span-5 lg:px-0">
        <Image src="/logo.svg" alt="DEPT®" width={80} height={20} priority />

        <h1 id="intro-title" className="text-heading-3 leading-tight text-text-inverted">
          DEPT® weather planner
        </h1>

        <ReadMoreCard />
      </div>
    </section>
  );
}
