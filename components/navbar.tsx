import HireMe from "./Plus";
import Logo from "./Logo";
import NavBarMenu from "./navbar_menu";
import Link from "next/link";
import Github from "./Github";

export default function Navbar() {
  return (
    <div className="max-w-screen overflow-x-hidden">
      <div className="fixed inset-x-0 top-0 z-10 border-b border-black/5 dark:border-white/10">
        <div className="bg-white dark:bg-gray-950">
          <div className="flex h-14 items-center justify-between gap-8 px-4 sm:px-6">
            <div className="flex items-center gap-4">
              <Logo />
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
