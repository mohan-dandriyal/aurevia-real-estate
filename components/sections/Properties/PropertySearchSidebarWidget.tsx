import { Search } from "lucide-react";
import type { PropertySearchData } from "@/type/section";
import { pill } from "../Home/HomeStyles";

export default function PropertySearchSidebarWidget({
  data,
  action,
  locations,
  query,
  place,
  stacked = false,
}: {
  data: PropertySearchData;
  action: string;
  locations: string[];
  query: string;
  place: string;
  stacked?: boolean;
}) {
  const field =
    "block min-h-11 w-full border border-border bg-surface px-3 text-sm text-text";
  const label =
    "grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wide text-text-light";

  return (
    <form
      key={`${query}|${place}`}
      action={action}
      method="get"
      className={`prop-search-sidebar grid items-end gap-3 border border-border bg-surface p-4 lg:p-5 ${stacked ? "" : "sm:grid-cols-[1fr_.65fr_auto]"}`}
    >
      <label className={label}>
        {data.searchLabel}
        <input
          type="search"
          name="q"
          defaultValue={query}
          placeholder={data.searchPlaceholder}
          className={field}
        />
      </label>
      <label className={label}>
        {data.locationLabel}
        <select name="location" defaultValue={place} className={field}>
          <option value="">{data.allLocationsLabel}</option>
          {locations.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>
      <button type="submit" className={pill}>
        <Search size={16} aria-hidden="true" /> {data.searchButtonLabel}
      </button>
    </form>
  );
}
