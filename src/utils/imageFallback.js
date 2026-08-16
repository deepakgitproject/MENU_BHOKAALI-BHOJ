import defaultMultiFoodImage from '../assets/images/menu/default_multi_food.jpg';

export const DEFAULT_FOOD_IMAGE = defaultMultiFoodImage;

export const handleImageError = (e) => {
  // Prevent infinite error loop if default image fails
  if (e.currentTarget.src !== defaultMultiFoodImage) {
    e.currentTarget.onerror = null;
    e.currentTarget.src = defaultMultiFoodImage;
  }
};
