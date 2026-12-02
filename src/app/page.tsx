import Image from "next/image";
import { GoTriangleDown, GoTriangleUp } from "react-icons/go";

export default async function Home() {

  const res = await fetch("https://openapi.programming-hero.com/api/bazardor/products")
  const data = await res.json()

  const allProducts = data
  console.log(allProducts)

  const allUpProducts = data.filter(ap => ap.change.dir == "up")

  const allDownProducts = data.filter(x => x.change.dir == "down")

  const increasedCategories = [...new Map(allUpProducts.map(product => [product.category, product])).values()]

  const decreasedCategories = [...new Map(allDownProducts.map(product => [product.category, product])).values()]

  return (
    <div>
      {/* Hero Section / Banner */}




      {/* Increased Price section */}
      <div className="flex items-center gap-4">
        <GoTriangleUp className='text-red-600 text-5xl' />
        <p className="font-bold text-2xl my-7">আজ দাম বেড়েছে</p>
      </div>

      <div className="grid grid-cols-3 gap-5">
        {
          increasedCategories.map(ic =>
            <div key={ic.id} className="bg-red-50 rounded-lg  px-10 py-7">
              <div className="flex items-center gap-x-3">
                <p className=" rounded-xl">{ic.image}</p>
                <div className="flex flex-col gap-y-2">
                  <p className="text-xl font-extrabold">{ic.categoryNameBn}</p>
                  <p>প্রতি কেজি</p>
                </div>
              </div>
              <p className="my-5">আজকের দাম </p>
              <div className="flex justify-between">
                <div><span className="font-extrabold text-xl">{Number(ic.today).toLocaleString('bn-BD')}</span> টাকা</div>
                <div>
                  <div className='flex gap-x-1 items-center'>

                    <GoTriangleUp className='text-red-600' />
                    <p className='text-red-600'>{Number(ic.change.pct).toLocaleString('bn-BD')} %</p>
                  </div>

                </div>
              </div>
            </div>
          )
        }
      </div>


      {/* Decreased Price section */}

      <div className="flex items-center gap-4">
        <GoTriangleDown className='text-green-600 text-5xl' />
        <p className="font-bold text-2xl my-7">আজ দাম কমেছে</p>
      </div>
      <div className="grid grid-cols-3 gap-5 rounded-xl">
        {
          decreasedCategories.map(ic =>
            <div key={ic.id} className="bg-green-100 px-10 py-7">
              <div className="flex items-center gap-x-3 ">
                <p className="">{ic.image}</p>
                <div className="flex flex-col gap-y-2">
                  <p className="text-xl font-extrabold">{ic.categoryNameBn}</p>
                  <p>প্রতি কেজি</p>
                </div>
              </div>
              <p className="mx-7 my-5">আজকের দাম </p>
              <div className="flex justify-between mx-7">
                <div><span className="font-extrabold text-xl">{Number(ic.today).toLocaleString('bn-BD')}</span> টাকা</div>
                <div>
                  <div className='flex gap-x-1 items-center'>

                    <GoTriangleDown className='text-green-600' />
                    <p className='text-green-600'>{Number(ic.change.pct).toLocaleString('bn-BD')} %</p>
                  </div>

                </div>
              </div>
            </div>
          )
        }
      </div >


      {/* //* all products section */}
      <div className="flex flex-col gap-4 my-15 ml-5">
        {/* <GoTriangleUp className='text-red-600 text-5xl' /> */}
        <p className="font-bold text-2xl">সব পণ্য </p>
        <p>মোট {Number(allProducts.length).toLocaleString('bn-BD')} টি পণ্য দেখানো হয়েছে </p>
      </div>

      <div className="grid grid-cols-3 gap-5">
        {
          allProducts.map(product =>
            <div key={product.id} className="bg-red-50 rounded-lg  px-10 py-7">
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

                    {/* <GoTriangleUp className='text-red-600' />
                    <p className='text-red-600'>{Number(product.change.pct).toLocaleString('bn-BD')} %</p> */}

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
          )
        }
      </div>
    </div >
  )
}


