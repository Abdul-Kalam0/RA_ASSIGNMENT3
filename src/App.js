import "./styles.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Nav from "./components/Nav";
import { Outlet } from "react-router-dom";

export default function App() {
  return (
    <div className="container">
      <Nav />
      <Outlet />
    </div>
  );
}
