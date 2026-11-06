
const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  "https://college-help-desk-backend-xkk2.onrender.com/api"
).replace(/\/+$/, "");
const API_URL = `${API_BASE_URL}/auth`;
let currentUserRequest;

async function authRequest(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    credentials: "include",
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(
      data.message || "Authentication request failed."
    );

    error.code = data.code;
    error.status = response.status;

    throw error;
  }

  return data;
}

export const authApi = {
  register: (body) =>
    authRequest("/register", {
      method: "POST",
      body: JSON.stringify(body),
    }),

  login: (body) =>
    authRequest("/login", {
      method: "POST",
      body: JSON.stringify(body),
    }),

  me: () => {
    if (!currentUserRequest) {
      currentUserRequest = authRequest("/me").finally(() => {
        currentUserRequest = null;
      });
    }

    return currentUserRequest;
  },

  logout: () =>
    authRequest("/logout", {
      method: "POST",
    }),
};
