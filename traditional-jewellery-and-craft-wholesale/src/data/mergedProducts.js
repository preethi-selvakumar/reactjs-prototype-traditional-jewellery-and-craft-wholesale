import { brideProducts } from './brideProducts';
import { categoryProducts } from './categoryProducts';
import { craftProducts } from './craftProducts';
import { manakRatnaProducts } from './manakRatnaProducts';

export const mergedProducts = [
    ...brideProducts, ...craftProducts, ...manakRatnaProducts, ...categoryProducts
];