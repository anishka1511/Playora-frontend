<template>
  <VenueDetails :venue-id="venueId" :can-manage="false" />
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import VenueDetails from '../../components/venue/VenueDetails.vue';

const route = useRoute();
const venueId = computed(() => Number(route.params.id));
</script>