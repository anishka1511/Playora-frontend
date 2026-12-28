
<template>
    <aside class="w-80 shrink-0 min-h-screen bg-white border-r border-gray-200 p-5 flex flex-col">

        <div class="flex flex-col min-h-[calc(100vh-2.5rem)] justify-between">

            <div>
                <div class="mb-10">
                    <h1 class="text-4xl my-2 font-bold text-green-700">
                        Playora
                    </h1>
                    <p class="text-md mb-2 text-gray-500">
                        Venue Owner Dashboard
                    </p>

                    <p class="text-xs text-gray-400 mt-1">
                        Track and manage your events and bookings.
                    </p>
                </div>

               
                <nav class="flex flex-col gap-2">

                    <p class="text-xs font-semibold text-gray-400 mb-2">
                        Menu
                    </p>

                    <RouterLink
                        to="/venue-owner/dashboard"
                        class="nav-link"
                        active-class="active-link"
                    >
                        Home
                    </RouterLink>

                    <RouterLink
                        to="/venue-owner/venues"
                        class="nav-link"
                        active-class="active-link"
                    >
                        My Venues
                    </RouterLink>

                    <RouterLink
                        to="/venue-owner/booking-requests"
                        class="nav-link"
                        active-class="active-link"
                    >
                        Booking requests
                    </RouterLink>

                    <RouterLink
                        to="/venue-owner/profile"
                        class="nav-link"
                        active-class="active-link"
                    >
                        Profile
                    </RouterLink>

                </nav>
            </div>

            <!-- Add Event -->
            <button
                class="block w-full text-center bg-green-700 text-white rounded-lg p-3 my-2 hover:bg-green-800 transition"
                @click="handleLogout">
                Logout
            </button>

        </div>
    </aside>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useAuthStore } from '../../stores/authStore';

const router = useRouter();
const authStore = useAuthStore();

const handleLogout = async () => {
    try {
        await authStore.logout();
    } finally {
        router.push('/login');
    }
};
</script>

<style scoped>
@reference "../../style.css";

.nav-link {
    @apply p-3 rounded-lg text-gray-600 hover:bg-green-100 hover:text-green-700 transition-colors;
}

.active-link {
    @apply bg-green-100 text-green-700 font-semibold;
}
</style>
