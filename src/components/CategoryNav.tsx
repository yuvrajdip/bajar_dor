
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface ICategory {
    id: string;
    slug: string;
    nameBn: string;
    icon: string;
}

interface CategoryNavProps {
    categories: ICategory[];
}

const CategoryNav = ({ categories }: CategoryNavProps) => {

    const pathname = usePathname();

    return (
        <div className="flex gap-7 max-w-7xl mx-auto my-5">

            {/* Home */}
            <Link
                href="/"
                className={`px-4 py-2 rounded-lg transition-all ${pathname === "/"
                    ? "border-green-700 border-2"
                    : "text-gray-600 hover:bg-green-100"
                    }`}
            >
                হোম
            </Link>

            {/* Categories */}
            {categories.map((category) => {

                const href = `/categoryDetails/${category.slug}`;

                const isActive = pathname.startsWith(href);

                return (
                    <Link
                        key={category.id}
                        href={href}
                        className={`flex gap-2 px-4 py-2 rounded-lg transition-all ${isActive
                            ? "border-green-700 border-2"
                            : "text-gray-600 hover:bg-green-100"
                            }`}
                    >
                        <span>{category.icon}</span>
                        <span>{category.nameBn}</span>
                    </Link>
                );
            })}

        </div>
    );
};

export default CategoryNav;
