const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    // Add auth token if available
    const token = localStorage.getItem('token');
    console.log('🔑 API Request - Token available:', !!token, 'Endpoint:', endpoint);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log('✅ Authorization header added');
    } else {
      console.log('❌ No token found in localStorage');
    }

    try {
      console.log('🚀 Making API request to:', url);
      const response = await fetch(url, config);
      const data = await response.json();

      console.log('📡 API Response:', {
        status: response.status,
        ok: response.ok,
        data: data
      });

      if (!response.ok) {
        console.error('❌ API Error:', data.message || 'Something went wrong');
        throw new Error(data.message || 'Something went wrong');
      }

      console.log('✅ API Success:', data);
      return data;
    } catch (error) {
      console.error('💥 API request failed:', error);
      throw error;
    }
  }

  // Package related API calls
  async getPackages(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/packages${queryString ? `?${queryString}` : ''}`);
  }

  async getPackage(id) {
    return this.request(`/packages/${id}`);
  }

  async getFeaturedPackages() {
    return this.request('/packages/featured/featured');
  }

  async createPackage(packageData) {
    return this.request('/packages', {
      method: 'POST',
      body: JSON.stringify(packageData),
    });
  }

  async updatePackage(id, packageData) {
    return this.request(`/packages/${id}`, {
      method: 'PUT',
      body: JSON.stringify(packageData),
    });
  }

  async deletePackage(id) {
    return this.request(`/packages/${id}`, {
      method: 'DELETE',
    });
  }

  async addReview(packageId, reviewData) {
    return this.request(`/packages/${packageId}/reviews`, {
      method: 'POST',
      body: JSON.stringify(reviewData),
    });
  }

  // Auth related API calls
  async login(credentials) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  async register(userData) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async getProfile() {
    return this.request('/auth/profile');
  }

  async updateProfile(userData) {
    return this.request('/user/profile', {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  }

  // Order related API calls
  async createOrder(orderData) {
    return this.request('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  }

  async getOrders() {
    return this.request('/orders');
  }

  async getOrder(id) {
    return this.request(`/orders/${id}`);
  }

  async updateOrderStatus(id, status) {
    return this.request(`/orders/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  }

  // Payment related API calls
  async createPayment(paymentData) {
    return this.request('/payments', {
      method: 'POST',
      body: JSON.stringify(paymentData),
    });
  }

  async getPayment(id) {
    return this.request(`/payments/${id}`);
  }

  async updatePaymentStatus(id, status) {
    return this.request(`/payments/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  }

  // Reward related API calls
  async getRewards() {
    return this.request('/travel-assistant/rewards');
  }

  // Photo related API calls
  async uploadPhotos(formData) {
    return this.request('/travel-assistant/photos', {
      method: 'POST',
      body: formData,
      headers: {} // Let browser set Content-Type for FormData
    });
  }

  async getPhotos(page = 1, limit = 20, isPublic = null) {
    const params = new URLSearchParams({ page, limit });
    if (isPublic !== null) params.append('isPublic', isPublic);
    return this.request(`/travel-assistant/photos?${params}`);
  }

  async deletePhoto(photoId) {
    return this.request(`/travel-assistant/photos/${photoId}`, {
      method: 'DELETE'
    });
  }

  // Expense related API calls
  async addExpense(expenseData) {
    return this.request('/travel-assistant/expenses', {
      method: 'POST',
      body: JSON.stringify(expenseData)
    });
  }

  async getExpenses(page = 1, limit = 20, category = null, startDate = null, endDate = null) {
    const params = new URLSearchParams({ page, limit });
    if (category) params.append('category', category);
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);
    return this.request(`/travel-assistant/expenses?${params}`);
  }

  async updateExpense(expenseId, expenseData) {
    return this.request(`/travel-assistant/expenses/${expenseId}`, {
      method: 'PUT',
      body: JSON.stringify(expenseData)
    });
  }

  async deleteExpense(expenseId) {
    return this.request(`/travel-assistant/expenses/${expenseId}`, {
      method: 'DELETE'
    });
  }

  async exportExpenses(filters = {}) {
    const params = new URLSearchParams();
    if (filters.category) params.append('category', filters.category);
    if (filters.startDate) params.append('startDate', filters.startDate);
    if (filters.endDate) params.append('endDate', filters.endDate);
    
    const response = await fetch(`${this.baseURL}/travel-assistant/expenses/export?${params}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (!response.ok) {
      throw new Error('Failed to export expenses');
    }
    
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `expenses_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  }

  // Admin API calls
  async getUsers(page = 1, limit = 20, search = '', role = 'All') {
    const params = new URLSearchParams({ page, limit });
    if (search) params.append('search', search);
    if (role !== 'All') params.append('role', role);
    return this.request(`/admin/users?${params}`);
  }

  async updateUserRole(userId, role) {
    return this.request(`/admin/users/${userId}/role`, {
      method: 'PUT',
      body: JSON.stringify({ role })
    });
  }

  async addAdminTravelPoints(userId, points, reason = '') {
    return this.request(`/admin/users/${userId}/points`, {
      method: 'POST',
      body: JSON.stringify({ points, reason })
    });
  }

  async deleteUser(userId) {
    return this.request(`/admin/users/${userId}`, {
      method: 'DELETE'
    });
  }

  async getAdminPackages(page = 1, limit = 20, search = '', category = 'All') {
    const params = new URLSearchParams({ page, limit });
    if (search) params.append('search', search);
    if (category !== 'All') params.append('category', category);
    return this.request(`/admin/packages?${params}`);
  }

  async createAdminPackage(packageData) {
    return this.request('/admin/packages', {
      method: 'POST',
      body: JSON.stringify(packageData)
    });
  }

  async updateAdminPackage(packageId, packageData) {
    return this.request(`/admin/packages/${packageId}`, {
      method: 'PUT',
      body: JSON.stringify(packageData)
    });
  }

  async deleteAdminPackage(packageId) {
    return this.request(`/admin/packages/${packageId}`, {
      method: 'DELETE'
    });
  }

  async applyGlobalDiscount(discount) {
    return this.request('/admin/packages/global-discount', {
      method: 'POST',
      body: JSON.stringify({ discount })
    });
  }

  async applyPriceMultiplier(multiplier) {
    return this.request('/admin/packages/price-multiplier', {
      method: 'POST',
      body: JSON.stringify({ multiplier })
    });
  }

  async bulkUpdatePrices(packageIds, price) {
    return this.request('/admin/packages/bulk-update-prices', {
      method: 'POST',
      body: JSON.stringify({ packageIds, price })
    });
  }

  async getAdminOrders(page = 1, limit = 20, status = '', startDate = '', endDate = '') {
    const params = new URLSearchParams({ page, limit });
    if (status) params.append('status', status);
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);
    return this.request(`/admin/orders?${params}`);
  }

  async getDashboardStats() {
    return this.request('/admin/dashboard');
  }

  // Package export functionality
  async exportPackages(format = 'json', category = 'All') {
    const response = await fetch(`${this.baseURL}/api/admin/packages/export?format=${format}&category=${category}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${this.getToken()}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error('Export failed');
    }

    if (format === 'csv') {
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `packages.${format}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      return { success: true, message: 'Packages exported successfully' };
    } else {
      return response.json();
    }
  }

  // Package statistics
  async getPackageStats() {
    return this.request('/admin/packages/stats');
  }

  // Travel assistant related API calls
  async getTravelPoints() {
    return this.request('/games/points');
  }

  async addTravelPoints(points, gameType) {
    return this.request('/games/add-points', {
      method: 'POST',
      body: JSON.stringify({ points, game_type: gameType }),
    });
  }

  // Activity Logs API calls
  async getActivityLogs(page = 1, limit = 50, search = '', action = '', admin = '', startDate = '', endDate = '') {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      ...(search && { search }),
      ...(action && { action }),
      ...(admin && { admin }),
      ...(startDate && { startDate }),
      ...(endDate && { endDate })
    });
    return this.request(`/admin/activity-logs?${params}`);
  }

  async getActivityLogStats() {
    return this.request('/admin/activity-logs/stats');
  }

  async exportActivityLogs(startDate = '', endDate = '') {
    const params = new URLSearchParams();
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);
    
    const response = await fetch(`${this.baseURL}/admin/activity-logs/export?${params}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (!response.ok) {
      throw new Error('Failed to export activity logs');
    }
    
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `activity_logs_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  }
}

const apiService = new ApiService();
export default apiService;



