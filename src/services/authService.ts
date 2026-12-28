import api from "./api";

import type { SignUpRequest , LoginRequest, AuthUser} from "../types/auth";

export const registerUser = async (data: SignUpRequest) => {
    const response = await api.post<AuthUser>('/api/auth/register', data);
    return response.data;
}

export const loginUser= async(data: LoginRequest)=>{
    const response= await api.post<AuthUser>('/api/auth/login',data);
    return response.data;
}

export const addRoleAndLogin= async(data: LoginRequest) => {
    const response= await api.post<AuthUser>('/api/auth/add-role',data);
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



//======================================================================================

export const getProfile = async () => {
    const response = await api.get('/api/users/me');
    return response.data;
};

export const updateProfile = async (data: {
    name: string;
    email: string;
    phone: string;
}) => {
    const response = await api.put('/api/users/me', data);
    return response.data;
};
