const BaseState = require('./BaseState');

class PaidState extends BaseState {
  ship(user) {
    if (!this.order.canUserModify(user)) {
      throw new Error('Недостаточно прав для отправки этого заказа');
    }

    this.order.setState(this.order.states.Shipped);
    this.order.addHistory('ship', 'Shipped');
  }

  cancel(user) {
    if (!this.order.canUserModify(user)) {
      throw new Error('Недостаточно прав для отмены этого заказа');
    }

    this.order.user.refund(this.order.amount);
    this.order.setState(this.order.states.Cancelled);
    this.order.addHistory('cancel', 'Cancelled');
  }
}

module.exports = PaidState;