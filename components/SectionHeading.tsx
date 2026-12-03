import Ornament from "./Ornament";
import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  line1: React.ReactNode;
  line2?: React.ReactNode;
  align?: "center" | "left";
  as?: "h1" | "h2";
  children?: React.ReactNode;
  className?: string;
};

export default function SectionHeading({ eyebrow, line1, line2, align = "center", as = "h2", children, className = "" }: Props) {
  const Tag = as;
  return (
    <Reveal className={`${align === "center" ? "mx-auto text-center" : "text-left"} max-w-3xl ${className}`}>
      <Ornament align={align} />
      <p className="eyebrow mb-5">{eyebrow}</p>
      <Tag className={as === "h1" ? "h1" : "h2"}>
        <span className="block">{line1}</span>
        {line2 && <span className="grad-text block">{line2}</span>}
      </Tag>
      {children}
    </Reveal>
  );
}
