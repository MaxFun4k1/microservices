import { Body, Controller } from '@nestjs/common';
import { AuthService } from './auth.service';
import {
  ACCOUNT_LOGIN_TOPIC,
  ACCOUNT_REGISTER_TOPIC,
  AccountLoginRequest,
  AccountLoginResponse,
  AccountRegisterRequest,
  AccountRegisterResponse,
} from '@purple/contract';
import { RMQRoute } from 'nestjs-rmq';

@Controller()
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @RMQRoute(ACCOUNT_REGISTER_TOPIC)
  async register(
    @Body() dto: AccountRegisterRequest
  ): Promise<AccountRegisterResponse> {
    return this.authService.register(dto);
  }

  @RMQRoute(ACCOUNT_LOGIN_TOPIC)
  async login(
    @Body() { email, password }: AccountLoginRequest
  ): Promise<AccountLoginResponse> {
    const { id } = await this.authService.validateUser(email, password);

    return this.authService.login(id as string);
  }
}
