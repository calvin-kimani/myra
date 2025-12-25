export type FetchResult<T> = {
	data: T | null;
	status: number;
	statusText: string;
	ok: boolean;
	error?: Error;
};

export type FetchDataParams<T> = {
	url: string;
	options?: RequestInit;
	headers?: Record<string, string>;
	onSuccess?: (data: T, result: FetchResult<T>) => void;
	onError?: (error: Error, result: FetchResult<T>) => void;
};
