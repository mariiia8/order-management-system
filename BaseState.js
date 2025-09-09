class BaseState {
  constructor(order) {
    this.order = order;
  }

  pay(user) {
    throw new Error(`Действие "pay" не доступно в состоянии: ${this.constructor.name}`);
  }

  ship(user) {
    throw new Error(`Действие "ship" не доступно в состоянии: ${this.constructor.name}`);
  }

  deliver(user) {
    throw new Error(`Действие "deliver" не доступно в состоянии: ${this.constructor.name}`);
  }

  cancel(user) {
    throw new Error(`Действие "cancel" не доступно в состоянии: ${this.constructor.name}`);
  }

  getName() {
    return this.constructor.name;
  }
}

module.exports = BaseState;