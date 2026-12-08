import type { QuoteSidebarData, ContactData } from "@/type/section";
export default function QuoteSidebarWidget({
  data,
  contact,
}: {
  data: QuoteSidebarData;
  contact: ContactData;
}) {
  const phone = contact.phone1 || contact.phone2;
  return (
    <div className="flex flex-[0_0_350px] flex-col gap-[24px] max-[768px]:w-full max-[768px]:max-w-full max-[768px]:flex-[1_1_100%]">
      <div className="rounded-[8px] bg-[rgba(var(--accent-rgb),0.05)] p-[32px]">
        <h3 className="mb-[24px] text-[1.25rem]">{data.title}</h3>
        <div className="flex flex-col gap-[24px]">
          {data.features.map((feature) => (
            <div key={feature.title} className="flex gap-[16px]">
              <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)] text-white opacity-80">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <div>
                <div className="mb-[4px] text-[0.95rem] font-semibold">
                  {feature.title}
                </div>
                <div className="text-[0.85rem] leading-[1.5] text-[var(--color-text-light)]">
                  {feature.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-[16px] rounded-[8px] bg-[var(--color-accent)] p-[32px] text-white">
        <div className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-full bg-[rgba(255,255,255,0.2)]">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72" />
          </svg>
        </div>
        <div>
          <div className="mb-[4px] text-[1rem] font-semibold">
            {data.helpTitle}
          </div>
          <a
            href={`tel:${phone}`}
            className="mb-[8px] block text-[1.5rem] font-bold text-white no-underline transition-opacity hover:opacity-80"
          >
            {phone}
          </a>
          <div className="text-[0.85rem] opacity-90">
            {data.helpDescription}
          </div>
        </div>
      </div>
    </div>
  );
}
