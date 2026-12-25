import {createRouter, createWebHistory} from 'vue-router';
import Login from '../views/Login.vue';
import Signup from '../views/SignUp.vue';
import venueOwnerDashboard from '../views/venue owner/Dashboard.vue';
import playerDashboard from '../views/player/DashBoard.vue';
import BookingRequests from '../views/venue owner/BookingRequests.vue';
import BookingCalendar from '../views/venue owner/BookingCalender.vue';


const routes = [
    {
        path: '/',
        redirect: '/login'
    },
    {
        path: '/login',
        component: Login
    },
    {
        path: '/signup',
        component: Signup
    },
    {
        path: '/venue-owner/dashboard',
         component: venueOwnerDashboard,
        meta: { requiresAuth: true , role: 'VENUE_OWNER'}
    },
    

    {
        path: '/venue-owner/booking-requests',
         component: BookingRequests,
         meta: { requiresAuth: true , role: 'VENUE_OWNER'}
    },
    {
        path: '/venue-owner/booking-calendar',
        component: BookingCalendar,
        meta: { requiresAuth: true , role: 'VENUE_OWNER'}

    },
//===================================================================================================
    {
        path: '/player/dashboard',
        component: playerDashboard,
        meta: { requiresAuth: true , role: 'PLAYER'}
    },

];

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router;
