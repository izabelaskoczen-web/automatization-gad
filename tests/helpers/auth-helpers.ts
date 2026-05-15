import { APIRequestContext, APIResponse } from '@playwright/test';

export type UserPayload = {
  email: string;
  firstname: string;
  lastname: string;
  password: string;
  avatar: string;
};

type GenerateUserOptions = {
  prefix: string;
  firstname: string;
  lastname: string;
  password: string;
  avatar?: string;
};

export function generateUser(options: GenerateUserOptions): UserPayload {
  const timestamp = Date.now();

  return {
    email: `${options.prefix}_${timestamp}@example.com`,
    firstname: options.firstname,
    lastname: options.lastname,
    password: options.password,
    avatar: options.avatar ?? 'https://example.com/avatar.png',
  };
}

export async function registerUser(request: APIRequestContext, userPayload: UserPayload): Promise<APIResponse> {
  return await request.post('/api/users', { data: userPayload });
}

export async function loginUser(
  request: APIRequestContext,
  email: string,
  password: string,
): Promise<APIResponse> {
  return await request.post('/api/login', { data: { email, password } });
}

export async function registerAndLoginUser(request: APIRequestContext, userPayload: UserPayload) {
  const registerResponse = await registerUser(request, userPayload);
  const loginResponse = await loginUser(request, userPayload.email, userPayload.password);
  const loginData = await loginResponse.json();

  return {
    registerResponse,
    loginResponse,
    loginData,
  };
}
