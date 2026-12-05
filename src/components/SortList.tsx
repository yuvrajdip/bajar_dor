'use client';

import React, { useState } from 'react';
import PriceCard from "../components/PriceCard";

export default function SortList({ items }) {
    const [sortOrder, setSortOrder] = useState('default');

    const sortedItems = [...items].sort((a, b) => {

        const priceA = Number(a.today ?? a.price ?? 0);
        const priceB = Number(b.today ?? b.price ?? 0);

        if (sortOrder === 'asc') return priceA - priceB; // ছোট থেকে বড়
        if (sortOrder === 'desc') return priceB - priceA; // বড় থেকে ছোট
        return 0;
    });

    return (
        // <div className='relative'>
        <div>
            {/* ড্রপডাউন */}
            <div className='text-right'>
                <select
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                    // className="border p-2 rounded mb-4 absolute right-5 top-5"
                    className="border p-2 rounded mb-4"
                >
                    <option value="default">Default Order</option>
                    <option value="asc">ছোট থেকে বড়</option>
                    <option value="desc">বড় থেকে ছোট</option>
                </select>
            </div>

            {/* লিস্ট */}
            <ul className="grid grid-cols-3 gap-5">
                {sortedItems.map((product, idx) => (
                    // <li key={item._id || item.id || i} className="border p-3 rounded">
                    //     {item.nameBn || item.productNameBn || item.name || 'No Name'} — ৳
                    //     {item.today ?? item.price ?? 0}

                    // </li>
                    <PriceCard key={idx} product={product}></PriceCard>
                ))}
            </ul>
        </div>
    );
}
