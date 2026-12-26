import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { api } from "@/lib/api";
import { Pagination } from "@/components/Pagination";
import { RequestTile } from "@/components/RequestTile";
import type { TestRequest } from "@/types/api";

const PAGE_SIZE = 50;

export function HomePage() {
  // Filters and page live in the URL, so browser Back from a listing returns
  // to the same place.
  const [search, setSearch] = useSearchParams();
  const category = search.get("category") ?? "";
  const location = search.get("location") ?? "";
  const hasOpenSlots = search.get("open") === "1";
  const sort = search.get("sort") === "fewest-slots" ? "fewest-slots" : "newest";
  const page = Math.max(1, Math.floor(Number(search.get("page"))) || 1);

  // Changing any filter goes back to page 1.
  const setFilter = (key: string, value: string) =>
    setSearch(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value) next.set(key, value);
        else next.delete(key);
        next.delete("page");
        return next;
      },
      { replace: true },
    );

  const goToPage = (n: number, replace = false) => {
    setSearch(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (n > 1) next.set("page", String(n));
        else next.delete("page");
        return next;
      },
      { replace },
    );
    window.scrollTo({ top: 0 });
  };

  const params = new URLSearchParams({
    sort,
    limit: String(PAGE_SIZE),
    offset: String((page - 1) * PAGE_SIZE),
  });
  if (category) params.set("category", category);
  if (location) params.set("location", location);
  if (hasOpenSlots) params.set("has_open_slots", "true");
  const query = params.toString();

  const { data: result, isLoading, isPlaceholderData, error } = useQuery({
    queryKey: ["requests", query],
    queryFn: () => api.getPage<TestRequest>(`/requests?${query}`),
    placeholderData: keepPreviousData,
  });
  const data = result?.items;
  const total = result?.total ?? 0;
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));

  // A stale link can point past the end; show the last page instead.
  const pastEnd = !!result && !isPlaceholderData && page > pageCount;
  useEffect(() => {
    if (pastEnd) goToPage(pageCount, true);
  }, [pastEnd, pageCount]);

  return (
    <div>
      <div className="mb-6 flex flex-col sm:flex-row gap-3 sm:items-end">
        <div className="flex-1">
          <label className="label">Category</label>
          <input
            className="input"
            placeholder="e.g. Productivity"
            value={category}
            onChange={(e) => setFilter("category", e.target.value)}
          />
        </div>
        <div className="flex-1">
          <label className="label">Location</label>
          <input
            className="input"
            placeholder="e.g. India"
            value={location}
            onChange={(e) => setFilter("location", e.target.value)}
          />
        </div>
        <label className="flex items-center gap-2 text-sm text-slate-700 sm:pb-2">
          <input
            type="checkbox"
            checked={hasOpenSlots}
            onChange={(e) => setFilter("open", e.target.checked ? "1" : "")}
          />
          Open slots only
        </label>
        <div className="sm:w-44">
          <label className="label">Sort by</label>
          <select
            className="input"
            value={sort}
            onChange={(e) => setFilter("sort", e.target.value === "newest" ? "" : e.target.value)}
          >
            <option value="newest">Newest</option>
            <option value="fewest-slots">Fewest slots remaining</option>
          </select>
        </div>
      </div>

      {isLoading && <div className="text-slate-500">Loading…</div>}
      {error && <div className="text-red-600">Failed to load requests.</div>}
      {data && data.length === 0 && !pastEnd && (
        <div className="text-slate-500 text-center py-12">
          {category || location || hasOpenSlots
            ? "No requests match these filters."
            : "No requests yet. Be the first to create one!"}
        </div>
      )}
      {data && data.length > 0 && (
        <>
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 ${isPlaceholderData ? "opacity-60" : ""}`}
          >
            {data.map((r) => (
              <RequestTile key={r.id} req={r} />
            ))}
          </div>
          <Pagination page={page} pageSize={PAGE_SIZE} total={total} onChange={goToPage} />
        </>
      )}
    </div>
  );
}
