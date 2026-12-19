'use client';

import React, { useState } from 'react';
import PriceCard from '../components/PriceCard';


interface IProduct {
    id: number;
    nameBn: string;
    image: string;
    today: number;
    change: {
        dir: string;
        pct: number;
    };
}


export default function SortList({ items }: { items: IProduct[] }) {
    const [sortOrder, setSortOrder] = useState<string>('default');

    const sortedItems = [...items].sort((a, b) => {

        const priceA = Number(a.today ?? 0);
        const priceB = Number(b.today ?? 0);

        if (sortOrder === 'asc') return priceA - priceB;
        if (sortOrder === 'desc') return priceB - priceA;
        return 0;
    });

    return (
        <div className='mt-14'>

            <div className="text-right">
                <select
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                    className=" p-2 rounded-2xl mb-4 bg-white "
                >
                    <option value="default">ডিফল্ট</option>
                    <option value="asc">ছোট থেকে বড়</option>
                    <option value="desc">বড় থেকে ছোট</option>
                </select>
            </div>


            <ul className="grid grid-cols-3 gap-5">
                {sortedItems.map((product) => (

                    <PriceCard key={product.id} product={product} />
                ))}
            </ul>
        </div>
    );
}
