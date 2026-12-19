import Link from 'next/link'
import { Leaf, ArrowLeft } from 'lucide-react'

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-[#f0f7f1] px-5">

            <div className="w-full max-w-xl text-center bg-white rounded-3xl p-10 md:p-16 shadow-sm border border-[#dcebdd]">

                <div className="text-8xl md:text-9xl font-extrabold text-[#a5c9a9]">
                    404
                </div>

                <div className="flex justify-center my-5">
                    <div className="bg-[#e8f3e9] p-4 rounded-full">
                        <Leaf size={32} className="text-[#4f8b59]" />
                    </div>
                </div>

                <h2 className="text-2xl md:text-3xl font-bold text-[#244b2b] mb-3">
                    Oops! Page Not Found
                </h2>

                <p className="text-[#718575] text-sm md:text-base leading-7 mb-8">
                    Sorry, we couldn't find the page you're looking for.
                    It might have been moved, deleted, or never existed.
                </p>

                <Link
                    href="/"
                    className="inline-flex items-center gap-2 bg-[#4f8b59] hover:bg-[#3d7547] text-white font-semibold px-7 py-3 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-green-900/15"
                >
                    <ArrowLeft size={18} />
                    Return Home
                </Link>

            </div>
        </div>
    )
}