import { useState } from "react";

export default function GuestList() {
  const [file, setFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      alert("Please select a file first");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch(
        "http://localhost:5000/api/guest/import-guestList",
        {
          method: "POST",
          body: formData,
        }
      );

      console.log("Response status:", res.status);
      const data = await res.json();
      console.log("Response data:", data);
      alert(data.message);
    } catch (err) {
      alert("error: " + err.message);
    }
  };
  return (
    <>
      <div>
        <form onSubmit={handleSubmit}>
          <input
            type="file"
            accept=".xlsx, .csv"
            onChange={(e) => setFile(e.target.files[0])}
          />
          <button type="submit">Upload Guest List</button>
        </form>
      </div>
    </>
  );
}
