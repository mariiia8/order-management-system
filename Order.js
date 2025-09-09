const CreatedState = require('./CreatedState');
const PaidState = require('./PaidState');
const ShippedState = require('./ShippedState');
const DeliveredState = require('./DeliveredState');
const CancelledState = require('./CancelledState');

class Order {
  static idCounter = 1;

  constructor(user, amount) {
    this.id = Order.idCounter++;
    this.user = user;
    this.amount = amount;
    this.history = [];

    this.states = {
      Created: CreatedState,
      Paid: PaidState,
      Shipped: ShippedState,
      Delivered: DeliveredState,
      Cancelled: CancelledState
    };

    this.state = new this.states.Created(this);
    this.addHistory('order created', 'Created');
  }

  canUserModify(user) {
    return this.user.id === user.id;
  }

  setState(StateClass) {
    this.state = new StateClass(this);
  }

  addHistory(action, newState) {
    this.history.push({
      action,
      state: newState,
      timestamp: new Date().toISOString()
    });
  }

  pay(user) {
    this.state.pay(user);
  }

  ship(user) {
    this.state.ship(user);
  }

  deliver(user) {
    this.state.deliver(user);
  }

  cancel(user) {
    this.state.cancel(user);
  }
}

module.exports = Order;