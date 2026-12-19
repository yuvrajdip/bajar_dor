import Link from "next/link";
import PriceCard from "../components/PriceCard";
import { GoTriangleDown, GoTriangleUp } from "react-icons/go";
import Image from "next/image";


interface IProduct {
  id: number;
  nameBn: string;
  category: string;
  image: string;
  today: number;
  change: {
    dir: string;
    pct: number;
  };
}

export default async function Home() {
  const res = await fetch("https://openapi.programming-hero.com/api/bazardor/products");

  const data: IProduct[] = await res.json();

  const allProducts = data;

  const allUpProducts = data.filter((ap) => ap.change.dir === "up");

  const allDownProducts = data.filter((x) => x.change.dir === "down");

  const increasedCategories = [
    ...new Map(allUpProducts.map((product) => [product.category, product])).values(),
  ];

  const decreasedCategories = [
    ...new Map(allDownProducts.map((product) => [product.category, product])).values(),
  ];

  const date = new Date().toLocaleDateString("bn-BD", {
    dateStyle: "full",
  });

  return (
    <div className="max-w-7xl mx-auto pt-15">
      {/* Hero Section / Banner */}

      <div className="w-full min-h-[365px] bg-[#f9fcfa] border-0 rounded-[32px] p-6 md:p-5 flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Left Content */}
        <div className="flex-1 pl-5 pt-0">
          <span className="inline-block bg-[#e8f1e7] text-[#558b43] font-semibold px-4 py-1 rounded-full text-sm mb-4">
            {date}
          </span>

          <h1 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-[#1c2821] mb-6">
            আজকের বাজারের দাম এক নজরে
          </h1>

          <p className="text-gray-600 text-base md:text-lg leading-8 max-w-3xl mb-8">
            চাল, ডাল, তেল, সবজি, মাছ, মাংস, ডিম ও মসলার দাম —
            বাজারভিত্তিক বিস্তারিত, গড়, সর্বনিম্ন-সর্বোচ্চ এবং দামের
            পরিবর্তন এক জায়গায়।
          </p>

          <a href="#all-products">
            <button className="bg-[#558b43] hover:bg-[#467536] text-white font-semibold px-7 py-3 rounded-xl shadow-md transition duration-300">
              সব পণ্য দেখুন
            </button>
          </a>
        </div>

        {/* Right Image */}
        <div className="w-full md:w-[30%] flex justify-center items-center">
          <div className="w-52 h-52 md:w-64 md:h-64">
            {/* Add your image here later */}
            <Image
              width={2500}
              height={1200}
              alt="Bajar Dor Logo"
              src="/bazar-hero.png"
              loading="eager"

            />
          </div>
        </div>

      </div>


      {/* Increased Price section */}
      <div className="flex items-center gap-4 mb-5 mt-14">
        <GoTriangleUp className="text-red-600 text-5xl" />
        <p className="font-bold text-4xl">আজ দাম বেড়েছে</p>
      </div>

      <div className="grid grid-cols-3 gap-5">
        {increasedCategories.map((product) => (
          <PriceCard key={product.id} product={product} />
        ))}
      </div>

      {/* Decreased Price section */}
      <div className="flex items-center gap-4 mb-5 mt-14">
        <GoTriangleDown className="text-green-600 text-5xl" />
        <p className="font-bold text-4xl">আজ দাম কমেছে</p>
      </div>

      <div className="grid grid-cols-3 gap-5 rounded-xl">
        {decreasedCategories.map((product) => (
          <PriceCard key={product.id} product={product} />
        ))}
      </div>

      {/* All products section */}
      <div className="flex flex-col gap-4 my-15 ml-5" id="all-products">
        <p className="font-bold text-5xl">সব পণ্য</p>
        <p>মোট {Number(allProducts.length).toLocaleString("bn-BD")} টি পণ্য দেখানো হয়েছে</p>
      </div>

      <div className="grid grid-cols-3 gap-5">
        {allProducts.map((product) => (
          <PriceCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
