const User = require('../User');

describe('User Class', () => {
  let user;

  beforeEach(() => {
    user = new User('Test User', 1000);
  });

  test('should create user with correct properties', () => {
    expect(user.id).toBeDefined();
    expect(user.name).toBe('Test User');
    expect(user.balance).toBe(1000);
  });

  test('should deduct balance correctly', () => {
    user.deductBalance(300);
    expect(user.balance).toBe(700);
  });

  test('should throw error when insufficient funds', () => {
    expect(() => user.deductBalance(1500)).toThrow('Недостаточно средств');
  });

  test('should refund balance correctly', () => {
    user.refund(200);
    expect(user.balance).toBe(1200);
  });

  test('should auto-increment id', () => {
    const user2 = new User('Another User', 500);
    expect(user2.id).toBe(user.id + 1);
  });
});