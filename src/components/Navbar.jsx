const Navbar = ({ user, onLogout }) => (
  <nav className="navbar">
    <h4>StudySmart</h4>
    {user ? (
      <button className="btn btn-danger" onClick={onLogout}>
        Logout
      </button>
    ) : null}
  </nav>
);
export default Navbar;
