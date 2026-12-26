<template>
  <div>
    <h1 class="text-3xl font-bold text-gray-900">Booking requests</h1>
    <p class="mt-2 text-gray-600">
      Review pending requests and manage booking status.
    </p>

    <div class="mt-6 flex gap-2">
      <button
        v-for="tab in tabs"
        :key="tab"
        class="rounded px-4 py-2 text-sm"
        :class="selectedTab === tab ? 'bg-green-700 text-white' : 'bg-white text-gray-600'"
        @click="selectedTab = tab"
      >
        {{ tab }}
      </button>
    </div>

    <p v-if="loading" class="mt-6 text-gray-500">Loading bookings...</p>
    <p v-else-if="error" class="mt-6 text-red-600">{{ error }}</p>
    <p v-else-if="filteredBookings.length === 0" class="mt-6 text-gray-500">
      No {{ selectedTab.toLowerCase() }} bookings.
    </p>

    <div v-else class="mt-6 flex flex-col gap-4">
      <div
        v-for="booking in filteredBookings"
        :key="booking.id"
        class="rounded-lg bg-white p-5 shadow"
      >
        <div class="flex items-start justify-between gap-4">
          <div>
            <h2 class="text-lg font-semibold text-gray-900">
              {{ booking.playerName }}
            </h2>
            <p class="mt-1 text-sm text-gray-500">
              {{ booking.venueName }} · {{ booking.spaceName }}
            </p>
            <p class="mt-2 text-sm text-gray-700">
              {{ booking.bookingDate }} · {{ booking.startTime }} - {{ booking.endTime }}
            </p>
            <p class="mt-2 text-sm font-semibold text-green-700">
              {{ booking.status }}
            </p>
          </div>

          <div v-if="booking.status === 'PENDING'" class="flex gap-2">
            <button
              class="rounded bg-green-700 px-4 py-2 text-white"
              :disabled="actionId === booking.id"
              @click="handleAccept(booking.id)"
            >
              Accept
            </button>
            <button
              class="rounded bg-red-600 px-4 py-2 text-white"
              :disabled="actionId === booking.id"
              @click="handleReject(booking.id)"
            >
              Reject
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import {
  getOwnerBookings,
  acceptBooking,
  rejectBooking
} from '../../services/venueService';

type Booking = {
  id: number;
  playerName: string;
  venueName: string;
  spaceName: string;
  bookingDate: string;
  startTime: string;
  endTime: string;
  status: string;
};

const tabs = ['PENDING', 'CONFIRMED', 'REJECTED', 'ALL'];
const selectedTab = ref('PENDING');
const bookings = ref<Booking[]>([]);
const loading = ref(true);
const error = ref('');
const actionId = ref<number | null>(null);

const filteredBookings = computed(() => {
  if (selectedTab.value === 'ALL') {
    return bookings.value;
  }

  return bookings.value.filter((booking) => booking.status === selectedTab.value);
});

const loadBookings = async () => {
  loading.value = true;
  error.value = '';

  try {
    bookings.value = await getOwnerBookings();
  } catch (err) {
    error.value = 'Could not load booking requests';
  } finally {
    loading.value = false;
  }
};

const handleAccept = async (id: number) => {
  actionId.value = id;

  try {
    await acceptBooking(id);
    await loadBookings();
  } catch (err) {
    error.value = 'Could not accept booking';
  } finally {
    actionId.value = null;
  }
};

const handleReject = async (id: number) => {
  actionId.value = id;

  try {
    await rejectBooking(id);
    await loadBookings();
  } catch (err) {
    error.value = 'Could not reject booking';
  } finally {
    actionId.value = null;
  }
};

onMounted(loadBookings);
</script>