import {createRouter, createWebHistory} from 'vue-router';
import Login from '../views/Login.vue';
import Signup from '../views/SignUp.vue';
import venueOwnerDashboard from '../views/venue owner/Dashboard.vue';
import playerDashboard from '../views/player/DashBoard.vue';
import BookingRequests from '../views/venue owner/BookingRequests.vue';
import VenueDetailsPage from '../views/venue owner/VenueDetailsPage.vue';
import VenueOwnerLayout from '../views/venue owner/VenueOwnerLayout.vue';
import AddVenueForm from '../views/venue owner/AddVenueForm.vue';
import MyVenues from '../views/venue owner/MyVenue.vue';
import Profile from '../views/venue owner/Profile.vue';
import PlayerLayout from '../views/player/PlayerLayout.vue';
import PlayerMatches from '../views/player/Matches.vue';
import PlayerActivity from '../views/player/MyActivty.vue';
import PlayerVenueDetails from '../views/player/VenueDetailsPage.vue';
import BookVenue from '../views/player/BookVenue.vue';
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
            path: 'profile',
            component: Profile
        },
        {
            path: 'venues/new',
            component: AddVenueForm
        },
        {
            path: 'venues',
            component: MyVenues
        },{
    path: 'venues/:id',
    component: VenueDetailsPage
}
    ]
},
//===================================================================================================
    {
    path: '/player',
    component: PlayerLayout,
    meta: { requiresAuth: true, role: 'PLAYER' },
    children: [
        {
            path: 'dashboard',
            component: playerDashboard
        },
        {
            path: 'venues/:id',
            component: PlayerVenueDetails
        },
        {
            path: 'matches',
            component: PlayerMatches
        },
        {
            path: 'activity',
            component: PlayerActivity
        },
        {
            path: 'profile',
            component: Profile
        },
        {
            path: 'venues/:id/book',
            component: BookVenue
        }
        ]
    }

];

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router;
