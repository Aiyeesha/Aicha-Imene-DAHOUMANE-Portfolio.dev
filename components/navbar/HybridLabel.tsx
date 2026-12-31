// Marker for the "Hybrid profile" link, the most prominent nav entry: a small
// cyan→violet dot (the /hybride page's gradient, the two tracks combined)
// before a label styled like the others. The label itself used to be in
// gradient, semibold text on every page, which read as "current page".
// Decorative: the link text already names the page.
export default function HybridLabel({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        aria-hidden="true"
        className="h-2 w-2 shrink-0 rounded-full bg-linear-to-r from-salesforce-500 to-itops-500"
      />
      {label}
    </span>
  );
}
