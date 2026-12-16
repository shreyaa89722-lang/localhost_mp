const asyncHandler = require("express-async-handler");
const mongoose = require("mongoose");
const Book = require("../models/book");
const Rental = require("../models/rental");

const UPDATABLE_BOOK_FIELDS = [
    "title",
    "author",
    "genre",
    "subject",
    "description",
    "coverUrl",
    "condition",
    "rentalPricePerWeek",
];

const ACTIVE_RENTAL_STATUSES = [
    "requested",
    "pending",
    "approved",
    "active",
    "received",
    "overdue",
];

function canModifyBook(book, user) {
    if (!book || !user) return false;
    if (user.role === "admin") return true;
    if (book.listingType === "p2p") {
        return Boolean(book.owner && String(book.owner) === String(user._id));
    }
    return user.role === "librarian";
}

function normalizeBookCondition(raw) {
    const val = String(raw || "good").trim().toLowerCase();
    if (val === "new" || val === "like new" || val === "excellent") return "new";
    if (val === "fair") return "fair";
    if (val === "worn") return "worn";
    return "good";
}

// @desc   Create a library book (librarian / admin only; frontend does not create P2P listings via /api/books)
// @route  POST /api/books
const createBook = asyncHandler(async (req, res) => {
    if (req.user.role !== "librarian" && req.user.role !== "admin") {
        res.status(403);
        throw new Error("Only librarians or administrators can create library books");
    }

    const { title, author, genre, subject, description, coverUrl, condition, isbn, totalCopies, edition, publisher, year } = req.body || {};

    if (!title || !author || !genre || !subject) {
        res.status(400);
        throw new Error("title, author, genre and subject are required");
    }

    const copies = Math.max(1, Math.min(50, Math.round(Number(totalCopies) || 1)));
    const parsedYear = Number(year);

    const book = await Book.create({
        title: String(title).trim(),
        author: String(author).trim(),
        genre: String(genre).trim(),
        subject: String(subject).trim(),
        description: description !== undefined ? String(description) : "",
        coverUrl: coverUrl !== undefined ? String(coverUrl) : "",
        isbn: isbn !== undefined ? String(isbn).trim() : "",
        condition: normalizeBookCondition(condition),
        conditionLabel: condition ? String(condition).trim() : "Good",
        listingType: "library",
        owner: null,
        availability: "available",
        rentalPricePerWeek: 0,
        totalCopies: copies,
        availableCopies: copies,
        edition: edition ? String(edition).trim() : "",
        publisher: publisher ? String(publisher).trim() : "",
        ...(Number.isInteger(parsedYear) && parsedYear >= 1900 && parsedYear <= 2100 ? { year: parsedYear } : {}),
    });

    res.status(201).json({ success: true, data: book });
});

// @desc   Create a peer rental book listing (authenticated student / staff)
// @route  POST /api/books/p2p
const createP2PListing = asyncHandler(async (req, res) => {
    const {
        title,
        author,
        genre,
        subject,
        description,
        coverUrl,
        condition,
        isbn,
        rentalPricePerWeek,
        deposit,
        totalCopies,
        edition,
        publisher,
        year,
        ownerRoll,
        ownerAnonId,
    } = req.body || {};

    if (!title || !author || !genre || !subject) {
        res.status(400);
        throw new Error("title, author, genre and subject are required");
    }

    const price = Math.max(1, Math.round(Number(rentalPricePerWeek) || 0));
    const dep = Math.max(0, Math.round(Number(deposit) || 0));
    const copies = Math.max(1, Math.min(10, Math.round(Number(totalCopies) || 1)));
    const parsedYear = Number(year);
    const derivedRoll =
        String(ownerRoll || req.user.usn || req.user.staffId || req.user.adminId || req.user.librarianId || req.user._id || "").trim();
    const derivedAnon =
        String(ownerAnonId || req.user.preferredName || (req.user.name ? req.user.name.split(" ")[0] : "Lender")).trim();

    const book = await Book.create({
        title: String(title).trim(),
        author: String(author).trim(),
        genre: String(genre).trim(),
        subject: String(subject).trim(),
        description: description !== undefined ? String(description) : "",
        coverUrl: coverUrl !== undefined ? String(coverUrl) : "",
        isbn: isbn !== undefined ? String(isbn).trim() : "",
        condition: normalizeBookCondition(condition),
        conditionLabel: condition ? String(condition).trim() : "Good",
        listingType: "p2p",
        owner: req.user._id,
        ownerRoll: derivedRoll,
        ownerAnonId: derivedAnon,
        availability: "available",
        rentalPricePerWeek: price,
        deposit: dep,
        totalCopies: copies,
        availableCopies: copies,
        edition: edition ? String(edition).trim() : "",
        publisher: publisher ? String(publisher).trim() : "",
        ...(Number.isInteger(parsedYear) && parsedYear >= 1900 && parsedYear <= 2100 ? { year: parsedYear } : {}),
    });

    await book.populate("owner", "name email usn staffId adminId librarianId preferredName");
    res.status(201).json({ success: true, data: book });
});

// @desc   Get all books (supports search + filters)
// @route  GET /api/books
const getBooks = asyncHandler(async (req, res) => {
    const { q, genre, listingType, availability, page = 1, limit = 20 } = req.query;

    const filter = {};
    if (genre) filter.genre = genre;
    if (listingType) filter.listingType = listingType;
    if (availability) filter.availability = availability;
    if (q) filter.$text = { $search: q };

    const skip = (Number(page) - 1) * Number(limit);

    const [books, total] = await Promise.all([
        Book.find(filter)
            .populate("owner", "name email usn staffId adminId librarianId preferredName")
            .skip(skip)
            .limit(Math.min(1000, Math.max(1, Number(limit) || 20)))
            .sort({ createdAt: -1 }),
        Book.countDocuments(filter),
    ]);

    res.json({
        success: true,
        data: books,
        pagination: { total, page: Number(page), pages: Math.ceil(total / Number(limit)) },
    });
});

// @desc   Get a single book by id
// @route  GET /api/books/:id
const getBookById = asyncHandler(async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        res.status(400);
        throw new Error("Invalid book ID");
    }
    const book = await Book.findById(req.params.id).populate("owner", "name email");
    if (!book) {
        res.status(404);
        throw new Error("Book not found");
    }
    res.json({ success: true, data: book });
});

// @desc   Update a book (allowlisted fields only; owner/listingType/availability never from body)
// @route  PUT /api/books/:id
const updateBook = asyncHandler(async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        res.status(400);
        throw new Error("Invalid book ID");
    }
    const book = await Book.findById(req.params.id);
    if (!book) {
        res.status(404);
        throw new Error("Book not found");
    }

    if (!canModifyBook(book, req.user)) {
        res.status(403);
        throw new Error("Not authorized to update this book");
    }

    const body = req.body || {};
    for (const field of UPDATABLE_BOOK_FIELDS) {
        if (Object.prototype.hasOwnProperty.call(body, field) && body[field] !== undefined) {
            if (field === "rentalPricePerWeek") {
                const price = Number(body[field]);
                if (!Number.isFinite(price) || price < 0) {
                    res.status(400);
                    throw new Error("rentalPricePerWeek must be a non-negative number");
                }
                book[field] = price;
            } else if (field === "condition") {
                if (!["new", "good", "fair", "worn"].includes(body[field])) {
                    res.status(400);
                    throw new Error("Invalid book condition");
                }
                book[field] = body[field];
            } else {
                book[field] = String(body[field]).trim();
            }
        }
    }

    await book.save();
    res.json({ success: true, data: book });
});

// @desc   Delete a book (refuses if book has an active rental)
// @route  DELETE /api/books/:id
const deleteBook = asyncHandler(async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        res.status(400);
        throw new Error("Invalid book ID");
    }
    const book = await Book.findById(req.params.id);
    if (!book) {
        res.status(404);
        throw new Error("Book not found");
    }

    if (!canModifyBook(book, req.user)) {
        res.status(403);
        throw new Error("Not authorized to delete this book");
    }

    const activeRental = await Rental.exists({
        book: book._id,
        status: { $in: ACTIVE_RENTAL_STATUSES },
    });
    if (activeRental) {
        res.status(400);
        throw new Error("Cannot delete a book that has an active or pending rental");
    }

    await book.deleteOne();
    res.json({ success: true, message: "Book deleted" });
});

module.exports = { createBook, createP2PListing, getBooks, getBookById, updateBook, deleteBook };
