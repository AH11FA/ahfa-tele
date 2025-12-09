"use client"

import Image from "next/image"
import {useState, useEffect} from "react";

// import WebApp from "@twa-dev/sdk"

type UserDataProps = {
    id: number;
    first_name: string;
    last_name?: string;
    username?: string;
    language_code: string;
    is_premium: boolean;
    photo_url?: string;
}

export default function Home() {

    // const [userData] = useState<UserDataProps | null>(() => {
    //     return WebApp.initDataUnsafe?.user ? (WebApp.initDataUnsafe.user as UserDataProps) : null
    // })

    const [userData, setUserData] = useState<UserDataProps | null>(null)

    // useEffect(() => {
    //     if (WebApp.initDataUnsafe.user) {
    //         setUserData(WebApp.initDataUnsafe.user as UserDataProps)
    //     }
    // }, [WebApp.initDataUnsafe?.user])

    // useEffect(() => {
    //     const loadWebApp = async () => {
    //         const { default: WebApp } = await import("@twa-dev/sdk")
    //
    //         if (WebApp?.initDataUnsafe?.user) {
    //             setUserData(WebApp.initDataUnsafe.user as UserDataProps)
    //         }
    //     }
    //
    //     void loadWebApp()
    // }, [])

    // useEffect(() => {
    //     WebApp.ready()
    //     WebApp.expand()
    //
    //     const user = WebApp.initDataUnsafe?.user
    //
    //     // if (user) {
    //     //     setUserData(user as UserDataProps)
    //     // }
    //
    //     if (user) {
    //         queueMicrotask(() => {
    //             setUserData(user as UserDataProps)
    //         })
    //     }
    //
    // }, [])

    useEffect(() => {
        const init = async () => {
            const { default: WebApp } = await import("@twa-dev/sdk");

            WebApp.ready();
            WebApp.expand();

            const user = WebApp.initDataUnsafe?.user;
            if (user) {
                queueMicrotask(() => {
                    setUserData(user as UserDataProps);
                });
            }
        };

        init();
    }, []);


    return (
        <main className="p-4">
            {
                userData ?
                    <div className="space-y-4">
                        <h1>User Info</h1>
                        {
                            userData?.photo_url && (
                                <Image
                                    src={userData?.photo_url} alt="Profile"
                                    width={80} height={80} className="rounded-full" priority
                                />
                            )
                        }
                        <ul className="space-y-1">
                            <li><strong>ID:</strong> {userData.id}</li>
                            <li><strong>First name:</strong> {userData.first_name}</li>
                            <li><strong>Last name:</strong> {userData.last_name ?? "—"}</li>
                            <li><strong>Username:</strong> {userData.username ?? "—"}</li>
                            <li><strong>Language:</strong> {userData.language_code}</li>
                            <li><strong>Premium:</strong> {userData.is_premium ? "Yes" : "No"}</li>
                        </ul>
                    </div>
                    :
                    <p>No Data</p>
            }
        </main>
    );
}