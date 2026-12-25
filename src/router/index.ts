import {createRouter, createWebHistory} from 'vue-router';
import Login from '../views/Login.vue';
import Signup from '../views/SignUp.vue';
import venueOwnerDashboard from '../views/venue owner/Dashboard.vue';
import playerDashboard from '../views/player/DashBoard.vue';
import BookingRequests from '../views/venue owner/BookingRequests.vue';
import BookingCalendar from '../views/venue owner/BookingCalender.vue';
import VenueOwnerLayout from '../views/venue owner/VenueOwnerLayout.vue';
import AddVenueForm from '../views/venue owner/AddVenueForm.vue';
import MyVenues from '../views/venue owner/MyVenue.vue';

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
    path: '/venue-owner',
    component: VenueOwnerLayout,
    meta: { requiresAuth: true, role: 'VENUE_OWNER' },
    children: [
        {
            path: 'dashboard',
            component: venueOwnerDashboard
        },
        {
            path: 'booking-requests',
            component: BookingRequests
        },
        {
            path: 'booking-calendar',
            component: BookingCalendar
        },
        {
            path: 'venues/new',
            component: AddVenueForm
        },
        {
            path: 'venues',
            component: MyVenues
        }
    ]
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
