const Book = require('../models/Book');


exports.createBook = async (req, res) => {
    try {
        const book = await Book.create(req.body);
        res.status(201).json(book);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};


exports.getAllBooks = async (req, res) => {
    try {
  
        let { genre, sort, order, page = 1, limit = 10 } = req.query;

 
        const filter = {};
        if (genre) filter.genre = genre;

     
const sortOptions = {};
        if (sort) {
            sortOptions[sort] = 1; 
        }
    
        const books = await Book.find(filter)
            .sort(sortOptions)
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .populate('author', 'name email'); 

        res.status(200).json({
            count: books.length,
            currentPage: page,
            data: books
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getBookById = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id).populate('author');
        if (!book) return res.status(404).json({ message: "წიგნი ვერ მოიძებნა" });
        res.status(200).json(book);
    } catch (err) {
        res.status(400).json({ error: "არასწორი ID ფორმატი" });
    }
};


exports.updateBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        if (!book) return res.status(404).json({ message: "წიგნი ვერ მოიძებნა" });
        res.status(200).json(book);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};


exports.deleteBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);
        if (!book) return res.status(404).json({ message: "წიგნი ვერ მოიძებნა" });
        res.status(200).json({ message: "წიგნი წარმატებით წაიშალა" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};