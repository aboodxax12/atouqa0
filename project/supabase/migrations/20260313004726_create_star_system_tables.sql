/*
  # Star System Database Schema

  1. New Tables
    - `users`
      - `id` (uuid, primary key)
      - `name` (text) - User's name in Arabic
      - `stars` (integer) - Current star count (can be negative)
      - `goal` (integer) - Target number of stars
      - `goal_reward` (text) - Description of what happens when goal is reached
      - `position` (text) - 'left' or 'right' for UI positioning
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `users` table
    - Add policy for public read access (no auth needed for this app)
    - Add policy for public update access
*/

CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  stars integer DEFAULT 0,
  goal integer DEFAULT 10,
  goal_reward text DEFAULT 'مكافأة خاصة',
  position text NOT NULL CHECK (position IN ('left', 'right')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access"
  ON users
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public update access"
  ON users
  FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public insert access"
  ON users
  FOR INSERT
  TO public
  WITH CHECK (true);

INSERT INTO users (name, stars, goal, goal_reward, position) VALUES
  ('عبود', 0, 10, 'نروح نتمشى', 'left'),
  ('عتوقه', 0, 10, 'نروح نتمشى', 'right')
ON CONFLICT DO NOTHING;
