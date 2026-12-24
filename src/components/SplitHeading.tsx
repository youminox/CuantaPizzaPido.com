interface SplitHeadingProps {
  as?: "h1" | "h2" | "h3";
  text: string;
  highlight?: string;
  className?: string;
}

export default function SplitHeading({
  as = "h2",
  text,
  highlight,
  className = "",
}: SplitHeadingProps) {
  const Tag = as;
  if (!highlight) {
    return <Tag className={className}>{text}</Tag>;
  }
  const idx = text.toLowerCase().indexOf(highlight.toLowerCase());
  if (idx === -1) {
    return <Tag className={className}>{text}</Tag>;
  }
  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + highlight.length);
  const after = text.slice(idx + highlight.length);

  return (
    <Tag className={className}>
      {before}
      <span className="text-[#D94E34]">{match}</span>
      {after}
    </Tag>
  );
}
