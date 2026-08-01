/** Inline marker for content the BRD doesn't specify yet, used within otherwise-real pages. */
export function TodoNote({ children }: { children: string }) {
  return (
    <p className="caption rounded-md border border-dashed border-border bg-secondary/40 px-3 py-2 text-left">
      <span className="font-semibold">TODO(BRD):</span> {children}
    </p>
  );
}
