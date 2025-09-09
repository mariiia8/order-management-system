const User = require('../User');
const Order = require('../Order');

describe('Order Class', () => {
  let user;
  let order;

  beforeEach(() => {
    user = new User('Test User', 1000);
    order = new Order(user, 500);
  });

  test('should create order with correct properties', () => {
    expect(order.id).toBeDefined();
    expect(order.user).toBe(user);
    expect(order.amount).toBe(500);
    expect(order.history).toHaveLength(1);
    expect(order.state.getName()).toBe('CreatedState');
  });

  test('should add history entries', () => {
    order.addHistory('test_action', 'TestState');
    expect(order.history).toHaveLength(2);
    expect(order.history[1].action).toBe('test_action');
    expect(order.history[1].state).toBe('TestState');
  });

  test('canUserModify should return correct value', () => {
    const otherUser = new User('Other User', 800);
    expect(order.canUserModify(user)).toBe(true);
    expect(order.canUserModify(otherUser)).toBe(false);
  });

  test('should change state correctly', () => {
    order.setState(order.states.Paid);
    expect(order.state.getName()).toBe('PaidState');
  });
});