import { FiArrowUp } from "react-icons/fi";
import { profile } from "@/lib/content";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ borderTop: "1px solid var(--border)", position: "relative" }}>
      <div
        className="site-container"
        style={{
          paddingTop: "40px",
          paddingBottom: "40px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
        }}
      >
        <div style={{ fontFamily: "var(--mono)", color: "var(--text-2)", fontSize: "var(--fs-xs)" }}>
          &copy; {currentYear} <span style={{ color: "var(--text)", fontWeight: 600 }}>{profile.name}</span>
          <span style={{ margin: "0 10px", color: "var(--text-3)" }}>/</span>
          Built with Next.js &amp; Anime.js
        </div>

        <a href="#home" className="btn btn-ghost btn-sm" style={{ borderColor: "var(--border)" }}>
          Back to top <FiArrowUp aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
