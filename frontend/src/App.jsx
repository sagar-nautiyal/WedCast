import GuestList from "./Components/GuestList";
import { ToastContainer } from "react-toastify";
import ListGuest from "./Components/ListGuest";

function App() {
  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />

      <h1>Wedding Invite Dashboard</h1>
      <GuestList />
      <ListGuest />
    </>
  );
}

export default App;
