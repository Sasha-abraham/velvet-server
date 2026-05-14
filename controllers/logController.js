const Log = require('../models/Log');

const saveLog = async (req, res) => {
    try {
        res.status(200).json({ message: "saveLog works" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const getUserLogs = async (req, res) => {
    try {
        res.status(200).json({ message: "getUserLogs works" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const deleteLog = async (req, res) => {
    try {
        res.status(200).json({ message: "deleteLog works" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const getMovieReviews = async (req, res) => {
    try {
        res.status(200).json({ message: "getMovieReviews works" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = {
    saveLog,
    getUserLogs,
    deleteLog,
    getMovieReviews
};