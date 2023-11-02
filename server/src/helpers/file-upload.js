const multer = require("multer");
const FileType = require("file-type");

const whitelist = [
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/gif",
  "application/pdf",
  "text/plain",
  "application/octet-stream",
];

const textFileWhitelist = ["txt", "log"];

const MAX_SIZE = 1000000; // 1MB

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_SIZE },
  fileFilter: (req, file, callback) => {
    if (!whitelist.includes(file.mimetype)) {
      return callback(
        new Error(`This file extension is not allowed: ${file.originalname}`)
      );
    }

    callback(null, true);
  },
});

function fileUpload(req, res, next) {
  upload.array("attachments")(req, res, function (err) {
    if (err) {
      let message;
      if (err.code === "LIMIT_FILE_SIZE")
        message = "The file size is too large";

      return res.status(413).json(message || err.message);
    }

    next();
  });
}

async function mimeCheck(req, res, next) {
  if (req.files && req.files.length > 0) {
    for (const file of req.files) {
      let isValid = false;

      if (
        file.mimetype === "text/plain" ||
        file.mimetype === "application/octet-stream"
      ) {
        const fileSplit = file.originalname.split(".");
        const extension = fileSplit[fileSplit.length - 1];
        isValid = textFileWhitelist.includes(extension);
      } else {
        const meta = await FileType.fromBuffer(file.buffer);
        isValid = !!meta && whitelist.includes(meta.mime);
      }

      if (!isValid) {
        return res
          .status(415)
          .json(`This file type is not valid: ${file.originalname}`);
      }
    }
  }

  next();
}

function sizeCheck(req, res, next) {
  if (req.files && req.files.length > 0) {
    const totalFileSize = req.files.reduce((a, b) => ({
      size: a.size + b.size,
    }));

    if (totalFileSize.size > MAX_SIZE)
      return res.status(400).json("The total file size is too large");
  }

  next();
}

module.exports = {
  fileUpload,
  mimeCheck,
  sizeCheck,
};
