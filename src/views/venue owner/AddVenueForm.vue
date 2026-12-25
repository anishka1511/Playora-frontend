<template>
  <div>
    <h1 class="text-3xl font-bold text-gray-900">Add Venue</h1>
    <p class="mt-2 text-gray-600">Step {{ currentStep }} of 4</p>

    <div class="mt-4 flex gap-2 text-sm">
      <span :class="currentStep === 1 ? 'font-bold text-green-700' : 'text-gray-400'">1. Details</span>
      <span :class="currentStep === 2 ? 'font-bold text-green-700' : 'text-gray-400'">2. Spaces</span>
      <span :class="currentStep === 3 ? 'font-bold text-green-700' : 'text-gray-400'">3. Hours</span>
      <span :class="currentStep === 4 ? 'font-bold text-green-700' : 'text-gray-400'">4. Review</span>
    </div>

    <form class="mt-6 max-w-xl" @submit.prevent="handleNext">
      <div v-if="currentStep === 1">
        <h2 class="text-lg font-semibold">Venue Details</h2>

        <input v-model="form.name" class="input-field" placeholder="Venue name" />
        <input v-model="form.description" class="input-field" placeholder="Description" />
        <input v-model="form.address" class="input-field" placeholder="Address" />
        <input v-model="form.city" class="input-field" placeholder="City" />
        <input v-model="form.state" class="input-field" placeholder="State" />
        <input v-model="form.pincode" class="input-field" placeholder="Pincode" />
        <input v-model="form.email" class="input-field" placeholder="Email" />
        <input v-model="form.phone" class="input-field" placeholder="Phone" />

        <label class="mt-4 block text-sm text-gray-600">Venue images</label>
        <input
          type="file"
          accept="image/*"
          multiple
          class="mt-2"
          @change="handleImageChange"
        />
        <p class="mt-2 text-sm text-gray-500">
          {{ form.images.length }} image(s) selected
        </p>
      </div>

      <div class="mt-6 flex gap-3">
        <button
          v-if="currentStep > 1"
          type="button"
          class="rounded border px-4 py-2"
          @click="currentStep--"
        >
          Back
        </button>

        <button type="submit" class="submit-button mt-0">
          Next
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';

const currentStep = ref(1);

const form = reactive({
  name: '',
  description: '',
  address: '',
  city: '',
  state: '',
  pincode: '',
  email: '',
  phone: '',
  spaces: [
    {
      name: 'Court 1',
      sportId: 1,
      capacity: 10,
      pricePerHour: 800
    }
  ],
  images: [] as File[],
  operatingHours: [
    { dayOfWeek: 'MONDAY', openingTime: '06:00', closingTime: '22:00' },
    { dayOfWeek: 'TUESDAY', openingTime: '06:00', closingTime: '22:00' },
    { dayOfWeek: 'WEDNESDAY', openingTime: '06:00', closingTime: '22:00' },
    { dayOfWeek: 'THURSDAY', openingTime: '06:00', closingTime: '22:00' },
    { dayOfWeek: 'FRIDAY', openingTime: '06:00', closingTime: '22:00' },
    { dayOfWeek: 'SATURDAY', openingTime: '06:00', closingTime: '22:00' },
    { dayOfWeek: 'SUNDAY', openingTime: '06:00', closingTime: '22:00' }
  ]
});

const handleImageChange = (event: Event) => {
  const input = event.target as HTMLInputElement;
  form.images = input.files ? Array.from(input.files) : [];
};

const handleNext = () => {
  if (currentStep.value === 1) {
    if (
      !form.name ||
      !form.address ||
      !form.city ||
      !form.state ||
      !form.pincode ||
      !form.email ||
      !form.phone
    ) {
      alert('Please fill all required venue details');
      return;
    }
  }

  if (currentStep.value < 4) {
    currentStep.value++;
  }
};
</script>