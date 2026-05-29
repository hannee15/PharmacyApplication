import sql from 'mssql';

/**
 * Maps a framework-agnostic domain field type to an mssql parameter type.
 * Keeping this here means the domain layer stays free of mssql imports.
 */
export function toSqlType(field) {
  switch (field.type) {
    case 'int':
      return sql.Int;
    case 'decimal':
      return sql.Decimal(10, 2);
    case 'bit':
      return sql.Bit;
    case 'date':
      return sql.Date;
    case 'string':
    default:
      return field.length ? sql.NVarChar(field.length) : sql.NVarChar(sql.MAX);
  }
}

/**
 * Coerces an incoming JSON value into a DB-friendly value for its field type.
 * Empty strings and null/undefined become NULL.
 */
export function prepareValue(field, value) {
  if (value === undefined || value === null || value === '') return null;
  switch (field.type) {
    case 'int':
      return Number.parseInt(value, 10);
    case 'decimal':
      return Number(value);
    case 'bit':
      return value === true || value === 1 || value === '1' || value === 'true' ? 1 : 0;
    case 'date':
      // Pass 'YYYY-MM-DD' strings through unchanged to avoid timezone shifts.
      return value;
    default:
      return String(value);
  }
}

/** Formats a DATE column (returned by mssql as a Date) back to 'YYYY-MM-DD'. */
export function formatDate(value) {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return value;
}
