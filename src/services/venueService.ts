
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