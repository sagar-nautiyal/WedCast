import { useEffect, useState } from "react";
import { toast } from "react-toastify";
export default function ListGuest() {
  const [list, setList] = useState(null);
  useEffect(() => {
    const fetchAllGuest = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/guest/");
        const data = await res.json();
        setList(data.allGuest);
        toast.success(data.message);
      } catch (err) {
        toast.error("Failed to fetch all guest");
      }
    };
    fetchAllGuest();
  }, []);
  return (
    <>
      <table
        border="1"
        cellPadding="8"
        style={{ width: "100%", marginTop: "20px" }}
      >
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>City</th>
            <th>Digital Invite</th>
          </tr>
        </thead>
        <tbody>
          {list?.map((guest) => (
            <tr key={guest._id}>
              <td>{guest.name}</td>
              <td>{guest.phone}</td>
              <td>{guest.city}</td>
              <td>{guest.digitalInvite ? "✅ Yes" : "❌ No"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
