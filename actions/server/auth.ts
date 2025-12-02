'use server'


export async function checkPass(input: string) {
    const pass = process.env.PASS_KEY || '44556'
    const isMatch = input === pass
    return { success: isMatch }
}
