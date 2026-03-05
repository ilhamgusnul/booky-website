import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn, getInitials } from "@/lib/utils";

interface UserAvatarProps {
  user?: {
    name?: string;
    profilePhoto?: string | null;
  } | null;
  className?: string;
  fallbackClassName?: string;
}

export function UserAvatar({
  user,
  className,
  fallbackClassName,
}: UserAvatarProps) {

  return (
    <Avatar className={cn("h-8 w-8 border", className)}>
      {user?.profilePhoto && (
        <AvatarImage
          src={user.profilePhoto}
          alt={user?.name || "User avatar"}
          className="object-cover"
        />
      )}
      <AvatarFallback
        className={cn(
          "bg-brand-primary-100 text-primary font-semibold text-xs",
          fallbackClassName,
        )}
      >
        {getInitials(user?.name)}
      </AvatarFallback>
    </Avatar>
  );
}
