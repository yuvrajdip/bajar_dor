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
        <div>

            <div className="text-right">
                <select
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                    className="border p-2 rounded mb-4"
                >
                    <option value="default">Default Order</option>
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
