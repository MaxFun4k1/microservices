import { IsEmail, IsOptional, IsString } from 'class-validator';

export const ACCOUNT_REGISTER_TOPIC = 'account.register.command';

export class AccountRegisterRequest {
  @IsEmail()
  public readonly email: string;

  @IsString()
  public readonly password: string;

  @IsOptional()
  @IsString()
  public readonly displayName?: string;

  constructor(email: string, password: string, displayName?: string) {
    this.email = email;
    this.password = password;
    this.displayName = displayName;
  }
}

export class AccountRegisterResponse {
  constructor(public readonly email: string) {}
}
