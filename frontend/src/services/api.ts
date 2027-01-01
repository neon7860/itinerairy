import type { TripRequest, TripResponse } from "../types.ts";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "";

export async function generateItinerary(tripData: TripRequest): Promise<TripResponse> {
    try {
        const response = await fetch(`${apiBaseUrl}/api/trips`,{
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(tripData)
        })
        return response.json()
    } catch(err){
        console.log(`Error: ${err}`)
        throw err
    }
}
