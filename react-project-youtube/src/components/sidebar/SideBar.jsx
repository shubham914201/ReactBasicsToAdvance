import { Link } from "react-router-dom";
import "./SideBar.css";

function Sidebar() {

  return (
    <div className="sidebar">

      <Link to="/">Home</Link>

      <Link to="/shorts">Shorts</Link>

      <Link to="/subscription">Subscriptions</Link>

      <hr />

      <Link to="/gaming">Gaming</Link>

      <Link to="/live">Live videos</Link>

    </div>
  );
}

export default Sidebar;
