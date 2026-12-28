import type { preUser } from "../../interface/interfaces"
import type { ApiResult } from "../../types/types"

export async function requestCheckRegCode(code: string, registration: preUser): Promise<ApiResult<{data: void}>> {
    try {
        const response = await fetch('http://localhost:3000/api/email/reg/checkcode', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...registration, code }),
        })
        if (response.ok) return { status: true, data: undefined }
        const parsed = await response.json()
        return { status: false, reason: String(parsed.message) }
    } catch (error) {
        return { status: false, reason: String(error) }
    }
}
