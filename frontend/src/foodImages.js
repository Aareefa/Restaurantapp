// Local food photos bundled with the frontend.
// The menu names come from the backend, so we match them by name to make
// sure every dish shows the correct picture even if the backend media URL
// is unavailable.

const FOOD_IMAGES = {
  'paneer tikka': '/menu/paneer-tikka.jpg',
  'dragon chicken': '/menu/dragon-chicken.jpg',
  'chicken 65': '/menu/chicken-65.jpg',
  'veg soup': '/menu/veg-soup.jpg',
  'tandoori chicken biryani': '/menu/tandoori-chicken-biryani.jpg',
  'veg biryani': '/menu/veg-biryani.jpg',
  'chicken dum biryani': '/menu/chicken-dum-biryani.jpg',
  'paneer butter masala': '/menu/paneer-butter-masala.jpg',
  'chicken noodles': '/menu/chicken-noodles.jpg',
  'gulab jamun': '/menu/gulab-jamun.jpg',
  'fresh lime soda': '/menu/fresh-lime-soda.jpg',
}

function normalizeName(name) {
  return String(name || '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ')
}

export function getFoodImage(name) {
  const path = FOOD_IMAGES[normalizeName(name)]
  if (!path) return ''
  const base = import.meta.env.BASE_URL || '/'
  return `${base}${path.replace(/^\//, '')}`
}
