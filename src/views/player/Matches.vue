<template>
  <div>
    <h1 class="page-header">Open Matches</h1>
    <p class="mt-2 text-gray-600">Join an existing match.</p>


    //==================================================================
    <div class="mt-4 flex flex-wrap gap-2">
      <button
        class="rounded px-4 py-2 text-sm"
        :class="selectedSport === 'ALL' ? 'bg-green-700 text-white' : 'bg-white'"
        @click="selectedSport = 'ALL'"
      >
        All
      </button>

      <button
        v-for="sport in sports"
        :key="sport.id"
        class="rounded px-4 py-2 text-sm"
        :class="selectedSport === sport.name ? 'bg-green-700 text-white' : 'bg-white'"
        @click="selectedSport = sport.name">
        {{ sport.name }}
      </button>
    </div>

    <p v-if="loading" class="mt-6 text-gray-500">Loading open matches...</p>
    <p v-else-if="error" class="mt-6 text-red-600">{{ error }}</p>
    <p v-else-if="filteredMatches.length === 0" class="mt-6 text-gray-500"> No open matches.</p>

    <div v-else class="mt-6 flex flex-col gap-4">
      <div
        v-for="match in filteredMatches"
        :key="match.id"
        class="card">
        <h2 class="text-lg font-semibold text-gray-900">{{ match.sportName }}</h2>
        <p class="mt-1 text-sm text-gray-500">
          {{ match.venueName }} · {{ match.spaceName }}
        </p>
        <p class="mt-2 text-sm text-gray-700">
          {{ match.matchDate }} · {{ match.startTime }} - {{ match.endTime }}
        </p>
        <p class="mt-2 text-sm text-gray-700">
          Players: {{ match.joinedPlayers }} / {{ match.playersRequired }}
        </p>

        <button class="green-button mt-4">
          Join
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { getOpenMatches } from '../../services/matchService';
import { getSports } from '../../services/venueService';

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

type Sport = {
  id: number;
  name: string;
};

const matches = ref<Match[]>([]);
const sports = ref<Sport[]>([]);
const selectedSport = ref('ALL');
const loading = ref(true);
const error = ref('');

const filteredMatches = computed(() => {
  if (selectedSport.value === 'ALL') {
    return matches.value;
  }

  return matches.value.filter((match) => match.sportName === selectedSport.value);
});

onMounted(async () => {
  try {
    sports.value = await getSports();
    matches.value = await getOpenMatches();
  } catch (err) {
    error.value = 'Could not load open matches';
  } finally {
    loading.value = false;
  }
});
</script>