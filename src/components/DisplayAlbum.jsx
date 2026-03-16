import { useParams } from "react-router-dom"
import { useContext } from "react"
import Navbar from "./Navbar"
import { albumsData, songsData } from "../assets/assets"
import { PlayerContext } from "../context/PlayerContext"
import { Clock, Play, Heart, MoreHorizontal, ListFilter } from "lucide-react"

const DisplayAlbum = () => {
  const { id } = useParams()
  const albumData = albumsData[Number(id)]
  const { playWithId, track } = useContext(PlayerContext)

  if (!albumData) {
    return (
      <div className="animate-fade-in">
        <Navbar />
        <div className="mt-20 text-center">
          <p className="text-[#b3b3b3] text-lg">Album not found</p>
        </div>
      </div>
    )
  }

  const albumSongs = songsData.filter((song) => song.album === albumData.name)

  return (
    <div className="animate-fade-in">
      <Navbar />

      {/* Album Header */}
      <div className="mt-10 flex gap-8 flex-col md:flex-row md:items-end">
        <div className="w-56 h-56 flex-shrink-0 shadow-2xl shadow-black/50 rounded-md overflow-hidden">
          <img
            className="w-full h-full object-cover"
            src={albumData.image}
            alt={albumData.name}
          />
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-xs font-bold uppercase tracking-widest">Playlist</p>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none">
            {albumData.name}
          </h2>
          <h4 className="text-[#b3b3b3] text-sm mt-2">{albumData.desc}</h4>
          <div className="flex items-center gap-2 mt-1 text-sm">
            <div className="w-6 h-6 bg-gradient-to-br from-[#1db954] to-[#1ed760] rounded-full flex items-center justify-center">
              <span className="text-black text-[10px] font-bold">S</span>
            </div>
            <span className="font-bold hover:underline cursor-pointer">Spotify</span>
            <span className="text-[#b3b3b3]">•</span>
            <span className="text-[#b3b3b3]">
              {albumSongs.length} songs, ~{Math.ceil(albumSongs.length * 3.5)} min
            </span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-6 mt-8 mb-6">
        <button
          onClick={() => albumSongs.length > 0 && playWithId(albumSongs[0].id)}
          className="w-14 h-14 bg-[#1db954] rounded-full flex items-center justify-center hover:scale-105 hover:bg-[#1ed760] transition-all duration-200 shadow-xl shadow-green-500/25 cursor-pointer active:scale-95"
        >
          <Play size={28} fill="black" color="black" />
        </button>
        <Heart
          size={32}
          className="text-[#b3b3b3] hover:text-white cursor-pointer transition-colors active:scale-90"
        />
        <MoreHorizontal
          size={32}
          className="text-[#b3b3b3] hover:text-white cursor-pointer transition-colors"
        />
        <div className="ml-auto flex items-center gap-2 text-[#b3b3b3] hover:text-white cursor-pointer transition-colors">
          <span className="text-sm">List</span>
          <ListFilter size={16} />
        </div>
      </div>

      {/* Songs Table Header */}
      <div className="grid grid-cols-[16px_4fr_2fr_1fr] sm:grid-cols-[16px_4fr_3fr_2fr_1fr] gap-4 px-4 py-2 text-[#a7a7a7] text-xs uppercase tracking-wider border-b border-white/10 mb-1">
        <span className="text-center">#</span>
        <span>Title</span>
        <span className="hidden sm:block">Album</span>
        <span className="hidden sm:block">Date Added</span>
        <span className="flex justify-end">
          <Clock size={14} />
        </span>
      </div>

      {/* Songs List */}
      <div className="flex flex-col">
        {albumSongs.map((item, index) => {
          const isActive = track.id === item.id
          return (
            <div
              onClick={() => playWithId(item.id)}
              key={item.id}
              className={`grid grid-cols-[16px_4fr_2fr_1fr] sm:grid-cols-[16px_4fr_3fr_2fr_1fr] gap-4 px-4 py-2.5 items-center rounded-md cursor-pointer group transition-all duration-200 ${
                isActive ? "bg-white/15" : "hover:bg-white/10"
              }`}
            >
              {/* Number / Play icon */}
              <div className="text-center text-sm">
                <span className={`group-hover:hidden ${isActive ? "text-[#1db954]" : "text-[#a7a7a7]"}`}>
                  {index + 1}
                </span>
                <Play
                  size={14}
                  fill="white"
                  color="white"
                  className="hidden group-hover:block mx-auto"
                />
              </div>

              {/* Title + Image */}
              <div className="flex items-center gap-3 min-w-0">
                <img
                  className="w-10 h-10 rounded shadow flex-shrink-0"
                  src={item.image}
                  alt={item.name}
                />
                <div className="min-w-0">
                  <p className={`text-sm font-medium truncate ${isActive ? "text-[#1db954]" : "text-white"}`}>
                    {item.name}
                  </p>
                  <p className="text-xs text-[#a7a7a7] truncate">{item.desc}</p>
                </div>
              </div>

              {/* Album */}
              <p className="text-sm text-[#a7a7a7] hidden sm:block truncate hover:text-white hover:underline cursor-pointer transition-colors">
                {item.album}
              </p>

              {/* Date */}
              <p className="text-sm text-[#a7a7a7] hidden sm:block">5 days ago</p>

              {/* Duration */}
              <p className="text-sm text-[#a7a7a7] text-right">{item.duration}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default DisplayAlbum
