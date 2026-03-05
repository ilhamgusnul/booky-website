import { useSearchParams, Link } from "react-router-dom";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";

export function SuccessPage() {
  const [searchParams] = useSearchParams();
  const returnDateStr = searchParams.get("returnDate");

  const returnDate = returnDateStr
    ? formatDate(returnDateStr, "D MMMM YYYY")
    : "";

  return (
    <div className="container mx-auto px-4 py-16 flex flex-col items-center justify-center min-h-[60vh] text-center">
      {/* Success Icon */}
      <div className="relative flex items-center justify-center mb-16">
        {/* Outerrings */}
        <div className="absolute w-36 h-36 rounded-full border border-border opacity-50" />
        <div className="absolute w-30 h-30 rounded-full border border-border opacity-70" />
        <div className="absolute w-24 h-24 rounded-full border border-border opacity-90" />
        {/* Core blue circle */}
        <div className="relative z-10 w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-lg">
          <Check className="w-8 h-8 text-white" strokeWidth={2.5} />
        </div>
      </div>

      {/* Title */}
      <h1 className="text-display-sm sm:text-display-md font-bold text-foreground mb-3">
        Borrowing Successful!
      </h1>

      {/* Description */}
      <p className="text-sm font-semibold max-w-lg mb-8">
        Your book has been successfully borrowed. Please return it by{" "}
        <span className="text-destructive font-semibold">{returnDate}</span>
      </p>

      {/* CTA */}
      <Button asChild className="rounded-full px-10 h-11 font-semibold">
        <Link to="/profile?tab=borrowed">See Borrowed List</Link>
      </Button>
    </div>
  );
}
