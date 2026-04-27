-- Create the database
CREATE DATABASE IF NOT EXISTS fitness_tracker;
USE fitness_tracker;

-- Workouts table
CREATE TABLE IF NOT EXISTS workouts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    duration INT NOT NULL,
    category VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Diet table
CREATE TABLE IF NOT EXISTS diet (
    id INT AUTO_INCREMENT PRIMARY KEY,
    food_name VARCHAR(100) NOT NULL,
    calories INT NOT NULL,
    category VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample workouts
INSERT INTO workouts (name, duration, category) VALUES
('Push-ups', 15, 'Upper Body'),
('Running', 20, 'Cardio'),
('Yoga', 30, 'Flexibility');

-- Insert sample diet
INSERT INTO diet (food_name, calories, category) VALUES
('Rice', 200, 'Carbs'),
('Milk', 150, 'Dairy');

