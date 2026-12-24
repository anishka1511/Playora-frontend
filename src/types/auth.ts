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
}

export interface AuthUser{
    id: string;
    name: string;
    email: string;
    roles: UserRole[];
}