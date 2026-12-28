import {defineStore} from 'pinia';
import {ref} from 'vue';


import type{AuthUser, SignUpRequest, LoginRequest, UserRole} from '../types/auth';
import {registerUser, loginUser, logoutUser, getCurrentUser, addRoleAndLogin} from '../services/authService';

export const useAuthStore= defineStore('auth',()=>{
    const user= ref<AuthUser|null>(null);
    const isAuthenticated= ref<boolean>(false);
    const isLoading= ref<boolean>(false);
    const activeRole= ref<UserRole|null>(null);

    const login = async (data: LoginRequest) => {
    isLoading.value = true;

    try {
        user.value = await loginUser(data);
        localStorage.setItem('token', user.value.token);
        localStorage.setItem('activeRole', data.role);

        isAuthenticated.value = true;
        activeRole.value = data.role; 
    } finally {
        isLoading.value = false;
    }
};

const addRole = async (data: LoginRequest) => {
    isLoading.value = true;

    try {
        user.value = await addRoleAndLogin(data);
        localStorage.setItem('token', user.value.token);
        isAuthenticated.value = true;
        activeRole.value = data.role;
        localStorage.setItem('activeRole', data.role);
    } finally {
        isLoading.value = false;
    }
};


 const signup = async (data: SignUpRequest) => {
    isLoading.value = true;

    try {
        const newUser = await registerUser(data);
        user.value = newUser;
        localStorage.setItem('token', newUser.token);
        localStorage.setItem('activeRole', data.role);

        isAuthenticated.value = true;
        activeRole.value = data.role;
    } finally {
        isLoading.value = false;
    }

};


    const logout= async()=>{
        isLoading.value= true;
        try{
            await logoutUser();
            
        }catch(error){
            console.error('Error during logout:', error);
        }finally{
            user.value= null;
            isAuthenticated.value= false;
            isLoading.value= false;
            localStorage.removeItem('token');
            localStorage.removeItem('activeRole');
        }
    };

    const fetchCurrentUser= async()=>{
        isLoading.value= true;
     
        try{
            user.value= await getCurrentUser();
            isAuthenticated.value= true;
        }catch(error){
            user.value= null;
            isAuthenticated.value= false;
        }finally{
            isLoading.value= false;
        }
    };

    return {
        user,
        isAuthenticated,
        isLoading,
        activeRole,
        login,
        addRole,
        signup,
        logout,
        fetchCurrentUser
    };
});