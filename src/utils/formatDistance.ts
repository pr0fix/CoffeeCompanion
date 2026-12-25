/*
Formats a distance value into a more visually appealing string.
If the distance is 1000 meters or more, it converts the distance to kilometers.
Otherwise, it returns the distance in meters.
*/
const formatDistance = (distance: number): string => {
  if (distance < 100) {
    return `${Math.round(distance / 10) * 10} m`;
  }

  const roundedMeters = Math.round(distance / 100) * 100;

  return roundedMeters >= 1000 ? `${(roundedMeters / 1000).toFixed(1)} km` : `${roundedMeters} m`;
};

export default formatDistance;
