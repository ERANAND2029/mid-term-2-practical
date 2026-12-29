const express = require("express");
const app = express();
app.use(express.json());

let students = [
    { id: 1, name: "Anand", course: "CSE", semester: 3 },
    { id: 2, name: "Rahul", course: "AIML", semester: 3 },
    { id: 3, name: "Priya", course: "IT", semester: 3 }
];


app.get("/students", (req, res) => {
    res.json(students);
});

app.delete("/students/:id", (req, res) => {
    let id = parseInt(req.params.id);

    students = students.filter(s => s.id !== id);

    res.send("Student Deleted Successfully");
}); 

app.listen(3000, () => {
    console.log("Server running on port 3000");
});