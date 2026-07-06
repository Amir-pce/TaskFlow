export class ApiService {
  constructor({ baseUrl = '', namespace = 'taskflow_pro' } = {}) {
    this.baseUrl = baseUrl;
    this.namespace = namespace;
  }

  async request(path, options = {}) {
    if (this.baseUrl) {
      const response = await fetch(`${this.baseUrl}${path}`, {
        headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
        ...options
      });
      if (!response.ok) throw new Error(`API error: ${response.status}`);
      return response.status === 204 ? null : response.json();
    }
    await new Promise(resolve => setTimeout(resolve, 160));
    return null;
  }

  readCollection(key, fallback = []) {
    try { return JSON.parse(localStorage.getItem(`${this.namespace}:${key}`)) ?? fallback; }
    catch { return fallback; }
  }

  writeCollection(key, value) {
    localStorage.setItem(`${this.namespace}:${key}`, JSON.stringify(value));
    return value;
  }
}

export const apiService = new ApiService();
