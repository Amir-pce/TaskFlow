import { apiService } from './apiService.js';
import { seedUser, seedSettings } from '../data/sampleData.js';

export class AuthService {
  constructor(api = apiService) { this.api = api; }
  async currentUser() { await this.api.request('/auth/me'); return this.api.readCollection('user', seedUser); }
  async login(email) { const user = { ...seedUser, email: email || seedUser.email }; this.api.writeCollection('user', user); this.api.writeCollection('session', { authenticated: true, at: Date.now() }); return user; }
  async register(payload) { const user = { ...seedUser, id: crypto.randomUUID(), ...payload }; this.api.writeCollection('user', user); this.api.writeCollection('settings', seedSettings); this.api.writeCollection('session', { authenticated: true, at: Date.now() }); return user; }
  async logout() { this.api.writeCollection('session', { authenticated: false, at: Date.now() }); }
  isAuthenticated() { return this.api.readCollection('session', { authenticated: true }).authenticated !== false; }
  getSettings() { return this.api.readCollection('settings', seedSettings); }
  saveSettings(settings) { return this.api.writeCollection('settings', { ...this.getSettings(), ...settings }); }
}
export const authService = new AuthService();
