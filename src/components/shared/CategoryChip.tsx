import { cn } from "@/lib/utils";

interface CategoryChipProps {
  icon: string;
  label: string;
  isActive?: boolean;
  onClick?: () => void;
}

export function CategoryChip({
  icon,
  label,
  isActive,
  onClick,
}: CategoryChipProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex flex-col gap-2 p-2 md:p-4 rounded-2xl transition-all w-full text-left bg-background shadow-sm hover:shadow-md",
        isActive && "ring-2 ring-primary/30",
      )}
    >
      {/* Icon container */}
      <div className="w-full rounded-xl bg-brand-primary-200 flex items-center justify-center overflow-hidden">
        <img
          src={icon}
          alt={label}
          className="w-[50%] h-[50%] object-contain drop-shadow"
        />
      </div>

      {/* Label */}
      <span className="mt-2 text-sm md:text-md font-bold text-foreground px-0.5 pb-0.5 leading-snug">
        {label}
      </span>
    </button>
  );
}
