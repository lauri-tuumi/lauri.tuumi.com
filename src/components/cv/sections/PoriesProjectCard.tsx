import Image from "next/image";
import { Jost, Saira } from "next/font/google";
import type { NoteItem } from "@/lib/types";
import { ArrowRightIcon } from "@/components/icons/ArrowRightIcon";

const jost = Jost({ subsets: ["latin"] });
const saira = Saira({ subsets: ["latin"] });

export const PoriesProjectCard = ({ item }: { item: NoteItem }) => {
  const [name, descriptor] = item.title.split(/ |(?<=-)/);
  const paragraphs = Array.isArray(item.body) ? item.body : [item.body];

  return (
    <div
      className={`${jost.className} group relative rounded-[2px] border border-[#383838] bg-[#0a0a0a] p-4 transition-colors hover:border-[#f2f2f2]/40`}
    >
      <div className="mb-4 flex items-center gap-2.5">
        {item.logo && (
          <Image
            src={item.logo.src}
            alt={item.logo.alt}
            width={702}
            height={425}
            className="h-auto w-[66px] shrink-0"
          />
        )}
        <h3 className="flex flex-col gap-1.5 whitespace-nowrap">
          <span
            className={`${saira.className} text-[1.3rem] font-semibold leading-[0.8] text-[#ededed]`}
          >
            {name}
          </span>{" "}
          <span className="text-[0.8rem] leading-none text-[#d9d9d9]">
            {descriptor}
          </span>
        </h3>
      </div>
      <div className="mb-4 flex flex-col gap-2 text-[0.85rem] leading-normal text-[#d9d9d9]">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      {item.link && (
        <a
          href={item.link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-sm font-medium text-[#f2f2f2] after:absolute after:inset-0 after:rounded-[2px] after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-[#b3b3b3] focus-visible:after:ring-offset-2 focus-visible:after:ring-offset-[#0a0a0a] group-hover:underline"
        >
          {item.link.label} <ArrowRightIcon />
        </a>
      )}
    </div>
  );
};
