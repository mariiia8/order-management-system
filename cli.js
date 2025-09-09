const inquirer = require('inquirer');
const User = require('./User');
const Order = require('./Order');

const users = [
  new User('Антон Антонов', 1000),
  new User('Мария Сидорова', 1500),
  new User('Вася Пупкин', 800)
];
const orders = [];

let currentUser = null;

function findUserById(id) {
  return users.find(user => user.id === id);
}

function findOrderById(id) {
  return orders.find(order => order.id === id);
}

function displayOrder(order) {
  console.log('\n=== ИНФОРМАЦИЯ О ЗАКАЗЕ ===');
  console.log(`ID: ${order.id}`);
  console.log(`Пользователь: ${order.user.name}`);
  console.log(`Сумма: ${order.amount}`);
  console.log(`Текущее состояние: ${order.state.getName()}`);
  console.log(`Баланс пользователя: ${order.user.balance}`);
}

async function login() {
  const { userId } = await inquirer.prompt([
    {
      type: 'list',
      name: 'userId',
      message: 'Выберите пользователя для входа:',
      choices: users.map(user => ({
        name: `${user.name} (баланс: ${user.balance})`,
        value: user.id
      }))
    }
  ]);

  currentUser = findUserById(userId);
  console.log(`Вы вошли как: ${currentUser.name}`);
}

async function main() {
  console.log('=== СИСТЕМА УПРАВЛЕНИЯ ЗАКАЗАМИ ===\n');

  await login();

  while (true) {
    const { action } = await inquirer.prompt([
      {
        type: 'list',
        name: 'action',
        message: `Выберите действие (пользователь: ${currentUser.name}):`,
        choices: [
          'Создать заказ',
          'Оплатить заказ',
          'Отправить заказ',
          'Доставить заказ',
          'Посмотреть историю заказа',
          'Отменить заказ',
          'Посмотреть мои заказы',
          'Посмотреть все заказы',
          'Сменить пользователя',
          'Выход'
        ]
      }
    ]);

    if (action === 'Выход') {
      console.log('До свидания!');
      break;
    }

    try {
      switch (action) {
        case 'Создать заказ':
          await createOrder();
          break;
        case 'Оплатить заказ':
          await payOrder();
          break;
        case 'Отправить заказ':
          await shipOrder();
          break;
        case 'Доставить заказ':
          await deliverOrder();
          break;
        case 'Посмотреть историю заказа':
          await showOrderHistory();
          break;
        case 'Отменить заказ':
          await cancelOrder();
          break;
        case 'Посмотреть мои заказы':
          showMyOrders();
          break;
        case 'Посмотреть все заказы':
          showAllOrders();
          break;
        case 'Сменить пользователя':
          await login();
          break;
      }
    } catch (error) {
      console.error('Ошибка:', error.message);
    }

    console.log('\n' + '='.repeat(50) + '\n');
  }
}

async function createOrder() {
  const { amount } = await inquirer.prompt([
    {
      type: 'number',
      name: 'amount',
      message: 'Введите сумму заказа:',
      validate: input => input > 0 || 'Сумма должна быть больше 0'
    }
  ]);

  const order = new Order(currentUser, parseInt(amount));
  orders.push(order);

  console.log('Заказ создан!');
  displayOrder(order);
}

async function selectOrder(message, filterMyOrders = false) {
  let availableOrders = orders;
  
  if (filterMyOrders) {
    availableOrders = orders.filter(order => order.user.id === currentUser.id);
  }

  if (availableOrders.length === 0) {
    throw new Error('Нет доступных заказов');
  }

  const { orderId } = await inquirer.prompt([
    {
      type: 'list',
      name: 'orderId',
      message: message,
      choices: availableOrders.map(order => ({
        name: `Заказ #${order.id} - ${order.user.name} - ${order.amount} руб. - ${order.state.getName()}`,
        value: order.id
      }))
    }
  ]);

  return findOrderById(orderId);
}

async function payOrder() {
  const order = await selectOrder('Выберите заказ для оплаты:', true);
  order.pay(currentUser);
  console.log('Заказ оплачен!');
  displayOrder(order);
}

async function shipOrder() {
  const order = await selectOrder('Выберите заказ для отправки:', true);
  order.ship(currentUser);
  console.log('Заказ отправлен!');
  displayOrder(order);
}

async function deliverOrder() {
  const order = await selectOrder('Выберите заказ для доставки:');
  
  if (order.user.id !== currentUser.id) {
    const { confirm } = await inquirer.prompt([
      {
        type: 'confirm',
        name: 'confirm',
        message: 'Это не ваш заказ. Продолжить как администратор?',
        default: false
      }
    ]);
    
    if (!confirm) {
      console.log('Операция отменена');
      return;
    }
  }
  
  order.deliver(currentUser);
  console.log('Заказ доставлен!');
  displayOrder(order);
}

async function cancelOrder() {
  const order = await selectOrder('Выберите заказ для отмены:', true);
  order.cancel(currentUser);
  console.log('Заказ отменен!');
  displayOrder(order);
}

async function showOrderHistory() {
  const order = await selectOrder('Выберите заказ для просмотра истории:');
  
  console.log('\n=== ИСТОРИЯ ЗАКАЗА ===');
  if (order.history.length === 0) {
    console.log('История пуста');
  } else {
    order.history.forEach((record, index) => {
      const time = record.timestamp.split('T')[1].split('.')[0];
      console.log(`${index + 1}. [${time}] ${record.action} -> ${record.state}`);
    });
  }
}

function showMyOrders() {
  const myOrders = orders.filter(order => order.user.id === currentUser.id);
  
  console.log('\n=== МОИ ЗАКАЗЫ ===');
  if (myOrders.length === 0) {
    console.log('У вас нет заказов');
  } else {
    myOrders.forEach(order => {
      console.log(`ID: ${order.id} | Сумма: ${order.amount} | Состояние: ${order.state.getName()}`);
    });
  }
}

function showAllOrders() {
  console.log('\n=== ВСЕ ЗАКАЗЫ ===');
  if (orders.length === 0) {
    console.log('Заказов нет');
  } else {
    orders.forEach(order => {
      const isMine = order.user.id === currentUser.id ? '(мой)' : '';
      console.log(`ID: ${order.id} | Пользователь: ${order.user.name} | Сумма: ${order.amount} | Состояние: ${order.state.getName()} ${isMine}`);
    });
  }
}

main().catch(console.error);