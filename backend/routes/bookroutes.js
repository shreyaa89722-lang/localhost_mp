const express = require("express");
const {
  createBook,
  createP2PListing,
  getBooks,
  getBookById,
  updateBook,
  deleteBook,
} = require("../controllers/bookController");
const { protect, authorize } = require("../middleware/authMiddleware");
const { validate, bookRules } = require("../middleware/validators");

const router = express.Router();

router.route("/")
  .get(getBooks)
  .post(protect, authorize("librarian", "admin"), bookRules, validate, createBook);

router.post("/p2p", protect, authorize("student", "librarian", "admin"), bookRules, validate, createP2PListing);

router.route("/:id")
  .get(getBookById)
  .put(protect, updateBook)
  .delete(protect, deleteBook);

module.exports = router;
