/** Circle with a company or school initial, used in place of a logo. */
export function Monogram({ name }: { name: string }) {
  return (
    <div
      aria-hidden="true"
      className="size-8 md:size-10 border rounded-full shadow ring-2 ring-border bg-muted flex-none flex items-center justify-center text-sm font-semibold text-muted-foreground"
    >
      {name[0]}
    </div>
  );
}
