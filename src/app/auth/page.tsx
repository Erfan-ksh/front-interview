"use client"
import styles from "@/styles/Auth.module.scss"
import { UserResponse } from "@/types";
import { config } from "@/utils/config";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import z from "zod"

const phoneSchema = z
    .string()
    .regex(/^09/, "Phone number should start with 09!")
    .length(11, "Phone number should be exactly 11 digits");

export default function Auth() {
    const router = useRouter();


    const [value, setValue] = useState('');
    const [errorMessage, setErrorMessage] = useState('')
    const [successMessage, setSuccessMessage] = useState('')
    const [isError, setIsError] = useState(true)
    const [isLoading, setIsLoading] = useState(false)

    const submit = async () => {
        const result = phoneSchema.safeParse(value) 
        if (!result.success) {
            setIsError(true)
            setErrorMessage(result.error.issues[0].message)
            return
        }

        try {
            const res = await fetch(config.API_URL);
            if (!res.ok) throw new Error("Failed to fetch");
            const data: UserResponse = await res.json();

            localStorage.setItem("user-data", JSON.stringify(data.results[0]))
            setSuccessMessage("Login successful! redirecting...")
            router.push("/dashboard")
        } catch (err: any) {
            setIsError(true)
            setErrorMessage(err.message);
        } finally {
            setIsLoading(false)
        }
    }


    useEffect(() => {
        if (isError) {
            setIsError(false);
            setErrorMessage("");
        }
    }, [value]);


    return (
        <main className={styles.main}>
            <div className={styles['form-container']}>
                <label htmlFor="myInput" className={styles["phone-label"]}>Phone number:</label>
                <InputField value={value} onChange={e => setValue(e.target.value)} />
                {errorMessage !== '' &&
                    <p className={styles["phone-error"]}>{errorMessage}</p>
                }
                {successMessage !== '' &&
                    <p className={styles["phone-success"]}>{successMessage}</p>
                }
                <button onClick={submit} className={styles["login-button"]} disabled={isError || isLoading}>{isLoading ? "loading..." : "login"}</button>
            </div>
        </main>
    )
}

function InputField({ value, onChange }: { value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; }) {
    return (
        <input
            className={styles["phone-input"]}
            id="myInput"
            type="number"
            value={value}
            onChange={onChange}
            placeholder="Type here"
        />
    )
}