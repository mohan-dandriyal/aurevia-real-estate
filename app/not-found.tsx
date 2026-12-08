import Link from "next/link";
import data from "@/data/data.json";
import PageBody, { splitGrid } from "@/components/common/PageBody";
import { pill } from "@/components/sections/Home/HomeStyles";
import { Reveal } from "@/components/sections/Home/HomeMotion";

const content = data.common.NotFound;

export default function NotFound() {
  return (
    <PageBody className={`${splitGrid} items-center`}>
      <div className="grid min-h-48 place-items-center rounded-lg bg-accent p-8 text-on-accent lg:min-h-72">
        <h1 className="!text-8xl sm:!text-9xl">{content.code}</h1>
      </div>
      <Reveal className="flex min-h-full flex-col items-start justify-center rounded-lg border border-border bg-surface p-7 sm:p-10">
        <h2>{content.title}</h2>
        <p className="my-4 max-w-prose text-text-light">
          {content.description}
        </p>
        <Link href={content.buttonUrl} className={pill}>
          {content.buttonText} <span aria-hidden="true">↗</span>
        </Link>
      </Reveal>
    </PageBody>
  );
}
