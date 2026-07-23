const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000";
const API_PREFIX = process.env.NEXT_PUBLIC_API_PREFIX || "/api/v1";

function buildUrl(path) {
  return `${API_BASE_URL}${API_PREFIX}${path}`;
}

async function request(path, options = {}) {
  const url = buildUrl(path);
  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    body: options.body
      ? options.headers?.["Content-Type"]?.includes("multipart/form-data")
        ? options.body
        : JSON.stringify(options.body)
      : undefined,
  });

  const text = await res.text();
  let data = text;
  try {
    data = JSON.parse(text);
  } catch {
    if (!res.ok) data = text || res.statusText;
  }
  if (!res.ok) {
    throw new Error(typeof data === "string" ? data : JSON.stringify(data));
  }
  return data;
}

export function uploadInspectionImages(returnId, inspectorId, formData, onProgress) {
  const url = buildUrl(`/inspections/returns/${returnId}/upload`);
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", url);
    xhr.responseType = "json";

    xhr.upload.onprogress = (event) => {
      if (onProgress && event.lengthComputable) {
        onProgress(event.loaded, event.total);
      }
    };

    xhr.onreadystatechange = () => {
      if (xhr.readyState !== XMLHttpRequest.DONE) return;
      if (xhr.status < 200 || xhr.status >= 300) {
        const fallback = xhr.responseText || xhr.statusText || `HTTP ${xhr.status}`;
        reject(new Error(typeof fallback === "string" ? fallback : JSON.stringify(fallback)));
        return;
      }
      resolve(xhr.response);
    };

    xhr.onerror = () => reject(new Error("Network error"));
    xhr.send(formData);
  });
}

const api = {
  getReturns: () => request("/returns"),
  getReturn: (id) => request(`/returns/${id}`),
  createReturn: (payload) => request("/returns", { method: "POST", body: payload }),
  createInspection: (returnId, payload) =>
    request(`/inspections/returns/${returnId}`, { method: "POST", body: payload }),
  getInspection: (id) => request(`/inspections/${id}`),
  uploadInspectionImages,
};

export default api;
