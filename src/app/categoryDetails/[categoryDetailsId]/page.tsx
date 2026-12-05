import SortList from '@/components/SortList';

// ১. SortList ও PriceCard-এর সাথে মিল রেখে প্রোডাক্টের ইন্টারফেস
interface IProduct {
    id: number;
    nameBn: string;
    categoryNameBn: string;
    categoryIcon: string;
    image: string;
    today: number;
    change: {
        dir: string;
        pct: number;
    };
}

// ২. params-এর টাইপ Promise হিসেবে দেওয়া হয়েছে
const CategoryDetailsPage = async ({
    params,
}: {
    params: Promise<{ categoryDetailsId: string }>;
}) => {
    const { categoryDetailsId } = await params;

    const res = await fetch(
        `https://openapi.programming-hero.com/api/bazardor/products?category=${categoryDetailsId}`
    );
    // ৩. data-কে IProduct[] হিসেবে টাইপ অ্যাসাইন করা হলো
    const data: IProduct[] = await res.json();

    const items: IProduct[] = Array.isArray(data) ? data : [];

    return (
        <div className="max-w-7xl mx-auto p-4 min-h-screen">
            {items.length > 0 && (
                <div className="text-left">
                    <div className="flex items-center gap-4">
                        <div className="bg-gray-100 w-13 h-13 rounded flex justify-center items-center">
                            {items[0]?.categoryIcon}
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold mb-4">
                                {items[0]?.categoryNameBn}
                            </h1>
                            <p>
                                {Number(items.length).toLocaleString('bn-BD')} টি পণ্যের আজকের দাম ও পরিবর্তন
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {items.length === 0 ? (
                <pre className="bg-gray-100 p-4 rounded text-sm">
                    কোনো আইটেম পাওয়া যায়নি। API রেসপন্স: {JSON.stringify(data, null, 2)}
                </pre>
            ) : (
                <SortList items={items} />
            )}
        </div>
    );
};

export default CategoryDetailsPage;
