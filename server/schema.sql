CREATE DATABASE IF NOT EXISTS gearloft;
USE gearloft;

CREATE TABLE IF NOT EXISTS products (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(120)  NOT NULL,
  category    ENUM('gaming','audio','peripherals','smart') NOT NULL,
  price       DECIMAL(8,2)  NOT NULL,
  description VARCHAR(255)  NOT NULL,
  specs       VARCHAR(160)  NOT NULL,
  badge       VARCHAR(30)   NULL,
  image       VARCHAR(120)  NOT NULL,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  email      VARCHAR(150) NOT NULL,
  message    TEXT         NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
