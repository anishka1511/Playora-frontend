<template>
    <form @submit.prevent="handleSignup">
         <div class="flex flex-col gap-2">
            <label class="text-md text-gray-700">
                Register as:
            </label>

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
            <input v-model="password" type="password" placeholder="Password" class="input-field" />
            <span v-if="errors.password"class="text-sm text-red-700">{{ errors.password }}</span>
        </div>
        <div>
            <!-- <label>Password</label> -->
            <input v-model="confirmPassword" type="password" placeholder="Confirm Password" class="input-field" />
            <div v-if="errors.confirmPassword" class="text-sm text-red-700">{{ errors.confirmPassword }}</div>

        </div>
        <div>
            <!-- <label>Phone</label> -->
            <input v-model="phone" type="tel"  placeholder="Phone number" class="input-field"/>
            <span v-if="errors.phone"class="text-sm text-red-700">{{ errors.phone }}</span>
        </div>


       

     
        <button type="submit"  class="submit-button text-lg">Sign Up</button>
    </form>
</template>


<script setup lang="ts">
import { ref } from 'vue';
import {useAuthStore} from '../../stores/authStore';
import { useValidation } from '../../composables/useValidation';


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

  try {
    await authStore.signup(signupData);
    alert('Registration successful!');
  } catch (error) {
    alert('Registration failed');
  }
};

</script>  