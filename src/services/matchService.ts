import api from "./api";


export const getOpenMatches = async () => {
    const response = await api.get('/api/player/open-matches');
    return response.data;
};


export const createMatch = async (data: {
    spaceId: number;
    matchDate: string;
    startTime: string;
    endTime: string;
    playersRequired: number;
}) => {
    const response = await api.post('/api/player/matches', data);
    return response.data;
};


export const joinMatch = async (matchId: number) => {
  const response = await api.post(`/api/player/open-matches/${matchId}/join`);
  return response.data;
};


//activty
export const getHostedMatches = async () => {
    const response = await api.get('/api/player/matches/hosted');
    return response.data;
};