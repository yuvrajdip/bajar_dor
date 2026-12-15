'use client'
import { authClient } from '@/lib/auth-client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React from 'react';
import { toast } from 'react-toastify';

const UserInfo = () => {
    const router = useRouter()
    const userInfo = authClient.useSession();

    if (userInfo.isPending) {
        return <p>Loading User ...</p>
    }

    const handleSignOut = async () => {
        const { error } = await authClient.signOut();

        if (error) {
            toast.error("Sign out failed!");
            return;
        }

        toast.success("Sign Out Successful!");

        router.push("/");
    };


    return (
        <>
            {
                userInfo.data?.session.token ?
                    <>
                        <div>
                            <p>
                                <Link href="/profile">
                                    {userInfo.data.user.name}
                                </Link>
                            </p>
                            <button onClick={handleSignOut} className='p-2 bg-green-600 text-white rounded-lg font-bold'>সাইন আউট</button>
                        </div>

                    </>
                    : <div className='flex gap-2 items-center'>
                        <Link href="/signup">
                            <button className='bg-green-700 text-white cursor-pointer p-2 rounded-lg hover:bg-white hover:text-green-700 hover:border-green-700 hover:border-2'>সাইন-আপ </button>
                        </Link>
                        <p>|</p>
                        <Link href="/signin">
                            <button className='bg-green-700 text-white cursor-pointer p-2 rounded-lg hover:bg-white hover:text-green-700 hover:border-green-700 hover:border-2'>সাইন-ইন</button>
                        </Link>
                    </div>
            }
        </>

    );
};

export default UserInfo;