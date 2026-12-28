<template>
  <div>
    <h1 class="text-3xl font-bold text-gray-900">Add Venue</h1>
    <p class="mt-2 text-gray-600">Step {{ currentStep }} of 3</p>

    <div class="mt-4 flex gap-2 text-sm">
      <span :class="currentStep === 1 ? 'font-bold text-green-700' :'text-gray-400'">1. Details</span>
      <span :class="currentStep === 2 ? 'font-bold text-green-700' :'text-gray-400'">2. Spaces</span>
      <span :class="currentStep === 3 ? 'font-bold text-green-700' :'text-gray-400'">3. Hours</span>
    </div>

    <form class="mt-6 max-w-xl" @submit.prevent="handleNext">
      <div v-if="currentStep === 1">
        <h2 class="text-lg text-black font-semibold">Venue Details</h2>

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
          class="mt-2 text-black"
          @change="handleImageChange"
        />
        <p class="mt-2 text-sm text-gray-500">
          {{ form.images.length }} image(s) selected
        </p>
      </div>
      <!-- //==================================================================================================== -->

      <div v-if="currentStep === 2">
        <h2 class="text-lg text-blackfont-semibold">Spaces</h2>

        <div v-for="(space, index) in form.spaces" :key="index" class="mt-4 text-black rounded border p-4">
          <input v-model="space.name" class="input-field" placeholder="Space name" />

          <select v-model="space.sportId" class="input-field">
            <option disabled value="">Select sport</option>
            <option v-for="sport in sports" :key="sport.id" :value="sport.id">
              {{ sport.name }}
            </option>
          </select>

          <input v-model.number="space.capacity" type="number" min="1" class="input-field" placeholder="Capacity" />
          <input v-model.number="space.pricePerHour" type="number" min="0" class="input-field" placeholder="Price per hour" />

          <button
            v-if="form.spaces.length > 1"
            type="button"
            class="mt-2 text-sm text-red-600"
            @click="removeSpace(index)"
          >
            Remove space
          </button>
        </div>

        <button type="button" class="mt-4 text-black rounded border px-4 py-2" @click="addSpace">
          Add another space
        </button>
      </div>

    <!-- //==================================================================================================== -->


      <div v-if="currentStep === 3">
        <h2 class="text-lg font-semibold text-black">Operating hours</h2>
        <p class="mt-2 text-sm text-gray-500">
          Tick Closed if the venue does not open on that day.
        </p>

        <div
          v-for="hours in form.operatingHours"
          :key="hours.dayOfWeek"
          class="mt-4 text-black rounded border p-4"
        >
          <div class="flex items-center justify-between">
            <p class="font-semibold">{{ hours.dayOfWeek }}</p>
            <label class="flex items-center gap-2 text-sm">
              <input v-model="hours.closed" type="checkbox" />Closed
            </label>
          </div>

          <div v-if="!hours.closed" class="mt-3 grid grid-cols-2 gap-3">
          <input v-model="hours.openingTime" type="time" class="input-field" />
          <input v-model="hours.closingTime" type="time" class="input-field" />
          </div>
        </div>
      </div>

      <p v-if="error" class="mt-4 text-red-600">{{ error }}</p>

      <div class="mt-6 flex gap-3">
        <button
          v-if="currentStep > 1"
          type="button"
          class="rounded border px-4 py-2"
          @click="currentStep--"
        >
          Back
        </button>

        <button type="submit" class="submit-button mt-0" :disabled="saving">
          {{ currentStep < 3 ? 'Next' : saving ? 'Saving...' : 'Save venue' }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { getSports, registerVenue, uploadVenueImages } from '../../services/venueService';

const router = useRouter();
const currentStep = ref(1);
const saving = ref(false);
const error = ref('');
const sports = ref<any[]>([]);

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
      name: '',
      sportId: '',
      capacity: 1,
      pricePerHour: 0
    }
  ],
  images: [] as File[],
  operatingHours: [
    { dayOfWeek: 'MONDAY', openingTime: '06:00', closingTime: '22:00', closed: false },
    { dayOfWeek: 'TUESDAY', openingTime: '06:00', closingTime: '22:00', closed: false },
    { dayOfWeek: 'WEDNESDAY', openingTime: '06:00', closingTime: '22:00', closed: false },
    { dayOfWeek: 'THURSDAY', openingTime: '06:00', closingTime: '22:00', closed: false },
    { dayOfWeek: 'FRIDAY', openingTime: '06:00', closingTime: '22:00', closed: false },
    { dayOfWeek: 'SATURDAY', openingTime: '06:00', closingTime: '22:00', closed: false },
    { dayOfWeek: 'SUNDAY', openingTime: '06:00', closingTime: '22:00', closed: false }
  ]
});

const handleImageChange = (event: Event) => {
  const input = event.target as HTMLInputElement;
  form.images = input.files ? Array.from(input.files) : [];
};

const addSpace = () => {
  form.spaces.push({
    name: '',
    sportId: '',
    capacity: 1,
    pricePerHour: 0
  });
};

const removeSpace = (index: number) => {
  form.spaces.splice(index, 1);
};

const handleNext = async () => {
  error.value = '';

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
      error.value = 'Please fill all required venue details';
      return;
    }
  }

  if (currentStep.value === 2) {
    const invalidSpace = form.spaces.some(
      (space) => !space.name ||!space.sportId ||space.capacity< 1);
    if (invalidSpace) {
      error.value ='Please fill all space details';
      return;
    }
  }

  if (currentStep.value === 3) {
    const invalidHours = form.operatingHours.some(
      (hours) => !hours.closed && (!hours.openingTime || !hours.closingTime)
    );
    if (invalidHours) {
      error.value = 'Please enter opening and closing times, or mark the day as closed';
      return;
    }

    await saveVenue();
    return;
  }

  currentStep.value++;
};

const saveVenue = async () => {
  saving.value = true;

  try {
    const venue = await registerVenue({
      name: form.name,
      description: form.description,
      address: form.address,
      city: form.city,
      state: form.state,
      pincode: form.pincode,
      email: form.email,
      phone: form.phone,
      spaces: form.spaces,
      operatingHours: form.operatingHours.map((hours) => ({
        dayOfWeek: hours.dayOfWeek,
        openingTime: hours.closed ? null : hours.openingTime,
        closingTime: hours.closed ? null : hours.closingTime
      }))
    });

    if (form.images.length > 0) {
      try {
        await uploadVenueImages(venue.id, form.images);
      } catch (err) {
        alert('Venue saved, but image upload failed. You can add images from the venue page.');
      }
    }

    router.push(`/venue-owner/venues/${venue.id}`);
  } catch (err) {
    error.value = 'Could not save venue';
  } finally {
    saving.value = false;
  }
};

onMounted(async () => {
  sports.value = await getSports();
});
</script>