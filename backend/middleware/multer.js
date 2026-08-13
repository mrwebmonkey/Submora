import multer from "multer";
import path from "path";

// Save files in memory or temp folder
const storage = multer.diskStorage({});

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname);
  if (
    [".jpg", ".jpeg", ".png", ".webp", ".mp4", ".mov", ".avi"].includes(
      ext.toLowerCase()
    )
  ) {
    cb(null, true);
  } else {
    cb(new Error("Unsupported file type"), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 100 * 1024 * 1024 },
}); // 100 MB limit;

export default upload;
