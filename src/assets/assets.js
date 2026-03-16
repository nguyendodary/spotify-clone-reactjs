// Album cover images (placeholder gradient images from picsum/unsplash-style URLs)
// Using solid color placeholders. In production, replace with actual album art.

import img1 from './img1.svg'
import img2 from './img2.svg'
import img3 from './img3.svg'
import img4 from './img4.svg'
import img5 from './img5.svg'
import img6 from './img6.svg'

export const albumsData = [
  {
    id: 0,
    name: "Top Hits 2026",
    image: img1,
    desc: "The biggest songs right now",
    bgColor: "#2a4365",
  },
  {
    id: 1,
    name: "Chill Vibes",
    image: img2,
    desc: "Kick back with the best chill tracks",
    bgColor: "#22543d",
  },
  {
    id: 2,
    name: "Workout Energy",
    image: img3,
    desc: "Power up your workout with high-energy hits",
    bgColor: "#742a2a",
  },
  {
    id: 3,
    name: "Lo-Fi Beats",
    image: img4,
    desc: "Beats to relax and study to",
    bgColor: "#44337a",
  },
  {
    id: 4,
    name: "Late Night Jazz",
    image: img5,
    desc: "Smooth jazz for late night sessions",
    bgColor: "#234e52",
  },
  {
    id: 5,
    name: "Indie Picks",
    image: img6,
    desc: "Discover the best indie artists",
    bgColor: "#744210",
  },
]

export const songsData = [
  {
    id: 0,
    name: "Midnight Groove",
    image: img1,
    file: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    desc: "A smooth midnight groove",
    duration: "3:24",
    album: "Top Hits 2026",
  },
  {
    id: 1,
    name: "Ocean Waves",
    image: img2,
    file: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    desc: "Relaxing ocean vibes",
    duration: "4:12",
    album: "Chill Vibes",
  },
  {
    id: 2,
    name: "Electric Pulse",
    image: img3,
    file: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    desc: "High energy electronic track",
    duration: "3:48",
    album: "Workout Energy",
  },
  {
    id: 3,
    name: "Rainy Afternoon",
    image: img4,
    file: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    desc: "The perfect lo-fi companion",
    duration: "5:01",
    album: "Lo-Fi Beats",
  },
  {
    id: 4,
    name: "Saxophone Dreams",
    image: img5,
    file: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    desc: "Smooth saxophone melodies",
    duration: "4:35",
    album: "Late Night Jazz",
  },
  {
    id: 5,
    name: "Wanderlust",
    image: img6,
    file: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    desc: "Indie folk for the soul",
    duration: "3:56",
    album: "Indie Picks",
  },
  {
    id: 6,
    name: "Neon Lights",
    image: img1,
    file: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
    desc: "Synthwave city vibes",
    duration: "4:22",
    album: "Top Hits 2026",
  },
  {
    id: 7,
    name: "Sunrise Drive",
    image: img2,
    file: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    desc: "Perfect for a morning drive",
    duration: "3:38",
    album: "Chill Vibes",
  },
]
