import api from "./api";


export const getOpenMatches = async () => {
    const response = await api.get('/api/player/open-matches');
    return response.data;
};
