// Unsplash (free licence, no credit required), in order: 2JNNpq4nGls, XtqboezYdBQ, tw_2KG48-vg,
// laEcTC9zXXg, qms-kprAgJM, zLcV9nXr2y0, BNBA1h-NgdY, OL84QWu3Ong,
// GAdkOpqbTfo, VJX7YO8nXtg. Alt text: units.alt.logistics.
import sea from './assets/photos/logistics-sea.webp';
import air from './assets/photos/logistics-air.webp';
import loading from './assets/photos/logistics-loading.webp';
import warehouse from './assets/photos/logistics-warehouse.webp';
import truck from './assets/photos/logistics-truck.webp';
import yard from './assets/photos/logistics-yard.webp';
import racks from './assets/photos/logistics-racks.webp';
import van from './assets/photos/logistics-van.webp';
import dock from './assets/photos/logistics-dock.webp';
import pallets from './assets/photos/logistics-pallets.webp';

export const logisticsPhotos = { sea, air, loading, warehouse, truck, yard, racks, van, dock, pallets };
export type LogisticsPhoto = keyof typeof logisticsPhotos;
