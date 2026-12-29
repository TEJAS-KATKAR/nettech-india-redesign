import Header from "../components/header/navbar.jsx";
import Footer from "../components/footer/footer.jsx";

const spots = [
  ["0%", "0%", "129, 152, 255, 0.35"],
  ["100%", "12%", "103, 208, 240, 0.30"],
  ["0%", "30%", "180, 160, 255, 0.28"],
  ["100%", "48%", "129, 152, 255, 0.28"],
  ["5%", "66%", "103, 208, 240, 0.26"],
  ["95%", "82%", "180, 160, 255, 0.28"],
  ["10%", "100%", "129, 152, 255, 0.25"],
];

const background = spots
  .map(([x, y, color]) => `radial-gradient(circle 650px at ${x} ${y}, rgba(${color}), transparent 100%)`)
  .join(", ");

export default function SiteLayout({ children }) {
  return (
    <div className="min-h-screen bg-white" style={{ backgroundImage: background }}>
      <Header />
      {children}
      <Footer />
    </div>
  );
}
