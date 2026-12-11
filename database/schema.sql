CREATE DATABASE IF NOT EXISTS muguku_school;
USE muguku_school;

CREATE TABLE IF NOT EXISTS admin_users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  email VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS contact_submissions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  visit_type VARCHAR(50),
  pathway VARCHAR(50),
  grade VARCHAR(20),
  message TEXT,
  form_type VARCHAR(20) DEFAULT 'contact',
  status VARCHAR(20) DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create the admin user separately on the server. Generate a bcrypt hash
-- locally (e.g. with bcryptjs) and insert it manually — do NOT commit hashes.
-- Example:
--   node -e "console.log(require('bcryptjs').hashSync(process.argv[1], 10))" 'your-password'
--   INSERT INTO admin_users (username, password, email)
--   VALUES ('admin', '<generated-hash>', 'info@mugukutumainischool.com');