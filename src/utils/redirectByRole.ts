import type {UserRole} from '../types/auth';

export function getDashboardPath(role: UserRole): string {
    if(role === 'PLAYER') {
        return '/player/dashboard';
    } else if(role === 'VENUE_OWNER') {
        return '/venue-owner/dashboard';
    }
    throw new Error('Invalid role');
}