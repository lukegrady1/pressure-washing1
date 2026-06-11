"use client";

import {
  ReactCompareSlider,
  ReactCompareSliderHandle,
  ReactCompareSliderImage,
} from "react-compare-slider";
import { ArrowsHorizontal } from "@phosphor-icons/react";

type Props = {
  beforeSrc: string;
  afterSrc: string;
  alt: string;
  caption: string;
  /** featured = the oversized 16:9 hero slider; false = the smaller 2-up row. */
  featured?: boolean;
};

function Chip({
  label,
  tone,
}: {
  label: string;
  tone: "danger" | "volt";
}) {
  return (
    <span
      className={
        "pointer-events-none absolute top-3 rounded-[4px] px-2 py-1 font-sans text-[0.75rem] font-bold uppercase tracking-[0.04em] text-coal " +
        (tone === "danger" ? "left-3 bg-danger" : "right-3 bg-volt")
      }
    >
      {label}
    </span>
  );
}

// Before/after comparison with a blast-blue handle. The corner chips and
// caption live outside the slider so they don't get clipped.
export function CompareCard({
  beforeSrc,
  afterSrc,
  alt,
  caption,
  featured = false,
}: Props) {
  return (
    <figure className="flex flex-col gap-3">
      <div
        className={
          "relative overflow-hidden rounded-[8px] border border-coal-700 " +
          (featured ? "aspect-video" : "aspect-video")
        }
      >
        <Chip label="Before" tone="danger" />
        <Chip label="After" tone="volt" />
        <ReactCompareSlider
          className="h-full w-full"
          itemOne={
            <ReactCompareSliderImage
              src={beforeSrc}
              alt={`Before — ${alt}`}
              style={{ objectFit: "cover" }}
            />
          }
          itemTwo={
            <ReactCompareSliderImage
              src={afterSrc}
              alt={`After — ${alt}`}
              style={{ objectFit: "cover" }}
            />
          }
          handle={
            <ReactCompareSliderHandle
              buttonStyle={{
                backdropFilter: "none",
                border: 0,
                background: "var(--color-blast)",
                color: "#fff",
                width: 44,
                height: 44,
                boxShadow: "0 0 0 4px rgba(46,168,255,0.25)",
              }}
              linesStyle={{ width: 2, color: "var(--color-blast)" }}
            >
              <ArrowsHorizontal size={22} weight="bold" />
            </ReactCompareSliderHandle>
          }
        />
      </div>
      <figcaption className="font-sans text-[0.875rem] text-steel">
        {caption}
      </figcaption>
    </figure>
  );
}
