import kundanLongNecklace from '../assets/images/necklace_pearl.jpg';
import kundanPinkNecklace from '../assets/images/bridal-img-3.jpg';
import highGoldEarrings from '../assets/images/high_gold_earrings.jpg';

// Array of product objects for rendering lists (like on the main page)
export const MANEK_RATNA_PRODUCTS = [
    {
        id: '1',
        image: kundanLongNecklace,
        name: 'Kundan Jewellery High Gold Pol...',
        path: '/product/1'
    },
    {
        id: '2',
        image: kundanPinkNecklace,
        name: 'Kundan Jewellery High Gold Pol...',
        path: '/product/2'
    },
    {
        id: '3',
        image: highGoldEarrings,
        name: 'Kundan Jewellery High Gold Pol...',
        path: '/product/3'
    },
];

// A map for quick lookup by ID (for the product details page)
export const MANEK_RATNA_PRODUCT_MAP = {
    '1': { image: kundanLongNecklace, name: 'Kundan Jewellery High Gold Pol...' },
    '2': { image: kundanPinkNecklace, name: 'Kundan Jewellery High Gold Pol...' },
    '3': { image: highGoldEarrings, name: 'Kundan Jewellery High Gold Pol...' },
};