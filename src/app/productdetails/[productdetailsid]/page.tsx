import React from 'react';
import { GoTriangleDown, GoTriangleUp } from 'react-icons/go';


interface IMarket {
    market: string;
    division: string;
    min: number;
    max: number;
}


interface IProductDetails {
    id: number;
    nameBn: string;
    categoryNameBn: string;
    image: string;
    today: number;
    yesterday: number;
    change: {
        dir: string;
        pct: number;
    };
    markets: IMarket[];
}


const ProductDetailsPage = async ({
    params,
}: {
    params: Promise<{ productdetailsid: string }>;
}) => {
    const { productdetailsid } = await params;

    const res = await fetch(
        `https://openapi.programming-hero.com/api/bazardor/products/${productdetailsid}`
    );

    const productDetails: IProductDetails = await res.json();

    return (
        <div className="max-w-7xl mx-auto pt-10 flex flex-col items-center">
            {/* Product Details Banner */}
            <div className="w-11/12 h-52 bg-white flex justify-between items-center border-green-100 border-2 rounded-3xl">
                <div className="ml-7 p-6 rounded-2xl flex gap-7 items-center">
                    <div className="h-9 w-9 rounded-lg bg-gray-300 flex justify-center items-center">
                        {productDetails.image}
                    </div>
                    <div>
                        <p className="font-bold text-4xl my-6">{productDetails.nameBn}</p>
                        <p>প্রতি কেজি . {productDetails.categoryNameBn}</p>
                        {productDetails.change.dir === 'up' ? (
                            <p>
                                গতকালের তুলনায় আজ দাম <span className="font-bold">বেড়েছে </span>
                                <span>
                                    {Number(
                                        productDetails.today - productDetails.yesterday
                                    ).toLocaleString('bn-BD')}
                                </span>{' '}
                                টাকা
                            </p>
                        ) : (
                            <p>
                                গতকালের তুলনায় আজ দাম <span className="font-bold">কমেছে </span>
                                <span>
                                    {Number(
                                        productDetails.yesterday - productDetails.today
                                    ).toLocaleString('bn-BD')}
                                </span>{' '}
                                টাকা
                            </p>
                        )}
                    </div>
                </div>

                <div className="rounded-2xl w-32 h-32 m-7 bg-gray-100 flex flex-col items-center justify-center">
                    <p>আজকের দাম</p>
                    <p className="text-4xl font-bold">
                        {Number(productDetails.today).toLocaleString('bn-BD')}/=
                    </p>
                    <p>টাকা / কেজি</p>
                    <div>
                        {productDetails.change.pct >= 0 ? (
                            <div className="flex gap-x-1 items-center">
                                <GoTriangleUp className="text-red-600" />
                                <p className="text-red-600">
                                    {Number(productDetails.change.pct).toLocaleString('bn-BD')} %
                                </p>
                            </div>
                        ) : (
                            <div className="flex gap-x-1 items-center">
                                <GoTriangleDown className="text-green-600" />
                                <p className="text-green-600">
                                    {Number(productDetails.change.pct).toLocaleString('bn-BD')} %
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* বাজার ভিত্তিক দাম */}
            <div className="my-20 w-11/12 bg-white rounded-3xl border border-gray-200 overflow-hidden">
                {/* দামের সারসংক্ষেপ */}
                <p className="m-12 text-3xl font-bold">দামের সারসংক্ষেপ</p>

                <div className="flex justify-around items-center gap-5">
                    <div className="rounded-lg border-2 border-green-50 pl-8 pr-16 py-8">
                        <p>সর্বনিম্ন দাম</p>
                        <p className="text-green-500 text-3xl font-bold">
                            {Number(
                                Math.min(...productDetails.markets.map((m) => Number(m.min)))
                            ).toLocaleString('bn-BD')}{' '}
                            টাকা
                        </p>
                        <p>সবচেয়ে কম দামের বাজার</p>
                    </div>
                    <div className="rounded-lg border-2 border-green-50 pl-8 pr-16 py-8">
                        <p>সর্বাধিক দাম</p>
                        <p className="text-red-500 text-3xl font-bold">
                            {Number(
                                Math.max(...productDetails.markets.map((m) => Number(m.max)))
                            ).toLocaleString('bn-BD')}{' '}
                            টাকা
                        </p>
                        <p>সবচেয়ে বেশি দামের বাজার</p>
                    </div>
                    <div className="rounded-lg border-2 border-green-50 pl-8 pr-16 py-8">
                        <p>গড় দাম</p>
                        <p className="text-green-500 text-3xl font-bold">
                            {Number(
                                (Math.min(...productDetails.markets.map((m) => Number(m.min))) +
                                    Math.max(...productDetails.markets.map((m) => Number(m.max)))) /
                                2
                            ).toLocaleString('bn-BD')}
                        </p>
                        <p>প্রতি কেজি এর হিসাব</p>
                    </div>
                </div>

                {/* বাজার টেবিল */}
                <p className="m-10 text-3xl font-bold">বাজার ভিত্তিক আজকের দাম</p>
                {/* Table Header */}
                <div className="grid grid-cols-[30%_18%_16%_16%_20%] bg-gray-50 font-bold text-gray-500">
                    <div className="p-4">বাজার</div>
                    <div className="p-4">বিভাগ</div>
                    <div className="p-4 text-right">সর্বনিম্ন</div>
                    <div className="p-4 text-right">সর্বাধিক</div>
                    <div className="p-4 text-right">গড়</div>
                </div>

                {/* Table Body */}
                {productDetails.markets.map((m, index) => (
                    <div
                        key={index}
                        className={`grid grid-cols-[30%_18%_16%_16%_20%] border-t-2 border-gray-700 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-100'
                            }`}
                    >
                        <div className="p-4 border-r-2 border-gray-700">{m.market}</div>
                        <div className="p-4 border-r-2 border-gray-700">{m.division}</div>
                        <div className="p-4 text-right border-r-2 border-gray-700">
                            {m.min} টাকা
                        </div>
                        <div className="p-4 text-right border-r-2 border-gray-700">
                            {m.max} টাকা
                        </div>
                        <div className="p-4 text-right font-bold">
                            {(m.min + m.max) / 2} টাকা
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductDetailsPage;
