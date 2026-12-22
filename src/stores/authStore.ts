import {defineStore} from 'pinia';
import {ref} from 'vue';


import type{AuthUser, SignUpRequest, LoginRequest} from '../types/auth';
import {registerUser, loginUser, logoutUser, getCurrentUser} from '../services/authService';

export const useAuthStore= defineStore('auth',()=>{
    const user= ref<AuthUser|null>(null);
    const isAuthenticated= ref<boolean>(false);
    const isLoading= ref<boolean>(false);

    const login= async(data: LoginRequest)=>{
        isLoading.value= true;

        try{
            user.value= await loginUser(data);
            isAuthenticated.value= true;
        }finally{
            isLoading.value= false;
        }
    };


    const signup= async(data: SignUpRequest)=>{
        isLoading.value= true;

        try{
            await registerUser(data);
        }finally{
            isLoading.value= false;
        }
    };


    const logout= async()=>{
        isLoading.value= true;
        try{
            await logoutUser();
            
        }finally{
            user.value= null;
            isAuthenticated.value= false;
            isLoading.value= false;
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
        login,
        signup,
        logout,
        fetchCurrentUser
    };
});