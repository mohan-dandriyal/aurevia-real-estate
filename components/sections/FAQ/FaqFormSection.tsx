"use client";
import type { FaqFormData } from "@/type/section";
import React, { useState } from "react";

export default function FaqFormSection({ data }: { data: FaqFormData }) {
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
      <div className="w-full-mobile faq-form-wrapper max-[768px]:[width:100%] max-[768px]:[max-width:100%] max-[768px]:[flex:1_1_100%] [flex:0_0_400px]">
        <div className="faq-header [margin-bottom:24px]">
          <div className="faq-subtitle section-kicker mb-3">
            {data.subtitle}
          </div>
          <h2 className="faq-title [margin-bottom:16px]">{data.title}</h2>
          <div className="heading-decorator [display:flex] [align-items:center] [gap:6px] [margin-bottom:32px] [&.center]:[justify-content:center] [&.center]:[margin:0_auto_32px_auto]">
            <div className="decorator-line [width:45px] [height:5px] [background-color:var(--color-accent)] [border-radius:10px]"></div>
            <div className="decorator-dot [width:8px] [height:8px] [background-color:var(--color-accent)] [border-radius:50%]"></div>
          </div>
          <p className="faq-desc [color:var(--color-text-light)] [line-height:1.6] [font-size:0.95rem]">
            {data.description}
          </p>
        </div>

        <div className="faq-form-box [background-color:var(--color-bg-alt)] [padding:40px] [border-radius:4px]">
          <div className="faq-form-header [text-align:center] [margin-bottom:32px]">
            <div className="faq-form-subtitle section-kicker mb-3 justify-center">
              {data.formSubtitle}
            </div>
            <h3 className="faq-form-title [font-size:1.5rem]">
              {data.formTitle}
            </h3>
          </div>

          <form
            onSubmit={handleSubmit}
            className="faq-form [display:flex] [flex-direction:column] [gap:16px]"
          >
            <div className="faq-input-wrap [position:relative]">
              <input
                type="text"
                placeholder={data.namePlaceholder}
                className="faq-input [width:100%] [padding:16px] [padding-right:48px] [border:none] [border-radius:4px]"
              />
              <svg
                className="faq-icon faq-icon-center [position:absolute] [right:16px] [color:var(--color-text-light)] [top:50%] [transform:translateY(-50%)]"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <div className="faq-input-wrap [position:relative]">
              <input
                type="email"
                placeholder={data.emailPlaceholder}
                className="faq-input [width:100%] [padding:16px] [padding-right:48px] [border:none] [border-radius:4px]"
              />
              <svg
                className="faq-icon faq-icon-center [position:absolute] [right:16px] [color:var(--color-text-light)] [top:50%] [transform:translateY(-50%)]"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
            </div>
            <div className="faq-input-wrap [position:relative]">
              <select className="faq-input faq-select [width:100%] [padding:16px] [padding-right:48px] [border:none] [border-radius:4px] [appearance:none] [color:var(--color-text-light)]">
                <option value="">{data.subjectPlaceholder}</option>
                {data.subjectOptions.map((opt, i: number) => (
                  <option key={i} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <svg
                className="faq-icon faq-icon-center faq-select-icon [position:absolute] [right:16px] [color:var(--color-text-light)] [top:50%] [transform:translateY(-50%)] [pointer-events:none]"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </div>
            <div className="faq-input-wrap [position:relative]">
              <input
                type="text"
                placeholder={data.phonePlaceholder}
                className="faq-input [width:100%] [padding:16px] [padding-right:48px] [border:none] [border-radius:4px]"
              />
              <svg
                className="faq-icon faq-icon-center [position:absolute] [right:16px] [color:var(--color-text-light)] [top:50%] [transform:translateY(-50%)]"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
            </div>
            <div className="faq-input-wrap [position:relative]">
              <textarea
                placeholder={data.messagePlaceholder}
                rows={5}
                className="faq-input faq-textarea [width:100%] [padding:16px] [padding-right:48px] [border:none] [border-radius:4px] [resize:vertical]"
              ></textarea>
              <svg
                className="faq-icon faq-icon-top [position:absolute] [right:16px] [color:var(--color-text-light)] [top:16px]"
                width="18"
                height="18"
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
              className="btn-primary faq-submit-btn [display:inline-flex] [align-items:center] [justify-content:center] [background-color:var(--color-accent)] [color:#fff] [padding:14px_28px] [border-radius:4px] [font-weight:500] [font-size:0.95rem] [transition:all_0.3s_ease] max-[768px]:[font-size:0.95rem] max-[768px]:[padding:8px_16px] [width:100%] [padding:16px] [margin-top:8px] [opacity:1] disabled:[opacity:0.7]"
            >
              {isSubmitting ? data.submittingText : data.submitButtonText}{" "}
              <span className="faq-submit-icon [margin-left:8px]">→</span>
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
