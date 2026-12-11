export const networkLocations = [
  { code: "US", label: "USA", region: "North America", lat: 40.7128, lng: -74.006, flag: "1f1fa-1f1f8", href: "https://marqetrix.com/hire-wordpress-developer-in-india/" },
  { code: "GB", label: "UK", region: "Europe", lat: 51.5074, lng: -0.1278, flag: "1f1ec-1f1e7", href: "https://marqetrix.com/hire-wordpress-developer-in-india/" },
  { code: "AE", label: "UAE", region: "Middle East", lat: 25.2048, lng: 55.2708, flag: "1f1e6-1f1ea", href: "https://marqetrix.com/wordpress-developer-dubai/" },
  { code: "SA", label: "KSA", region: "Middle East", lat: 24.7136, lng: 46.6753, flag: "1f1f8-1f1e6", href: "https://marqetrix.com/wordpress-developer-kingdom-of-saudi-arabia/" },
  { code: "AU", label: "Australia", region: "Oceania", lat: -33.8688, lng: 151.2093, flag: "1f1e6-1f1fa", href: "https://marqetrix.com/hire-wordpress-developer-in-india/" },
  { code: "CA", label: "Canada", region: "North America", lat: 43.6532, lng: -79.3832, flag: "1f1e8-1f1e6", href: "https://marqetrix.com/hire-wordpress-developer-in-india/" },
  { code: "IN", label: "India", region: "South Asia", lat: 28.6139, lng: 77.209, flag: "1f1ee-1f1f3", href: "https://marqetrix.com/wordpress-developer-india/" },
] as const;

export const networkHub = networkLocations.find(location => location.code === "IN")!;
export const networkConnections = networkLocations
  .filter(location => location.code !== networkHub.code)
  .map(location => ({ start: networkHub, end: location }));

export const flagUrl = (flag: string) => `https://s.w.org/images/core/emoji/17.0.2/svg/${flag}.svg`;
