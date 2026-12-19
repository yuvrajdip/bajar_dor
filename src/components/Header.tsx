
// 'use client'
// import Image from 'next/image';
// import React from 'react';
// import Headlines from './Headlines';
// import Link from 'next/link';
// import UserInfo from './UserInfo';
// import { usePathname } from 'next/navigation';


// interface ICategory {
//     id: string;
//     slug: string;
//     nameBn: string;
//     icon: string;
// }

// const Header = async () => {
//     const res = await fetch("https://openapi.programming-hero.com/api/bazardor/categories");

//     const data: ICategory[] = await res.json();
//     const categories = data;

//     const date = new Date().toLocaleDateString("bn-BD", {
//         dateStyle: "full",
//     });

//     const pathName = usePathname()

//     return (
//         <div className="my-7">
//             <div className="flex justify-between max-w-7xl mx-auto">

//                 <div className="flex gap-5">
//                     <Image
//                         width={50}
//                         height={50}
//                         alt="Bajar Dor Logo"
//                         src="/logo_icon.png"
//                         loading="eager"
//                         className="bg-[#05893e] rounded-xl"
//                     />
//                     <div>
//                         <Link href={`/`}>
//                             <p className='font-semibold text-3xl'>বাজার দর</p>
//                             <div className='flex gap-2 items-center'>
//                                 <p>তারিখ : </p>
//                                 <p>{date}</p>
//                             </div>
//                         </Link>
//                     </div>
//                 </div>


//                 <div>
//                     <UserInfo></UserInfo>
//                 </div>
//             </div>


//             <div className="flex gap-7 max-w-7xl mx-auto my-5">
//                 <div>
//                     <Link href={'/'}>হোম</Link>
//                 </div>
//                 {categories.map((category) => (
//                     <div key={category.id} className="flex gap-5">
//                         <Link

//                             href={`/categoryDetails/${category.slug}`}
//                             // className="flex items-center justify-center gap-2"
//                             className={`px-4 py-2 rounded-lg transition-all ${pathName == `/categoryDetails/${category.slug}`}`}

//                         >
//                             <div>{category.icon}</div>
//                             <div>{category.nameBn}</div>
//                         </Link>
//                     </div>
//                 ))}
//             </div>


//             <div className="">
//                 <Headlines />
//             </div>
//         </div >
//     );
// };

// export default Header;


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
                        width={80}
                        height={50}
                        alt="Bajar Dor Logo"
                        src="/logo_icon.png"
                        loading="eager"
                        className="bg-green-500 rounded-xl"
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


