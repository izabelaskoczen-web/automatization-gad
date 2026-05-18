import { APIRequestContext, APIResponse } from '@playwright/test';

export type UserPayload = {
  email: string;
  firstname: string;
  lastname: string;
  password: string;
  avatar: string;
};

export class AuthApiClient {
  constructor(private readonly request: APIRequestContext) {}

  async registerUser(
    userPayload: Record<string, unknown>,
  ): Promise<APIResponse> {
    return await this.request.post('/api/users', { data: userPayload });
  }

  async loginUser(email: string, password: string): Promise<APIResponse> {
    return await this.request.post('/api/login', { data: { email, password } });
  }

  async registerAndLoginUser(userPayload: UserPayload): Promise<{
    registerResponse: APIResponse;
    loginResponse: APIResponse;
    loginData: unknown;
  }> {
    const registerResponse = await this.registerUser(userPayload);
    const loginResponse = await this.loginUser(
      userPayload.email,
      userPayload.password,
    );
    const loginData = await loginResponse.json();

    return {
      registerResponse,
      loginResponse,
      loginData,
    };
  }
}
