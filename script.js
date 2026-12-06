const Transaction = {
  DEPOSIT: 'deposit',
  WITHDRAW: 'withdraw',
};

const account = {
  balance: 0,
  transactions: [],

  createTransaction(amount, type) {
    const { transactions } = this;
    return {
      id: transactions.length + 1,
      type,
      amount,
    };
  },

  deposit(amount) {
    if (amount <= 0) {
      console.log('Сума поповнення повинна бути більшою за 0.');
      return;
    }

    const { DEPOSIT } = Transaction;
    const transaction = this.createTransaction(amount, DEPOSIT);

    this.balance += amount;
    this.transactions.push(transaction);
  },

  withdraw(amount) {
    if (amount <= 0) {
      console.log('Сума зняття повинна бути більшою за 0.');
      return;
    }

    const { balance } = this;
    if (amount > balance) {
      console.log('Зняття такої суми неможливе, недостатньо коштів.');
      return;
    }

    const { WITHDRAW } = Transaction;
    const transaction = this.createTransaction(amount, WITHDRAW);

    this.balance -= amount;
    this.transactions.push(transaction);
  },

  getBalance() {
    const { balance } = this;
    return balance;
  },

  getTransactionDetails(id) {
    const { transactions } = this;
    return transactions.find(({ id: transactionId }) => transactionId === id) || null;
  },

  getTransactionTotal(type) {
    const { transactions } = this;
    let total = 0;

    for (const { type: transactionType, amount } of transactions) {
      if (transactionType === type) {
        total += amount;
      }
    }

    return total;
  },
};

const { DEPOSIT, WITHDRAW } = Transaction;

account.deposit(1000);
account.deposit(500);
account.withdraw(300);
account.withdraw(2000);

console.log('Поточний баланс:', account.getBalance());
console.log('Деталі транзакції #2:', account.getTransactionDetails(2));
console.log('Всього поповнень:', account.getTransactionTotal(DEPOSIT));
console.log('Всього знять:', account.getTransactionTotal(WITHDRAW));

const { transactions } = account;
console.log('Історія транзакцій:', transactions);
