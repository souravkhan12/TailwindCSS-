import Link from "next/link";

interface NavBarMenuProps {
  href: string;
  content: string;
}

export default function NavBarMenu({ href, content }: NavBarMenuProps) {
  return (
    <Link href={href} className="text-sm/6 text-gray-950 dark:text-white ">
      {content}
    </Link>
  );
}
