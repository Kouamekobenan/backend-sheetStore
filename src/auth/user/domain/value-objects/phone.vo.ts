export class Phone {
  private constructor(private readonly value: string) {}

  static create(value: string): Phone {
    if (!/^\+?[0-9]{8,15}$/.test(value)) {
      throw new Error('Invalid phone number');
    }
    return new Phone(value);
  }
  getValue(): string {
    return this.value;
  }
}
