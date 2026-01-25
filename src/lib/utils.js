import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...inputs) => {
    return twMerge(clsx(inputs));
};

// Import all driver images from assets
const driverImages = import.meta.glob(
  "/src/assets/drivers/*.jpg",
  { eager: true, import: "default" }
);

/**
 * Returns the image path for a driver given their last name
 * @param {string} lastName - Driver's last name
 * @returns {string|null} - Path to image or null if not found
 */
export function getDriverImage(lastName) {
    if (!lastName) return null;

    const key = `/src/assets/drivers/${lastName.toLowerCase()}.jpg`;
    return driverImages[key] || null;
}
