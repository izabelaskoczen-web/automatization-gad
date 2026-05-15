import { UserPayload } from '../clients/auth-api.client';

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
