import api from "./api";

import type { SignUpRequest , LoginRequest, AuthUser} from "../types/auth";

export const registerUser= async(data: SignUpRequest)=>{
    const response= await api.post('/api/auth/register',data);
    return response.data;
}

export const loginUser= async(data: LoginRequest)=>{
    const response= await api.post<AuthUser>('/api/auth/login',data);
    return response.data;
}

export const logoutUser= async()=>{
    const response= await api.post('/api/auth/logout');
    return response.data;
}

export const getCurrentUser= async()=>{
    const response= await api.get<AuthUser>('/api/auth/current-user');
    return response.data;
}

export const addRoleAndLogin= async(data: LoginRequest) => {
    const response= await api.post<AuthUser>('/api/auth/add-role',data);
    return response.data;
}
