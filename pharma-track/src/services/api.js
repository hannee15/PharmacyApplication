

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({ error: res.statusText }));
    const message = body.errors ? body.errors.join(", ") : body.error || "Request failed";
    throw new Error(message);
  }

  if (res.status === 204) return null;
  return res.json();
}

function crud(resource) {
  return {
    list: () => request(`/${resource}`),
    get: (id) => request(`/${resource}/${id}`),
    create: (data) => request(`/${resource}`, { method: "POST", body: JSON.stringify(data) }),
    update: (id, data) =>
      request(`/${resource}/${id}`, { method: "PUT", body: JSON.stringify(data) }),
    remove: (id) => request(`/${resource}/${id}`, { method: "DELETE" }),
  };
}

export const api = {
  categories: crud("categories"),
  suppliers: crud("suppliers"),
  medicines: crud("medicines"),
  inventory: crud("inventory"),
  patients: crud("patients"),
  doctors: crud("doctors"),
  pharmacists: crud("pharmacists"),
  prescriptions: crud("prescriptions"),
  sales: crud("sales"),
};
