import type { FetchDataParams, FetchResult } from '$lib/types';

export async function fetchData<T>({
    url,
    options = {},
    headers = {},
    onSuccess,
    onError
}: FetchDataParams<T>): Promise<FetchResult<T>> {
    let result: FetchResult<T> = {
        data: null,
        status: 0,
        statusText: '',
        ok: false
    };

    try {
        // Don't set Content-Type for FormData (multipart uploads)
        const isFormData = options.body instanceof FormData;
        const defaultHeaders: Record<string, string> = isFormData
            ? {}
            : { 'Content-Type': 'application/json' };

        const mergedHeaders: Record<string, string> = {
            ...defaultHeaders,
            ...headers,
            ...(options.headers as Record<string, string> | undefined)
        };

        const res = await fetch(url, {
            ...options,
            headers: mergedHeaders
        });

        result.status = res.status;
        result.statusText = res.statusText;
        result.ok = res.ok;

        if (!res.ok) {
            const errorMessage = `HTTP ${res.status}: ${res.statusText}`;

            const data = await res.text();

            const error = new Error(data || errorMessage);
            result.error = error;

            onError?.(error, result);
            return result;
        }

        const data: T = await res.json();
        result.data = data;
        onSuccess?.(data, result);
        return result;
    } catch (err) {
        const error = err instanceof Error ? err : new Error('An unexpected error occurred');
        result.error = error;

        // For network errors, status remains 0
        onError?.(error, result);
        return result;
    }
}
