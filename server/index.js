import express from 'express';
import cors from 'cors';
import { query } from './db.js';

const app = express();
const PORT = 3000;

// Allow requests from frontend
app.use(cors({
  origin: "http://localhost:5173" // your React dev server
}));

// Middleware to parse JSON
app.use(express.json());

// Test route
app.get('/', async (req, res) => {
  try {
    const result = await query('SELECT NOW()');
    res.send(`Server & DB connected! Time: ${result.rows[0].now}`);
  } catch (err) {
    console.error(err);
    res.status(500).send('Database error');
  }
});

app.get('/students', async (req, res) => {
  try {
    const result = await query('SELECT * FROM students ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    console.error('❌ Error fetching students:', err);
    res.status(500).send('Database error');
  }
});

app.post('/students', async (req, res) => {
  try {
    const { name, age, gender, contact, country, state, hifz_level } = req.body;

     // Validation
    if (!name || typeof name !== "string") {
      return res.status(400).json({ error: "Name is required and must be a string" });
    }

    if (age !== undefined && (!Number.isInteger(age) || age < 0)) {
      return res.status(400).json({ error: "Age must be a positive integer" });
    }

    if (gender && !["Male", "Female"].includes(gender)) {
      return res.status(400).json({ error: "Gender must be Male, or Female." });
    }

    if (contact && typeof contact !== "string") {
      return res.status(400).json({ error: "Contact must be a string" });
    }

    if (country && typeof country !== "string") {
      return res.status(400).json({ error: "Country must be a string" });
    }

    if (state && typeof state !== "string") {
      return res.status(400).json({ error: "State must be a string" });
    }

    if (hifz_level && typeof hifz_level !== "string") {
      return res.status(400).json({ error: "Hifz level must be a string" });
    }

    //Insert into DB
    const result = await query(
        `INSERT INTO students 
        (name, age, gender, contact, country, state, hifz_level, created_at, updated_at)
        VALUES ($1, $2, $3, $4, $5, $6, $7, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
        RETURNING *`,
        [name, age, gender, contact, country, state, hifz_level]
    );


    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('❌ Error adding student:', err);
    res.status(500).json({ error: "Database error" });
  }
});

app.put('/students/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, age, gender, contact, country, state, hifz_level } = req.body;

    // Check if student exists
    const check = await query('SELECT * FROM students WHERE id = $1', [id]);
    if (check.rows.length === 0) {
      return res.status(404).json({ error: "Student not found" });
    }

    // Update query
    const result = await query(
      `UPDATE students
       SET name = COALESCE($1, name),
           age = COALESCE($2, age),
           gender = COALESCE($3, gender),
           contact = COALESCE($4, contact),
           country = COALESCE($5, country),
           state = COALESCE($6, state),
           hifz_level = COALESCE($7, hifz_level),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $8
       RETURNING *`,
      [name, age, gender, contact, country, state, hifz_level, id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error('❌ Error updating student:', err);
    res.status(500).json({ error: "Database error" });
  }
});

app.delete('/students/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Check if student exists
    const check = await query('SELECT * FROM students WHERE id = $1', [id]);
    if (check.rows.length === 0) {
      return res.status(404).json({ error: "Student not found" });
    }

    // Delete the student
    await query('DELETE FROM students WHERE id = $1', [id]);

    res.json({ message: `Student with ID ${id} has been deleted.` });
  } catch (err) {
    console.error('❌ Error deleting student:', err);
    res.status(500).json({ error: "Database error" });
  }
});

// GET /progress
// Fetch all Hifz progress entries with filters, pagination, sorting, search, and total count
app.get('/progress', async (req, res) => {
  try {
    const {
      juz_number,
      surah_name,
      status,
      page = 1,
      limit = 10,
      sort = "updated_at",
      order = "desc",
      search
    } = req.query;

    let baseQuery = `
      FROM hifz_progress p
      JOIN students s ON s.id = p.student_id
      WHERE 1=1
    `;
    const queryParams = [];

    // Filters
    if (juz_number) {
      queryParams.push(juz_number);
      baseQuery += ` AND p.juz_number = $${queryParams.length}`;
    }
    if (surah_name) {
      queryParams.push(surah_name);
      baseQuery += ` AND LOWER(p.surah_name) = LOWER($${queryParams.length})`;
    }
    if (status) {
      queryParams.push(status);
      baseQuery += ` AND p.status = $${queryParams.length}`;
    }

    // Search (by Surah or Student name)
    if (search) {
      queryParams.push(`%${search.toLowerCase()}%`);
      baseQuery += ` AND (LOWER(p.surah_name) LIKE $${queryParams.length} OR LOWER(s.name) LIKE $${queryParams.length})`;
    }

    // Total count query
    const countResult = await query(`SELECT COUNT(*) AS total ${baseQuery}`, queryParams);
    const total = parseInt(countResult.rows[0].total, 10);
    const totalPages = Math.ceil(total / limit);

    // Sorting
    const allowedSort = ["updated_at", "created_at", "juz_number"];
    const allowedOrder = ["asc", "desc"];
    const sortBy = allowedSort.includes(sort) ? sort : "updated_at";
    const sortOrder = allowedOrder.includes(order.toLowerCase()) ? order.toUpperCase() : "DESC";

    // Pagination
    const offset = (page - 1) * limit;
    queryParams.push(limit, offset);

    // Final query
    const finalQuery = `
      SELECT p.id, p.student_id, s.name AS student_name, p.surah_name, p.ayah_start, p.ayah_end,
             p.juz_number, p.status, p.created_at, p.updated_at
      ${baseQuery}
      ORDER BY p.${sortBy} ${sortOrder}
      LIMIT $${queryParams.length - 1} OFFSET $${queryParams.length}
    `;

    const result = await query(finalQuery, queryParams);

    res.json({
      page: Number(page),
      limit: Number(limit),
      total,
      totalPages,
      results: result.rows.length,
      data: result.rows
    });
  } catch (err) {
    console.error("❌ Error fetching filtered/paginated Hifz progress:", err);
    res.status(500).json({ error: "Database error" });
  }
});

app.get('/progress/:student_id', async (req, res) => {
  try {
    const { student_id } = req.params;

    // Fetch all progress entries for this student
    const result = await query(
      `SELECT id, surah_name, ayah_start, ayah_end, juz_number, status, created_at, updated_at
       FROM hifz_progress
       WHERE student_id = $1
       ORDER BY juz_number, ayah_start`,
      [student_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "No progress found for this student." });
    }

    res.json(result.rows);
  } catch (err) {
    console.error('❌ Error fetching Hifz progress:', err);
    res.status(500).json({ error: "Database error" });
  }
});

app.post('/progress', async (req, res) => {
  try {
    const { student_id, surah_name, ayah_start, ayah_end, juz_number, status } = req.body;

    // Validation
    if (!student_id || !Number.isInteger(student_id)) {
      return res.status(400).json({ error: "Valid student_id is required" });
    }
    if (!surah_name || typeof surah_name !== "string") {
      return res.status(400).json({ error: "Surah name is required and must be a string" });
    }
    if (!Number.isInteger(ayah_start) || ayah_start < 1) {
      return res.status(400).json({ error: "ayah_start must be a positive integer" });
    }
    if (!Number.isInteger(ayah_end) || ayah_end < ayah_start) {
      return res.status(400).json({ error: "ayah_end must be an integer greater than or equal to ayah_start" });
    }
    if (!Number.isInteger(juz_number) || juz_number < 1 || juz_number > 30) {
      return res.status(400).json({ error: "juz_number must be an integer between 1 and 30" });
    }
    if (status && !["In Progress", "Completed"].includes(status)) {
      return res.status(400).json({ error: "status must be 'In Progress' or 'Completed'" });
    }

    // Insert into DB
    const result = await query(
      `INSERT INTO hifz_progress (student_id, surah_name, ayah_start, ayah_end, juz_number, status)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [student_id, surah_name, ayah_start, ayah_end, juz_number, status || 'In Progress']
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('❌ Error adding Hifz progress:', err);
    res.status(500).json({ error: "Database error" });
  }
});

// PATCH /progress/:id
// Use PATCH here because we are updating only some fields of the Hifz progress entry,
// not replacing the entire resource. This follows proper REST API best practices.
app.patch('/progress/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { surah_name, ayah_start, ayah_end, juz_number, status } = req.body;

    // Check if progress entry exists
    const check = await query('SELECT * FROM hifz_progress WHERE id = $1', [id]);
    if (check.rows.length === 0) {
      return res.status(404).json({ error: "Hifz progress entry not found" });
    }

    // Validation
    if (ayah_start !== undefined && (!Number.isInteger(ayah_start) || ayah_start < 1)) {
      return res.status(400).json({ error: "ayah_start must be a positive integer" });
    }
    if (ayah_end !== undefined && (!Number.isInteger(ayah_end) || (ayah_start !== undefined && ayah_end < ayah_start))) {
      return res.status(400).json({ error: "ayah_end must be greater than or equal to ayah_start" });
    }
    if (juz_number !== undefined && (!Number.isInteger(juz_number) || juz_number < 1 || juz_number > 30)) {
      return res.status(400).json({ error: "juz_number must be between 1 and 30" });
    }
    if (status !== undefined && !["In Progress", "Completed"].includes(status)) {
      return res.status(400).json({ error: "status must be 'In Progress' or 'Completed'" });
    }

    // Update query using COALESCE to keep unchanged fields
    const result = await query(
      `UPDATE hifz_progress
       SET
         surah_name = COALESCE($1, surah_name),
         ayah_start = COALESCE($2, ayah_start),
         ayah_end = COALESCE($3, ayah_end),
         juz_number = COALESCE($4, juz_number),
         status = COALESCE($5, status),
         updated_at = CURRENT_TIMESTAMP
       WHERE id = $6
       RETURNING *`,
      [surah_name, ayah_start, ayah_end, juz_number, status, id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error('❌ Error updating Hifz progress:', err);
    res.status(500).json({ error: "Database error" });
  }
});

// DELETE /progress/:id
// Deletes a specific Hifz progress entry by ID
app.delete('/progress/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Check if progress entry exists
    const check = await query('SELECT * FROM hifz_progress WHERE id = $1', [id]);
    if (check.rows.length === 0) {
      return res.status(404).json({ error: "Hifz progress entry not found" });
    }

    // Delete the progress entry
    await query('DELETE FROM hifz_progress WHERE id = $1', [id]);

    res.json({ message: `Hifz progress entry with ID ${id} has been deleted.` });
  } catch (err) {
    console.error('❌ Error deleting Hifz progress:', err);
    res.status(500).json({ error: "Database error" });
  }
});

// POST /contact
// Save contact form submissions to the database
app.post('/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Validation
    if (!name || typeof name !== "string") {
      return res.status(400).json({ error: "Name is required" });
    }
    if (!email || typeof email !== "string") {
      return res.status(400).json({ error: "Valid email is required" });
    }
    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Message cannot be empty" });
    }

    // Insert into DB
    await query(
      `INSERT INTO contact_messages (name, email, message)
       VALUES ($1, $2, $3)`,
      [name, email, message]
    );

    res.status(201).json({ success: true, message: "Message saved successfully" });

  } catch (err) {
    console.error('❌ Error saving contact form:', err);
    res.status(500).json({ error: "Database error" });
  }
});


// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});