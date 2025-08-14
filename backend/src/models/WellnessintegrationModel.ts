// PostgreSQL model for Wellness Integration
import { Pool } from 'pg';
import pool from '../config/database';

export interface Wellnessintegration {
  id: string;
  name: string;
  description: string;
  created_at: Date;
  updated_at: Date;
}

export class WellnessintegrationModel {
  static async findAll(): Promise<Wellnessintegration[]> {
    const result = await pool.query('SELECT * FROM wellness integrations ORDER BY created_at DESC');
    return result.rows;
  }

  static async findById(id: string): Promise<Wellnessintegration | null> {
    const result = await pool.query('SELECT * FROM wellness integrations WHERE id = $1', [id]);
    return result.rows[0] || null;
  }

  static async create(data: Partial<Wellnessintegration>): Promise<Wellnessintegration> {
    const result = await pool.query(
      'INSERT INTO wellness integrations (name, description) VALUES ($1, $2) RETURNING *',
      [data.name, data.description]
    );
    return result.rows[0];
  }

  static async update(id: string, data: Partial<Wellnessintegration>): Promise<Wellnessintegration> {
    const result = await pool.query(
      'UPDATE wellness integrations SET name = $1, description = $2, updated_at = NOW() WHERE id = $3 RETURNING *',
      [data.name, data.description, id]
    );
    return result.rows[0];
  }

  static async delete(id: string): Promise<boolean> {
    const result = await pool.query('DELETE FROM wellness integrations WHERE id = $1', [id]);
    return result.rowCount > 0;
  }
}
