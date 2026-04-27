const express = require('express');
const cors = require('cors');
const path = require('path');
const { getConnection } = require('./db');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// ===== WORKOUTS API =====

// Get all workouts
app.get('/api/workouts', async (req, res) => {
    try {
        const conn = await getConnection();
        const [rows] = await conn.execute('SELECT * FROM workouts ORDER BY created_at DESC');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Add a workout
app.post('/api/workouts', async (req, res) => {
    try {
        const { name, duration, category } = req.body;
        const conn = await getConnection();
        const [result] = await conn.execute(
            'INSERT INTO workouts (name, duration, category) VALUES (?, ?, ?)',
            [name, duration, category]
        );
        res.json({ id: result.insertId, name, duration, category });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Delete a workout
app.delete('/api/workouts/:id', async (req, res) => {
    try {
        const conn = await getConnection();
        await conn.execute('DELETE FROM workouts WHERE id = ?', [req.params.id]);
        res.json({ message: 'Workout deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ===== DIET API =====

// Get all diet entries
app.get('/api/diet', async (req, res) => {
    try {
        const conn = await getConnection();
        const [rows] = await conn.execute('SELECT * FROM diet ORDER BY created_at DESC');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Add a diet entry
app.post('/api/diet', async (req, res) => {
    try {
        const { food_name, calories, category } = req.body;
        const conn = await getConnection();
        const [result] = await conn.execute(
            'INSERT INTO diet (food_name, calories, category) VALUES (?, ?, ?)',
            [food_name, calories, category]
        );
        res.json({ id: result.insertId, food_name, calories, category });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Delete a diet entry
app.delete('/api/diet/:id', async (req, res) => {
    try {
        const conn = await getConnection();
        await conn.execute('DELETE FROM diet WHERE id = ?', [req.params.id]);
        res.json({ message: 'Diet entry deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ===== STATS API (for Dashboard) =====

app.get('/api/stats', async (req, res) => {
    try {
        const conn = await getConnection();
        
        // Total calories burned (approx 10 cal per minute of workout)
        const [workoutRows] = await conn.execute('SELECT SUM(duration) as total_duration FROM workouts');
        const totalMinutes = workoutRows[0].total_duration || 0;
        const caloriesBurned = totalMinutes * 10;
        
        // Total workouts
        const [countRows] = await conn.execute('SELECT COUNT(*) as count FROM workouts');
        const workoutCount = countRows[0].count;
        
        // Active days (unique days with entries)
        const [dayRows] = await conn.execute('SELECT COUNT(DISTINCT DATE(created_at)) as active_days FROM workouts');
        const activeDays = dayRows[0].active_days;
        
        // Chart data - calories per day
        const [chartRows] = await conn.execute(
            `SELECT DATE(created_at) as day, SUM(duration * 10) as calories 
             FROM workouts 
             GROUP BY DATE(created_at) 
             ORDER BY day 
             LIMIT 7`
        );
        
        res.json({
            caloriesBurned,
            workoutCount,
            activeDays,
            chartData: chartRows
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ===== REPORTS API =====

app.get('/api/reports', async (req, res) => {
    try {
        const conn = await getConnection();
        
        // Total calories burned
        const [workoutRows] = await conn.execute('SELECT SUM(duration) as total_duration FROM workouts');
        const totalMinutes = workoutRows[0].total_duration || 0;
        const totalCalories = totalMinutes * 10;
        
        // Total workouts
        const [countRows] = await conn.execute('SELECT COUNT(*) as count FROM workouts');
        const totalWorkouts = countRows[0].count;
        
        // Avg calories per day
        const [dayRows] = await conn.execute('SELECT COUNT(DISTINCT DATE(created_at)) as days FROM workouts');
        const days = dayRows[0].days || 1;
        const avgCalories = Math.round(totalCalories / days);
        
        // Diet totals
        const [dietRows] = await conn.execute('SELECT SUM(calories) as total_calories FROM diet');
        const dietCalories = dietRows[0].total_calories || 0;
        
        // Goals (hardcoded targets for demo)
        const calorieTarget = 3000;
        const workoutTarget = 6;
        const dietTarget = 2000;
        
        res.json({
            totalCalories,
            totalWorkouts,
            avgCalories,
            dietCalories,
            calorieGoal: Math.round((totalCalories / calorieTarget) * 100),
            workoutGoal: Math.round((totalWorkouts / workoutTarget) * 100),
            dietGoal: Math.round((dietCalories / dietTarget) * 100)
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

