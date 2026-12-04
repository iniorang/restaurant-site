import { useState, useEffect, useCallback } from "react";

export default function useLoadJson(dataUrl = "/menu.json") {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [requestKey, setRequestKey] = useState(0)

    const reload = useCallback(() => {
        setRequestKey((prev) => prev + 1)
    }, [])

    useEffect(() => {
        const controller = new AbortController()

        async function fetchJson() {
            try {
                setLoading(true)
                setError(null)
                const res = await fetch(dataUrl, {
                    signal: controller.signal
                })
                if (!res.ok) {
                    throw new Error(`HTTP error! status: ${res.status}`)
                }
                const jsonData = await res.json()
                setData(jsonData)
            } catch (error) {
                if (error.name !== "AbortError") {
                    setError(error)
                    console.error(`Error loading JSON from ${dataUrl}:`, error)
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false)
                }
            }
        }

        fetchJson()

        return () => controller.abort()
    }, [dataUrl, requestKey])

    return { data, loading, error, reload }
}