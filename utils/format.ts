export const parseEmails = (emailString: string): string[] => {
    return emailString
        .split(",")
        .map((email) => email.trim().toLowerCase())
        .filter((email) => email.length > 0)
}

export const formatDate = (dateString: Date | string | number) => {
    const date = new Date(dateString)
    return date.toLocaleString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    })
}