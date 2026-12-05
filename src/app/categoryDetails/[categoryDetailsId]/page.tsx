import SortList from '@/components/SortList';

const CategoryDetailsPage = async ({ params }) => {
    const { categoryDetailsId } = await params;

    const res = await fetch(
        `https://openapi.programming-hero.com/api/bazardor/products?category=${categoryDetailsId}`
    );
    const data = await res.json();

    console.log(data)


    const items = Array.isArray(data) ? data : [];

    return (
        <div className="max-w-7xl mx-auto p-4 h-screen">
            <div className='text-left'>
                <div className='flex items-center gap-4'>
                    <div className='bg-gray-100 w-13 h-13 rounded flex justify-center items-center'>
                        {items[0].categoryIcon}
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold mb-4">{items[0].categoryNameBn}</h1>
                        <p>{Number(items.length).toLocaleString('bn-BD')} টি পণ্যের আজকের দাম ও পরিবর্তন</p>
                    </div>
                </div>
            </div>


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
