import { BrandLogo } from "./BrandLogo";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  TikTokIcon,
} from "./LocalIcons";

export function Footer() {
  return (
    <footer className="w-full bg-background border-t border-border py-12 md:py-16">
      <div className="container mx-auto px-4 flex flex-col items-center text-center">
        <BrandLogo isLink={true} className="mb-6 justify-center" />

        <p className="max-w-3xl text-sm md:text-md text-brand-neutral-700 mb-10 font-medium">
          Discover inspiring stories & timeless knowledge, ready to borrow
          anytime. Explore online or visit our nearest library branch.
        </p>

        <div className="flex flex-col items-center gap-4">
          <span className="text-sm font-bold text-foreground">
            Follow on Social Media
          </span>
          <div className="flex items-center gap-4">
            <SocialLink
              href="#"
              icon={<FacebookIcon className="w-[18px] h-[18px]" />}
            />
            <SocialLink
              href="#"
              icon={<InstagramIcon className="w-[18px] h-[18px]" />}
            />
            <SocialLink
              href="#"
              icon={<LinkedinIcon className="w-[18px] h-[18px]" />}
            />
            <SocialLink
              href="#"
              icon={<TikTokIcon className="w-[18px] h-[18px]" />}
            />
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center w-10 h-10 rounded-full border border-border text-foreground hover:bg-muted transition-colors"
    >
      {icon}
    </a>
  );
}
