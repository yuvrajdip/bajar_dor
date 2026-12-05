import Marquee from 'react-fast-marquee';
import { GoTriangleDown, GoTriangleUp } from 'react-icons/go';

// ১. API ডেটা অনুযায়ী প্রোডাক্টের টাইপ ডিফাইন করা
interface IProduct {
    id: number;
    nameBn: string;
    today: number;
    change: {
        dir: string;
        pct: number;
    };
}

const Headlines = async () => {
    const res = await fetch("https://openapi.programming-hero.com/api/bazardor/products");
    // ২. data-কে IProduct[] হিসেবে টাইপ অ্যাসাইন করা
    const data: IProduct[] = await res.json();

    const products = data.slice(0, 15);

    return (
        <Marquee pauseOnHover={true} className="cursor-pointer my-5" speed={100}>
            {products.map((product) => (
                // ৩. key={product.id} যোগ করা হয়েছে
                <div key={product.id} className="flex gap-2 px-4 border-r-2 border-gray-200">
                    <p>{product.nameBn}</p>

                    <p>{Number(product.today).toLocaleString('bn-BD')} টাকা /কেজি</p>

                    {product.change.pct >= 0 ? (
                        <div className="flex gap-x-1 items-center">
                            <GoTriangleUp className="text-red-600" />
                            <p className="text-red-600">
                                {Number(product.change.pct).toLocaleString('bn-BD')} %
                            </p>
                        </div>
                    ) : (
                        <div className="flex gap-x-1 items-center">
                            <GoTriangleDown className="text-green-600" />
                            <p className="text-green-600">
                                {Number(product.change.pct).toLocaleString('bn-BD')} %
                            </p>
                        </div>
                    )}
                </div>
            ))}
        </Marquee>
    );
};

export default Headlines;
