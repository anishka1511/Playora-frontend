import { ref } from 'vue';

export function useValidation() {

    const errors = ref<Record<string, string>>({});

    const validateSignup = (name: string, email: string, password: string, confirmPassword: string,phone: string) => {

        errors.value = {};

        if (!name.trim()) {
            errors.value.name = 'Name is required';
        }

        if (!email.trim()) {
            errors.value.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            errors.value.email = 'Invalid email address';
        }

        if (!password.trim()) {
            errors.value.password = 'Password is required';
        } else if (password.length < 8) {
            errors.value.password = 'Password must contain at least 8 characters';
        }

        if (!confirmPassword.trim()) {
            errors.value.confirmPassword = 'Please confirm your password';
        } else if (password !== confirmPassword) {
            errors.value.confirmPassword = 'Passwords do not match';
        }

        if (!phone.trim()) {
            errors.value.phone = 'Phone number is required';
        } else if (!/^\d{10}$/.test(phone)) {
            errors.value.phone = 'Phone number must contain 10 digits';
        }

        return Object.keys(errors.value).length === 0;
    };


    const validateLogin = (email: string, password: string) => {

        errors.value = {};

        if (!email.trim()) {
            errors.value.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            errors.value.email = 'Invalid email address';
        }

        if (!password.trim()) {
            errors.value.password = 'Password is required';
        }

        return Object.keys(errors.value).length === 0;
    };


    return { errors, validateSignup, validateLogin };
}