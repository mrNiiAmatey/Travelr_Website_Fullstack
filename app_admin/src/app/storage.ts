import { InjectionToken } from '@angular/core';

/** Lets services depend on browser storage without touching the global directly. */
export const BROWSER_STORAGE = new InjectionToken<Storage>('Browser Storage', {
    providedIn: 'root',
    factory: () => localStorage
});
