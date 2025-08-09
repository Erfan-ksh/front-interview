"use client"

import styles from "@/styles/Dashboard.module.scss"
import { useEffect, useState } from "react";
import { User } from "@/types"
import { useRouter } from "next/navigation";

export default function Dashboard() {
    const router = useRouter()

    const [user, setUser] = useState<null | User>(null)
    useEffect(() => {
        const data = localStorage.getItem("user-data")
        if (data !== null && data !== '') {
            setUser(JSON.parse(data))
        } else {
            router.push("/auth")
        }
    }, [])

    return (
        <main className={styles.container}>
            {user &&
                <UserWelcomeCard user={user} />
            }
        </main >
    );
}

function UserWelcomeCard({ user }: { user: User }) {
    return (
        <div className={styles.welcomeBox}>
            <img
                src={user.picture.large}
                alt={`${user.name.first} ${user.name.last}`}
                className={styles.avatar}
            />
            <h1 className={styles.greeting}>
                Welcome back, {user.name.title} {user.name.first} {user.name.last}!
            </h1>
            <p className={styles.message}>We're glad to see you again.</p>
        </div>
    )
}
