/**
 * Simple PBKDF2 hashing utility using Web Crypto API.
 * This is local-only and suitable for in-browser authentication.
 */

const SALT_SIZE = 16
const ITERATIONS = 100000
const KEY_LEN = 32 // 256 bits

export async function hashPassword(password: string): Promise<string> {
    const salt = crypto.getRandomValues(new Uint8Array(SALT_SIZE))
    const encoder = new TextEncoder()
    const passwordBuffer = encoder.encode(password)

    const passwordKey = await crypto.subtle.importKey(
        "raw",
        passwordBuffer,
        "PBKDF2",
        false,
        ["deriveBits", "deriveKey"]
    )

    const derivedBits = await crypto.subtle.deriveBits(
        {
            name: "PBKDF2",
            salt: salt,
            iterations: ITERATIONS,
            hash: "SHA-256",
        },
        passwordKey,
        KEY_LEN * 8
    )

    const derivedArray = new Uint8Array(derivedBits)

    // Combine salt and hash into a single base64 string
    const combined = new Uint8Array(SALT_SIZE + KEY_LEN)
    combined.set(salt)
    combined.set(derivedArray, SALT_SIZE)

    return btoa(String.fromCharCode(...combined))
}

export async function verifyPassword(password: string, storedHash: string): Promise<boolean> {
    try {
        const combined = new Uint8Array(
            atob(storedHash)
                .split("")
                .map((c) => c.charCodeAt(0))
        )

        const salt = combined.slice(0, SALT_SIZE)
        const originalHash = combined.slice(SALT_SIZE)

        const encoder = new TextEncoder()
        const passwordBuffer = encoder.encode(password)

        const passwordKey = await crypto.subtle.importKey(
            "raw",
            passwordBuffer,
            "PBKDF2",
            false,
            ["deriveBits", "deriveKey"]
        )

        const derivedBits = await crypto.subtle.deriveBits(
            {
                name: "PBKDF2",
                salt: salt,
                iterations: ITERATIONS,
                hash: "SHA-256",
            },
            passwordKey,
            KEY_LEN * 8
        )

        const derivedArray = new Uint8Array(derivedBits)

        // Constant-time-ish comparison
        if (derivedArray.length !== originalHash.length) return false

        let equal = true
        for (let i = 0; i < derivedArray.length; i++) {
            if (derivedArray[i] !== originalHash[i]) equal = false
        }

        return equal
    } catch (e) {
        console.error("Password verification error:", e)
        return false
    }
}
