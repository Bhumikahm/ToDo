-- SQL script to create the todos table in your Railway MySQL database
-- Run this in your Railway database console or via a MySQL client

CREATE TABLE IF NOT EXISTS todos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Optional: Insert some sample data
-- INSERT INTO todos (title, completed) VALUES ('Learn Node.js', false), ('Build a todo app', true);
