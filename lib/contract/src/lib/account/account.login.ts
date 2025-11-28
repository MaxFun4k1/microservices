import { IsEmail, IsString } from 'class-validator';
export const ACCOUNT_LOGIN_TOPIC = 'account.login.command';

export class AccountLoginRequest {
  @IsEmail()
  public readonly email: string;

  @IsString()
  public readonly password: string;

  constructor(email: string, password: string) {
    this.email = email;
    this.password = password;
  }
}

export class AccountLoginResponse {
  constructor(public readonly access_token: string) {}
}
