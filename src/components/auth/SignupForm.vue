<template>
    <form @submit.prevent="handleSignup">
         <div class="flex flex-col">
            <p class="text-md text-gray-400">
                Register as:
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
             <!-- <label>Name:</label> -->
            <input v-model="name" type="text" placeholder="Full Name" class="input-field" />
            <span v-if="errors.name" class="text-sm text-red-700">{{ errors.name }}</span>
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
        <div>
            <!-- <label>Password</label> -->
            <!-- <input v-model="confirmPassword" type="password" placeholder="Confirm Password" class="input-field" />
            <div v-if="errors.confirmPassword" class="text-sm text-red-700">{{ errors.confirmPassword }}</div> -->

            <div class="relative">
                <input
                    v-model="confirmPassword"
                    :type="showConfirmPassword ? 'password' : 'text'"
                    placeholder="Confirm Password"
                    class="input-field pr-10"
                />

                <button
                    type="button"
                    @click="showConfirmPassword = !showConfirmPassword"
                    class="absolute right-3 top-[60%] -translate-y-1/2  text-gray-500"
                >
                    <i :class="showConfirmPassword ? 'pi pi-eye-slash' : 'pi pi-eye'" ></i>
                </button>
            </div>

            <span v-if="errors.confirmPassword" class="block mt-1 text-sm text-red-600">
                {{ errors.confirmPassword }}
            </span>

        </div>
        <div>
            <!-- <label>Phone</label> -->
            <input v-model="phone" type="tel"  placeholder="Phone number" class="input-field"/>
            <span v-if="errors.phone"class="text-sm text-red-700">{{ errors.phone }}</span>
        </div>


       

     
        <button type="submit"  class="submit-button mb-4 text-lg">Sign Up</button>





        <p class="text-gray-500 ">Already have an account ? <RouterLink to="/login" class="text-blue-500 hover:underline">Log in</RouterLink></p>
       <p class="text-gray-500 mt-1 text-sm">To add role to an existing account, please login with the role.</p>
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
import type { SignUpRequest, UserRole } from '../../types/auth';

const authStore = useAuthStore();
const {errors, validateSignup} = useValidation();

const name = ref('');
const email = ref('');
const password = ref('');
const confirmPassword= ref('');
const phone = ref('');
const role = ref<UserRole>('PLAYER');

const showPassword = ref(false);
const showConfirmPassword = ref(false);





const handleSignup= async () => {
    const isValid= validateSignup(
        name.value,
        email.value,
        password.value,
        confirmPassword.value,
        phone.value
    );

    if(!isValid){
        return;
    }

  const signupData: SignUpRequest = {
    name: name.value,
    email: email.value,
    password: password.value,
    phone: phone.value,
    role: role.value,
  };

//   try {
//     await authStore.signup(signupData);
//     alert('Registration successful!');
//   } catch (error) {
//     alert('Registration failed');
//   }

    try {
        await authStore.signup(signupData);
        router.push(getDashboardPath(role.value));
    } catch (error) {
        console.error('Login failed', error);
    }
};

</script>  