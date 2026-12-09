import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { ContactData } from "@/type/section";
import { Reveal } from "../Home/HomeMotion";

export default function ContactInfoSection({
  contact,
}: {
  contact: ContactData;
}) {
  const rows = [
    {
      id: "phone",
      label: contact.ui.callLabel,
      icon: Phone,
      lines: [contact.phone1, contact.phone2],
      href: (line: string) => `tel:${line}`,
    },
    {
      id: "email",
      label: contact.ui.emailLabel,
      icon: Mail,
      lines: [contact.email1, contact.email2],
      href: (line: string) => `mailto:${line}`,
    },
    { id: "address", label: contact.ui.visitLabel, icon: MapPin, lines: [contact.address] },
    { id: "hours", label: contact.ui.hoursLabel, icon: Clock, lines: [contact.hours] },
  ];

  return (
    <Reveal className="contact-info-card min-w-0 text-text">
      <p className="section-kicker mb-3">{contact.ui.visitLabel}</p>
      <h2>
        {contact.ui.headingStart}{" "}
        <span className="text-[var(--color-accent)]">
          {contact.ui.headingHighlight}
        </span>
      </h2>
      <p className="mt-3 max-w-prose text-sm leading-relaxed text-text-light">
        {contact.introText}
      </p>
      <dl className="mt-7 grid divide-y divide-border border-y border-border">
        {rows.map(({ id, label, icon: Icon, lines, href }) => (
          <div key={id} className="grid grid-cols-[auto_1fr] gap-3 py-3.5">
            <Icon
              size={18}
              className="mt-1 text-[var(--color-accent)]"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <dt className="mb-1 text-sm font-bold">{label}</dt>
              <dd className="grid gap-0.5 break-words text-sm text-text-light">
                {[...new Set(lines.map((line) => line.trim()).filter(Boolean))].map((line) =>
                  href ? (
                    <a
                      key={line}
                      href={href(line)}
                      className="hover:text-[var(--color-accent)] hover:underline"
                    >
                      {line}
                    </a>
                  ) : (
                    <span key={line} className="whitespace-pre-line">
                      {line}
                    </span>
                  ),
                )}
              </dd>
            </div>
          </div>
        ))}
      </dl>
    </Reveal>
  );
}
