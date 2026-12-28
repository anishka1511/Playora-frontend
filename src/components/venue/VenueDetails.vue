
//common component to display venue details for both players and venue owners

<template>
  <div>
    <p v-if="loading" class="text-gray-500">Loading venue...</p>
    <p v-else-if="error" class="text-red-600">{{ error }}</p>

    <div v-else>
      <div class="flex items-start justify-between gap-4">
        <div>
          <h1 class="text-3xl font-bold text-gray-900">{{ venue.name }}</h1>
          <p class="mt-2 text-gray-600">{{ venue.city }}, {{ venue.state }}</p>
        </div>

        <div v-if="canManage" class="flex gap-2">
          <!-- <button class="rounded bg-green-700 px-4 py-2 text-white">
            Edit details
          </button>
          <button class="rounded border border-green-700 px-4 py-2 text-green-700">
            Add images
          </button> -->
        </div>

        <div v-else class="flex gap-2">
        <button
          class="rounded bg-green-700 px-4 py-2 text-white"
          @click="goToBook">
          Book
        </button>
         <button
            class="rounded border border-green-700 px-4 py-2 text-green-700"
            @click="goToCreateMatch">
            Create match
          </button>
        </div>
      </div>

      <div class="mt-6 grid grid-cols-1 gap-3 ">
        <img
          v-for="image in images"
          :key="image.id"
          :src="image.imageUrl"
          class="h-48 w-full rounded-lg object-cover"
        />
        <img
          v-if="images.length === 0"
          src="/venue-placeholder.jpg"
          class="h-48 w-full rounded-lg object-cover"
        />
      </div>

      <div class="mt-6 text-black rounded-lg bg-white p-5 shadow">
        <p>{{ venue.description }}</p>
        <p class="mt-3 text-gray-600">{{ venue.address }}, {{ venue.pincode }}</p>
        <p class="mt-1 text-gray-600">{{ venue.phone }} · {{ venue.email }}</p>
      </div>

      <div class="mt-6 text-black rounded-lg bg-white p-5 shadow">
        <h2 class="text-xl font-semibold">Spaces</h2>
        <div v-for="space in spaces" :key="space.id" class="mt-3  pt-3">
          <p class="font-semibold">{{ space.name }}</p>
          <p class="text-sm text-gray-600">
            {{ space.sportName }} · Capacity {{ space.capacity }} · ₹{{ space.pricePerHour }}/hour
          </p>
        </div>
      </div>

      <div class="mt-6 text-black rounded-lg bg-white p-5 shadow">
        <h2 class="text-xl font-semibold">Operating hours</h2>
        <div v-for="hours in operatingHours" :key="hours.dayOfWeek" class="mt-2 text-gray-600 flex justify-between">
          <span>{{ hours.dayOfWeek }}</span>
          <span v-if="hours.openingTime">{{ hours.openingTime }} - {{ hours.closingTime }}</span>
          <span v-else>Closed</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();


import {
  getVenueById,
  getVenueSpaces,
  getVenueHours,
  getPublicVenueImages
} from '../../services/venueService';

const props = defineProps<{
  venueId: number;
  canManage: boolean;
}>();




const goToBook = () => {
  router.push(`/player/venues/${props.venueId}/book`);
};

const goToCreateMatch = () => {
  router.push(`/player/venues/${props.venueId}/book?mode=match`);
};
const loading = ref(true);
const error = ref('');
const venue = ref<any>({});
const spaces = ref<any[]>([]);
const operatingHours = ref<any[]>([]);
const images = ref<any[]>([]);

onMounted(async () => {
  try {
    venue.value = await getVenueById(props.venueId);
    spaces.value = await getVenueSpaces(props.venueId);
    operatingHours.value = await getVenueHours(props.venueId);
    images.value = await getPublicVenueImages(props.venueId);
  } catch (err) {
    error.value = 'Could not load venue details';
  } finally {
    loading.value = false;
  }
});
</script>