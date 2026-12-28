<template>
  <div>
    <h1 class="text-3xl font-bold text-gray-900">Profile</h1>
    <p class="mt-2 text-gray-600">
      View and update your account details.
    </p>

    <p v-if="loading" class="mt-6 text-gray-500">Loading profile...</p>
    <p v-else-if="error" class="mt-6 text-red-600">{{ error }}</p>

    <div v-else class="mt-6 max-w-xl rounded-lg bg-white p-6 shadow">
      <div v-if="!editing" class="flex flex-col gap-4">
        <div>
          <p class="text-sm text-gray-500">Name</p>
          <p class="text-lg font-semibold text-gray-900">{{ profile.name }}</p>
        </div>

        <div>
          <p class="text-sm text-gray-500">Email</p>
          <p class="text-lg font-semibold text-gray-900">{{ profile.email }}</p>
        </div>

        <div>
          <p class="text-sm text-gray-500">Phone</p>
          <p class="text-lg font-semibold text-gray-900">{{ profile.phone || 'Not added' }}</p>
        </div>

        <div>
          <p class="text-sm text-gray-500">Roles</p>
          <p class="text-lg font-semibold text-gray-900">{{ profile.roles.join(', ') }}</p>
        </div>

        <button
          class="mt-2 w-fit rounded bg-green-700 px-4 py-2 text-white"
          @click="startEdit"
        >
          Edit Profile
        </button>
      </div>

      <form v-else class="flex flex-col gap-4" @submit.prevent="saveProfile">
        <div>
          <label class="text-sm text-gray-500">Name</label>
          <input v-model="form.name"  type="text" class="input-field" />
        </div>

        <div>
          <label class="text-sm text-gray-500">Email</label>
          <input v-model="form.email" type="email" class="input-field" />
        </div>

        <div>
          <label class="text-sm text-gray-500">Phone</label>
          <input v-model="form.phone" type="text" class="input-field" />
        </div>

        <div class="flex gap-2">
          <button class="rounded bg-green-700 px-4 py-2 text-white" type="submit">
            Save
          </button>
          <button class="rounded bg-gray-200 px-4 py-2" type="button" @click="editing = false">
            Cancel
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useAuthStore } from '../../stores/authStore';


import { onMounted, ref } from 'vue';
import { getProfile, updateProfile } from '../../services/authService';



const router = useRouter();
const authStore = useAuthStore();
const loading = ref(true);
const error = ref('');
const editing = ref(false);

const profile = ref({
  id: 0,
  name: '',
  email: '',
  phone: '',
  roles: [] as string[]
});

const form = ref({
  name: '',
  email: '',
  phone: ''
});

const loadProfile = async () => {
  loading.value = true;
  error.value = '';

  try {
    profile.value = await getProfile();
  } catch (err) {
    error.value = 'Could not load profile';
  } finally {
    loading.value = false;
  }
};

const startEdit = () => {
  form.value = {
    name: profile.value.name,
    email: profile.value.email,
    phone: profile.value.phone || ''
  };
  editing.value = true;
};

// const saveProfile = async () => {
//   try {
//     profile.value = await updateProfile(form.value);
//     editing.value = false;
//   } catch (err) {
//     error.value = 'Could not update profile';
//   }
// };

const saveProfile = async () => {
  const oldEmail = profile.value.email;

  try {
    profile.value = await updateProfile(form.value);
    editing.value = false;

    if (form.value.email !== oldEmail) {
      alert('Email changed. Please log in again.');
      await authStore.logout();
      router.push('/login');
    }
  } catch (err) {
    error.value = 'Could not update profile';
  }
};

onMounted(loadProfile);
</script>