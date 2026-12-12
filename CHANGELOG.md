# Changelog

All notable changes to **Cartivon** are documented in this file.

## [3.1.0] - 2026-11-20

### Added
- **High-Speed POS Terminal:** Full-screen locked desktop POS layout, global USB/Bluetooth hardware barcode scanner buffer, function key shortcuts (`F1`–`F10` with macOS `Alt` fallbacks), Web Audio scan/checkout chimes, held/parked orders, and instant price check modal.
- **Multi-Method & MFS Payments:** Cash (with denomination counter & change calculation), Card (last-4 reference), bKash, Nagad, Rocket (sender phone & `TrxID` tracking), split payments, and Customer Credit/Due checkout.
- **Dual Database Engine:** Zero-setup SQLite auto-initialization with MySQL-compatible runtime SQL functions (`NOW`, `CURDATE`, `DATE`, `DATE_FORMAT`) alongside native MySQL 8 (`InnoDB`, `utf8mb4`) support.
- **Multi-Branch & 6-Role RBAC:** Super Admin store switching (`All Stores Combined` or per-branch) with strict server-side branch isolation for `Shop Owner`, `Manager`, `Cashier`, `Inventory Manager`, and `Accountant` roles.
- **Loyalty & Promo Engine:** Promo coupon management (`fixed` / `percent`, min order, usage limit, expiry) and customer reward points earning, redemption, and voucher conversion.
- **Operations Suite:** Shift & cash register reconciliation, Supplier & Purchase Stock-In, Sales Returns & Refunds, Categorized Expenses, Financial Reports, Audit Logs, CSV Exports, and one-click SQLite database backups.
- **Bilingual & Themeable UI:** Instant English & বাংলা (Bengali) localization, Light / Dark / System Auto theme, and responsive mobile navigation drawer & cart bar.
