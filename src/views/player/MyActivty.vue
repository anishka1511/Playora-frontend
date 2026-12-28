<template>
  <div>
    <h1 class="text-3xl font-bold text-gray-900">My activity</h1>
    <p class="mt-2 text-gray-600">View your bookings and hosted matches.</p>

    <div class="mt-6 flex gap-2">
      <button
        v-for="tab in tabs"
        :key="tab"
        class="rounded px-4 py-2 text-sm"
        :class="
          selectedTab === tab
            ? 'bg-green-700 text-white'
            : 'bg-white text-gray-600'
        "
        @click="selectedTab = tab"
      >
        {{ tab }}
      </button>
    </div>

    <p v-if="loading" class="mt-6 text-gray-500">Loading activity...</p>
    <p v-else-if="error" class="mt-6 text-red-600">{{ error }}</p>

    <div v-if="!loading && !error && selectedTab !== 'HOSTED MATCHES'">
      <p v-if="filteredBookings.length === 0" class="mt-6 text-gray-500">
        No {{ selectedTab.toLowerCase() }} bookings.
      </p>

      <div v-else class="mt-6 flex flex-col gap-4">
        <div
          v-for="booking in filteredBookings"
          :key="booking.id"
          class="rounded-lg bg-white p-5 shadow"
        >
          <div>
            <h2 class="text-lg font-semibold text-gray-900">
              {{ booking.venueName }}
            </h2>
            <p class="mt-1 text-sm text-gray-500">
              {{ booking.spaceName }}
            </p>
            <p class="mt-2 text-sm text-gray-700">
              {{ booking.bookingDate }} · {{ booking.startTime }} -
              {{ booking.endTime }}
            </p>
            <p class="mt-2 text-sm font-semibold text-green-700">
              {{ booking.status }}
            </p>
          </div>
        </div>
      </div>
    </div>

    <div v-if="!loading && !error && selectedTab === 'HOSTED'">
      <p v-if="hostedMatches.length === 0" class="mt-6 text-gray-500">
        No hosted matches.
      </p>

      <div v-else class="mt-6 flex flex-col gap-4">
        <div
          v-for="match in hostedMatches"
          :key="match.id"
          class="rounded-lg bg-white p-5 shadow"
        >
          <h2 class="text-lg font-semibold text-gray-900">
            {{ match.sportName }}
          </h2>
          <p class="mt-1 text-sm text-gray-500">
            {{ match.venueName }} · {{ match.spaceName }}
          </p>
          <p class="mt-2 text-sm text-gray-700">
            {{ match.matchDate }} · {{ match.startTime }} - {{ match.endTime }}
          </p>
          <p class="mt-2 text-sm font-semibold text-green-700">
            Players: {{ match.joinedPlayers }} / {{ match.playersRequired }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { getMyBookings } from "../../services/venueService";
import { getHostedMatches } from "../../services/matchService";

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

type Match = {
  id: number;
  spaceName: string;
  sportName: string;
  venueName: string;
  matchDate: string;
  startTime: string;
  endTime: string;
  playersRequired: number;
  joinedPlayers: number;
};

const tabs = ["PENDING", "CONFIRMED", "REJECTED", "ALL", "HOSTED"];
const selectedTab = ref("PENDING");
const bookings = ref<Booking[]>([]);
const hostedMatches = ref<Match[]>([]);
const loading = ref(true);
const error = ref("");

const filteredBookings = computed(() => {
  if (selectedTab.value === "ALL") {
    return bookings.value;
  }

  return bookings.value.filter(
    (booking) => booking.status === selectedTab.value,
  );
});

onMounted(async () => {
  try {
    bookings.value = await getMyBookings();
    hostedMatches.value = await getHostedMatches();
  } catch (err) {
    error.value = "Could not load activity";
  } finally {
    loading.value = false;
  }
});
</script>
