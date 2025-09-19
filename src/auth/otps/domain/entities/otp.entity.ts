export class OtpCode {
  constructor(
    private readonly id: string,
    private readonly userId: string,
    private code: string,
    private expiresAt: Date,
    private createdAt: Date,
    private verified: boolean,
  ) {}
  get Id(): string {
    return this.id;
  }
  get Code(): string {
    return this.code;
  }
  get ExpiresAt(): Date {
    return this.expiresAt;
  }
  get Verified(): boolean {
    return this.verified;
  }
  get CreatedAt(): Date {
    return this.createdAt;
  }
}
