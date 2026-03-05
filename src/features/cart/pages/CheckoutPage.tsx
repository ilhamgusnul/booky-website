import { useState, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useCheckoutPayload } from "../api/useCheckoutPayload";
import { useBorrowFromCart } from "@/features/loans/api/useBorrowFromCart";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { formatDate } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";

export function CheckoutPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const selectedItemIdsParam = searchParams.get("itemIds") || "";
  const selectedItemIds = useMemo(
    () => selectedItemIdsParam.split(",").filter(Boolean).map(Number),
    [selectedItemIdsParam],
  );

  const { data, isLoading } = useCheckoutPayload();
  const borrowFromCart = useBorrowFromCart();

  const [borrowDate, setBorrowDate] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [duration, setDuration] = useState(3);
  const [agreeReturn, setAgreeReturn] = useState(false);
  const [agreePolicy, setAgreePolicy] = useState(false);

  const user = data?.data?.user;
  const allItems = data?.data?.items || [];
  const items = allItems.filter((item) => selectedItemIds.includes(item.id));

  const returnDate = useMemo(() => {
    const date = new Date(borrowDate);
    date.setDate(date.getDate() + duration);
    return date;
  }, [borrowDate, duration]);

  const canSubmit = agreeReturn && agreePolicy && items.length > 0;

  const handleSubmit = () => {
    if (!canSubmit) return;
    borrowFromCart.mutate(
      {
        itemIds: selectedItemIds,
        days: duration,
        borrowDate,
      },
      {
        onSuccess: () => {
          navigate(`/success?returnDate=${returnDate.toISOString()}`);
        },
      },
    );
  };

  if (isLoading) return <LoadingSpinner className="min-h-[50vh]" />;

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-display-sm sm:text-display-md font-bold text-foreground mb-8">
        Checkout
      </h1>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Left: User Info + Book List */}
        <div className="flex-1 space-y-8">
          {/* User Information */}
          <section>
            <h2 className="text-lg font-bold text-foreground mb-4">
              User Information
            </h2>
            <div>
              <div className="flex items-center justify-between py-3 text-sm">
                <span className="text-muted-foreground">Name</span>
                <span className="font-semibold text-foreground">{user?.name}</span>
              </div>
              <div className="flex items-center justify-between py-3 text-sm">
                <span className="text-muted-foreground">Email</span>
                <span className="font-semibold text-foreground">{user?.email}</span>
              </div>
              <div className="flex items-center justify-between py-3 text-sm">
                <span className="text-muted-foreground">Nomor Handphone</span>
                <span className="font-semibold text-foreground">{user?.nomorHandphone}</span>
              </div>
            </div>
          </section>

          <Separator />

          {/* Book List */}
          <section>
            <h2 className="text-lg font-bold text-foreground mb-4">
              Book List
            </h2>
            <div className="divide-y divide-border">
              {items.map((item) => (
                <div key={item.id} className="flex items-start gap-4 py-4">
                  <div className="w-[72px] h-[100px] overflow-hidden bg-muted shrink-0">
                    <img
                      src={item.book.coverImage}
                      alt={item.book.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 space-y-1">
                    {item.book.category && (
                      <span className="text-xs font-semibold border border-border px-2 py-0.5 rounded-md inline-block">
                        {item.book.category.name}
                      </span>
                    )}
                    <h4 className="text-sm font-bold text-foreground">
                      {item.book.title}
                    </h4>
                    {item.book.author && (
                      <p className="text-xs text-muted-foreground">
                        {item.book.author.name}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right: Borrow Form */}
        <div className="w-full lg:w-[450px] shrink-0">
          <div className="shadow-sm rounded-2xl p-6 space-y-5 sticky top-24">
            <h3 className="text-lg font-bold text-foreground">
              Complete Your Borrow Request
            </h3>

            {/* Borrow Date */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-foreground">
                Borrow Date
              </label>
              <div className="relative">
                <Input
                  type="date"
                  value={borrowDate}
                  onChange={(e) => setBorrowDate(e.target.value)}
                  className="rounded-lg h-11"
                />
              </div>
            </div>

            {/* Borrow Duration */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground">
                Borrow Duration
              </label>
              <div className="space-y-2">
                {[3, 5, 10].map((d) => (
                  <label key={d} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="duration"
                      value={d}
                      checked={duration === d}
                      onChange={() => setDuration(d)}
                      className="w-4 h-4 accent-primary"
                    />
                    <span className="text-sm text-foreground">{d} Days</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Return Date Notice */}
            <div className="bg-brand-primary-100 rounded-lg p-4 space-y-1">
              <p className="text-sm font-bold text-foreground">Return Date</p>
              <p className="text-sm text-brand-neutral-700">
                Please return the book no later than{" "}
                <span className="text-destructive font-semibold wrap-break-word">
                  {formatDate(returnDate.toISOString(), "D MMMM YYYY")}
                </span>
              </p>
            </div>

            {/* Agreement Checkboxes */}
            <div className="space-y-3">
              <label className="flex items-start gap-2 cursor-pointer">
                <Checkbox
                  checked={agreeReturn}
                  onCheckedChange={(v) => setAgreeReturn(!!v)}
                  className="mt-0.5 shrink-0"
                />
                <span className="text-sm text-brand-neutral-700 leading-snug">
                  I agree to return the book(s) before the due date.
                </span>
              </label>
              <label className="flex items-start gap-2 cursor-pointer">
                <Checkbox
                  checked={agreePolicy}
                  onCheckedChange={(v) => setAgreePolicy(!!v)}
                  className="mt-0.5 shrink-0"
                />
                <span className="text-sm text-brand-neutral-700 leading-snug">
                  I accept the library borrowing policy.
                </span>
              </label>
            </div>

            {/* Submit */}
            <Button
              onClick={handleSubmit}
              disabled={!canSubmit || borrowFromCart.isPending}
              className="w-full rounded-full h-11 font-semibold"
            >
              {borrowFromCart.isPending ? "Processing..." : "Confirm & Borrow"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
