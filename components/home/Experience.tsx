import React, { useState } from "react";
import SectionTitle from "../global/SectionTitle";
import { experiences } from "@/data/content/home";

type ExperienceItem = typeof experiences[number];

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

function parseMonth(value: string): number | null {
    const [month, year] = value.trim().split(/\s+/);
    const monthIndex = MONTHS.indexOf((month || "").slice(0, 3).toLowerCase());
    if (monthIndex < 0 || !year || isNaN(Number(year))) return null;
    return Number(year) * 12 + monthIndex;
}

function splitPeriod(period: string) {
    const [start = "", end = ""] = period.split("-").map((part) => part.trim());
    return { start, end };
}

function isCurrentRole(period: string) {
    return /present/i.test(splitPeriod(period).end);
}

// "Oct 2025 - Apr 2026" -> "7 mos" (inclusive). Ongoing roles return null so the
// server-rendered markup never depends on today's date.
function getDuration(period: string): string | null {
    const { start, end } = splitPeriod(period);
    if (!start || !end || isCurrentRole(period)) return null;
    const from = parseMonth(start);
    const to = parseMonth(end);
    if (from === null || to === null || to < from) return null;
    const total = to - from + 1;
    const years = Math.floor(total / 12);
    const months = total % 12;
    return [
        years ? `${years} yr${years > 1 ? "s" : ""}` : "",
        months ? `${months} mo${months > 1 ? "s" : ""}` : "",
    ]
        .filter(Boolean)
        .join(" ");
}

function LinkIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="exp-cert-icon" aria-hidden="true">
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
        </svg>
    );
}

type RowProps = {
    item: ExperienceItem;
    number: number;
    open: boolean;
    onToggle: () => void;
};

function ExperienceRow({ item, number, open, onToggle }: RowProps) {
    const current = isCurrentRole(item.period);
    const duration = getDuration(item.period);
    const { start, end } = splitPeriod(item.period);
    const companyName = item.company.replace(/^@/, "");
    const id = `exp-${number}`;

    return (
        <article className="exp-item" data-open={open}>
            {/* The toggle button stretches over the whole row (see .exp-toggle::after),
                so the certificate link can live in the row without nesting inside a button. */}
            <div className="exp-head">
                <span className="exp-num" aria-hidden="true">
                    {String(number).padStart(2, "0")}
                </span>

                <div className="exp-main">
                    <h3 className="exp-role">
                        <button
                            type="button"
                            className="exp-toggle"
                            aria-expanded={open}
                            aria-controls={`${id}-panel`}
                            id={`${id}-head`}
                            onClick={onToggle}
                        >
                            <span className="exp-role-text">
                                {item.role}
                                {current && (
                                    <img
                                        className="exp-role-underline"
                                        src="/static/doodles/testimonials/underline.svg"
                                        alt=""
                                        aria-hidden="true"
                                    />
                                )}
                            </span>
                        </button>
                    </h3>
                    <p className="exp-where">
                        <span className="exp-company">{companyName}</span>
                        <span className="exp-sep" aria-hidden="true">/</span>
                        <span>{item.location}</span>
                    </p>
                </div>

                <div className="exp-when">
                    <span className="exp-period">
                        {start} – {end}
                    </span>
                    {current ? (
                        <span className="exp-now">
                            <span className="status-dot" />
                            Now
                        </span>
                    ) : (
                        duration && <span className="exp-duration">{duration}</span>
                    )}  
                </div>

                <div className="exp-actions">
                    {item.certificate && (
                        <a
                            href={item.certificate}
                            target="_blank"
                            rel="noreferrer"
                            className="exp-cert"
                            title="View certificate"
                            aria-label={`View certificate for ${item.role} at ${companyName} (opens in a new tab)`}
                        >
                            <LinkIcon />
                            <span className="exp-cert-text">Certificate</span>
                        </a>
                    )}
                    <span className="exp-plus" aria-hidden="true" />
                </div>
            </div>

            <div className="exp-body" id={`${id}-panel`} role="region" aria-labelledby={`${id}-head`}>
                <div className="exp-body-clip">
                    <div className="exp-body-content">
                        <ol className="exp-points">
                            {item.highlights.map((point, pointIndex) => (
                                <li key={pointIndex}>
                                    <span className="exp-point-n" aria-hidden="true">
                                        {String(pointIndex + 1).padStart(2, "0")}
                                    </span>
                                    <p>{point}</p>
                                </li>
                            ))}
                        </ol>

                        <div className="exp-stack">
                            <span className="exp-stack-label">Stack</span>
                            <p>
                                {item.stack.map((stackItem, stackIndex) => (
                                    <React.Fragment key={stackItem}>
                                        {stackIndex > 0 && <span className="exp-sep"> / </span>}
                                        <span className="exp-stack-item">{stackItem}</span>
                                    </React.Fragment>
                                ))}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </article>
    );
}

function Experience() {
    // Newest first; numbers stay chronological so the first job is always 01.
    const ordered = [...experiences].reverse();
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section id="experience" className="w-full pb-6 sm:pb-8">
            <div className="text-center xl:text-left">
                <SectionTitle title="Experience" />
            </div>

            <div className="relative">
                <img
                    className="sqD hidden sm:block -top-10 -right-4 w-12 rotate-12"
                    src="/static/doodles/skills/star-outline.svg"
                    alt=""
                    aria-hidden="true"
                />
                <div className="exp-list">
                    {ordered.map((item, index) => (
                        <ExperienceRow
                            key={`${item.company}-${item.period}`}
                            item={item}
                            number={ordered.length - index}
                            open={openIndex === index}
                            onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Experience;
