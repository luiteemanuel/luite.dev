import type { RichTextSegment } from "@/data/portfolio";

interface RichTextProps {
  segments: RichTextSegment[];
}

export function RichText({ segments }: RichTextProps) {
  return (
    <>
      {segments.map((seg, idx) =>
        seg.highlight ? (
          <span
            key={idx}
            className="text-terracotta dark:text-[#e88368] font-medium"
          >
            {seg.text}
          </span>
        ) : (
          <span key={idx}>{seg.text}</span>
        ),
      )}
    </>
  );
}
