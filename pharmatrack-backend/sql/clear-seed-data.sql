-- Removes ALL rows from every PharmaTrack table (keeps the tables/schema).
-- Deletes in foreign-key dependency order (children first), then resets the
-- IDENTITY counters so new rows start again at 1.
--
-- WARNING: this wipes every row, including anything added through the app,
-- not just the original sample/seed rows.

USE PharmaTrack;
GO

DELETE FROM SaleItems;
DELETE FROM Sales;
DELETE FROM Prescriptions;
DELETE FROM Inventory;
DELETE FROM Medicines;
DELETE FROM Patients;
DELETE FROM Doctors;
DELETE FROM Pharmacists;
DELETE FROM Suppliers;
DELETE FROM Categories;
GO

-- Reseed identities (next inserted row gets id = 1).
DBCC CHECKIDENT ('SaleItems',     RESEED, 0);
DBCC CHECKIDENT ('Sales',         RESEED, 0);
DBCC CHECKIDENT ('Prescriptions', RESEED, 0);
DBCC CHECKIDENT ('Inventory',     RESEED, 0);
DBCC CHECKIDENT ('Medicines',     RESEED, 0);
DBCC CHECKIDENT ('Patients',      RESEED, 0);
DBCC CHECKIDENT ('Doctors',       RESEED, 0);
DBCC CHECKIDENT ('Pharmacists',   RESEED, 0);
DBCC CHECKIDENT ('Suppliers',     RESEED, 0);
DBCC CHECKIDENT ('Categories',    RESEED, 0);
GO
