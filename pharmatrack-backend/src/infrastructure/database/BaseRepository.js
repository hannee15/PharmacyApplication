import { getPool, sql } from './connection.js';
import { toSqlType, prepareValue, formatDate } from './typeMapper.js';

/**
 * Generic, metadata-driven repository. Given an entity definition
 * (table, pk, fields with column<->api mappings) it implements CRUD using
 * fully parameterized queries. Column/table identifiers come only from our
 * own definitions (never user input), and all values are bound as parameters,
 * so this is safe from SQL injection.
 */
export class BaseRepository {
  constructor(definition) {
    this.def = definition;
    this.dateFields = definition.fields.filter((f) => f.type === 'date');
  }

  /** "[Pk] AS [id], [Col] AS [api], ..." */
  _selectList() {
    const parts = [`[${this.def.pk}] AS [id]`];
    for (const f of this.def.fields) parts.push(`[${f.column}] AS [${f.name}]`);
    return parts.join(', ');
  }

  _mapRow(row) {
    if (!row) return null;
    for (const f of this.dateFields) {
      if (row[f.name] != null) row[f.name] = formatDate(row[f.name]);
    }
    return row;
  }

  /** Returns the subset of defined fields actually present in the payload. */
  _usedFields(data) {
    return this.def.fields.filter((f) => data[f.name] !== undefined);
  }

  async findAll() {
    const pool = await getPool();
    const result = await pool
      .request()
      .query(`SELECT ${this._selectList()} FROM [${this.def.table}] ORDER BY [${this.def.pk}]`);
    return result.recordset.map((r) => this._mapRow(r));
  }

  async findById(id) {
    const pool = await getPool();
    const result = await pool
      .request()
      .input('id', sql.Int, id)
      .query(`SELECT ${this._selectList()} FROM [${this.def.table}] WHERE [${this.def.pk}] = @id`);
    return this._mapRow(result.recordset[0]);
  }

  async create(data) {
    const pool = await getPool();
    const used = this._usedFields(data);
    const request = pool.request();
    used.forEach((f, i) => request.input(`p${i}`, toSqlType(f), prepareValue(f, data[f.name])));

    const columns = used.map((f) => `[${f.column}]`).join(', ');
    const params = used.map((_, i) => `@p${i}`).join(', ');
    const result = await request.query(
      `INSERT INTO [${this.def.table}] (${columns}) ` +
        `OUTPUT INSERTED.[${this.def.pk}] AS id ` +
        `VALUES (${params})`
    );
    return this.findById(result.recordset[0].id);
  }

  async update(id, data) {
    const used = this._usedFields(data);
    if (used.length === 0) return this.findById(id);

    const pool = await getPool();
    const request = pool.request().input('id', sql.Int, id);
    used.forEach((f, i) => request.input(`p${i}`, toSqlType(f), prepareValue(f, data[f.name])));

    const assignments = used.map((f, i) => `[${f.column}] = @p${i}`).join(', ');
    const result = await request.query(
      `UPDATE [${this.def.table}] SET ${assignments} WHERE [${this.def.pk}] = @id`
    );
    if (result.rowsAffected[0] === 0) return null;
    return this.findById(id);
  }

  async remove(id) {
    const pool = await getPool();
    const result = await pool
      .request()
      .input('id', sql.Int, id)
      .query(`DELETE FROM [${this.def.table}] WHERE [${this.def.pk}] = @id`);
    return result.rowsAffected[0] > 0;
  }
}
