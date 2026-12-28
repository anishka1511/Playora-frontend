import api from "./api";


export const getOpenMatches = async () => {
    const response = await api.get('/api/venues/open-matches');
    return response.data;
};
