
import multer from "multer";
import fs from "fs";
import path from "path";

const dir = "/tmp/uploads";

// Create temporary upload directory
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, dir);
  },

  filename: (_req, file, cb) => {
    cb(
      null,
      `${Date.now()}-${Math.round(Math.random() * 1e9)}${path
        .extname(file.originalname)
        .toLowerCase()}`
    );
  },
});

const filter = (_req, file, cb) => {
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/gif",
  ];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only JPG, PNG, WEBP or GIF images are allowed."));
  }
};

export const uploadImage = multer({
  storage,
  fileFilter: filter,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
}).single("image");
