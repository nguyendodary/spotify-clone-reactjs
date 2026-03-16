import { useNavigate } from "react-router-dom"
import { ChevronLeft, ChevronRight } from "lucide-react"

const Navbar = () => {
  const navigate = useNavigate()

  return (
    <div style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <button
          onClick={() => navigate(-1)}
          style={{
            width: "36px", height: "36px", borderRadius: "50%",
            backgroundColor: "rgba(0,0,0,0.6)", border: "none",
            color: "white", cursor: "pointer", display: "flex",
            alignItems: "center", justifyContent: "center",
          }}
          onMouseEnter={e => e.currentTarget.style.backgroundColor = "rgba(0,0,0,0.8)"}
          onMouseLeave={e => e.currentTarget.style.backgroundColor = "rgba(0,0,0,0.6)"}
        >
          <ChevronLeft size={22} />
        </button>
        <button
          onClick={() => navigate(1)}
          style={{
            width: "36px", height: "36px", borderRadius: "50%",
            backgroundColor: "rgba(0,0,0,0.6)", border: "none",
            color: "white", cursor: "pointer", display: "flex",
            alignItems: "center", justifyContent: "center",
          }}
          onMouseEnter={e => e.currentTarget.style.backgroundColor = "rgba(0,0,0,0.8)"}
          onMouseLeave={e => e.currentTarget.style.backgroundColor = "rgba(0,0,0,0.6)"}
        >
          <ChevronRight size={22} />
        </button>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <button
          style={{
            backgroundColor: "white", color: "black", fontSize: "13px",
            padding: "8px 20px", borderRadius: "999px", border: "none",
            cursor: "pointer", fontWeight: 700,
          }}
          onMouseEnter={e => e.currentTarget.style.backgroundColor = "#f0f0f0"}
          onMouseLeave={e => e.currentTarget.style.backgroundColor = "white"}
        >
          Explore Premium
        </button>
        <button
          style={{
            backgroundColor: "#0d0d0d", border: "1px solid #2a2a2a",
            color: "white", fontSize: "13px", padding: "8px 16px",
            borderRadius: "999px", cursor: "pointer", fontWeight: 600,
          }}
          onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)"}
          onMouseLeave={e => e.currentTarget.style.borderColor = "#2a2a2a"}
        >
          Install App
        </button>
        <div
          style={{
            background: "linear-gradient(135deg, #1db954, #1ed760)",
            color: "black", width: "36px", height: "36px",
            borderRadius: "50%", display: "flex", alignItems: "center",
            justifyContent: "center", cursor: "pointer", fontWeight: 700,
            fontSize: "14px", flexShrink: 0,
          }}
        >
          S
        </div>
      </div>
    </div>
  )
}

export default Navbar
