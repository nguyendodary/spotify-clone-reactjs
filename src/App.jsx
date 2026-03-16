import { useContext } from "react"
import { BrowserRouter } from "react-router-dom"
import Sidebar from "./components/Sidebar"
import Player from "./components/Player"
import Display from "./components/Display"
import PlayerContextProvider, {
  PlayerContext,
} from "./context/PlayerContext"

const AppContent = () => {
  const { audioRef, track } = useContext(PlayerContext)

  return (
    <div className="h-screen bg-black flex flex-col overflow-hidden">
      <div className="flex flex-1 gap-2 p-2 overflow-hidden min-h-0">
        <Sidebar />
        <Display />
      </div>
      <Player />
      <audio
        ref={audioRef}
        src={track?.file}
        preload="auto"
        onError={(e) => console.error("Audio element error:", e)}
      />
    </div>
  )
}

const App = () => {
  return (
    <BrowserRouter>
      <PlayerContextProvider>
        <AppContent />
      </PlayerContextProvider>
    </BrowserRouter>
  )
}

export default App
