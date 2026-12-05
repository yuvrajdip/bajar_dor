import Link from 'next/link';
import React from 'react';
import { GoTriangleDown, GoTriangleUp } from 'react-icons/go';

// ১. API ডেটা অনুযায়ী সঠিক ইন্টারফেস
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

const PriceCard = ({ product }: { product: IProduct }) => {
    // ২. নেস্টেড প্রোপার্টি সঠিকভাবে ডিস্ট্রাকচারিং
    const { id, today, image, nameBn, change: { pct } } = product;

    return (
        <Link href={`/productdetails/${id}`}>
            <div className="bg-white rounded-2xl h-44 w-96 p-4">
                <div className="flex items-center gap-x-3">
                    <p className="rounded-xl">{image}</p>
                    <div className="flex flex-col gap-y-2">
                        <p className="text-xl font-extrabold">{nameBn}</p>
                        <p>প্রতি কেজি</p>
                    </div>
                </div>
                <p className="my-5">আজকের দাম</p>
                <div className="flex justify-between">
                    <div>
                        <span className="font-extrabold text-xl">
                            {Number(today).toLocaleString('bn-BD')}
                        </span>{' '}
                        টাকা
                    </div>
                    <div>
                        <div className="flex gap-x-1 items-center">
                            {pct >= 0 && (
                                <div className="flex gap-x-1 items-center">
                                    <GoTriangleUp className="text-red-600 text-4xl" />
                                    <p className="text-red-600 text-xl">
                                        {Number(pct).toLocaleString('bn-BD')} %
                                    </p>
                                </div>
                            )}
                            {pct < 0 && (
                                <div className="flex gap-x-1 items-center">
                                    <GoTriangleDown className="text-green-600 text-4xl" />
                                    <p className="text-green-600 text-xl">
                                        {Number(pct).toLocaleString('bn-BD')} %
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default PriceCard;
