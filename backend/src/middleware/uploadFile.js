import multer from "multer";

//in-memory store
const storage = multer.memoryStorage();
const upload = multer({ storage });

export default upload;
