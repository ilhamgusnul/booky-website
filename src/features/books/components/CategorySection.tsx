import { useNavigate } from "react-router-dom";
import { CategoryChip } from "@/components/shared/CategoryChip";
import { useCategories } from "@/features/categories/api/useCategories";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";

import fictionIcon from "@/assets/category_fiction-icon.webp";
import nonFictionIcon from "@/assets/category_non-fiction-icon.webp";
import selfImprovementIcon from "@/assets/category_self-improvement-icon.webp";
import financeIcon from "@/assets/category_finance-icon.webp";
import scienceTechIcon from "@/assets/category_science-technology-icon.webp";
import educationIcon from "@/assets/category_education-icon.webp";

const categoryIconMap: Record<string, string> = {
  Fiction: fictionIcon,
  "Non-fiction": nonFictionIcon,
  "Non-Fiction": nonFictionIcon,
  "Self-Improvement": selfImprovementIcon,
  "Self-Improve": selfImprovementIcon,
  Finance: financeIcon,
  "Science & Technology": scienceTechIcon,
  Science: scienceTechIcon,
  Education: educationIcon,
};

function getCategoryIcon(name: string): string {
  return categoryIconMap[name] || educationIcon;
}

export function CategorySection() {
  const navigate = useNavigate();
  const { data, isLoading } = useCategories();

  if (isLoading) return <LoadingSpinner size="sm" className="py-4" />;

  const categories = (data?.data?.categories || []).slice(0, 6);

  return (
    <section className="w-full">
      <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
        {categories.map((cat) => (
          <CategoryChip
            key={cat.id}
            icon={getCategoryIcon(cat.name)}
            label={cat.name}
            onClick={() => navigate(`/search?categoryId=${cat.id}`)}
          />
        ))}
      </div>
    </section>
  );
}
