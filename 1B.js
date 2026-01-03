const express = require('express');
const app = express();
const PORT = 8000;

// Middleware to parse JSON data
app.use(express.json());

// In-memory data store
let students = [];


// 1. ACCEPT DATA (POST METHOD)

app.post('/students', (req, res) => {
    const student = req.body;
    students.push(student);
    res.status(201).send({
        message: 'Student data added successfully',
        data: student
    });
});

   //2. RETRIEVE DATA (GET METHOD)

   app.get('/students', (req, res) => {
    res.status(200).send(students);
});

  // 3. DELETE A SPECIFIED RESOURCE (DELETE METHOD)

  app.delete('/students/:id', (req, res) => {
    const id = req.params.id;
    const initialLength = students.length;

    students = students.filter(student => student.id !== id);

    if (students.length === initialLength) {
        res.status(404).send({ message: 'Student not found' });
    } else {
        res.send({ message: `Student with ID ${id} deleted successfully` });
    }
});

// SERVER START
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
