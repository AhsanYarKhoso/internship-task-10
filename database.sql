-- Create database
CREATE DATABASE IF NOT EXISTS task_management;
USE task_management;

-- Create tasks table
CREATE TABLE IF NOT EXISTS tasks (
    id INT(11) PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status ENUM('Pending', 'In Progress', 'Completed') DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO tasks (title, description, status) VALUES
('Complete Project Proposal', 'Finish the project proposal document and send it to the client', 'Pending'),
('Design User Interface', 'Create mockups for the main application dashboard', 'In Progress'),
('Research Competitors', 'Analyze competitor products and prepare a report', 'Pending'),
('Team Meeting', 'Weekly team meeting to discuss progress and blockers', 'Completed'),
('Update Documentation', 'Update API documentation with the latest changes', 'In Progress');