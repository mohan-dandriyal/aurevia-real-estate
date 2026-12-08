"use client";
import type { QuoteFormData } from "@/type/section";
import React, { useState } from "react";

export default function QuoteFormSection({ data }: { data: QuoteFormData }) {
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
      <div className="quote-form-wrapper [flex:1] [background-color:var(--color-surface)] [border-radius:8px] [padding:40px] [box-shadow:0_4px_20px_rgba(0,0,0,0.03)] [border:1px_solid_var(--color-border)]">
        <form
          onSubmit={handleSubmit}
          onReset={() => setMessageLength(0)}
          className="quote-form [display:flex] [flex-direction:column] [gap:40px]"
        >
          {/* Project Information */}
          <div>
            <h3 className="form-section-title [font-size:1.2rem] [margin-bottom:24px] [display:flex] [align-items:center] [gap:12px]">
              <span className="form-section-icon [color:var(--color-accent)]">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="3" y1="9" x2="21" y2="9"></line>
                  <line x1="9" y1="21" x2="9" y2="9"></line>
                </svg>
              </span>
              {data.projectInformationLabel}
            </h3>
            <div className="quote-form-group [display:flex] [flex-direction:column] [gap:20px]">
              <div className="flex-responsive quote-form-row [display:flex] max-[768px]:[flex-direction:column] max-[768px]:[align-items:stretch] max-[768px]:[gap:24px] [gap:20px]">
                <div className="quote-form-col [flex:1]">
                  <label className="quote-label [display:block] [margin-bottom:8px] [font-weight:600] [font-size:0.9rem]">
                    {data.projectTypeLabel}{" "}
                    <span className="quote-required [color:var(--color-accent)]">
                      {data.requiredMarker}
                    </span>
                  </label>
                  <div className="quote-input-wrap [position:relative]">
                    <select className="quote-input quote-select [width:100%] [padding:12px] [border:1px_solid_var(--color-border)] [border-radius:4px] [appearance:none] [background-color:var(--color-surface)]">
                      <option value="">{data.projectTypePlaceholder}</option>
                      {data.projectTypeOptions.map((opt, i: number) => (
                        <option key={i} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <svg
                      className="quote-icon quote-select-icon [position:absolute] [right:12px] [top:50%] [transform:translateY(-50%)] [color:var(--color-text-light)] [pointer-events:none]"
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
                </div>
                <div className="quote-form-col [flex:1]">
                  <label className="quote-label [display:block] [margin-bottom:8px] [font-weight:600] [font-size:0.9rem]">
                    {data.propertyTypeLabel}{" "}
                    <span className="quote-required [color:var(--color-accent)]">
                      {data.requiredMarker}
                    </span>
                  </label>
                  <div className="quote-input-wrap [position:relative]">
                    <select className="quote-input quote-select [width:100%] [padding:12px] [border:1px_solid_var(--color-border)] [border-radius:4px] [appearance:none] [background-color:var(--color-surface)]">
                      <option value="">{data.propertyTypePlaceholder}</option>
                      {data.propertyTypeOptions.map((opt, i: number) => (
                        <option key={i} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <svg
                      className="quote-icon quote-select-icon [position:absolute] [right:12px] [top:50%] [transform:translateY(-50%)] [color:var(--color-text-light)] [pointer-events:none]"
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
                </div>
              </div>
              <div className="flex-responsive quote-form-row [display:flex] max-[768px]:[flex-direction:column] max-[768px]:[align-items:stretch] max-[768px]:[gap:24px] [gap:20px]">
                <div className="quote-form-col [flex:1]">
                  <label className="quote-label [display:block] [margin-bottom:8px] [font-weight:600] [font-size:0.9rem]">
                    {data.projectLocationLabel}{" "}
                    <span className="quote-required [color:var(--color-accent)]">
                      {data.requiredMarker}
                    </span>
                  </label>
                  <input
                    type="text"
                    placeholder={data.projectLocationPlaceholder}
                    className="quote-input [width:100%] [padding:12px] [border:1px_solid_var(--color-border)] [border-radius:4px]"
                  />
                </div>
                <div className="quote-form-col [flex:1]">
                  <label className="quote-label [display:block] [margin-bottom:8px] [font-weight:600] [font-size:0.9rem]">
                    {data.estimatedAreaLabel}{" "}
                    <span className="quote-required [color:var(--color-accent)]">
                      {data.requiredMarker}
                    </span>
                  </label>
                  <input
                    type="number"
                    placeholder={data.estimatedAreaPlaceholder}
                    className="quote-input [width:100%] [padding:12px] [border:1px_solid_var(--color-border)] [border-radius:4px]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Your Details */}
          <div>
            <h3 className="form-section-title [font-size:1.2rem] [margin-bottom:24px] [display:flex] [align-items:center] [gap:12px]">
              <span className="form-section-icon [color:var(--color-accent)]">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </span>
              {data.yourDetailsLabel}
            </h3>
            <div className="quote-form-group [display:flex] [flex-direction:column] [gap:20px]">
              <div className="flex-responsive quote-form-row [display:flex] max-[768px]:[flex-direction:column] max-[768px]:[align-items:stretch] max-[768px]:[gap:24px] [gap:20px]">
                <div className="quote-form-col [flex:1]">
                  <label className="quote-label [display:block] [margin-bottom:8px] [font-weight:600] [font-size:0.9rem]">
                    {data.fullNameLabel}{" "}
                    <span className="quote-required [color:var(--color-accent)]">
                      {data.requiredMarker}
                    </span>
                  </label>
                  <div className="quote-input-wrap [position:relative]">
                    <input
                      type="text"
                      placeholder={data.fullNamePlaceholder}
                      className="quote-input quote-input-icon [width:100%] [padding:12px] [border:1px_solid_var(--color-border)] [border-radius:4px] [padding-right:40px]"
                    />
                    <svg
                      className="quote-icon [position:absolute] [right:12px] [top:50%] [transform:translateY(-50%)] [color:var(--color-text-light)]"
                      width="16"
                      height="16"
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
                <div className="quote-form-col [flex:1]">
                  <label className="quote-label [display:block] [margin-bottom:8px] [font-weight:600] [font-size:0.9rem]">
                    {data.emailAddressLabel}{" "}
                    <span className="quote-required [color:var(--color-accent)]">
                      {data.requiredMarker}
                    </span>
                  </label>
                  <div className="quote-input-wrap [position:relative]">
                    <input
                      type="email"
                      placeholder={data.emailAddressPlaceholder}
                      className="quote-input quote-input-icon [width:100%] [padding:12px] [border:1px_solid_var(--color-border)] [border-radius:4px] [padding-right:40px]"
                    />
                    <svg
                      className="quote-icon [position:absolute] [right:12px] [top:50%] [transform:translateY(-50%)] [color:var(--color-text-light)]"
                      width="16"
                      height="16"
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
              <div className="flex-responsive quote-form-row [display:flex] max-[768px]:[flex-direction:column] max-[768px]:[align-items:stretch] max-[768px]:[gap:24px] [gap:20px]">
                <div className="quote-form-col [flex:1]">
                  <label className="quote-label [display:block] [margin-bottom:8px] [font-weight:600] [font-size:0.9rem]">
                    {data.phoneNumberLabel}{" "}
                    <span className="quote-required [color:var(--color-accent)]">
                      {data.requiredMarker}
                    </span>
                  </label>
                  <div className="quote-input-wrap [position:relative]">
                    <input
                      type="text"
                      placeholder={data.phoneNumberPlaceholder}
                      className="quote-input quote-input-icon [width:100%] [padding:12px] [border:1px_solid_var(--color-border)] [border-radius:4px] [padding-right:40px]"
                    />
                    <svg
                      className="quote-icon [position:absolute] [right:12px] [top:50%] [transform:translateY(-50%)] [color:var(--color-text-light)]"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                  </div>
                </div>
                <div className="quote-form-col [flex:1]">
                  <label className="quote-label [display:block] [margin-bottom:8px] [font-weight:600] [font-size:0.9rem]">
                    {data.preferredContactLabel}
                  </label>
                  <div className="quote-input-wrap [position:relative]">
                    <select className="quote-input quote-select [width:100%] [padding:12px] [border:1px_solid_var(--color-border)] [border-radius:4px] [appearance:none] [background-color:var(--color-surface)]">
                      <option value="">
                        {data.preferredContactPlaceholder}
                      </option>
                      {data.preferredContactOptions.map((opt, i: number) => (
                        <option key={i} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <svg
                      className="quote-icon quote-select-icon [position:absolute] [right:12px] [top:50%] [transform:translateY(-50%)] [color:var(--color-text-light)] [pointer-events:none]"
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
                </div>
              </div>
            </div>
          </div>

          {/* Project Requirements */}
          <div>
            <h3 className="form-section-title [font-size:1.2rem] [margin-bottom:24px] [display:flex] [align-items:center] [gap:12px]">
              <span className="form-section-icon [color:var(--color-accent)]">
                <svg
                  width="24"
                  height="24"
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
              </span>
              {data.projectRequirementsLabel}
            </h3>
            <div className="quote-form-group [display:flex] [flex-direction:column] [gap:20px]">
              <div className="flex-responsive quote-form-row [display:flex] max-[768px]:[flex-direction:column] max-[768px]:[align-items:stretch] max-[768px]:[gap:24px] [gap:20px]">
                <div className="quote-form-col [flex:1]">
                  <label className="quote-label [display:block] [margin-bottom:8px] [font-weight:600] [font-size:0.9rem]">
                    {data.preferredBudgetLabel}
                  </label>
                  <div className="quote-input-wrap [position:relative]">
                    <select className="quote-input quote-select [width:100%] [padding:12px] [border:1px_solid_var(--color-border)] [border-radius:4px] [appearance:none] [background-color:var(--color-surface)]">
                      <option value="">
                        {data.preferredBudgetPlaceholder}
                      </option>
                      {data.budgetOptions.map((opt, i: number) => (
                        <option key={i} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <svg
                      className="quote-icon quote-select-icon [position:absolute] [right:12px] [top:50%] [transform:translateY(-50%)] [color:var(--color-text-light)] [pointer-events:none]"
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
                </div>
                <div className="quote-form-col [flex:1]">
                  <label className="quote-label [display:block] [margin-bottom:8px] [font-weight:600] [font-size:0.9rem]">
                    {data.expectedStartDateLabel}
                  </label>
                  <div className="quote-input-wrap [position:relative]">
                    <input
                      type="text"
                      placeholder={data.expectedStartDatePlaceholder}
                      className="quote-input quote-input-icon [width:100%] [padding:12px] [border:1px_solid_var(--color-border)] [border-radius:4px] [padding-right:40px]"
                    />
                    <svg
                      className="quote-icon [position:absolute] [right:12px] [top:50%] [transform:translateY(-50%)] [color:var(--color-text-light)]"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect
                        x="3"
                        y="4"
                        width="18"
                        height="18"
                        rx="2"
                        ry="2"
                      ></rect>
                      <line x1="16" y1="2" x2="16" y2="6"></line>
                      <line x1="8" y1="2" x2="8" y2="6"></line>
                      <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                  </div>
                </div>
              </div>

              <div>
                <label className="quote-label [display:block] [margin-bottom:8px] [font-weight:600] [font-size:0.9rem]">
                  {data.projectDescriptionLabel}{" "}
                  <span className="quote-required [color:var(--color-accent)]">
                    {data.requiredMarker}
                  </span>
                </label>
                <textarea
                  placeholder={data.projectDescriptionPlaceholder}
                  maxLength={data.messageMaxLength}
                  onChange={(event) => setMessageLength(event.currentTarget.value.length)}
                  rows={5}
                  className="quote-input quote-textarea [width:100%] [padding:12px] [border:1px_solid_var(--color-border)] [border-radius:4px] [resize:vertical]"
                ></textarea>
                <div className="quote-char-count [text-align:right] [font-size:0.8rem] [color:var(--color-text-light)] [margin-top:4px]">
                  {data.messageCountFormat
                    .replace("{count}", String(messageLength))
                    .replace("{limit}", String(data.messageMaxLength))}
                </div>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary quote-submit-btn [display:inline-flex] [align-items:center] [justify-content:center] [background-color:var(--color-accent)] [color:#fff] [padding:14px_28px] [border-radius:4px] [font-weight:500] [font-size:0.95rem] [transition:all_0.3s_ease] max-[768px]:[font-size:0.95rem] max-[768px]:[padding:8px_16px] [width:100%] [padding:16px] [display:flex] [gap:8px] [font-size:1.1rem] [opacity:1] disabled:[opacity:0.7]"
          >
            {isSubmitting ? data.submittingText : data.submitButtonText}
            <svg
              className="button-arrow"
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          </button>

          <div className="quote-disclaimer [display:flex] [align-items:center] [justify-content:center] [gap:8px] [color:var(--color-text-light)] [font-size:0.85rem]">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="2"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
            {data.securityDisclaimer}
          </div>
        </form>
      </div>
    </>
  );
}
