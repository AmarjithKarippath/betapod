const BASE = "/api";

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, opts: RequestInit = {}): Promise<T> {
  return (await requestWithHeaders<T>(path, opts)).body;
}

async function requestWithHeaders<T>(
  path: string,
  opts: RequestInit = {},
): Promise<{ body: T; headers: Headers }> {
  const res = await fetch(`${BASE}${path}`, {
    credentials: "include",
    ...opts,
    headers: {
      ...(opts.body && !(opts.body instanceof FormData)
        ? { "Content-Type": "application/json" }
        : {}),
      ...(opts.headers || {}),
    },
  });

  if (res.status === 204) return { body: undefined as T, headers: res.headers };

  const isJson = res.headers.get("content-type")?.includes("application/json");
  const body = isJson ? await res.json() : await res.text();

  if (!res.ok) {
    const detail = typeof body === "object" ? body?.detail : undefined;
    const msg =
      typeof detail === "string"
        ? detail
        : Array.isArray(detail) && detail.length
          ? detail.map((d: { msg?: string }) => d?.msg ?? "Invalid input").join("; ")
          : typeof body === "string"
          ? body
          : "Request failed";
    throw new ApiError(res.status, msg);
  }
  return { body: body as T, headers: res.headers };
}

export const api = {
  get: <T>(path: string) => request<T>(path),
  /** GET a list endpoint that reports its full size in X-Total-Count. */
  getPage: async <T>(path: string) => {
    const { body, headers } = await requestWithHeaders<T[]>(path);
    return { items: body, total: Number(headers.get("x-total-count") ?? body.length) };
  },
  post: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: "POST", body: body ? JSON.stringify(body) : undefined }),
  postForm: <T>(path: string, form: FormData) =>
    request<T>(path, { method: "POST", body: form }),
  del: <T>(path: string) => request<T>(path, { method: "DELETE" }),
};
