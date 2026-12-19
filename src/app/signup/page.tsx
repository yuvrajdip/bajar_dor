"use client";

import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

const SignUpCard = () => {
    const router = useRouter();

    const onSubmit = async (e: React.SubmitEvent<HTMLElement>) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const user = Object.fromEntries(
            formData.entries()) as {
                name: string
                email: string
                password: string
                confirmPassword: string
            };

        const { data: resData, error } = await authClient.signUp.email({
            ...user,
            callbackURL: "/"
        })


        if (resData) {
            console.log("Sign-up successful")

            toast.success('Sign Up Successful!', {
                position: "top-left",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
            });
            //* toast successful sign up message
            router.push("/signin")
        }
    }

    const handleGoogleSignIn = async () => {
        const data = await authClient.signIn.social({
            provider: "google",
        });

        console.log(data)
    };

    return (
        <div className="py-15">
            <div className="w-full max-w-lg mx-auto rounded-[20px] border border-[#dce5dd] bg-[#fbfdfb] p-8 md:p-11">

                <form className="space-y-3" onSubmit={onSubmit}>

                    {/* Name */}
                    <div>
                        <label className="block text-xl font-bold text-[#202b23] mb-3">
                            নাম
                        </label>
                        <input
                            type="text"
                            name="name"
                            placeholder="যেমন: রহিম উদ্দিন"
                            className="w-full rounded-lg py-2 border-2 border-[#e1e8e2] bg-transparent px-5 text-xl outline-none focus:border-[#5b8d40]"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-xl font-bold text-[#202b23] mb-3">
                            ইমেইল
                        </label>
                        <input
                            type="email"
                            name="email"
                            required
                            placeholder="you@example.com"
                            className="w-full rounded-lg py-2 border-2 border-[#e1e8e2] bg-transparent px-5 text-xl outline-none focus:border-[#5b8d40]"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-xl font-bold text-[#202b23] mb-3">
                            পাসওয়ার্ড
                        </label>
                        <input
                            type="password"
                            name="password"
                            required
                            placeholder="কমপক্ষে ৮ অক্ষর"
                            className="w-full rounded-lg py-2 border-2 border-[#e1e8e2] bg-transparent px-5 text-xl outline-none focus:border-[#5b8d40]"
                        />
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label className="block text-xl font-bold text-[#202b23] mb-3">
                            পাসওয়ার্ড নিশ্চিত করুন
                        </label>
                        <input
                            type="password"
                            name="confirmPassword"
                            placeholder="আবার লিখুন"
                            className="w-full rounded-lg py-2 border-2 border-[#e1e8e2] bg-transparent px-5 text-xl outline-none focus:border-[#5b8d40]"
                        />
                    </div>

                    {/* Sign Up Button */}
                    <button
                        type="submit"
                        className="w-full mt-6 rounded-lg py-3 bg-[#5b8c3e] text-white text-xl font-bold shadow-md hover:bg-[#4d7935] transition"
                    >
                        অ্যাকাউন্ট তৈরি করুন
                    </button>

                    {/* Divider */}
                    <div className="flex items-center gap-7">
                        <div className="h-1 flex-1 bg-[#e3e8e4]" />
                        <span className="text-xl text-[#202b23]">অথবা</span>
                        <div className="h-1 flex-1 bg-[#e3e8e4]" />
                    </div>

                    {/* Social Login */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                        {/* Google */}
                        <button
                            onClick={handleGoogleSignIn}
                            type="button"
                            className=" flex items-center justify-center gap-3 rounded-2xl border-2 border-[#e1e8e2] text-xl font-bold text-[#202b23] hover:bg-gray-50 transition"
                        >
                            <svg viewBox="0 0 48 48" className="w-7">
                                <path fill="#FFC107" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11c-.5 2.5-1.9 4.6-4.1 6v5h6.6c3.9-3.6 6.1-8.7 6.1-14.7z" />
                                <path fill="#4CAF50" d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.6-5c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.2C9.2 39.6 16 44 24 44z" />
                                <path fill="#1976D2" d="M12.6 27.8a12 12 0 0 1 0-7.6V15H5.8a20 20 0 0 0 0 18z" />
                                <path fill="#EA4335" d="M24 11.8c3 0 5.7 1 7.8 3.1l5.9-5.9C34.1 5.7 29.5 4 24 4 16 4 9.2 8.4 5.8 15l6.8 5.2c1.6-4.8 6.1-8.4 11.4-8.4z" />
                            </svg>
                            Google দিয়ে চালিয়ে যান
                        </button>

                        {/* GitHub */}
                        <button
                            type="button"
                            className=" flex items-center justify-center gap-3 rounded-2xl border-2 border-[#e1e8e2] text-xl font-bold text-[#202b23] hover:bg-gray-50 transition"
                        >
                            <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 ">
                                <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.3.8-.6v-2.1c-3.4.7-4.1-1.4-4.1-1.4-.5-1.3-1.3-1.6-1.3-1.6-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.4-5.5-6.1 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.7-2.8 5.8-5.5 6.1.4.4.8 1 .8 2v3c0 .3.2.7.8.6A11.1 11.1 0 0 0 12 .9z" />
                            </svg>
                            GitHub দিয়ে চালিয়ে যান
                        </button>

                    </div>

                    {/* Go to Sign In Page */}
                    <p className="text-center text-xl text-[#202b23]">
                        অ্যাকাউন্ট আছে?{" "}
                        <Link
                            href="/signin"
                            className="font-semibold text-[#5b8c3e] hover:underline"
                        >
                            সাইন ইন করুন
                        </Link>
                    </p>

                </form>
            </div>
        </div>
    );
};

export default SignUpCard;
