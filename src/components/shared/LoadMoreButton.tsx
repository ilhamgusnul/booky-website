import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface LoadMoreButtonProps {
  onClick: () => void;
  isLoading?: boolean;
  className?: string;
}

export function LoadMoreButton({
  onClick,
  isLoading,
  className,
}: LoadMoreButtonProps) {
  return (
    <div className={cn("flex justify-center", className)}>
      <Button
        variant="outline"
        onClick={onClick}
        disabled={isLoading}
        className="rounded-full px-8 h-10 font-semibold"
      >
        {isLoading ? "Loading..." : "Load More"}
      </Button>
    </div>
  );
}
