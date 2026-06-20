export class Book {
  constructor(
    public readonly code: string,
    public readonly title: string,
    public readonly author: string,
    public readonly stock: number,
    public readonly borrowedCount: number = 0,
  ) {}

  get availableStock(): number {
    return this.stock - this.borrowedCount;
  }

  isAvailable(): boolean {
    return this.availableStock > 0;
  }
}
