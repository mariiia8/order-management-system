const User = require('../User');
const Order = require('../Order');

describe('Order Integration Tests', () => {
  let user;
  let order;

  beforeEach(() => {
    user = new User('Test User', 1000);
    order = new Order(user, 300);
  });

  test('complete happy path: created -> paid -> shipped -> delivered', () => {
    order.pay(user);
    expect(order.state.getName()).toBe('PaidState');
    expect(user.balance).toBe(700);

    order.ship(user);
    expect(order.state.getName()).toBe('ShippedState');

    order.deliver(user);
    expect(order.state.getName()).toBe('DeliveredState');

    expect(order.history).toHaveLength(4);
    expect(order.history[0].action).toBe('order created');
    expect(order.history[1].action).toBe('pay');
    expect(order.history[2].action).toBe('ship');
    expect(order.history[3].action).toBe('deliver');
  });

  test('cancellation path: created -> cancelled', () => {
    order.cancel(user);
    expect(order.state.getName()).toBe('CancelledState');
    expect(order.history).toHaveLength(2);
    expect(order.history[1].action).toBe('cancel');
  });

  test('cancellation with refund: paid -> cancelled', () => {
    order.pay(user);
    const balanceAfterPayment = user.balance;
    
    order.cancel(user);
    expect(order.state.getName()).toBe('CancelledState');
    expect(user.balance).toBe(balanceAfterPayment + order.amount);
  });

  test('should maintain correct history throughout lifecycle', () => {
    const expectedStates = ['Created', 'Paid', 'Shipped', 'Delivered'];
    
    order.pay(user);
    order.ship(user);
    order.deliver(user);

    order.history.forEach((record, index) => {
      expect(record.state).toBe(expectedStates[index]);
    });
  });
});