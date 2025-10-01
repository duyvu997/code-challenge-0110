import db from '../db';

export type ResourceRow = {
  id: number;
  name: string;
  description: string | null;
  created_at: string;
  updated_at: string;
};

export const createResource = (name: string, description?: string) => {
  const now = new Date().toISOString();
  const stmt = db.prepare(
    `INSERT INTO resources (name, description, created_at, updated_at)
     VALUES (?, ?, ?, ?)`
  );
  const info = stmt.run(name, description ?? null, now, now);
  const id = Number(info.lastInsertRowid);
  return getResourceById(id);
};

export const listResources = (
  opts: {
    name?: string;
    limit?: number;
    offset?: number;
  } = {}
) => {
  const { name, limit = 50, offset = 0 } = opts;
  if (name) {
    const stmt = db.prepare(
      `SELECT * FROM resources WHERE name LIKE ? ORDER BY id LIMIT ? OFFSET ?`
    );
    return stmt.all(`%${name}%`, limit, offset) as ResourceRow[];
  } else {
    const stmt = db.prepare(
      `SELECT * FROM resources ORDER BY id LIMIT ? OFFSET ?`
    );
    return stmt.all(limit, offset) as ResourceRow[];
  }
};

export const getResourceById = (id: number) => {
  const stmt = db.prepare(`SELECT * FROM resources WHERE id = ?`);
  return stmt.get(id) as ResourceRow | undefined;
};

export const updateResource = (
  id: number,
  data: {
    name?: string;
    description?: string | null;
  }
) => {
  const existing = getResourceById(id);
  if (!existing) return undefined;
  const name = data.name ?? existing.name;
  const description = data.description ?? existing.description;
  const now = new Date().toISOString();
  const stmt = db.prepare(
    `UPDATE resources SET name = ?, description = ?, updated_at = ? WHERE id = ?`
  );
  stmt.run(name, description, now, id);
  return getResourceById(id);
};

export const deleteResource = (id: number) => {
  const stmt = db.prepare(`DELETE FROM resources WHERE id = ?`);
  const info = stmt.run(id);
  return info.changes > 0;
};
