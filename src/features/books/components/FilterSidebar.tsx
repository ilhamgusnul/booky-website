import { useCategories } from "@/features/categories/api/useCategories";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";

interface FilterSidebarProps {
  selectedCategoryId: number | null;
  onCategoryChange: (id: number | null) => void;
  selectedMinRating: number | null;
  onRatingChange: (rating: number | null) => void;
}

export function FilterSidebar({
  selectedCategoryId,
  onCategoryChange,
  selectedMinRating,
  onRatingChange,
}: FilterSidebarProps) {
  const { data, isLoading } = useCategories();
  const categories = data?.data?.categories || [];

  const ratings = [5, 4, 3, 2, 1];

  return (
    <aside className="w-full md:w-56 h-max shrink-0 shadow-sm rounded-xl p-4">
      <h3 className="text-sm font-bold text-foreground uppercase tracking-wide mb-4">
        Filter
      </h3>

      {/* Category Filter */}
      <div className="mb-6">
        <h4 className="text-sm font-bold text-foreground mb-3">Category</h4>
        {isLoading ? (
          <LoadingSpinner size="sm" className="py-2" />
        ) : (
          <div className="space-y-2">
            {categories.map((cat) => (
              <label
                key={cat.id}
                className="flex items-center gap-2 cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={selectedCategoryId === cat.id}
                  onChange={() =>
                    onCategoryChange(
                      selectedCategoryId === cat.id ? null : cat.id,
                    )
                  }
                  className="w-4 h-4 rounded border-brand-neutral-300 text-primary focus:ring-primary"
                />
                <span className="text-sm text-brand-neutral-700 group-hover:text-foreground">
                  {cat.name}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      <Separator />

      {/* Rating Filter */}
      <div className="mt-6">
        <h4 className="text-sm font-bold text-foreground mb-3">Rating</h4>
        <div className="space-y-2">
          {ratings.map((r) => (
            <label
              key={r}
              className="flex items-center gap-2 cursor-pointer group"
            >
              <input
                type="checkbox"
                checked={selectedMinRating === r}
                onChange={() =>
                  onRatingChange(selectedMinRating === r ? null : r)
                }
                className="w-4 h-4 rounded border-brand-neutral-300 text-primary focus:ring-primary"
              />
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "w-3.5 h-3.5",
                      i < r
                        ? "text-brand-accent-yellow fill-brand-accent-yellow"
                        : "text-brand-neutral-300",
                    )}
                  />
                ))}
                <span className="text-xs text-brand-neutral-700 ml-1">{r}</span>
              </div>
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}
