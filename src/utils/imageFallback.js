import demoFoodImage from '../assets/images/menu/demo-food.jpg';

export const DEFAULT_FOOD_IMAGE = demoFoodImage;

export const handleImageError = (e) => {
  // Prevent infinite error loop if demo image fails
  if (e.currentTarget.src !== demoFoodImage) {
    e.currentTarget.onerror = null;
    e.currentTarget.src = demoFoodImage;
  }
};
