// components/Filter.tsx
"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const categories = [
  { label: "All", value: "all" },
  { label: "Beauty", value: "beauty" },
  { label: "Fragrances", value: "fragrances" },
  { label: "Furniture", value: "furniture" },
];

export default function Filter() {
  const router = useRouter();
  const pathName = usePathname();
  const searchParams = useSearchParams();
  const activeFilter = searchParams.get("category") ?? "all";

  function handleFilter(filter: string) {
    const params = new URLSearchParams(searchParams);
    params.set("category", filter);
    router.replace(`${pathName}?${params.toString()}`, { scroll: false });
  }

  return (
    <div className="flex gap-4 justify-center mb-10 p-1 bg-slate-900/50 w-fit mx-auto rounded-xl border border-slate-800">
      {categories.map((cat) => (
        <button
          key={cat.value}
          onClick={() => handleFilter(cat.value)}
          className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
            activeFilter === cat.value
              ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20"
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}