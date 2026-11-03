/**
 * Banana Brain — Challenge Repository
 * Encapsulates challenge state persistence. Enforces strict server-side solution secrecy.
 */
import { db } from '../config/database.js';

export const challengeRepository = {
  async create({ id, userId, gameSessionId = null, imageUrl, solution, expiresAt }) {
    await db.run(
      `INSERT INTO challenges (id, user_id, game_session_id, image_url, solution, is_completed, expires_at)
       VALUES (?, ?, ?, ?, ?, 0, ?)`,
      [id, userId, gameSessionId, imageUrl, solution, expiresAt]
    );

    return this.findById(id);
  },

  async findById(id) {
    return db.get(`SELECT * FROM challenges WHERE id = ?`, [id]);
  },

  async findActiveByUser(userId) {
    const row = await db.get(
      `SELECT * FROM challenges
       WHERE user_id = ? AND is_completed = 0
       ORDER BY created_at DESC LIMIT 1`,
      [userId]
    );

    if (!row) return null;

    // Use JavaScript Date object for reliable cross-database comparison (handles ISO string vs SQL string)
    const now = new Date();
    const expiresAt = new Date(row.expires_at);
    if (now >= expiresAt) {
      // Auto-expire challenge so it is never returned or reused again
      await this.markCompleted(row.id);
      return null;
    }

    return row;
  },

  async markCompleted(id) {
    await db.run(
      `UPDATE challenges SET is_completed = 1 WHERE id = ?`,
      [id]
    );
    return this.findById(id);
  },

  /**
   * Sanitizes challenge object for safe transmission to browser.
   * STRICT INVARIANT: The solution field is never included.
   */
  toPublic(challenge) {
    if (!challenge) return null;
    return {
      id: challenge.id,
      imageUrl: challenge.image_url,
      expiresAt: challenge.expires_at instanceof Date ? challenge.expires_at.toISOString() : challenge.expires_at,
      createdAt: challenge.created_at instanceof Date ? challenge.created_at.toISOString() : challenge.created_at
    };
  }
};
