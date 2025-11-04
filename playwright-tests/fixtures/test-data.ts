/**
 * Test Data - Contains all test data used across test suites
 * Separated from test logic for better maintainability
 */

export const TestUsers = {
  validUser: {
    username: 'testuser@example.com',
    password: 'SecurePass123!',
    firstName: 'John',
    lastName: 'Doe',
  },
  adminUser: {
    username: 'admin@example.com',
    password: 'AdminPass123!',
    firstName: 'Admin',
    lastName: 'User',
  },
  invalidUser: {
    username: 'invalid@example.com',
    password: 'WrongPassword',
  },
  lockedUser: {
    username: 'locked@example.com',
    password: 'LockedPass123!',
  },
};

export const BillingInformation = {
  valid: {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1-555-123-4567',
    address: '123 Main Street',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
    country: 'USA',
  },
  international: {
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane.smith@example.com',
    phone: '+44-20-7123-4567',
    address: '456 High Street',
    city: 'London',
    state: 'Greater London',
    zipCode: 'SW1A 1AA',
    country: 'UK',
  },
};

export const ShippingInformation = {
  valid: {
    firstName: 'John',
    lastName: 'Doe',
    address: '789 Oak Avenue',
    city: 'Los Angeles',
    state: 'CA',
    zipCode: '90001',
  },
  poBox: {
    firstName: 'Jane',
    lastName: 'Smith',
    address: 'PO Box 12345',
    city: 'Chicago',
    state: 'IL',
    zipCode: '60601',
  },
};

export const PaymentInformation = {
  validVisa: {
    cardNumber: '4111111111111111',
    cardName: 'John Doe',
    expiryDate: '12/25',
    cvv: '123',
  },
  validMastercard: {
    cardNumber: '5500000000000004',
    cardName: 'Jane Smith',
    expiryDate: '06/26',
    cvv: '456',
  },
  expiredCard: {
    cardNumber: '4111111111111111',
    cardName: 'Test User',
    expiryDate: '01/20',
    cvv: '123',
  },
  invalidCard: {
    cardNumber: '1234567890123456',
    cardName: 'Invalid User',
    expiryDate: '12/25',
    cvv: '999',
  },
};

export const Products = {
  product1: {
    name: 'Laptop Computer',
    price: '$999.99',
    category: 'Electronics',
    sku: 'ELEC-001',
  },
  product2: {
    name: 'Wireless Mouse',
    price: '$29.99',
    category: 'Accessories',
    sku: 'ACC-002',
  },
  product3: {
    name: 'USB-C Cable',
    price: '$19.99',
    category: 'Accessories',
    sku: 'ACC-003',
  },
  outOfStock: {
    name: 'Limited Edition Keyboard',
    price: '$149.99',
    category: 'Accessories',
    sku: 'ACC-999',
  },
};

export const APIEndpoints = {
  baseURL: process.env.API_BASE_URL || 'https://api.example.com',
  auth: {
    login: '/api/auth/login',
    logout: '/api/auth/logout',
    register: '/api/auth/register',
    resetPassword: '/api/auth/reset-password',
  },
  users: {
    getAll: '/api/users',
    getById: (id: string) => `/api/users/${id}`,
    create: '/api/users',
    update: (id: string) => `/api/users/${id}`,
    delete: (id: string) => `/api/users/${id}`,
  },
  products: {
    getAll: '/api/products',
    getById: (id: string) => `/api/products/${id}`,
    search: '/api/products/search',
    categories: '/api/products/categories',
  },
  orders: {
    getAll: '/api/orders',
    getById: (id: string) => `/api/orders/${id}`,
    create: '/api/orders',
    cancel: (id: string) => `/api/orders/${id}/cancel`,
  },
  cart: {
    get: '/api/cart',
    addItem: '/api/cart/items',
    updateItem: (id: string) => `/api/cart/items/${id}`,
    removeItem: (id: string) => `/api/cart/items/${id}`,
    clear: '/api/cart/clear',
  },
};

export const ErrorMessages = {
  login: {
    invalidCredentials: 'Invalid username or password',
    accountLocked: 'Your account has been locked',
    emptyUsername: 'Username is required',
    emptyPassword: 'Password is required',
  },
  checkout: {
    invalidCard: 'Invalid card number',
    expiredCard: 'Card has expired',
    insufficientFunds: 'Insufficient funds',
    invalidAddress: 'Invalid address format',
  },
  cart: {
    emptyCart: 'Your cart is empty',
    outOfStock: 'Product is out of stock',
    maxQuantityReached: 'Maximum quantity reached',
  },
};

export const Timeouts = {
  short: 5000,
  medium: 10000,
  long: 30000,
  apiCall: 15000,
};

export const TestEnvironments = {
  development: {
    baseURL: 'http://localhost:3000',
    apiURL: 'http://localhost:8000',
  },
  staging: {
    baseURL: 'https://staging.example.com',
    apiURL: 'https://api-staging.example.com',
  },
  production: {
    baseURL: 'https://www.example.com',
    apiURL: 'https://api.example.com',
  },
};
