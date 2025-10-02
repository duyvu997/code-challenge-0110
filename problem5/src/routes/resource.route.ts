import {
  createResource,
  deleteResource,
  getResourceById,
  listResources,
  updateResource,
} from '../models/resource.model';

import express from 'express';

const router = express.Router();

/**
 * POST /resources
 * body: { name: string, description?: string }
 */
router.post('/', (req, res) => {
  const { name, description } = req.body;
  if (!name || typeof name !== 'string') {
    return res
      .status(400)
      .json({ error: 'name is required and must be a string' });
  }
  try {
    const created = createResource(name, description);
    return res.status(201).json(created);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'internal_server_error' });
  }
});

/**
 * GET /resources
 * query: ?name=...&limit=10&offset=0
 */
router.get('/', (req, res) => {
  const { name, limit, offset } = req.query;
  const opts = {
    name: typeof name === 'string' ? name : undefined,
    limit: limit ? Number(limit) : undefined,
    offset: offset ? Number(offset) : undefined,
  };
  try {
    const rows = listResources(opts);
    return res.json(rows);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'internal_server_error' });
  }
});

/**
 * GET /resources/:id
 */
router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: 'invalid id' });
  }
  const row = getResourceById(id);
  if (!row) return res.status(404).json({ error: 'not_found' });
  return res.json(row);
});

/**
 * PUT /resources/:id
 * body: { name?: string, description?: string|null }
 */
router.put('/:id', (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: 'invalid id' });
  }
  const { name, description } = req.body;
  try {
    const updated = updateResource(id, { name, description });
    if (!updated) return res.status(404).json({ error: 'not_found' });
    return res.json(updated);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'internal_server_error' });
  }
});

/**
 * DELETE /resources/:id
 */
router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: 'invalid id' });
  }
  try {
    const ok = deleteResource(id);
    if (!ok) return res.status(404).json({ error: 'not_found' });
    return res.status(204).send();
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'internal_server_error' });
  }
});

export default router;
