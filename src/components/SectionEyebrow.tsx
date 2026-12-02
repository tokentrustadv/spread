export function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-hot">
      <span className="h-px w-5 bg-hot" aria-hidden="true" />
      {children}
    </p>
  );
}
