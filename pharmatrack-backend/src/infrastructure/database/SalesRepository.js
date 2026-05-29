import { getPool, sql } from './connection.js';
import { formatDate } from './typeMapper.js';

/**
 * Repository for the Sales aggregate (Sales header + SaleItems lines).
 * Writes happen inside a transaction so a sale and its items are committed
 * atomically. Deleting a sale relies on the FK_SaleItems_Sale ON DELETE
 * CASCADE constraint to remove its items.
 */
export class SalesRepository {
  _mapSale(row) {
    return {
      id: row.id,
      patientId: row.patientId,
      pharmacistId: row.pharmacistId,
      saleDate: formatDate(row.saleDate),
      totalAmount: row.totalAmount,
      items: [],
    };
  }

  async _attachItems(sales) {
    if (sales.length === 0) return sales;
    const pool = await getPool();
    const request = pool.request();
    sales.forEach((s, i) => request.input(`s${i}`, sql.Int, s.id));
    const inClause = sales.map((_, i) => `@s${i}`).join(', ');

    const result = await request.query(
      `SELECT SaleID AS saleId, MedicineID AS medicineId, Quantity AS quantity, UnitPrice AS unitPrice ` +
        `FROM SaleItems WHERE SaleID IN (${inClause}) ORDER BY SaleItemID`
    );

    const bySale = new Map();
    for (const it of result.recordset) {
      if (!bySale.has(it.saleId)) bySale.set(it.saleId, []);
      bySale.get(it.saleId).push({
        medicineId: it.medicineId,
        quantity: it.quantity,
        unitPrice: it.unitPrice,
      });
    }
    for (const s of sales) s.items = bySale.get(s.id) || [];
    return sales;
  }

  async findAll() {
    const pool = await getPool();
    const result = await pool.request().query(
      `SELECT SaleID AS id, PatientID AS patientId, PharmacistID AS pharmacistId, ` +
        `SaleDate AS saleDate, TotalAmount AS totalAmount FROM Sales ORDER BY SaleID`
    );
    const sales = result.recordset.map((r) => this._mapSale(r));
    return this._attachItems(sales);
  }

  async findById(id) {
    const pool = await getPool();
    const result = await pool.request().input('id', sql.Int, id).query(
      `SELECT SaleID AS id, PatientID AS patientId, PharmacistID AS pharmacistId, ` +
        `SaleDate AS saleDate, TotalAmount AS totalAmount FROM Sales WHERE SaleID = @id`
    );
    if (result.recordset.length === 0) return null;
    const [sale] = await this._attachItems([this._mapSale(result.recordset[0])]);
    return sale;
  }

  async _insertItems(transaction, saleId, items) {
    for (const item of items) {
      await new sql.Request(transaction)
        .input('saleId', sql.Int, saleId)
        .input('medicineId', sql.Int, item.medicineId)
        .input('quantity', sql.Int, item.quantity)
        .input('unitPrice', sql.Decimal(10, 2), item.unitPrice)
        .query(
          `INSERT INTO SaleItems (SaleID, MedicineID, Quantity, UnitPrice) ` +
            `VALUES (@saleId, @medicineId, @quantity, @unitPrice)`
        );
    }
  }

  async create(data) {
    const pool = await getPool();
    const transaction = new sql.Transaction(pool);
    await transaction.begin();
    try {
      const headerResult = await new sql.Request(transaction)
        .input('patientId', sql.Int, data.patientId)
        .input('pharmacistId', sql.Int, data.pharmacistId)
        .input('saleDate', sql.Date, data.saleDate)
        .input('totalAmount', sql.Decimal(10, 2), data.totalAmount)
        .query(
          `INSERT INTO Sales (PatientID, PharmacistID, SaleDate, TotalAmount) ` +
            `OUTPUT INSERTED.SaleID AS id ` +
            `VALUES (@patientId, @pharmacistId, @saleDate, @totalAmount)`
        );
      const saleId = headerResult.recordset[0].id;

      await this._insertItems(transaction, saleId, data.items);
      await transaction.commit();
      return this.findById(saleId);
    } catch (err) {
      await transaction.rollback();
      throw err;
    }
  }

  async update(id, data) {
    const pool = await getPool();
    const transaction = new sql.Transaction(pool);
    await transaction.begin();
    try {
      const headerResult = await new sql.Request(transaction)
        .input('id', sql.Int, id)
        .input('patientId', sql.Int, data.patientId)
        .input('pharmacistId', sql.Int, data.pharmacistId)
        .input('saleDate', sql.Date, data.saleDate)
        .input('totalAmount', sql.Decimal(10, 2), data.totalAmount)
        .query(
          `UPDATE Sales SET PatientID = @patientId, PharmacistID = @pharmacistId, ` +
            `SaleDate = @saleDate, TotalAmount = @totalAmount WHERE SaleID = @id`
        );

      if (headerResult.rowsAffected[0] === 0) {
        await transaction.rollback();
        return null;
      }

      if (data.replaceItems) {
        await new sql.Request(transaction)
          .input('id', sql.Int, id)
          .query(`DELETE FROM SaleItems WHERE SaleID = @id`);
        await this._insertItems(transaction, id, data.items);
      }

      await transaction.commit();
      return this.findById(id);
    } catch (err) {
      await transaction.rollback();
      throw err;
    }
  }

  async remove(id) {
    const pool = await getPool();
    const result = await pool
      .request()
      .input('id', sql.Int, id)
      .query(`DELETE FROM Sales WHERE SaleID = @id`);
    return result.rowsAffected[0] > 0;
  }
}
