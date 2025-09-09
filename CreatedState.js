const BaseState = require('./BaseState');

class CreatedState extends BaseState {
  pay(user) {
    if (!this.order.canUserModify(user)) {
      throw new Error('Недостаточно прав для оплаты этого заказа');
    }

    if (this.order.user.balance < this.order.amount) {
      throw new Error('Недостаточно средств на счете');
    }

    this.order.user.deductBalance(this.order.amount);
    this.order.setState(this.order.states.Paid);
    this.order.addHistory('pay', 'Paid');
  }

  cancel(user) {
    if (!this.order.canUserModify(user)) {
      throw new Error('Недостаточно прав для отмены этого заказа');
    }

    this.order.setState(this.order.states.Cancelled);
    this.order.addHistory('cancel', 'Cancelled');
  }
}

module.exports = CreatedState;