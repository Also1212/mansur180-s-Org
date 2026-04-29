export const fetch = globalThis.fetch;
export const Request = globalThis.Request;
export const Response = globalThis.Response;
export const Headers = globalThis.Headers;
export const FormData = globalThis.FormData;

// Simple formDataToBlob shim if needed
export function formDataToBlob(formData: FormData) {
  return new Blob([JSON.stringify(Array.from(formData.entries()))], { type: 'application/json' });
}

export default globalThis.fetch;
