import db from '../db';

export type ResourceRow = {
  id: number;
  name: string;
  description: string | null;
  created_at: string;
  updated_at: string;
};

export type PaginatedResourcesResult = {
  data: ResourceRow[];
  pagination: {
    total: number;
    limit: number;
    offset: number;
    page: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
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
): PaginatedResourcesResult => {
  const { name, limit = 50, offset = 0 } = opts;

  let totalCount: number;
  if (name) {
    const countStmt = db.prepare(
      `SELECT COUNT(*) as count FROM resources WHERE name LIKE ?`
    );
    totalCount = (countStmt.get(`%${name}%`) as { count: number }).count;
  } else {
    const countStmt = db.prepare(`SELECT COUNT(*) as count FROM resources`);
    totalCount = (countStmt.get() as { count: number }).count;
  }

  let data: ResourceRow[];
  if (name) {
    const stmt = db.prepare(
      `SELECT * FROM resources WHERE name LIKE ? ORDER BY id LIMIT ? OFFSET ?`
    );
    data = stmt.all(`%${name}%`, limit, offset) as ResourceRow[];
  } else {
    const stmt = db.prepare(
      `SELECT * FROM resources ORDER BY id LIMIT ? OFFSET ?`
    );
    data = stmt.all(limit, offset) as ResourceRow[];
  }

  const page = Math.floor(offset / limit) + 1;
  const totalPages = Math.ceil(totalCount / limit);
  const hasNext = offset + limit < totalCount;
  const hasPrev = offset > 0;

  return {
    data,
    pagination: {
      total: totalCount,
      limit,
      offset,
      page,
      totalPages,
      hasNext,
      hasPrev,
    },
  };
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
