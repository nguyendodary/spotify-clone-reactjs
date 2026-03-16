import { useNavigate } from "react-router-dom"
import { Home, Search, Library, Plus, ArrowRight, Globe } from "lucide-react"

const Sidebar = () => {
  const navigate = useNavigate()

  return (
    <div
      style={{ width: "300px", minWidth: "300px" }}
      className="h-full flex-shrink-0 hidden lg:flex flex-col gap-2 text-white select-none"
    >
      {/* Top Navigation */}
      <div
        style={{ backgroundColor: "#121212", borderRadius: "12px", padding: "12px", flexShrink: 0 }}
        className="flex flex-col gap-1"
      >
        <button
          onClick={() => navigate("/")}
          style={{ display: "flex", alignItems: "center", gap: "16px", padding: "10px 12px", borderRadius: "8px", width: "100%", textAlign: "left", background: "none", border: "none", color: "white", cursor: "pointer" }}
          onMouseEnter={e => e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.1)"}
          onMouseLeave={e => e.currentTarget.style.backgroundColor = "transparent"}
        >
          <Home size={24} strokeWidth={2} fill="white" color="white" style={{ flexShrink: 0 }} />
          <span style={{ fontWeight: 700, fontSize: "15px" }}>Home</span>
        </button>

        <button
          style={{ display: "flex", alignItems: "center", gap: "16px", padding: "10px 12px", borderRadius: "8px", width: "100%", textAlign: "left", background: "none", border: "none", color: "#b3b3b3", cursor: "pointer" }}
          onMouseEnter={e => { e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "white" }}
          onMouseLeave={e => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = "#b3b3b3" }}
        >
          <Search size={24} strokeWidth={2} style={{ flexShrink: 0 }} />
          <span style={{ fontWeight: 700, fontSize: "15px" }}>Search</span>
        </button>
      </div>

      {/* Library Section */}
      <div
        style={{ backgroundColor: "#121212", borderRadius: "12px", flex: 1, display: "flex", flexDirection: "column", minHeight: 0, overflow: "hidden" }}
      >
        {/* Library Header */}
        <div style={{ padding: "20px 20px 12px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
          <button style={{ display: "flex", alignItems: "center", gap: "12px", background: "none", border: "none", color: "#b3b3b3", cursor: "pointer" }}>
            <Library size={24} strokeWidth={2} style={{ flexShrink: 0 }} />
            <span style={{ fontWeight: 700, fontSize: "15px" }}>Your Library</span>
          </button>
          <div style={{ display: "flex", gap: "4px" }}>
            <button style={{ width: "32px", height: "32px", borderRadius: "50%", background: "none", border: "none", color: "#b3b3b3", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Plus size={18} strokeWidth={2} />
            </button>
            <button style={{ width: "32px", height: "32px", borderRadius: "50%", background: "none", border: "none", color: "#b3b3b3", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <ArrowRight size={18} strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Cards */}
        <div style={{ padding: "0 12px", display: "flex", flexDirection: "column", gap: "12px", flexShrink: 0 }}>
          {/* Card 1 */}
          <div style={{ backgroundColor: "#2a2a2a", borderRadius: "10px", padding: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
            <p style={{ fontWeight: 700, fontSize: "14px", lineHeight: "1.3", color: "white", margin: 0 }}>
              Create your first playlist
            </p>
            <p style={{ fontSize: "12px", color: "#b3b3b3", lineHeight: "1.4", margin: 0 }}>
              It's easy, we'll help you
            </p>
            <button
              style={{ marginTop: "8px", padding: "8px 20px", backgroundColor: "white", color: "black", border: "none", borderRadius: "999px", fontWeight: 700, fontSize: "13px", cursor: "pointer", alignSelf: "flex-start", whiteSpace: "nowrap" }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = "#f0f0f0"}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = "white"}
            >
              Create Playlist
            </button>
          </div>

          {/* Card 2 */}
          <div style={{ backgroundColor: "#2a2a2a", borderRadius: "10px", padding: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
            <p style={{ fontWeight: 700, fontSize: "14px", lineHeight: "1.3", color: "white", margin: 0 }}>
              Let's find some podcasts to follow
            </p>
            <p style={{ fontSize: "12px", color: "#b3b3b3", lineHeight: "1.4", margin: 0 }}>
              We'll keep you updated on new episodes
            </p>
            <button
              style={{ marginTop: "8px", padding: "8px 20px", backgroundColor: "white", color: "black", border: "none", borderRadius: "999px", fontWeight: 700, fontSize: "13px", cursor: "pointer", alignSelf: "flex-start", whiteSpace: "nowrap" }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = "#f0f0f0"}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = "white"}
            >
              Browse podcasts
            </button>
          </div>
        </div>

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* Footer */}
        <div style={{ padding: "16px 20px 20px 20px", borderTop: "1px solid rgba(255,255,255,0.07)", flexShrink: 0 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 12px", marginBottom: "16px" }}>
            {["Legal", "Privacy Center", "Privacy Policy", "Cookies", "About Ads", "Accessibility"].map((link) => (
              <a
                key={link}
                href="#"
                style={{ fontSize: "11px", color: "#b3b3b3", textDecoration: "none" }}
                onMouseEnter={e => { e.currentTarget.style.color = "white"; e.currentTarget.style.textDecoration = "underline" }}
                onMouseLeave={e => { e.currentTarget.style.color = "#b3b3b3"; e.currentTarget.style.textDecoration = "none" }}
              >
                {link}
              </a>
            ))}
          </div>
          <button
            style={{ display: "flex", alignItems: "center", gap: "8px", padding: "7px 16px", border: "1px solid #727272", borderRadius: "999px", background: "none", color: "white", fontSize: "13px", fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap" }}
            onMouseEnter={e => e.currentTarget.style.borderColor = "white"}
            onMouseLeave={e => e.currentTarget.style.borderColor = "#727272"}
          >
            <Globe size={15} strokeWidth={2} />
            English
          </button>
        </div>
      </div>
    </div>
  )
}

export default Sidebar
