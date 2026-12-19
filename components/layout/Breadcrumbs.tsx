import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbsProps {
  current: string;
}

export function Breadcrumbs({ current }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#4A5668]">
        <li>
          <Link href="/" className="hover:text-[#0B1730] transition-colors">
            Home
          </Link>
        </li>
        <li aria-hidden="true">
          <ChevronRight className="h-3.5 w-3.5 text-[#A9B4C2]" strokeWidth={1.6} />
        </li>
        <li aria-current="page" className="font-medium text-[#0B1730]">
          {current}
        </li>
      </ol>
    </nav>
  );
}
