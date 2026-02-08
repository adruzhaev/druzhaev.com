import cn from "classnames";

export interface H2Props {
  className?: string;
  title: string;
}

export const H2 = ({ className, title }: H2Props) => {
  return (
    <h2 className={cn("text-sm font-medium tracking-wide mb-8", className)}>
      {title}
    </h2>
  );
};
