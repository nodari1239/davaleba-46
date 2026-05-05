const Author = require('../models/Author');


exports.createAuthor = async (req, res) => {
    try {
        const author = await Author.create(req.body);
        res.status(201).json(author);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};


exports.getAllAuthors = async (req, res) => {
    try {
        const authors = await Author.find();
        res.status(200).json(authors);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


exports.getAuthorById = async (req, res) => {
    try {
        const author = await Author.findById(req.params.id);
        if (!author) {
            return res.status(404).json({ message: "ავტორი ვერ მოიძებნა" });
        }
        res.status(200).json(author);
    } catch (err) {
        res.status(400).json({ error: "არასწორი ID ფორმატი" });
    }
};

exports.updateAuthor = async (req, res) => {
    try {
        const author = await Author.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        if (!author) return res.status(404).json({ message: "ავტორი ვერ მოიძებნა" });
        res.status(200).json(author);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};


exports.deleteAuthor = async (req, res) => {
    try {
        const author = await Author.findByIdAndDelete(req.params.id);
        if (!author) return res.status(404).json({ message: "ავტორი ვერ მოიძებნა" });
        res.status(200).json({ message: "ავტორი და მისი წიგნები წაიშალა" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};