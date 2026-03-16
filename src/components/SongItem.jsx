import { useContext } from "react"
import { PlayerContext } from "../context/PlayerContext"
import { Play } from "lucide-react"

const SongItem = ({ name, image, desc, id }) => {
  const { playWithId } = useContext(PlayerContext)

  return (
    <div
      onClick={() => playWithId(id)}
      className="w-[160px] p-3 rounded-lg cursor-pointer bg-white/5 hover:bg-white/10 transition-all duration-200 group flex-shrink-0"
    >
      <div className="relative overflow-hidden rounded-md shadow-lg w-full aspect-square">
        <img
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          src={image}
          alt={name}
        />
        <button className="absolute bottom-2 right-2 w-10 h-10 bg-[#1db954] rounded-full flex items-center justify-center shadow-xl shadow-black/40 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 hover:bg-[#1ed760] active:scale-95">
          <Play size={18} fill="black" color="black" />
        </button>
      </div>
      <p className="font-bold mt-3 mb-1 text-[13px] truncate">{name}</p>
      <p className="text-[#a7a7a7] text-[12px] truncate">{desc}</p>
    </div>
  )
}

export default SongItem
