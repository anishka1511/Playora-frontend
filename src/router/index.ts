import {createRouter, createWebHistory} from 'vue-router';
import Login from '../views/Login.vue';
import Signup from '../views/SignUp.vue';
import Dashboard from '../views/venue owner/Dashboard.vue';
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
        path: '/dashboard',
         component: Dashboard
},

  {
        path: '/venue-owner/booking-requests',
         component: BookingRequests
    },
      {
        path: '/venue-owner/booking-calendar',
         component: BookingCalendar
    }

];

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router;
