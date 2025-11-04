import { test, expect } from '@playwright/test';
import { APIEndpoints, TestUsers } from '../fixtures/test-data';

/**
 * API Test Suite
 * Tests REST API endpoints for authentication, users, products, and orders
 */

let authToken: string;

test.describe('API Tests - Authentication', () => {
  test('should authenticate user and return token', async ({ request }) => {
    const response = await request.post(APIEndpoints.auth.login, {
      data: {
        username: TestUsers.validUser.username,
        password: TestUsers.validUser.password,
      },
    });

    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    expect(responseBody).toHaveProperty('token');
    authToken = responseBody.token;
  });

  test('should reject invalid credentials', async ({ request }) => {
    const response = await request.post(APIEndpoints.auth.login, {
      data: {
        username: TestUsers.invalidUser.username,
        password: TestUsers.invalidUser.password,
      },
    });

    expect(response.status()).toBe(401);
  });

  test('should register new user', async ({ request }) => {
    const newUser = {
      username: `testuser_${Date.now()}@example.com`,
      password: 'SecurePass123!',
      firstName: 'Test',
      lastName: 'User',
    };

    const response = await request.post(APIEndpoints.auth.register, {
      data: newUser,
    });

    expect(response.status()).toBe(201);
    const responseBody = await response.json();
    expect(responseBody).toHaveProperty('id');
    expect(responseBody.username).toBe(newUser.username);
  });

  test('should logout user successfully', async ({ request }) => {
    // First login to get token
    const loginResponse = await request.post(APIEndpoints.auth.login, {
      data: {
        username: TestUsers.validUser.username,
        password: TestUsers.validUser.password,
      },
    });
    const { token } = await loginResponse.json();

    // Then logout
    const response = await request.post(APIEndpoints.auth.logout, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    expect(response.status()).toBe(200);
  });
});

/**
 * User API Tests
 */
test.describe('API Tests - Users', () => {
  test.beforeAll(async ({ request }) => {
    // Get auth token before running user tests
    const response = await request.post(APIEndpoints.auth.login, {
      data: {
        username: TestUsers.adminUser.username,
        password: TestUsers.adminUser.password,
      },
    });
    const responseBody = await response.json();
    authToken = responseBody.token;
  });

  test('should get all users', async ({ request }) => {
    const response = await request.get(APIEndpoints.users.getAll, {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    });

    expect(response.status()).toBe(200);
    const users = await response.json();
    expect(Array.isArray(users)).toBeTruthy();
  });

  test('should get user by ID', async ({ request }) => {
    const userId = '123';
    const response = await request.get(APIEndpoints.users.getById(userId), {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    });

    expect(response.status()).toBe(200);
    const user = await response.json();
    expect(user).toHaveProperty('id');
    expect(user.id).toBe(userId);
  });

  test('should create new user', async ({ request }) => {
    const newUser = {
      username: `newuser_${Date.now()}@example.com`,
      password: 'SecurePass123!',
      firstName: 'New',
      lastName: 'User',
      role: 'user',
    };

    const response = await request.post(APIEndpoints.users.create, {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
      data: newUser,
    });

    expect(response.status()).toBe(201);
    const createdUser = await response.json();
    expect(createdUser).toHaveProperty('id');
    expect(createdUser.username).toBe(newUser.username);
  });

  test('should update user information', async ({ request }) => {
    const userId = '123';
    const updateData = {
      firstName: 'Updated',
      lastName: 'Name',
    };

    const response = await request.put(APIEndpoints.users.update(userId), {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
      data: updateData,
    });

    expect(response.status()).toBe(200);
    const updatedUser = await response.json();
    expect(updatedUser.firstName).toBe(updateData.firstName);
    expect(updatedUser.lastName).toBe(updateData.lastName);
  });

  test('should delete user', async ({ request }) => {
    const userId = '999';
    const response = await request.delete(APIEndpoints.users.delete(userId), {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    });

    expect(response.status()).toBe(204);
  });

  test('should return 404 for non-existent user', async ({ request }) => {
    const response = await request.get(APIEndpoints.users.getById('nonexistent'), {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    });

    expect(response.status()).toBe(404);
  });
});

/**
 * Product API Tests
 */
test.describe('API Tests - Products', () => {
  test('should get all products', async ({ request }) => {
    const response = await request.get(APIEndpoints.products.getAll);

    expect(response.status()).toBe(200);
    const products = await response.json();
    expect(Array.isArray(products)).toBeTruthy();
    expect(products.length).toBeGreaterThan(0);
  });

  test('should get product by ID', async ({ request }) => {
    const productId = '1';
    const response = await request.get(APIEndpoints.products.getById(productId));

    expect(response.status()).toBe(200);
    const product = await response.json();
    expect(product).toHaveProperty('id');
    expect(product).toHaveProperty('name');
    expect(product).toHaveProperty('price');
  });

  test('should search products', async ({ request }) => {
    const response = await request.get(APIEndpoints.products.search, {
      params: {
        q: 'laptop',
      },
    });

    expect(response.status()).toBe(200);
    const products = await response.json();
    expect(Array.isArray(products)).toBeTruthy();
  });

  test('should get product categories', async ({ request }) => {
    const response = await request.get(APIEndpoints.products.categories);

    expect(response.status()).toBe(200);
    const categories = await response.json();
    expect(Array.isArray(categories)).toBeTruthy();
  });

  test('should filter products by category', async ({ request }) => {
    const response = await request.get(APIEndpoints.products.getAll, {
      params: {
        category: 'Electronics',
      },
    });

    expect(response.status()).toBe(200);
    const products = await response.json();
    expect(Array.isArray(products)).toBeTruthy();
  });

  test('should sort products by price', async ({ request }) => {
    const response = await request.get(APIEndpoints.products.getAll, {
      params: {
        sortBy: 'price',
        order: 'asc',
      },
    });

    expect(response.status()).toBe(200);
    const products = await response.json();
    expect(Array.isArray(products)).toBeTruthy();

    // Verify sorting
    for (let i = 0; i < products.length - 1; i++) {
      expect(products[i].price).toBeLessThanOrEqual(products[i + 1].price);
    }
  });
});

/**
 * Order API Tests
 */
test.describe('API Tests - Orders', () => {
  test.beforeAll(async ({ request }) => {
    const response = await request.post(APIEndpoints.auth.login, {
      data: {
        username: TestUsers.validUser.username,
        password: TestUsers.validUser.password,
      },
    });
    const responseBody = await response.json();
    authToken = responseBody.token;
  });

  test('should create new order', async ({ request }) => {
    const orderData = {
      items: [
        { productId: '1', quantity: 2, price: 999.99 },
        { productId: '2', quantity: 1, price: 29.99 },
      ],
      shippingAddress: {
        address: '123 Main St',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
      },
      paymentMethod: 'credit_card',
    };

    const response = await request.post(APIEndpoints.orders.create, {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
      data: orderData,
    });

    expect(response.status()).toBe(201);
    const order = await response.json();
    expect(order).toHaveProperty('id');
    expect(order).toHaveProperty('orderNumber');
    expect(order.items).toHaveLength(2);
  });

  test('should get all orders for user', async ({ request }) => {
    const response = await request.get(APIEndpoints.orders.getAll, {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    });

    expect(response.status()).toBe(200);
    const orders = await response.json();
    expect(Array.isArray(orders)).toBeTruthy();
  });

  test('should get order by ID', async ({ request }) => {
    const orderId = '123';
    const response = await request.get(APIEndpoints.orders.getById(orderId), {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    });

    expect(response.status()).toBe(200);
    const order = await response.json();
    expect(order).toHaveProperty('id');
    expect(order).toHaveProperty('status');
  });

  test('should cancel order', async ({ request }) => {
    const orderId = '123';
    const response = await request.post(APIEndpoints.orders.cancel(orderId), {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    });

    expect(response.status()).toBe(200);
    const order = await response.json();
    expect(order.status).toBe('cancelled');
  });
});

/**
 * Cart API Tests
 */
test.describe('API Tests - Shopping Cart', () => {
  test.beforeAll(async ({ request }) => {
    const response = await request.post(APIEndpoints.auth.login, {
      data: {
        username: TestUsers.validUser.username,
        password: TestUsers.validUser.password,
      },
    });
    const responseBody = await response.json();
    authToken = responseBody.token;
  });

  test('should get cart', async ({ request }) => {
    const response = await request.get(APIEndpoints.cart.get, {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    });

    expect(response.status()).toBe(200);
    const cart = await response.json();
    expect(cart).toHaveProperty('items');
  });

  test('should add item to cart', async ({ request }) => {
    const itemData = {
      productId: '1',
      quantity: 1,
    };

    const response = await request.post(APIEndpoints.cart.addItem, {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
      data: itemData,
    });

    expect(response.status()).toBe(201);
    const cart = await response.json();
    expect(cart.items).toBeDefined();
  });

  test('should update cart item quantity', async ({ request }) => {
    const itemId = '1';
    const updateData = {
      quantity: 3,
    };

    const response = await request.put(APIEndpoints.cart.updateItem(itemId), {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
      data: updateData,
    });

    expect(response.status()).toBe(200);
    const cart = await response.json();
    const updatedItem = cart.items.find((item: any) => item.id === itemId);
    expect(updatedItem.quantity).toBe(3);
  });

  test('should remove item from cart', async ({ request }) => {
    const itemId = '1';

    const response = await request.delete(APIEndpoints.cart.removeItem(itemId), {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    });

    expect(response.status()).toBe(204);
  });

  test('should clear cart', async ({ request }) => {
    const response = await request.post(APIEndpoints.cart.clear, {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    });

    expect(response.status()).toBe(200);
    const cart = await response.json();
    expect(cart.items).toHaveLength(0);
  });
});

/**
 * API Performance Tests
 */
test.describe('API Tests - Performance', () => {
  test('should respond within acceptable time', async ({ request }) => {
    const startTime = Date.now();
    const response = await request.get(APIEndpoints.products.getAll);
    const endTime = Date.now();

    expect(response.status()).toBe(200);
    const responseTime = endTime - startTime;
    expect(responseTime).toBeLessThan(2000); // Should respond within 2 seconds
  });

  test('should handle concurrent requests', async ({ request }) => {
    const requests = Array(10)
      .fill(null)
      .map(() => request.get(APIEndpoints.products.getAll));

    const responses = await Promise.all(requests);

    responses.forEach(response => {
      expect(response.status()).toBe(200);
    });
  });
});
