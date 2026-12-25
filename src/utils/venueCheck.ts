import {getMyVenues} from "../services/venueService.ts";

export async function hasRegisteredVenue(): Promise<boolean> {
    const venues = await getMyVenues();
    return Array.isArray(venues) && venues.length > 0;
}