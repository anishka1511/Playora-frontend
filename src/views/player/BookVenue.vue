<template>
  <div>
<h1 class="text-3xl font-bold text-gray-900">
  {{ isMatchMode ? 'Create a match' : 'Book a space' }}
</h1>
    <div class="mt-6 flex gap-2">
      <button
        v-for="space in spaces"
        :key="space.id"
        class="rounded px-4 text-black py-2"
        :class="selectedSpace && selectedSpace.id === space.id ? 'bg-green-700 text-white' : 'bg-white'"
        @click="selectSpace(space)">
        {{ space.name }}
      </button>
    </div>

    <div v-if="selectedSpace" class="mt-6 rounded-lg bg-white p-5 shadow">
      <h2 class="text-xl font-semibold text-black">{{ selectedSpace.name }}</h2>
      <p class="mt-2 text-gray-600">Sport: {{ selectedSpace.sportName }}</p>
      <p class="text-gray-600">Capacity: {{ selectedSpace.capacity }}</p>
      <p class="text-gray-600">Price: ₹{{ selectedSpace.pricePerHour }} / hour</p>
    </div>

    <div class="mt-6">
      <label class=" text-gray-600">Select the date to check availability: </label>
      <input
        v-model="selectedDate"
        type="date"
        class="mt-2 rounded text-gray-700 border p-2"
        @change="loadSlots"
      />
    </div>

    <p v-if="error" class="mt-4 text-red-600">{{ error }}</p>
    <p v-if="success" class="mt-4 text-green-700">{{ success }}</p>
    <p v-if="loadingSlots" class="mt-4 text-gray-500">Loading slots...</p>
    <p v-else-if="selectedSpace && slots.length === 0" class="mt-4 text-gray-500">
      No slots available for this date.
    </p>

    <div class="mt-4 grid grid-cols-2 text-black gap-3 md:grid-cols-4">
      <button
        v-for="slot in slots"
        :key="slot.startTime"
        class="rounded p-3 text-black text-sm"
        :class="slot.available ? 'bg-white shadow' : 'bg-gray-300 text-gray-500'"
        :disabled="!slot.available || booking"
        @click="handleSlotClick(slot)"
      >
        {{ slot.startTime }} - {{ slot.endTime }}
      </button>
    </div>

    <div v-if="showMatchForm" class="card mt-6">
        <p class="text-black">
          {{ selectedDate }} · {{ selectedSlot.startTime }} - {{ selectedSlot.endTime }}
        </p>
        <p class="mt-2 text-sm text-gray-600">
          Sport: {{ selectedSpace.sportName }}
        </p>

        <label class="mt-4 block text-sm text-gray-600">Players required, including you</label>
        <input
          v-model.number="playersRequired"
          type="number"
          min="2"
          class="input-field"
        />

        <button class="green-button mt-4" @click="submitMatch">
          Create match
        </button>
      </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import {
  getVenueSpaces,
  getSpaceSlots,
  checkSlot,
  createBooking
} from '../../services/venueService';
import { createMatch } from '../../services/matchService';

const showMatchForm = ref(false);
const selectedSlot = ref<any>(null);
const playersRequired = ref(2);

const route = useRoute();
const venueId = Number(route.params.id);

const spaces = ref<any[]>([]);
const selectedSpace = ref<any>(null);
const selectedDate = ref('');
const slots = ref<any[]>([]);
const loadingSlots = ref(false);
const booking = ref(false);
const error = ref('');
const success = ref('');



const isMatchMode = route.query.mode === 'match';

const selectSpace = async (space: any) => {
  selectedSpace.value = space;
  await loadSlots();
};

const loadSlots = async () => {
  error.value = '';
  success.value = '';
  slots.value = [];

  if (!selectedSpace.value || !selectedDate.value) {
    return;
  }

  loadingSlots.value = true;

  try {
    slots.value = await getSpaceSlots(selectedSpace.value.id, selectedDate.value);
  } catch (err) {
    error.value = 'Could not load slots';
  } finally {
    loadingSlots.value = false;
  }
};

const bookSlot = async (slot: any) => {
  error.value = '';
  success.value = '';
  booking.value = true;

  try {
    const available = await checkSlot(
      selectedSpace.value.id,
      selectedDate.value,
      slot.startTime,
      slot.endTime
    );

    if (!available) {
      error.value = 'This slot was just booked. Please pick another time.';
      await loadSlots();
      return;
    }

    await createBooking({
      spaceId: selectedSpace.value.id,
      bookingDate: selectedDate.value,
      startTime: slot.startTime,
      endTime: slot.endTime
    });

    success.value = 'Booking request sent. Waiting for owner approval.';
    await loadSlots();
  } catch (err) {
    error.value = 'Could not book this slot';
    await loadSlots();
  } finally {
    booking.value = false;
  }
};

const handleSlotClick = async (slot: any) => {
  if (isMatchMode) {
    selectedSlot.value = slot;
    showMatchForm.value = true;
    error.value = '';
    success.value = '';
    return;
  }

  await bookSlot(slot);
};

const submitMatch = async () => {
  error.value = '';
  success.value = '';

  try {
    await createMatch({
      spaceId: selectedSpace.value.id,
      matchDate: selectedDate.value,
      startTime: selectedSlot.value.startTime,
      endTime: selectedSlot.value.endTime,
      playersRequired: playersRequired.value
    });

    success.value = 'Match created.';
    showMatchForm.value = false;
  } catch (err) {
    error.value = 'Could not create match';
  }
};

onMounted(async () => {
  spaces.value = await getVenueSpaces(venueId);

  if (spaces.value.length > 0) {
    selectedSpace.value = spaces.value[0];
  }
});
</script>