class User {
  static idCounter = 1;

  constructor(name, balance) {
    this.id = User.idCounter++;
    this.name = name;
    this.balance = balance;
  }

  deductBalance(amount) {
    if (this.balance < amount) {
      throw new Error('Недостаточно средств');
    }
    this.balance -= amount;
  }

  refund(amount) {
    this.balance += amount;
  }
}

module.exports = User;