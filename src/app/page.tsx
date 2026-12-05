import PriceCard from "../components/PriceCard";
import { GoTriangleDown, GoTriangleUp } from "react-icons/go";

// ১. API ডেটা অনুযায়ী প্রোডাক্টের ইন্টারফেস ডিফাইন করা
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

  return (
    <div className="max-w-7xl mx-auto">
      {/* Hero Section / Banner */}

      {/* Increased Price section */}
      <div className="flex items-center gap-4">
        <GoTriangleUp className="text-red-600 text-2xl" />
        <p className="font-bold text-5xl my-7">আজ দাম বেড়েছে</p>
      </div>

      <div className="grid grid-cols-3 gap-5">
        {increasedCategories.map((product) => (
          <PriceCard key={product.id} product={product} />
        ))}
      </div>

      {/* Decreased Price section */}
      <div className="flex items-center gap-4">
        <GoTriangleDown className="text-green-600 text-5xl" />
        <p className="font-bold text-5xl my-7">আজ দাম কমেছে</p>
      </div>

      <div className="grid grid-cols-3 gap-5 rounded-xl">
        {decreasedCategories.map((product) => (
          <PriceCard key={product.id} product={product} />
        ))}
      </div>

      {/* All products section */}
      <div className="flex flex-col gap-4 my-15 ml-5">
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
