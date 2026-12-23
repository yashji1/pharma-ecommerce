export class ApiError extends Error {
  constructor(status, message, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

async function request(path, { method = "GET", body, headers = {} } = {}) {
  let res;
  try {
    res = await fetch(`/api${path}`, {
      method,
      headers: { ...(body ? { "Content-Type": "application/json" } : {}), ...headers },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(0, "Can't reach the server. Check your connection and try again.");
  }

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new ApiError(res.status, data?.error ?? "Something went wrong.", data?.details);
  }
  return data;
}

export const api = {
  createOrder: (payload) => request("/orders", { method: "POST", body: payload }),
  getOrder: (id) => request(`/orders/${encodeURIComponent(id)}`),
  checkAdminKey: (adminKey) => request("/admin/session", { headers: { "x-admin-key": adminKey } }),
  listOrders: (adminKey) => request("/admin/orders", { headers: { "x-admin-key": adminKey } }),
  updateOrderStatus: (adminKey, id, status) =>
    request(`/admin/orders/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: { status },
      headers: { "x-admin-key": adminKey },
    }),
};
