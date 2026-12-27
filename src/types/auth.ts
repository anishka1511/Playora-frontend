export type UserRole= 'PLAYER'| 'VENUE_OWNER';

export interface SignUpRequest{
    name: string;
    email: string;
    password: string;
    phone: string;
    role: UserRole;
}

export interface LoginRequest{
    email: string;
    password: string;
    role: UserRole;
}

export interface AuthUser {//login response
  token: string;
  id: number;
  name: string;
  email: string;
  roles: UserRole[];
}