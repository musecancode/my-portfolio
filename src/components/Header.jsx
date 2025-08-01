import "../styles/Header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="left-section">
        <img src="/logo.png" alt="logo" className="avatar" />
        <div className="name-role">
          <h1>Nandini Vyas</h1>
          <span>• Product designer</span>
        </div>
      </div>

      <nav className="nav-links">
        <a href="#work">WORK</a>
        <a href="#info">INFO</a>
        <a href="#contact">CONTACT</a>
      </nav>
    </header>
  );
}
