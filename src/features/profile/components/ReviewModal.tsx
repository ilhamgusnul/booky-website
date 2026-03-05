import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useCreateReview } from "@/features/reviews/api/useCreateReview";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface ReviewModalProps {
  bookId: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ReviewModal({ bookId, open, onOpenChange }: ReviewModalProps) {
  const [star, setStar] = useState(0);
  const [hoverStar, setHoverStar] = useState(0);
  const [comment, setComment] = useState("");
  const createReview = useCreateReview();

  const handleSubmit = () => {
    if (star === 0 || !comment.trim()) return;
    createReview.mutate(
      { bookId, star, comment },
      {
        onSuccess: () => {
          onOpenChange(false);
          setStar(0);
          setComment("");
        },
      },
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Give Review</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 pt-2">
          {/* Star Rating */}
          <div className="text-center space-y-2">
            <p className="text-sm font-semibold text-foreground">Give Rating</p>
            <div className="flex items-center justify-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onMouseEnter={() => setHoverStar(i + 1)}
                  onMouseLeave={() => setHoverStar(0)}
                  onClick={() => setStar(i + 1)}
                  className="p-0.5"
                >
                  <Star
                    className={cn(
                      "w-8 h-8 transition-colors",
                      i < (hoverStar || star)
                        ? "text-brand-accent-yellow fill-brand-accent-yellow"
                        : "text-brand-neutral-300",
                    )}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Comment */}
          <Textarea
            placeholder="Please share your thoughts about this book"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={5}
          />

          {/* Submit */}
          <Button
            onClick={handleSubmit}
            disabled={star === 0 || !comment.trim() || createReview.isPending}
            className="w-full rounded-full h-11 font-semibold"
          >
            {createReview.isPending ? "Sending..." : "Send"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
