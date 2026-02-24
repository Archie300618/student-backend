const express = require("express");
const router = express.Router();
const Student = require("../models/Student");

/*
✅ Add new student
*/
router.post("/", async (req, res) => {
    try {
        const student = await Student.create(req.body);
        res.status(201).json(student);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

/*
✅ Get all students
*/
router.get("/", async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

/*
✅ Get student by ID
*/
router.get("/:id", async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student)
            return res.status(404).json({ message: "Student not found" });

        res.json(student);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

/*
✅ Update student
*/
router.put("/:id", async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(student);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

/*
✅ Delete student
*/
router.delete("/:id", async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.json({ message: "Student deleted" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

/*
✅ Search students by course
*/
router.get("/search/course", async (req, res) => {
    try {
        const { course } = req.query;

        const students = await Student.find({
            course: { $regex: course, $options: "i" }
        });

        res.json(students);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;