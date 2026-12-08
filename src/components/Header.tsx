import Image from 'next/image';
import React from 'react';
import Headlines from './Headlines';
import Link from 'next/link';


interface ICategory {
    id: string;
    slug: string;
    nameBn: string;
    icon: string;
}

const Header = async () => {
    const res = await fetch("https://openapi.programming-hero.com/api/bazardor/categories");

    const data: ICategory[] = await res.json();
    const categories = data;

    return (
        <div className="my-7">
            <div className="flex justify-between max-w-7xl mx-auto">

                <div className="flex gap-5">
                    <Image
                        width={50}
                        height={50}
                        alt="Bajar Dor Logo"
                        src="/logo_icon.png"
                        loading="eager"
                        className="bg-[#05893e] rounded-xl"
                    />
                    <div>
                        <p>বাজার দর</p>
                        <p>তারিখ</p>
                    </div>
                </div>


                <div>
                    <Link href="/signup">
                        <button className='bg-green-700 text-white cursor-pointer p-2 rounded-lg'>সাইন-আপ </button>
                    </Link>
                    /
                    <Link href="/signin">
                        <button className='bg-green-700 text-white cursor-pointer p-2 rounded-lg'>সাইন-ইন</button>
                    </Link>
                </div>
            </div>


            <div className="flex gap-7 max-w-7xl mx-auto my-5">
                {categories.map((category) => (
                    <div key={category.id} className="flex gap-5">
                        <Link
                            href={`/categoryDetails/${category.slug}`}
                            className="flex items-center justify-center gap-2"
                        >
                            <div>{category.icon}</div>
                            <div>{category.nameBn}</div>
                        </Link>
                    </div>
                ))}
            </div>


            <div className="my-5">
                <Headlines />
            </div>
        </div>
    );
};

export default Header;
