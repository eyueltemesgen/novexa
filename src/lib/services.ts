export interface Service {
  id: string
  name: string
  platform: string
  description: string
  pricePerUnit: number
  minQuantity: number
  maxQuantity: number
}

export const services: Service[] = [
  // Instagram
  { id: "ig-followers", name: "Followers", platform: "Instagram", description: "Real followers", pricePerUnit: 0.0025, minQuantity: 100, maxQuantity: 100000 },
  { id: "ig-likes", name: "Likes", platform: "Instagram", description: "Post likes", pricePerUnit: 0.0015, minQuantity: 50, maxQuantity: 50000 },
  { id: "ig-views", name: "Views", platform: "Instagram", description: "Reel & Story views", pricePerUnit: 0.001, minQuantity: 100, maxQuantity: 100000 },
  { id: "ig-comments", name: "Comments", platform: "Instagram", description: "Custom comments", pricePerUnit: 0.005, minQuantity: 10, maxQuantity: 10000 },
  { id: "ig-story-views", name: "Story Views", platform: "Instagram", description: "Story views", pricePerUnit: 0.001, minQuantity: 100, maxQuantity: 50000 },
  { id: "ig-reels-views", name: "Reels Views", platform: "Instagram", description: "Reel views", pricePerUnit: 0.001, minQuantity: 100, maxQuantity: 50000 },

  // TikTok
  { id: "tt-followers", name: "Followers", platform: "TikTok", description: "Real followers", pricePerUnit: 0.003, minQuantity: 100, maxQuantity: 50000 },
  { id: "tt-likes", name: "Likes", platform: "TikTok", description: "Video likes", pricePerUnit: 0.0015, minQuantity: 50, maxQuantity: 100000 },
  { id: "tt-views", name: "Views", platform: "TikTok", description: "Video views", pricePerUnit: 0.001, minQuantity: 100, maxQuantity: 100000 },
  { id: "tt-shares", name: "Shares", platform: "TikTok", description: "Video shares", pricePerUnit: 0.005, minQuantity: 10, maxQuantity: 10000 },
  { id: "tt-comments", name: "Comments", platform: "TikTok", description: "Video comments", pricePerUnit: 0.005, minQuantity: 10, maxQuantity: 10000 },

  // YouTube
  { id: "yt-views", name: "Views", platform: "YouTube", description: "Video views", pricePerUnit: 0.002, minQuantity: 100, maxQuantity: 100000 },
  { id: "yt-likes", name: "Likes", platform: "YouTube", description: "Video likes", pricePerUnit: 0.002, minQuantity: 50, maxQuantity: 50000 },
  { id: "yt-subscribers", name: "Subscribers", platform: "YouTube", description: "Channel subscribers", pricePerUnit: 0.005, minQuantity: 10, maxQuantity: 10000 },
  { id: "yt-comments", name: "Comments", platform: "YouTube", description: "Video comments", pricePerUnit: 0.005, minQuantity: 10, maxQuantity: 10000 },

  // Twitter/X
  { id: "tw-followers", name: "Followers", platform: "Twitter", description: "Real followers", pricePerUnit: 0.003, minQuantity: 50, maxQuantity: 50000 },
  { id: "tw-likes", name: "Likes", platform: "Twitter", description: "Tweet likes", pricePerUnit: 0.002, minQuantity: 50, maxQuantity: 50000 },
  { id: "tw-retweets", name: "Retweets", platform: "Twitter", description: "Retweets", pricePerUnit: 0.004, minQuantity: 10, maxQuantity: 10000 },

  // Facebook
  { id: "fb-followers", name: "Followers", platform: "Facebook", description: "Page followers", pricePerUnit: 0.003, minQuantity: 50, maxQuantity: 50000 },
  { id: "fb-likes", name: "Likes", platform: "Facebook", description: "Post likes", pricePerUnit: 0.002, minQuantity: 50, maxQuantity: 50000 },

  // Telegram
  { id: "tg-members", name: "Members", platform: "Telegram", description: "Channel members", pricePerUnit: 0.002, minQuantity: 100, maxQuantity: 100000 },
  { id: "tg-views", name: "Views", platform: "Telegram", description: "Post views", pricePerUnit: 0.001, minQuantity: 100, maxQuantity: 100000 },
  { id: "tg-reactions", name: "Reactions", platform: "Telegram", description: "Post reactions", pricePerUnit: 0.0015, minQuantity: 50, maxQuantity: 50000 },
]

export function getServicesByPlatform(platform: string): Service[] {
  return services.filter(s => s.platform === platform)
}

export function getServiceById(id: string): Service | undefined {
  return services.find(s => s.id === id)
}

export function calculatePrice(serviceId: string, quantity: number): number {
  const service = getServiceById(serviceId)
  if (!service) return 0
  return Math.round(service.pricePerUnit * quantity * 100) / 100
}