"use client";
import type { CareerFormData } from "@/type/section";
import React, { useState } from "react";

export default function CareerApplyFormSection({
  data,
}: {
  data: CareerFormData;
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
      <div className="apply-form career-apply-wrapper [flex:1] [background-color:var(--color-surface)] [border-radius:8px] [padding:40px] [border:1px_solid_var(--color-border)]">
        <form onSubmit={handleSubmit}>
          {/* Personal Information */}
          <h3 className="career-section-title [font-size:1.25rem] [margin-bottom:24px] [padding-bottom:16px] [border-bottom:1px_solid_var(--color-border)]">
            {data.personalInfoLabel}
          </h3>

          <div className="career-form-group [display:flex] [flex-direction:column] [gap:20px] [margin-bottom:24px]">
            <div>
              <label className="career-label [display:block] [margin-bottom:8px] [font-weight:600] [font-size:0.9rem]">
                {data.fullNameLabel}{" "}
                <span className="career-required [color:var(--color-accent)]">
                  {data.requiredMarker}
                </span>
              </label>
              <input
                type="text"
                placeholder={data.fullNamePlaceholder}
                className="career-input [width:100%] [padding:12px] [border:1px_solid_var(--color-border)] [border-radius:4px]"
              />
            </div>
            <div>
              <label className="career-label [display:block] [margin-bottom:8px] [font-weight:600] [font-size:0.9rem]">
                {data.emailLabel}{" "}
                <span className="career-required [color:var(--color-accent)]">
                  {data.requiredMarker}
                </span>
              </label>
              <input
                type="email"
                placeholder={data.emailPlaceholder}
                className="career-input [width:100%] [padding:12px] [border:1px_solid_var(--color-border)] [border-radius:4px]"
              />
            </div>
            <div>
              <label className="career-label [display:block] [margin-bottom:8px] [font-weight:600] [font-size:0.9rem]">
                {data.phoneLabel}{" "}
                <span className="career-required [color:var(--color-accent)]">
                  {data.requiredMarker}
                </span>
              </label>
              <input
                type="text"
                placeholder={data.phonePlaceholder}
                className="career-input [width:100%] [padding:12px] [border:1px_solid_var(--color-border)] [border-radius:4px]"
              />
            </div>
            <div>
              <label className="career-label [display:block] [margin-bottom:8px] [font-weight:600] [font-size:0.9rem]">
                {data.locationLabel}{" "}
                <span className="career-required [color:var(--color-accent)]">
                  {data.requiredMarker}
                </span>
              </label>
              <input
                type="text"
                placeholder={data.locationPlaceholder}
                className="career-input [width:100%] [padding:12px] [border:1px_solid_var(--color-border)] [border-radius:4px]"
              />
            </div>
          </div>

          {/* Professional Information */}
          <h3 className="career-section-title [font-size:1.25rem] [margin-bottom:24px] [padding-bottom:16px] [border-bottom:1px_solid_var(--color-border)]">
            {data.professionalInfoLabel}
          </h3>

          <div className="career-form-group [display:flex] [flex-direction:column] [gap:20px] [margin-bottom:24px] [margin-bottom:0]">
            <div className="career-form-row [display:flex] [gap:20px]">
              <div className="career-form-col [flex:1]">
                <label className="career-label [display:block] [margin-bottom:8px] [font-weight:600] [font-size:0.9rem]">
                  {data.currentPositionLabel}
                </label>
                <input
                  type="text"
                  placeholder={data.currentPositionPlaceholder}
                  className="career-input [width:100%] [padding:12px] [border:1px_solid_var(--color-border)] [border-radius:4px]"
                />
              </div>
              <div className="career-form-col [flex:1]">
                <label className="career-label [display:block] [margin-bottom:8px] [font-weight:600] [font-size:0.9rem]">
                  {data.totalExperienceLabel}{" "}
                  <span className="career-required [color:var(--color-accent)]">
                    {data.requiredMarker}
                  </span>
                </label>
                <div className="career-input-wrap [position:relative]">
                  <select className="career-input career-select [width:100%] [padding:12px] [border:1px_solid_var(--color-border)] [border-radius:4px] [appearance:none] [background-color:var(--color-surface)]">
                    <option value="">{data.experiencePlaceholder}</option>
                    {data.experienceOptions.map((opt, i: number) => (
                      <option key={i} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <svg
                    className="career-icon [position:absolute] [right:12px] [top:50%] [transform:translateY(-50%)] [color:var(--color-text-light)] [pointer-events:none]"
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

            <div className="career-form-col-half [width:50%] [padding-right:10px]">
              <label className="career-label [display:block] [margin-bottom:8px] [font-weight:600] [font-size:0.9rem]">
                {data.noticePeriodLabel}
              </label>
              <div className="career-input-wrap [position:relative]">
                <select className="career-input career-select [width:100%] [padding:12px] [border:1px_solid_var(--color-border)] [border-radius:4px] [appearance:none] [background-color:var(--color-surface)]">
                  <option value="">{data.noticePeriodPlaceholder}</option>
                  {data.noticePeriodOptions.map((opt, i: number) => (
                    <option key={i} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <svg
                  className="career-icon [position:absolute] [right:12px] [top:50%] [transform:translateY(-50%)] [color:var(--color-text-light)] [pointer-events:none]"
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

            <div>
              <label className="career-label [display:block] [margin-bottom:8px] [font-weight:600] [font-size:0.9rem]">
                {data.uploadResumeLabel}{" "}
                <span className="career-required [color:var(--color-accent)]">
                  {data.requiredMarker}
                </span>
              </label>
              <div className="career-upload-box [border:2px_dashed_var(--color-border)] [border-radius:4px] [padding:32px] [text-align:center] [background-color:var(--color-bg-alt)] [cursor:pointer]">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--color-text-light)"
                  strokeWidth="1.5"
                  className="career-upload-icon [margin-bottom:12px]"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="17 8 12 3 7 8"></polyline>
                  <line x1="12" y1="3" x2="12" y2="15"></line>
                </svg>
                <div className="career-upload-text [font-weight:600] [margin-bottom:4px]">
                  {data.uploadInstruction}
                </div>
                <div className="career-upload-hint [font-size:0.8rem] [color:var(--color-text-light)]">
                  {data.uploadFormats}
                </div>
              </div>
            </div>

            <div>
              <label className="career-label [display:block] [margin-bottom:8px] [font-weight:600] [font-size:0.9rem]">
                {data.coverLetterLabel}
              </label>
              <textarea
                placeholder={data.coverLetterPlaceholder}
                rows={5}
                className="career-input career-textarea [width:100%] [padding:12px] [border:1px_solid_var(--color-border)] [border-radius:4px] [resize:vertical]"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary career-submit-btn [display:inline-flex] [align-items:center] [justify-content:center] [background-color:var(--color-accent)] [color:#fff] [padding:14px_28px] [border-radius:4px] [font-weight:500] [font-size:0.95rem] [transition:all_0.3s_ease] max-[768px]:[font-size:0.95rem] max-[768px]:[padding:8px_16px] [padding:16px_32px] [display:inline-block] [margin-top:16px] [width:fit-content] [opacity:1] disabled:[opacity:0.7]"
            >
              {isSubmitting ? data.submittingText : data.submitButtonText}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
