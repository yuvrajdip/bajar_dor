
"use client";

import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import { toast } from "react-toastify";

const ProfilePage = () => {
    const { data, isPending } = authClient.useSession();

    const handleUpdateUserName = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);

        const newUserName = formData.get("name") as string;

        if (!newUserName.trim()) {
            toast.error("নাম লিখুন");
            return;
        }

        const { data: updatedData, error } =
            await authClient.updateUser({
                name: newUserName
            });

        if (error) {
            toast.error(error.message || "নাম আপডেট করা যায়নি");
            return;
        }

        toast.success("নাম সফলভাবে আপডেট হয়েছে!");
        console.log(updatedData);
    };

    if (isPending) {
        return <p>Loading...</p>;
    }

    return (
        <div className="min-h-screen bg-[#f0f5f0] px-4 py-8 md:px-8">

            <div className="mx-auto max-w-xl">

                <div className="mb-9">
                    <h1 className="text-3xl font-bold text-[#202b23]">
                        আমার প্রোফাইল
                    </h1>
                    <p className="mt-1 text-lg text-gray-500">
                        আপনার অ্যাকাউন্টের তথ্য এখানে দেখুন
                    </p>
                </div>

                {/* User Profile Card */}
                <div className="mb-8 flex flex-col items-center justify-between gap-5 rounded-3xl border border-[#dce5dc] bg-[#fafcfb] p-6 md:flex-row md:p-9">

                    <div className="flex items-center gap-6">

                        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-3xl bg-gray-100">


                            {data?.user?.image ? (
                                <Image
                                    fill
                                    src={data.user.image}
                                    alt="Profile"
                                    className="object-cover"
                                    sizes="96px"
                                />
                            ) : (
                                <div className="flex h-full w-full items-center justify-center text-3xl">
                                    👤
                                </div>
                            )}


                        </div>

                        <div>
                            <h2 className="text-xl font-semibold text-[#202b23]">
                                {data?.user?.name}
                            </h2>

                            <p className="mt-1 text-base text-gray-500">
                                {data?.user?.email}
                            </p>
                        </div>

                    </div>

                    <button
                        type="button"
                        onClick={async () => {
                            await authClient.signOut();
                            toast.success("সাইন আউট সফল হয়েছে!");
                        }}
                        className="rounded-xl  px-3 py-1 text-lg font-semibold bg-green-600 text-white transition cursor-pointer"
                    >
                        ↩ সাইন আউট
                    </button>

                </div>

                {/* Profile Information Form */}
                <div className="rounded-3xl border border-[#dce5dc] bg-[#fafcfb] p-6 md:p-8">

                    <h2 className="mb-8 text-2xl font-bold text-[#202b23]">
                        তথ্য
                    </h2>

                    <form
                        onSubmit={handleUpdateUserName}
                        className="mx-auto max-w-5xl"
                    >

                        <div className="mb-6">

                            <label
                                htmlFor="name"
                                className="mb-2 block text-xl font-medium text-[#202b23]"
                            >
                                নাম
                            </label>

                            <input
                                type="text"
                                id="name"
                                name="name"
                                defaultValue={data?.user?.name || ""}
                                className="w-full rounded-xl border border-[#dce5dc] bg-transparent px-4 py-3 text-lg outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                            />

                        </div>

                        <button
                            type="submit"
                            className="w-full rounded-xl bg-[#5a893e] py-4 text-lg font-bold text-white shadow-md transition hover:bg-[#497332] active:scale-[0.99]"
                        >
                            আপডেট
                        </button>

                    </form>

                </div>

            </div>
        </div>
    );
};

export default ProfilePage;
