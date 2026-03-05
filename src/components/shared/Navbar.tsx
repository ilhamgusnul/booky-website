import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, ShoppingBag, Menu, X, ChevronDown } from "lucide-react";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { UserAvatar } from "@/components/shared/UserAvatar";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { logout } from "@/features/auth/slices/authSlice";
import { useCart } from "@/features/cart/api/useCart";

export function Navbar() {
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { data: cartData } = useCart(isAuthenticated);
  const cartCount = cartData?.data?.itemCount || 0;
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setIsMobileSearchOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <BrandLogo />

        {/* Desktop Search Bar */}
        <div className="hidden md:flex flex-1 max-w-xl mx-auto px-4">
          <form onSubmit={handleSearch} className="w-full relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search book"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 rounded-full bg-muted border-border focus-visible:ring-primary h-10"
            />
          </form>
        </div>

        {/* Mobile Search Expanded Overlay */}
        {isMobileSearchOpen && (
          <div className="absolute inset-0 bg-background z-50 flex items-center justify-between px-4 gap-3 md:hidden">
            <div onClick={() => setIsMobileSearchOpen(false)}>
              <BrandLogo withText={false} />
            </div>
            <form onSubmit={handleSearch} className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search book"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 rounded-full bg-muted border-border focus-visible:ring-primary h-10"
                autoFocus
              />
            </form>
            <button
              type="button"
              onClick={() => setIsMobileSearchOpen(false)}
              className="shrink-0 p-2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        )}

        {/* Right Actions */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          {/* Mobile Search Icon */}
          <button
            type="button"
            className="md:hidden p-2 text-brand-neutral-700 hover:text-foreground"
            onClick={() => setIsMobileSearchOpen(true)}
          >
            <Search className="h-[22px] w-[22px]" />
          </button>

          {/* Cart Icon */}
          <Link
            to="/cart"
            className="relative p-2 text-brand-neutral-700 hover:text-primary transition-colors"
          >
            <ShoppingBag className="h-[22px] w-[22px]" />
            {cartCount > 0 && (
              <span className="absolute top-[2px] right-0 translate-x-1 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-white border-2 border-background">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Auth Section */}
          {isAuthenticated ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div className="flex items-center gap-2 cursor-pointer hover:bg-muted p-1 pr-2 rounded-full transition-colors border border-transparent hover:border-border ml-1">
                  <UserAvatar user={user} />
                  <span className="hidden md:inline-block text-sm font-semibold text-brand-neutral-700 max-w-[100px] truncate">
                    {user?.name}
                  </span>
                  <ChevronDown className="hidden md:block h-4 w-4 text-muted-foreground" />
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-[calc(100vw-2rem)] sm:w-56 mt-2 p-2 font-semibold"
              >
                {user?.role === "ADMIN" && (
                  <DropdownMenuItem
                    asChild
                    className="cursor-pointer py-2.5 px-3 text-base"
                  >
                    <Link to="/admin/dashboard">Admin Dashboard</Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem
                  asChild
                  className="cursor-pointer py-2.5 px-3 text-base"
                >
                  <Link to="/profile?tab=profile">Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuItem
                  asChild
                  className="cursor-pointer py-2.5 px-3 text-base"
                >
                  <Link to="/profile?tab=borrowed">Borrowed List</Link>
                </DropdownMenuItem>
                <DropdownMenuItem
                  asChild
                  className="cursor-pointer py-2.5 px-3 text-base"
                >
                  <Link to="/profile?tab=reviews">Reviews</Link>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="cursor-pointer py-2.5 px-3 text-base text-destructive focus:text-destructive focus:bg-destructive/10 mt-1"
                >
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              {/* Desktop Before Login */}
              <div className="hidden md:flex items-center gap-3 ml-2">
                <Button
                  variant="outline"
                  asChild
                  className="rounded-full px-6 h-11 font-semibold text-brand-neutral-700 hover:text-foreground border-brand-neutral-300"
                >
                  <Link to="/login">Login</Link>
                </Button>
                <Button
                  asChild
                  className="rounded-full px-6 h-11 font-semibold text-white"
                >
                  <Link to="/register">Register</Link>
                </Button>
              </div>

              {/* Mobile Before Login (Hamburger) */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="md:hidden p-2 text-brand-neutral-700 ml-1 hover:text-foreground">
                    <Menu className="h-[24px] w-[24px]" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="center"
                  className="flex w-screen mt-2 p-2 gap-4 items-center justify-center"
                >
                  <DropdownMenuItem asChild>
                    <Button
                      variant="outline"
                      asChild
                      className="flex-1 max-w-56 rounded-full px-6 h-11 font-semibold text-brand-neutral-700 hover:text-foreground border-brand-neutral-300"
                    >
                      <Link to="/login">Login</Link>
                    </Button>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Button
                      asChild
                      className="flex-1 max-w-56 rounded-full px-6 h-11 font-semibold text-white"
                    >
                      <Link to="/register">Register</Link>
                    </Button>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
