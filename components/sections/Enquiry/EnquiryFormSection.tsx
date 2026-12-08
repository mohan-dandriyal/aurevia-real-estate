"use client";
import type { EnquiryFormData } from "@/type/section";
import React, { useState } from "react";

export default function EnquiryFormSection({
  data,
}: {
  data: EnquiryFormData;
}) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [messageLength, setMessageLength] = useState(0);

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
      <div className="enquiry-form-wrapper [flex:1]">
        <div className="enquiry-form-box [background-color:var(--color-surface)] [border-radius:16px] [padding:40px] [box-shadow:0_20px_60px_rgba(0,0,0,0.06)] [border:1px_solid_rgba(0,0,0,0.04)] [height:100%]">
          <div className="enquiry-header [display:flex] [align-items:center] [gap:16px] [margin-bottom:32px]">
            <div className="enquiry-header-badge [background-color:var(--color-accent)] [color:#fff] [padding:12px_24px] [border-radius:8px] [font-weight:600] [display:flex] [align-items:center] [gap:8px]">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
              {data.title}
            </div>
            <div className="enquiry-header-subtitle [color:var(--color-text-light)] [font-size:0.95rem]">
              {data.subtitle}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
          onReset={() => setMessageLength(0)}
            className="enquiry-form [display:flex] [flex-direction:column] [gap:20px]"
          >
            <div className="enquiry-form-row [display:flex] [gap:20px]">
              <div className="enquiry-form-col [flex:1]">
                <label className="enquiry-label [display:block] [margin-bottom:8px] [font-weight:600] [font-size:0.9rem]">
                  {data.nameLabel}{" "}
                  <span className="enquiry-required [color:var(--color-accent)]">
                    {data.requiredMarker}
                  </span>
                </label>
                <div className="enquiry-input-wrap [position:relative]">
                  <input
                    type="text"
                    placeholder={data.namePlaceholder}
                    className="enquiry-input enquiry-input-icon [width:100%] [padding:14px] [border:1px_solid_var(--color-border)] [border-radius:6px] [padding-right:40px]"
                  />
                  <svg
                    className="enquiry-icon [position:absolute] [right:14px] [top:50%] [transform:translateY(-50%)] [color:var(--color-text-light)]"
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
              </div>
              <div className="enquiry-form-col [flex:1]">
                <label className="enquiry-label [display:block] [margin-bottom:8px] [font-weight:600] [font-size:0.9rem]">
                  {data.emailLabel}{" "}
                  <span className="enquiry-required [color:var(--color-accent)]">
                    {data.requiredMarker}
                  </span>
                </label>
                <div className="enquiry-input-wrap [position:relative]">
                  <input
                    type="email"
                    placeholder={data.emailPlaceholder}
                    className="enquiry-input enquiry-input-icon [width:100%] [padding:14px] [border:1px_solid_var(--color-border)] [border-radius:6px] [padding-right:40px]"
                  />
                  <svg
                    className="enquiry-icon [position:absolute] [right:14px] [top:50%] [transform:translateY(-50%)] [color:var(--color-text-light)]"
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
              </div>
            </div>

            <div className="enquiry-form-row [display:flex] [gap:20px]">
              <div className="enquiry-form-col [flex:1]">
                <label className="enquiry-label [display:block] [margin-bottom:8px] [font-weight:600] [font-size:0.9rem]">
                  {data.phoneLabel}{" "}
                  <span className="enquiry-required [color:var(--color-accent)]">
                    {data.requiredMarker}
                  </span>
                </label>
                <div className="enquiry-input-wrap [position:relative]">
                  <input
                    type="text"
                    placeholder={data.phonePlaceholder}
                    className="enquiry-input enquiry-input-icon [width:100%] [padding:14px] [border:1px_solid_var(--color-border)] [border-radius:6px] [padding-right:40px]"
                  />
                  <svg
                    className="enquiry-icon [position:absolute] [right:14px] [top:50%] [transform:translateY(-50%)] [color:var(--color-text-light)]"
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
              </div>
              <div className="enquiry-form-col [flex:1]">
                <label className="enquiry-label [display:block] [margin-bottom:8px] [font-weight:600] [font-size:0.9rem]">
                  {data.projectTypeLabel}{" "}
                  <span className="enquiry-required [color:var(--color-accent)]">
                    {data.requiredMarker}
                  </span>
                </label>
                <div className="enquiry-input-wrap [position:relative]">
                  <select className="enquiry-input enquiry-input-icon enquiry-select [width:100%] [padding:14px] [border:1px_solid_var(--color-border)] [border-radius:6px] [padding-right:40px] [appearance:none] [background-color:var(--color-surface)]">
                    <option value="">{data.projectTypePlaceholder}</option>
                    {data.projectTypeOptions.map((opt, i: number) => (
                      <option key={i} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <svg
                    className="enquiry-icon enquiry-select-icon [position:absolute] [right:14px] [top:50%] [transform:translateY(-50%)] [color:var(--color-text-light)] [pointer-events:none]"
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
              </div>
            </div>

            <div>
              <label className="enquiry-label [display:block] [margin-bottom:8px] [font-weight:600] [font-size:0.9rem]">
                {data.subjectLabel}{" "}
                <span className="enquiry-required [color:var(--color-accent)]">
                  {data.requiredMarker}
                </span>
              </label>
              <input
                type="text"
                placeholder={data.subjectPlaceholder}
                className="enquiry-input [width:100%] [padding:14px] [border:1px_solid_var(--color-border)] [border-radius:6px]"
              />
            </div>

            <div>
              <label className="enquiry-label [display:block] [margin-bottom:8px] [font-weight:600] [font-size:0.9rem]">
                {data.messageLabel}{" "}
                <span className="enquiry-required [color:var(--color-accent)]">
                  {data.requiredMarker}
                </span>
              </label>
              <textarea
                placeholder={data.messagePlaceholder}
                maxLength={data.messageMaxLength}
                onChange={(event) => setMessageLength(event.currentTarget.value.length)}
                rows={4}
                className="enquiry-input enquiry-textarea [width:100%] [padding:14px] [border:1px_solid_var(--color-border)] [border-radius:6px] [resize:vertical]"
              ></textarea>
              <div className="enquiry-char-count [text-align:right] [font-size:0.8rem] [color:var(--color-text-light)] [margin-top:4px]">
                {data.messageCountFormat
                    .replace("{count}", String(messageLength))
                    .replace("{limit}", String(data.messageMaxLength))}
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary enquiry-submit-btn [display:inline-flex] [align-items:center] [justify-content:center] [background-color:var(--color-accent)] [color:#fff] [padding:14px_28px] [border-radius:4px] [font-weight:500] [font-size:0.95rem] [transition:all_0.3s_ease] max-[768px]:[font-size:0.95rem] max-[768px]:[padding:8px_16px] [width:100%] [padding:18px] [display:flex] [gap:8px] [border-radius:8px] [font-weight:700] [margin-top:8px] [opacity:1] disabled:[opacity:0.7]"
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
