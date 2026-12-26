type Props = {
  page: number;
  pageSize: number;
  total: number;
  onChange: (page: number) => void;
};

/** First, last and the pages around the current one; null marks a gap. */
function pageList(page: number, count: number): (number | null)[] {
  const out: (number | null)[] = [];
  let last = 0;
  for (let n = 1; n <= count; n++) {
    if (n !== 1 && n !== count && Math.abs(n - page) > 1) continue;
    if (n - last > 1) out.push(null);
    out.push(n);
    last = n;
  }
  return out;
}

export function Pagination({ page, pageSize, total, onChange }: Props) {
  const count = Math.max(1, Math.ceil(total / pageSize));
  const current = Math.min(page, count);
  if (count === 1) return null;

  const from = (current - 1) * pageSize + 1;
  const to = Math.min(current * pageSize, total);

  return (
    <nav aria-label="Pagination" className="mt-8 flex flex-col items-center gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          className="btn-secondary"
          disabled={current === 1}
          onClick={() => onChange(current - 1)}
        >
          Previous
        </button>
        {pageList(current, count).map((n, i) =>
          n === null ? (
            <span key={`gap-${i}`} className="text-slate-400">
              …
            </span>
          ) : (
            <button
              key={n}
              type="button"
              className={n === current ? "btn-primary" : "btn-secondary"}
              aria-label={`Page ${n}`}
              aria-current={n === current ? "page" : undefined}
              onClick={() => onChange(n)}
            >
              {n}
            </button>
          ),
        )}
        <button
          type="button"
          className="btn-secondary"
          disabled={current === count}
          onClick={() => onChange(current + 1)}
        >
          Next
        </button>
      </div>
      <p className="text-sm text-slate-500">
        Showing {from}–{to} of {total}
      </p>
    </nav>
  );
}
