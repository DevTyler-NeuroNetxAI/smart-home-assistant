// PostgreSQL model for Habit Tracking
import { Pool } from 'pg';
import pool from '../config/database';

export interface Habittracking {
  id: string;
  name: string;
  description: string;
  created_at: Date;
  updated_at: Date;
}

export class HabittrackingModel {
  static async findAll(): Promise<Habittracking[]> {
    const result = await pool.query('SELECT * FROM habit trackings ORDER BY created_at DESC');
    return result.rows;
  }

  static async findById(id: string): Promise<Habittracking | null> {
    const result = await pool.query('SELECT * FROM habit trackings WHERE id = $1', [id]);
    return result.rows[0] || null;
  }

  static async create(data: Partial<Habittracking>): Promise<Habittracking> {
    const result = await pool.query(
      'INSERT INTO habit trackings (name, description) VALUES ($1, $2) RETURNING *',
      [data.name, data.description]
    );
    return result.rows[0];
  }

  static async update(id: string, data: Partial<Habittracking>): Promise<Habittracking> {
    const result = await pool.query(
      'UPDATE habit trackings SET name = $1, description = $2, updated_at = NOW() WHERE id = $3 RETURNING *',
      [data.name, data.description, id]
    );
    return result.rows[0];
  }

  static async delete(id: string): Promise<boolean> {
    const result = await pool.query('DELETE FROM habit trackings WHERE id = $1', [id]);
    return result.rowCount > 0;
  }
}
