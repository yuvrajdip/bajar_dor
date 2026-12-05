import Link from 'next/link';
import React from 'react';
import { GoTriangleDown, GoTriangleUp } from 'react-icons/go';

const priceCard = ({ product }) => {
    return (

        <Link key={product.id} href={`/productdetails/${product.id}`} >
            <div className='bg-white rounded-2xl h-44 w-96'>
                <div className="flex items-center gap-x-3">
                    <p className=" rounded-xl">{product.image}</p>
                    <div className="flex flex-col gap-y-2">
                        <p className="text-xl font-extrabold">{product.nameBn}</p>
                        <p>প্রতি কেজি</p>
                    </div>
                </div>
                <p className="my-5">আজকের দাম </p>
                <div className="flex justify-between">
                    <div><span className="font-extrabold text-xl">{Number(product.today).toLocaleString('bn-BD')}</span> টাকা</div>
                    <div>
                        <div className='flex gap-x-1 items-center'>
                            {

                                product.change.pct >= 0 &&
                                <div className='flex gap-x-1 items-center'>

                                    <GoTriangleUp className='text-red-600 text-4xl' />
                                    <p className='text-red-600 text-xl'>{Number(product.change.pct).toLocaleString('bn-BD')} %</p>
                                </div>
                            }
                            {
                                product.change.pct < 0 &&
                                <div className='flex gap-x-1 items-center'>

                                    <GoTriangleDown className='text-green-600 text-4xl' />
                                    <p className='text-green-600 text-xl'>{Number(product.change.pct).toLocaleString('bn-BD')} %</p>
                                </div>

                            }
                        </div>

                    </div>
                </div>
            </div>
        </Link>

    );
};

export default priceCard;