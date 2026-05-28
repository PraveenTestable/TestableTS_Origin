export class Account {
  constructor(
    public id: string,
    public owner: string,
    public balance: number
  ) {}

  deposit(amount: number): void { this.balance += amount; }
  withdraw(amount: number): void {
    if (amount > this.balance) throw new Error("Insufficient funds");
    this.balance -= amount;
  }
  getBalance(): number { return this.balance; }
}

export class BankService {
  private accounts: Record<string, Account> = {};
  createAccount(id: string, owner: string, balance = 0): Account {
    const a = new Account(id, owner, balance);
    this.accounts[id] = a;
    return a;
  }
  deposit(id: string, amount: number): void { this.accounts[id].deposit(amount); }
  withdraw(id: string, amount: number): void { this.accounts[id].withdraw(amount); }
}
