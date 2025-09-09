const User = require('./User');
const Order = require('./Order');

const user = new User('Иван Иванов', 1000);

const order = new Order(user, 500);

console.log('=== ТЕСТИРОВАНИЕ СИСТЕМЫ ЗАКАЗОВ ===');
console.log('Состояние заказа:', order.state.getName());
console.log('Баланс пользователя до оплата:', user.balance);
console.log('---');

try {
  // оплата типо
  order.pay();
  console.log('Оплата прошла успешно!');
  console.log('Новое состояние заказа:', order.state.getName());
  console.log('Баланс пользователя после оплаты:', user.balance);
  console.log('---');

  // отправка оплаты типо
  order.ship();
  console.log('Заказ отправлен!');
  console.log('Новое состояние:', order.state.getName());
  console.log('---');

  //доставка типо
  order.deliver();
  console.log('Заказ доставлен!');
  console.log('Новое состояние:', order.state.getName());
  console.log('---');

  //отмена доставки типо
  console.log('Пытаемся отменить доставленный заказ...');
  order.cancel();

} catch (error) {
  console.error('Ошибка:', error.message);
}

//история типо
console.log('\n=== ИСТОРИЯ ЗАКАЗА ===');
order.history.forEach((record, index) => {
  const time = record.timestamp.split('T')[1].split('.')[0];
  console.log(`${index + 1}. [${time}] ${record.action} -> ${record.state}`);
});

console.log('\n=== ФИНАЛЬНЫЕ ДАННЫЕ ===');
console.log('Итоговое состояние заказа:', order.state.getName());
console.log('Итоговый баланс пользователя:', user.balance);