import HireMe from "@/components/Plus";
import Link from "next/link";
import Github from "@/components/icons/Github";
import NavBarMenu from "@/components/navbar_menu";
import Logo from "@/components/icons/Logo";
import Version from "@/components/icons/version";

export default function Navbar() {
  return (
    <div className="max-w-screen overflow-x-hidden">
      <div className="fixed inset-x-0 top-0 z-10 border-b border-black/5 dark:border-white/10">
        <div className="bg-white dark:bg-gray-950">
          <div className="flex h-14 items-center justify-between gap-8 px-4 sm:px-6">
            <div className="flex items-center gap-4">
              <Logo />
              <button className="flex items-center gap-0.5 rounded-2xl bg-gray-950/5 py-0.5 pr-1.5 pl-2.5 text-xs/5 font-medium text-gray-950 tabular-nums hover:bg-gray-950/7.5 data-active:bg-gray-950/7.5 dark:bg-white/10 dark:text-white dark:hover:bg-white/12.5 dark:data-active:bg-white/12.5">
                <span>v5</span>
                <Version />
              </button>
            </div>
            <div className="flex items-center gap-6">
              <NavBarMenu href="/" content="Docs" />
              <NavBarMenu href="/" content="Blog" />
              <NavBarMenu href="/" content="Showcase" />
              <NavBarMenu href="/" content="Sponsor" />
              <HireMe />
              <Link href="/github.com">
                <Github />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
