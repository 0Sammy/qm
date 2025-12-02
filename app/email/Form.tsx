"use client"

import { FormEvent, useState } from "react";

// Actions
import { checkPass } from "@/actions/server/auth";

// Components
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type PasskeyFormProps = {
    onSuccess: () => void
}

export default function Form({ onSuccess }: PasskeyFormProps) {

    const [passkey, setPasskey] = useState<string>("")
    const [error, setError] = useState<string>("")
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()
        setError("")
        setIsLoading(true)

        try {
            const res = await checkPass(passkey)
            if (!res.success) {
                setError("Invalid Passkey")
                return
            }
            onSuccess();
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="flex justify-center items-center bg-background p-4 min-h-dvh">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle className="text-lg md:text-xl xl:text-2xl text-balance">Email Manager</CardTitle>
                    <CardDescription>Enter your passkey to access the email management system</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block mb-2 font-medium text-foreground text-sm">Passkey</label>
                            <Input name="passkey" type="password" value={passkey} onChange={(e) => setPasskey(e.target.value)} placeholder="Enter Passkey" disabled={isLoading} className="rounded-none w-full" />
                        </div>
                        {error && <p className="text-[11px] text-destructive md:text-xs xl:text-sm">{error}</p>}
                        <Button type="submit" disabled={isLoading} className="rounded-none w-full h-10 cursor-pointer">
                            {isLoading ? "Verifying..." : "Access System"}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
