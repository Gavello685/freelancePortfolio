import type { ReactNode } from "react";

type MdProps = {
  children?: ReactNode;
  className?: string;
  href?: string;
};

export const mdxComponents = {
  h2: (props: MdProps) => (
    <h2
      className="mt-10 font-display text-[22px] font-semibold tracking-tight"
      {...props}
    />
  ),
  h3: (props: MdProps) => (
    <h3 className="mt-6 font-display text-lg font-semibold" {...props} />
  ),
  p: (props: MdProps) => (
    <p className="mt-4 text-base leading-relaxed" {...props} />
  ),
  ul: (props: MdProps) => (
    <ul className="mt-4 list-disc space-y-2 pl-5 text-base" {...props} />
  ),
  ol: (props: MdProps) => (
    <ol className="mt-4 list-decimal space-y-2 pl-5 text-base" {...props} />
  ),
  a: (props: MdProps) => (
    <a className="text-signal underline-offset-4 hover:underline" {...props} />
  ),
  strong: (props: MdProps) => <strong className="font-bold" {...props} />,
  code: (props: MdProps) => (
    <code
      className="rounded bg-paper px-1 py-0.5 font-mono text-[0.9em]"
      {...props}
    />
  ),
};
