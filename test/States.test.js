const User = require('../User');
const Order = require('../Order');

describe('Order States', () => {
  let user;
  let order;

  beforeEach(() => {
    user = new User('Test User', 1000);
    order = new Order(user, 500);
  });

  describe('CreatedState', () => {
    test('should allow pay() with sufficient funds', () => {
      order.pay(user);
      expect(order.state.getName()).toBe('PaidState');
      expect(user.balance).toBe(500);
    });

    test('should throw on pay() with insufficient funds', () => {
      const poorUser = new User('Poor User', 100);
      const poorOrder = new Order(poorUser, 200);
      
      expect(() => poorOrder.pay(poorUser)).toThrow('Недостаточно средств');
    });

    test('should allow cancel()', () => {
      order.cancel(user);
      expect(order.state.getName()).toBe('CancelledState');
    });

    test('should throw on invalid actions', () => {
      expect(() => order.ship(user)).toThrow('не доступно в состоянии: CreatedState');
      expect(() => order.deliver(user)).toThrow('не доступно в состоянии: CreatedState');
    });

    test('should throw on unauthorized pay()', () => {
      const otherUser = new User('Other User', 800);
      expect(() => order.pay(otherUser)).toThrow('Недостаточно прав');
    });
  });

  describe('PaidState', () => {
    beforeEach(() => {
      order.pay(user);
    });

    test('should allow ship()', () => {
      order.ship(user);
      expect(order.state.getName()).toBe('ShippedState');
    });

    test('should allow cancel() with refund', () => {
      const initialBalance = user.balance;
      order.cancel(user);
      expect(order.state.getName()).toBe('CancelledState');
      expect(user.balance).toBe(initialBalance + order.amount);
    });

    test('should throw on invalid actions', () => {
      expect(() => order.pay(user)).toThrow('не доступно в состоянии: PaidState');
      expect(() => order.deliver(user)).toThrow('не доступно в состоянии: PaidState');
    });
  });

  describe('ShippedState', () => {
    beforeEach(() => {
      order.pay(user);
      order.ship(user);
    });

    test('should allow deliver()', () => {
      order.deliver(user);
      expect(order.state.getName()).toBe('DeliveredState');
    });

    test('should throw on invalid actions', () => {
      expect(() => order.pay(user)).toThrow('не доступно в состоянии: ShippedState');
      expect(() => order.ship(user)).toThrow('не доступно в состоянии: ShippedState');
      expect(() => order.cancel(user)).toThrow('не доступно в состоянии: ShippedState');
    });
  });

  describe('DeliveredState', () => {
    beforeEach(() => {
      order.pay(user);
      order.ship(user);
      order.deliver(user);
    });

    test('should block all actions', () => {
      expect(() => order.pay(user)).toThrow('не доступно в состоянии: DeliveredState');
      expect(() => order.ship(user)).toThrow('не доступно в состоянии: DeliveredState');
      expect(() => order.deliver(user)).toThrow('не доступно в состоянии: DeliveredState');
      expect(() => order.cancel(user)).toThrow('не доступно в состоянии: DeliveredState');
    });
  });

  describe('CancelledState', () => {
    beforeEach(() => {
      order.cancel(user);
    });

    test('should block all actions', () => {
      expect(() => order.pay(user)).toThrow('не доступно в состоянии: CancelledState');
      expect(() => order.ship(user)).toThrow('не доступно в состоянии: CancelledState');
      expect(() => order.deliver(user)).toThrow('не доступно в состоянии: CancelledState');
      expect(() => order.cancel(user)).toThrow('не доступно в состоянии: CancelledState');
    });
  });
});