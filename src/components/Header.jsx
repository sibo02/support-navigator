function Header({ onHome }) {
  const quickExit = () => {
    window.location.replace("https://www.google.com");
  };

  return (
    <header className="header">
      <button className="logo" onClick={onHome}>Find Support</button>
      <div className="header-actions">
        <label className="visually-hidden" htmlFor="language">Language</label>
        <select id="language" defaultValue="en">
          <option value="en">English</option>
          <option value="am" disabled>አማርኛ (after review)</option>
        </select>
        <button className="btn btn-exit" onClick={quickExit}>Quick exit</button>
      </div>
    </header>
  );
}

export default Header;