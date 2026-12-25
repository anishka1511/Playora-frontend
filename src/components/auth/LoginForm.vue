<template>
    <form @submit.prevent="handleLogin">
         <div class="flex flex-col gap-2">
            <p class="text-md text-gray-400">
                Select your role:
            </p>

            <SelectButton
                v-model="role"
                :options="[ {label:'Player', value:'PLAYER'},
                            {label:'Venue Owner', value:'VENUE_OWNER'}]"
                option-label="label"
                option-value="value"
                :allow-empty="false"
              class="
                w-full
                [&_.p-button]:!flex-1
                [&_.p-button]:!bg-white
                [&_.p-button]:!text-gray-700
                [&_.p-button.p-highlight]:!bg-green-700
                [&_.p-button.p-highlight]:!text-white

                [&_.p-togglebutton]:!flex-1
                [&_.p-togglebutton]:!bg-white
                [&_.p-togglebutton]:!text-gray-700
                [&_.p-togglebutton.p-togglebutton-checked]:!bg-green-700
                [&_.p-togglebutton.p-togglebutton-checked]:!text-white
                [&_.p-togglebutton-content]:!bg-transparent
                [&_.p-togglebutton-content]:!text-white
                [&_.p-togglebutton:not(.p-togglebutton-checked)]:!text-gray-900
                [&_.p-togglebutton:not(.p-togglebutton-checked)_.p-togglebutton-content]:!text-gray-500
    "
            />
        </div>
        
        <div>
            <!-- <label>Email</label> -->
            <input v-model="email" type="email" placeholder="Email address" class="input-field"/>
            <span v-if="errors.email"class="text-sm text-red-700">{{ errors.email }}</span>
        </div>
        <div>
            <!-- <label>Password</label> -->
            <!-- <input v-model="password" type="password" placeholder="Password" class="input-field" />
            <span v-if="errors.password"class="text-sm text-red-700">{{ errors.password }}</span> -->

            <!-- Password -->
      
            <div class="relative">
                <input
                    v-model="password"
                    :type="showPassword ? 'password' : 'text'"
                    placeholder="Password"
                    class="input-field pr-10"
                />

                <button
                    type="button"
                    @click="showPassword = !showPassword"
                    class="absolute right-3 top-[60%] -translate-y-1/2  text-gray-500"
                >
                    <i :class="showPassword ? 'pi pi-eye-slash' : 'pi pi-eye'" ></i>
                </button>
            </div>

            <span v-if="errors.password" class="block mt-1 text-sm text-red-600">
                {{ errors.password }}
            </span>
        
        </div>
        


       

     
        <button type="submit"  class="submit-button mb-4 text-lg">Log In</button>




        <p class="text-gray-500 ">Don't have an account? <RouterLink to="/signup" class="text-blue-500 hover:underline">Create account</RouterLink></p>
    </form>
</template>


<script setup lang="ts">
import { ref } from 'vue';
import {useAuthStore} from '../../stores/authStore';
import { useValidation } from '../../composables/useValidation';
import { getDashboardPath } from '../../utils/redirectByRole';

import { useRouter } from 'vue-router';

const router = useRouter();
import SelectButton from 'primevue/selectbutton';
import type { LoginRequest , UserRole} from '../../types/auth';

const authStore = useAuthStore();
const {errors, validateLogin} = useValidation();

const email = ref('');
const password = ref('');

const role = ref<UserRole>('PLAYER');

const showPassword = ref(false);






// const handleLogin= async () => {
//     const isValid= validateLogin(
//         email.value,
//         password.value
//     );

//     if(!isValid){
//         return;
//     }

//   const loginData: LoginRequest = {
//     email: email.value,
//     password: password.value,
//     // role: role.value,
//   };

//   try {
//     await authStore.login(loginData);
//     router.push('/dashboard');
//     alert('Login successful!');
//   } catch (error) {
//     alert('Login failed');
//   }
// };


const handleLogin = async () => {
    const isValid = validateLogin(
        email.value,
        password.value
    );

    if (!isValid) {
        return;
    }

    const loginData: LoginRequest = {
        email: email.value,
        password: password.value,
        role: role.value,
    };

    try {
        await authStore.login(loginData);
        router.push(getDashboardPath(role.value));
    } catch (error: any) {
        if (error.response?.status === 409 && error.response?.data?.code === 'ROLE_NOT_ASSIGNED') {
            const wantsToAddRole = confirm(
                `This account is not registered as ${role.value}. Do you want to add this role as well?`
            );

            if (wantsToAddRole) {
                try {
                    await authStore.addRole(loginData);
                    router.push(getDashboardPath(role.value));
                } catch (addRoleError) {
                    alert('Could not add role');
                }
            }

            return;
        }

        alert('Login failed');
    }
};



</script>  