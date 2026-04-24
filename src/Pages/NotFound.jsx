import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div>
      <h1>NotFound</h1>
      <Link to="/notfound">notfound</Link>
    </div>
  );
}

export default NotFound;