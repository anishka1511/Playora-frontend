
import api from "./api";
export const getMyVenues= async()=>{
    const response= await api.get('/api/venue-owner/venues/my-venues');
    return response.data;
}

export const registerVenue= async(data:unknown)=>{
    const response= await api.post('/api/venue-owner/venues', data);
    return response.data;
}

export const getSports = async () => {
    const response = await api.get('/api/sports');
    return response.data;
}

export const uploadVenueImages = async (venueId: number, files: File[]) => {
    const formData = new FormData();

    files.forEach((file) => {
        formData.append('files', file);
    });

    const response = await api.post(
        `/api/venue-owner/venues/${venueId}/images`,
        formData,
        {
            headers: {
                // 'Content-Type': 'multipart/form-data'
                'Content-Type': undefined
            }
        }
    );

    return response.data;
}


//stats
export const getDashboardStats = async () => {
    const response = await api.get('/api/venue-owner/dashboard/stats');
    return response.data;
}

export const getVenueImages = async (venueId: number) => {
    const response = await api.get(`/api/venue-owner/venues/${venueId}/images`);
    return response.data;
}


//==========================================================================

export const getOwnerBookings = async () => {
    const response = await api.get('/api/venue-owner/venues/bookings');
    return response.data;
};

export const acceptBooking = async (id: number) => {
    const response = await api.post(
        `/api/venue-owner/venues/bookings/${id}/accept`
    );
    return response.data;
};

export const rejectBooking = async (id: number) => {
    const response = await api.post(
        `/api/venue-owner/venues/bookings/${id}/reject`
    );
    return response.data;
};

//=========================================================================================

export const getVenueById = async (venueId: number) => {
    const response = await api.get(`/api/venues/${venueId}`);
    return response.data;
};

export const getVenueSpaces = async (venueId: number) => {
    const response = await api.get(`/api/venues/${venueId}/spaces`);
    return response.data;
};

export const getVenueHours = async (venueId: number) => {
    const response = await api.get(`/api/venues/${venueId}/operating-hours`);
    return response.data;
};

export const getPublicVenueImages = async (venueId: number) => {
    const response = await api.get(`/api/venues/${venueId}/images`);
    return response.data;
};

//==========================================================================================
export const getAllVenues = async () => {
    const response = await api.get('/api/venues');
    return response.data;
};
//==================================================================================
export const getSpaceSlots = async (spaceId: number, date: string) => {
    const response = await api.get(`/api/player/spaces/${spaceId}/slots`, {
        params: { date }
    });
    return response.data;
};

export const checkSlot = async (
    spaceId: number,
    date: string,
    startTime: string,
    endTime: string
) => {
    const response = await api.get(`/api/player/spaces/${spaceId}/slots/check`, {
        params: { date, startTime, endTime }
    });
    return response.data;
};

export const createBooking = async (data: {
    spaceId: number;
    bookingDate: string;
    startTime: string;
    endTime: string;
}) => {
    const response = await api.post('/api/player/bookings', data);
    return response.data;
};

//activity
export const getMyBookings = async () => {
    const response = await api.get('/api/player/bookings');
    return response.data;
};