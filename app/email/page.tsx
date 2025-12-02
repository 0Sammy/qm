"use client"

import { useState, useEffect } from "react";

// Components
import Form from "./Form";
import EmailComposer from "./EmailComposer";
import EmailHistory from "./EmailHistory";

type Page = "auth" | "composer" | "history"

export default function Page() {

    const [currentPage, setCurrentPage] = useState<Page>("auth")
    const [isAuthenticated, setIsAuthenticated] = useState(false)

    useEffect(() => {
        const authenticated = localStorage.getItem("emailAppAuthenticated")
        if (authenticated === "true") {
            setIsAuthenticated(true)
            setCurrentPage("composer")
        }
    }, [])

    const handlePasskeySuccess = () => {
        setIsAuthenticated(true)
        localStorage.setItem("emailAppAuthenticated", "true")
        setCurrentPage("composer")
    }

    if (!isAuthenticated) {
        return <Form onSuccess={handlePasskeySuccess} /> 
    }

    return (
        <div className="bg-background px-[0.5rem] sm:px-8 lg:px-[4rem] 2xl:px-[6rem] xl:px-[5rem]">
            <nav className="border-border border-b">
                <div className="mx-auto py-4 max-w-7xl">
                    <div className="flex justify-between items-center">
                        <h1 className="font-bold text-foreground text-lg md:text-xl xl:text-2xl">Email Manager</h1>
                        <div className="flex items-center gap-x-1">
                            <button onClick={() => setCurrentPage("composer")} className={`px-4 py-2 cursor-pointer font-medium transition ${currentPage === "composer"
                                ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-secondary"}`}>
                                Composer
                            </button>
                            <button onClick={() => setCurrentPage("history")} className={`px-4 py-2 cursor-pointer font-medium transition ${currentPage === "history" ? "bg-primary text-primary-foreground"
                                : "text-foreground hover:bg-secondary"}`}>
                                History
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="mx-auto py-8 max-w-7xl">
                {currentPage === "composer" && <EmailComposer />}
                {currentPage === "history" && <EmailHistory />}
            </main>
        </div>
    )
}
