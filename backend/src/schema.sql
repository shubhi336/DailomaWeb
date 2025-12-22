-- Drop tables if they exist (for clean setup)
DROP TABLE IF EXISTS help_requests CASCADE;
DROP TABLE IF EXISTS bookings_cars CASCADE;
DROP TABLE IF EXISTS bookings_decorators CASCADE;
DROP TABLE IF EXISTS bookings_venues CASCADE;
DROP TABLE IF EXISTS bookings_caterers CASCADE;
DROP TABLE IF EXISTS cars CASCADE;
DROP TABLE IF EXISTS decorators CASCADE;
DROP TABLE IF EXISTS venues CASCADE;
DROP TABLE IF EXISTS caterers CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- Users table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  profile_picture VARCHAR(500),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Caterers table
CREATE TABLE caterers (
  id SERIAL PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  specialty VARCHAR(200),
  price_per_plate INTEGER NOT NULL,
  price_label VARCHAR(100),
  image_url TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Venues table
CREATE TABLE venues (
  id SERIAL PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  type VARCHAR(200),
  capacity VARCHAR(100),
  price_per_day INTEGER NOT NULL,
  price_label VARCHAR(100),
  image_url TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Decorators table
CREATE TABLE decorators (
  id SERIAL PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  style VARCHAR(200),
  price_per_day INTEGER NOT NULL,
  price_label VARCHAR(100),
  image_url TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Cars table
CREATE TABLE cars (
  id SERIAL PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  type VARCHAR(200),
  price_per_day INTEGER NOT NULL,
  price_label VARCHAR(100),
  image_url TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Bookings: Caterers
CREATE TABLE bookings_caterers (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  caterer_id INTEGER NOT NULL REFERENCES caterers(id) ON DELETE CASCADE,
  caterer_name VARCHAR(200),
  caterer_specialty VARCHAR(200),
  caterer_price VARCHAR(100),
  caterer_image TEXT,
  plates INTEGER NOT NULL DEFAULT 1,
  booking_date DATE NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'cancelled')),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Bookings: Venues
CREATE TABLE bookings_venues (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  venue_id INTEGER NOT NULL REFERENCES venues(id) ON DELETE CASCADE,
  venue_name VARCHAR(200),
  venue_type VARCHAR(200),
  venue_price VARCHAR(100),
  venue_image TEXT,
  booking_date DATE NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'cancelled')),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Bookings: Decorators
CREATE TABLE bookings_decorators (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  decorator_id INTEGER NOT NULL REFERENCES decorators(id) ON DELETE CASCADE,
  decorator_name VARCHAR(200),
  decorator_style VARCHAR(200),
  decorator_price VARCHAR(100),
  decorator_image TEXT,
  booking_date DATE NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'cancelled')),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Bookings: Cars
CREATE TABLE bookings_cars (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  car_id INTEGER NOT NULL REFERENCES cars(id) ON DELETE CASCADE,
  car_name VARCHAR(200),
  car_type VARCHAR(200),
  car_price VARCHAR(100),
  car_image TEXT,
  booking_date DATE NOT NULL,
  booking_time TIME,
  status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'cancelled')),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Help Requests
CREATE TABLE help_requests (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  username VARCHAR(100),
  email VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'responded', 'closed')),
  admin_response TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_bookings_caterers_user ON bookings_caterers(user_id);
CREATE INDEX idx_bookings_venues_user ON bookings_venues(user_id);
CREATE INDEX idx_bookings_decorators_user ON bookings_decorators(user_id);
CREATE INDEX idx_bookings_cars_user ON bookings_cars(user_id);
CREATE INDEX idx_help_requests_user ON help_requests(user_id);
