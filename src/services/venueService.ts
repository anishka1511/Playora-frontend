import api from "./api";
export const getMyVenues= async()=>{
    const response= await api.get('/api/venue-owner/my-venues');
    return response.data;
}