import { Checkbox } from "@/components/ui/checkbox";
import { Trash2 } from "lucide-react";
import type { CartItem } from "../types";

interface CartItemRowProps {
  item: CartItem;
  isSelected: boolean;
  onToggle: () => void;
  onRemove: () => void;
}

export function CartItemRow({
  item,
  isSelected,
  onToggle,
  onRemove,
}: CartItemRowProps) {
  return (
    <div className="flex items-start gap-3 p-4 rounded-xl bg-background">
      <Checkbox
        checked={isSelected}
        onCheckedChange={onToggle}
        className="mt-4"
      />
      <div className="w-20 h-28 overflow-hidden bg-muted shrink-0">
        <img
          src={item.book.coverImage}
          alt={item.book.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1 min-w-0 space-y-0.5">
        {item.book.category && (
          <span className="text-xs font-semibold border p-2 rounded-md">
            {item.book.category.name}
          </span>
        )}
        <h4 className="text-sm font-bold text-foreground truncate mt-2">
          {item.book.title}
        </h4>
        {item.book.author && (
          <p className="text-xs">
            {item.book.author.name}
          </p>
        )}
      </div>
      <button
        onClick={onRemove}
        className="text-muted-foreground hover:text-destructive transition-colors p-1"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
}
