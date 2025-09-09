const BaseState = require('./BaseState');

class ShippedState extends BaseState {
  deliver(user) {
    if (!this.order.canUserModify(user)) {
      throw new Error('Недостаточно прав для доставки этого заказа');
    }

    this.order.setState(this.order.states.Delivered);
    this.order.addHistory('deliver', 'Delivered');
  }
}

module.exports = ShippedState;