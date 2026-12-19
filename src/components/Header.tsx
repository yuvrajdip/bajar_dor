import Image from 'next/image';
import Link from 'next/link';
import Headlines from './Headlines';
import UserInfo from './UserInfo';
import CategoryNav from './CategoryNav';

interface ICategory {
    id: string;
    slug: string;
    nameBn: string;
    icon: string;
}

const Header = async () => {
    const res = await fetch("https://openapi.programming-hero.com/api/bazardor/categories");

    const categories: ICategory[] = await res.json();

    const date = new Date().toLocaleDateString("bn-BD", {
        dateStyle: "full",
    });

    return (
        <div className="my-7">

            {/* Top Header */}
            <div className="flex justify-between max-w-7xl mx-auto">

                <div className="flex gap-5">
                    <Image
                        src="/logo_icon.png"
                        alt="Logo"
                        width={50}
                        height={50}
                        className="bg-green-400 w-20 h-auto rounded-lg opacity-80"
                    />

                    <div>
                        <Link href="/">
                            <p className="font-semibold text-3xl">
                                বাজার দর
                            </p>

                            <div className="flex gap-2 items-center">
                                <p>তারিখ :</p>
                                <p>{date}</p>
                            </div>
                        </Link>
                    </div>
                </div>

                <UserInfo />

            </div>

            {/* Client Component */}
            <CategoryNav categories={categories} />

            <Headlines />

        </div>
    );
};

export default Header;


