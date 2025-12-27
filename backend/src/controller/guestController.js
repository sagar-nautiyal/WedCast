import { Guest } from "../model/guest.js";
import xlsx from "xlsx";
export default class GuestController {
  async importGuest(req, res) {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No File Uploaded" });
      }

      //parse and read the data from the file
      const workbook = xlsx.read(req.file.buffer, { type: "buffer" });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const rows = xlsx.utils.sheet_to_json(sheet);

      //map guest
      const guest = rows.map((row) => ({
        name: row.Name,
        phone: row.Phone,
        city: row.City,
        digitalInvite:
          row.digitalInvite === "Yes" ||
          row.DigitalInvite === "TRUE" ||
          row.digitalInvite === true,
      }));

      const allGuest = await Guest.insertMany(guest);
      return res
        .status(201)
        .json({ message: "All guest Imported", data: allGuest });
    } catch (err) {
      console.log("Error: ", err);
      res.status(500).send("Internal Server Error");
    }
  }

  async addGuest(req, res) {
    try {
      const { name, phone, city, digitalInvite } = req.body;
      const newGuest = new Guest({ name, phone, city, digitalInvite });
      await newGuest.save();
      res.status(201).json({ message: "Guest Created Success", newGuest });
    } catch (err) {
      res.status(500).send("Internal Server Error");
    }
  }

  async getAllGuests(req, res) {
    try {
      const allGuest = await Guest.find();
      if (!allGuest) {
        return res
          .status(404)
          .json({ error: "No Guest found, please upload or add a new guest" });
      }

      return res
        .status(200)
        .json({ message: "All Guest fetched Successfully", allGuest });
    } catch (err) {
      console.log("error fetching all Guest: ", err.message);
    }
  }
}
