import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../api/useCart";
import { useRemoveFromCart } from "../api/useRemoveFromCart";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { EmptyState } from "@/components/shared/EmptyState";
import { Separator } from "@/components/ui/separator";
import { CartItemRow } from "../components/CartItemRow";

export function CartPage() {
  const navigate = useNavigate();
  const { data, isLoading } = useCart();
  const removeFromCart = useRemoveFromCart();

  const cartItems = data?.data?.items || [];
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());

  const allSelected =
    cartItems.length > 0 && selectedIds.size === cartItems.length;

  const toggleAll = () => {
    if (allSelected) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(cartItems.map((item) => item.id)));
    }
  };

  const toggleItem = (id: number) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const selectedCount = selectedIds.size;

  const handleBorrow = () => {
    if (selectedCount === 0) return;
    const itemIds = Array.from(selectedIds).join(",");
    navigate(`/checkout?itemIds=${itemIds}`);
  };

  if (isLoading) return <LoadingSpinner className="min-h-[50vh]" />;

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-6">
        <h1 className="text-display-sm sm:text-display-md font-bold text-foreground mb-6">
          My Cart
        </h1>
        <EmptyState
          title="Cart is empty"
          description="Browse books and add them to your cart."
        />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-display-sm sm:text-display-md font-bold text-foreground mb-6">
        My Cart
      </h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items List */}
        <div className="flex-1 space-y-4 pb-24 lg:pb-0">
          {/* Select All */}
          <label className="flex items-center gap-3 cursor-pointer">
            <Checkbox checked={allSelected} onCheckedChange={toggleAll} />
            <span className="text-sm font-medium text-foreground">
              Select All
            </span>
          </label>

          {/* Items */}
          {cartItems.map((item, index) => (
            <>
              <CartItemRow
                key={item.id}
                item={item}
                isSelected={selectedIds.has(item.id)}
                onToggle={() => toggleItem(item.id)}
                onRemove={() => removeFromCart.mutate(item.id)}
              />
              {index < cartItems.length - 1 && <Separator />}
            </>
          ))}
        </div>

        {/* Loan Summary Sidebar — Desktop only */}
        <div className="hidden lg:block w-80 shrink-0">
          <div className="shadow-sm rounded-xl p-6 sticky top-24 space-y-4">
            <h3 className="text-md font-bold text-foreground">Loan Summary</h3>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Total Book</span>
              <span className="font-semibold text-foreground">
                {selectedCount} items
              </span>
            </div>
            <Button
              onClick={handleBorrow}
              disabled={selectedCount === 0}
              className="w-full rounded-full h-11 font-semibold"
            >
              Borrow Book
            </Button>
          </div>
        </div>
      </div>

      {/* Floating Bottom Bar — Mobile only */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-background border-t border-border px-4 py-3 flex items-center justify-between z-50">
        <div>
          <p className="text-xs text-muted-foreground font-medium">
            Total Book
          </p>
          <p className="text-sm font-bold text-foreground">
            {selectedCount} Items
          </p>
        </div>
        <Button
          onClick={handleBorrow}
          disabled={selectedCount === 0}
          className="rounded-full px-6 h-10 font-semibold"
        >
          Borrow Book
        </Button>
      </div>
    </div>
  );
}
