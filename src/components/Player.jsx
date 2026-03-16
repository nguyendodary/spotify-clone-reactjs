import { useContext, useState } from "react"
import { PlayerContext } from "../context/PlayerContext"
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Volume1,
  Volume2,
  VolumeX,
  Mic2,
  ListMusic,
  MonitorSmartphone,
  Heart,
} from "lucide-react"

const Player = () => {
  const {
    track,
    seekBar,
    seekBg,
    playStatus,
    play,
    pause,
    previous,
    next,
    seekSong,
    time,
    setVolume,
  } = useContext(PlayerContext)

  const [volume, setVolumeState] = useState(80)
  const [isMuted, setIsMuted] = useState(false)

  const handleVolumeChange = (e) => {
    setVolumeState(Number(e.target.value))
    setIsMuted(false)
    setVolume(e)
  }

  const toggleMute = () => {
    if (isMuted) {
      setIsMuted(false)
      setVolume({ target: { value: volume } })
    } else {
      setIsMuted(true)
      setVolume({ target: { value: 0 } })
    }
  }

  const pad = (n) => String(n).padStart(2, "0")
  const VolumeIcon = isMuted || volume === 0 ? VolumeX : volume < 50 ? Volume1 : Volume2

  return (
    <div className="h-[80px] bg-black border-t border-white/10 flex justify-between items-center text-white px-4 flex-shrink-0 select-none">
      {/* Left — Track Info */}
      <div className="hidden sm:flex items-center gap-3 w-[30%] min-w-[180px]">
        <div className="relative group flex-shrink-0">
          <img
            className="w-14 h-14 rounded shadow-lg"
            src={track.image}
            alt={track.name}
          />
        </div>
        <div className="min-w-0 flex flex-col gap-0.5">
          <p className="text-sm font-medium truncate hover:underline cursor-pointer">
            {track.name}
          </p>
          <p className="text-[11px] text-[#a7a7a7] truncate hover:text-white hover:underline cursor-pointer transition-colors">
            {track.desc}
          </p>
        </div>
        <Heart size={16} className="text-[#b3b3b3] hover:text-white cursor-pointer transition-colors flex-shrink-0 ml-2" />
      </div>

      {/* Center — Controls + Seekbar */}
      <div className="flex flex-col items-center gap-1 flex-1 max-w-[640px] mx-auto px-4">
        {/* Controls */}
        <div className="flex gap-4 items-center">
          <Shuffle
            size={16}
            className="text-[#b3b3b3] hover:text-white cursor-pointer transition-colors hidden sm:block"
          />
          <SkipBack
            size={20}
            fill="#b3b3b3"
            className="text-[#b3b3b3] hover:text-white hover:fill-white cursor-pointer transition-colors active:scale-90"
            onClick={previous}
          />
          {playStatus ? (
            <button
              onClick={pause}
              className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-all duration-200 cursor-pointer active:scale-95"
            >
              <Pause size={16} fill="black" color="black" />
            </button>
          ) : (
            <button
              onClick={play}
              className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-all duration-200 cursor-pointer active:scale-95"
            >
              <Play size={16} fill="black" color="black" className="ml-0.5" />
            </button>
          )}
          <SkipForward
            size={20}
            fill="#b3b3b3"
            className="text-[#b3b3b3] hover:text-white hover:fill-white cursor-pointer transition-colors active:scale-90"
            onClick={next}
          />
          <Repeat
            size={16}
            className="text-[#b3b3b3] hover:text-white cursor-pointer transition-colors hidden sm:block"
          />
        </div>

        {/* Seekbar */}
        <div className="flex items-center gap-2 w-full">
          <p className="text-[11px] text-[#a7a7a7] min-w-[36px] text-right tabular-nums">
            {pad(time.currentTime.minute)}:{pad(time.currentTime.second)}
          </p>
          <div
            ref={seekBg}
            onClick={seekSong}
            className="flex-1 bg-[#4d4d4d] rounded-full cursor-pointer h-1 group relative hover:h-1.5 transition-all"
          >
            <div
              ref={seekBar}
              className="h-full bg-white rounded-full relative group-hover:bg-[#1db954] transition-colors"
              style={{ width: "0%" }}
            >
              <div className="w-3 h-3 rounded-full bg-white absolute right-[-6px] top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity shadow-md" />
            </div>
          </div>
          <p className="text-[11px] text-[#a7a7a7] min-w-[36px] tabular-nums">
            {pad(time.totalTime.minute)}:{pad(time.totalTime.second)}
          </p>
        </div>
      </div>

      {/* Right — Volume + Extras */}
      <div className="hidden md:flex items-center gap-2 w-[30%] min-w-[180px] justify-end">
        <Mic2
          size={16}
          className="text-[#b3b3b3] hover:text-white cursor-pointer transition-colors"
        />
        <ListMusic
          size={16}
          className="text-[#b3b3b3] hover:text-white cursor-pointer transition-colors"
        />
        <MonitorSmartphone
          size={16}
          className="text-[#b3b3b3] hover:text-white cursor-pointer transition-colors"
        />
        <div className="flex items-center gap-1 ml-1">
          <button onClick={toggleMute} className="cursor-pointer p-1">
            <VolumeIcon
              size={16}
              className="text-[#b3b3b3] hover:text-white transition-colors"
            />
          </button>
          <input
            type="range"
            min={0}
            max={100}
            value={isMuted ? 0 : volume}
            onChange={handleVolumeChange}
            className="w-[93px] h-1 cursor-pointer"
          />
        </div>
      </div>
    </div>
  )
}

export default Player
