import Link from 'next/link';
import React from 'react';
import { GoTriangleDown, GoTriangleUp } from 'react-icons/go';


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

    const { id, today, image, nameBn, change: { pct } } = product;

    return (
        <Link href={`/productdetails/${id}`}>
            <div className="bg-white rounded-2xl p-10  hover:bg-gray-200 hover:cursor-pointer ">
                <div className="flex items-center gap-x-3">
                    <div className='bg-gray-100 w-13 h-13 rounded-2xl flex justify-center items-center'>
                        <p className="rounded-xl">{image}</p>
                    </div>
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
                                <div className="flex gap-x-1 items-center bg-gray-50 w-full h-13 rounded-2xl py-2 px-1">
                                    <GoTriangleUp className="text-red-600 text-4xl" />
                                    <p className="text-red-600 text-xl">
                                        {Number(pct).toLocaleString('bn-BD')} %
                                    </p>
                                </div>
                            )}
                            {pct < 0 && (
                                <div className="flex gap-x-1 items-center bg-gray-50 w-full h-13 rounded-2xl py-2 px-1">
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
