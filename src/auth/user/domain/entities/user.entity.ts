import { Subscription } from '../enums/subscription.enum';
import { Role } from '../enums/user.role';
import { Email } from '../value-objects/email.vo';
import { Phone } from '../value-objects/phone.vo';
export class User {
  constructor(
    private readonly id: string,
    private email: Email,
    private password: string,
    private name: string,
    private Phone: Phone,
    private subscription: Subscription,
    private role: Role,
    private createdAt: Date,
    private updatedAt: Date,
  ) {}
  getId(): string {
    return this.id;
  }
  get Email(): Email {
    return this.email;
  }
  get Name(): string {
    return this.name;
  }
  getPhone(): Phone {
    return this.Phone;
  }
  get Subscription(): Subscription {
    return this.subscription;
  }
  getRole(): Role {
    return this.role;
  }
  get Password(): string {
    return this.password;
  }
}
