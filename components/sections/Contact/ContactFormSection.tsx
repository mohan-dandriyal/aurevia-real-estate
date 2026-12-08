"use client";
import type { ContactFormData } from "@/type/section";
import React, { useState } from "react";

export default function ContactFormSection({
  data,
}: {
  data: ContactFormData;
}) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      alert(data.successMessage);
      setIsSubmitting(false);
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <>
      <div className="contact-form-wrapper min-w-0">
        <div className="contact-form-card h-full border border-border bg-surface p-5 sm:p-8 lg:p-10">
          <div className="contact-form-title mb-4 text-text">
            {data.titleNormal}{" "}
            <span className="contact-form-highlight text-accent">
              {data.titleHighlight}
            </span>
          </div>
          <div className="contact-form-divider w-10 h-[2px] bg-accent mb-8"></div>

          <form
            onSubmit={handleSubmit}
            className="contact-form grid gap-4 sm:grid-cols-2 [&>div:has(textarea)]:col-span-full"
          >
            <div className="contact-input-group relative">
              <input
                type="text"
                placeholder={data.namePlaceholder}
                className="contact-input w-full py-4 pr-4 pl-14 border border-border rounded focus:outline-none focus:border-accent transition-colors"
              />
              <svg
                className="contact-icon-left absolute left-5 top-1/2 -translate-y-1/2 text-text-light pointer-events-none"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <div className="contact-input-group relative">
              <input
                type="email"
                placeholder={data.emailPlaceholder}
                className="contact-input w-full py-4 pr-4 pl-14 border border-border rounded focus:outline-none focus:border-accent transition-colors"
              />
              <svg
                className="contact-icon-left absolute left-5 top-1/2 -translate-y-1/2 text-text-light pointer-events-none"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
            </div>
            <div className="contact-input-group relative">
              <input
                type="text"
                placeholder={data.phonePlaceholder}
                className="contact-input w-full py-4 pr-4 pl-14 border border-border rounded focus:outline-none focus:border-accent transition-colors"
              />
              <svg
                className="contact-icon-left absolute left-5 top-1/2 -translate-y-1/2 text-text-light pointer-events-none"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
            </div>
            <div className="contact-input-group relative">
              <select className="contact-select w-full py-4 pl-14 pr-10 border border-border rounded appearance-none bg-surface focus:outline-none focus:border-accent transition-colors">
                <option value="">{data.subjectPlaceholder}</option>
                {data.subjectOptions.map((opt, i: number) => (
                  <option key={i} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <svg
                className="contact-icon-left absolute left-5 top-1/2 -translate-y-1/2 text-text-light pointer-events-none"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              <svg
                className="contact-icon-right absolute right-4 top-1/2 -translate-y-1/2 text-text-light pointer-events-none"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </div>
            <div className="contact-input-group relative">
              <textarea
                placeholder={data.messagePlaceholder}
                rows={6}
                className="contact-textarea w-full py-4 pr-4 pl-14 border border-border rounded resize-y focus:outline-none focus:border-accent transition-colors"
              ></textarea>
              <svg
                className="contact-icon-top absolute left-5 top-5 text-text-light pointer-events-none"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 20h9"></path>
                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
              </svg>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary contact-submit-btn inline-flex items-center justify-center bg-accent text-white px-8 py-4 rounded font-medium text-[0.95rem] transition-all w-fit gap-2 disabled:opacity-70"
            >
              {isSubmitting ? data.submittingText : data.submitButtonText}
              <svg
                className="button-arrow"
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
