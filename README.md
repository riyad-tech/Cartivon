<p align="center">
  <img src="assets/banner.svg" alt="Cartivon — Modern Retail POS & Multi-Branch Management System by Codevix Technologies" width="100%" />
</p>

<p align="center">
  <strong>A fast, zero-dependency Point of Sale (POS) &amp; Multi-Branch Retail Management System built with PHP 8, Vanilla JS SPA, and dual SQLite / MySQL 8 storage.</strong>
</p>

<p align="center">
  <a href="https://riyad-tech.github.io/Cartivon/"><img src="https://img.shields.io/badge/Live%20Demo-Try%20Now%20%E2%86%97-10b981?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Live Demo"></a>
  <a href="https://github.com/riyad-tech/Cartivon"><img src="https://img.shields.io/badge/Version-3.1-4f46e5?style=for-the-badge" alt="Version 3.1"></a>
  <a href="https://www.php.net/"><img src="https://img.shields.io/badge/PHP-8.0%2B-777BB4?style=for-the-badge&logo=php&logoColor=white" alt="PHP 8.0+"></a>
  <a href="https://www.sqlite.org/"><img src="https://img.shields.io/badge/Database-SQLite%20%7C%20MySQL%208-003B57?style=for-the-badge&logo=sqlite&logoColor=white" alt="SQLite & MySQL 8"></a>
  <img src="https://img.shields.io/badge/Dependencies-Zero-0ea5e9?style=for-the-badge" alt="Zero Dependencies">
  <img src="https://img.shields.io/badge/i18n-English%20%7C%20বাংলা-06b6d4?style=for-the-badge" alt="English and Bengali">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-0f172a?style=for-the-badge" alt="MIT License"></a>
</p>

<p align="center">
  <a href="https://riyad-tech.github.io/Cartivon/"><strong>🚀 Live Demo</strong></a> &nbsp;•&nbsp;
  <a href="#-screenshots">Screenshots</a> &nbsp;•&nbsp;
  <a href="#-highlights">Highlights</a> &nbsp;•&nbsp;
  <a href="#-core-modules">Core Modules</a> &nbsp;•&nbsp;
  <a href="#-system-architecture">Architecture</a> &nbsp;•&nbsp;
  <a href="#-quick-start">Quick Start</a> &nbsp;•&nbsp;
  <a href="#-keyboard-shortcuts">Shortcuts</a> &nbsp;•&nbsp;
  <a href="#-role-based-access-control-rbac">RBAC</a>
</p>

> **🚀 Try Cartivon Live:** **[https://riyad-tech.github.io/Cartivon/](https://riyad-tech.github.io/Cartivon/)** — Full interactive browser demo with 1-click **Admin Demo** & **Cashier Demo** login, live POS checkout, promo coupons (`SAVE50`, `SUPER10`), loyalty points, bilingual **English / বাংলা** toggle, and Light / Dark themes (changes persist in `localStorage`).

---

## 📸 Screenshots

### High-Speed POS Terminal (Cart, Loyalty, Promo Coupons & Multi-Payment)
<p align="center">
  <img src="assets/screenshots/pos-terminal.png" alt="Cartivon POS Terminal with active cart, loyalty points, SAVE50 coupon, and multi-payment panel" width="100%" />
</p>

### Executive Dashboard, Bilingual UI, Inventory & Analytics

<table>
  <tr>
    <td width="50%" align="center">
      <img src="assets/screenshots/dashboard-light.png" alt="Cartivon Executive Dashboard — Light Mode" width="100%" /><br />
      <sub><strong>Executive Dashboard (Light Mode)</strong> — Real-time KPIs, quick actions &amp; multi-branch switcher</sub>
    </td>
    <td width="50%" align="center">
      <img src="assets/screenshots/dashboard-dark.png" alt="Cartivon Executive Dashboard — Dark Mode" width="100%" /><br />
      <sub><strong>Executive Dashboard (Dark Mode)</strong> — Adaptive dark theme for low-light retail counters</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="assets/screenshots/dashboard-bangla.png" alt="Cartivon Bilingual Bengali UI" width="100%" /><br />
      <sub><strong>Native বাংলা (Bengali) Localization</strong> — 1-click live language switching across all modules</sub>
    </td>
    <td width="50%" align="center">
      <img src="assets/screenshots/products-inventory.png" alt="Cartivon Products and Multi-Branch Stock" width="100%" /><br />
      <sub><strong>Products &amp; Multi-Branch Stock</strong> — Cross-branch stock visibility, barcode tags &amp; low-stock alerts</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="assets/screenshots/reports-analytics.png" alt="Cartivon Reports and Profit Margin Analytics" width="100%" /><br />
      <sub><strong>Reports &amp; P&amp;L Analytics</strong> — Daily revenue, COGS, gross/net profit, margin % &amp; CSV export</sub>
    </td>
    <td width="50%" align="center">
      <img src="assets/screenshots/login.png" alt="Cartivon Terminal Sign-In" width="100%" /><br />
      <sub><strong>Clean Terminal Sign-In</strong> — Role-based login with 1-click Live Demo access</sub>
    </td>
  </tr>
</table>

---

## ✨ Highlights

**Cartivon** (by **Codevix Technologies**) is engineered for supermarkets, retail chains, pharmacies, and multi-branch stores that need instant checkout speed without bloated frameworks, build pipelines, or heavy hosting requirements.

| Capability | What You Get Out of the Box |
| :--- | :--- |
| **Zero-Setup Boot** | Runs immediately on PHP 8 + SQLite — auto-creates all 35+ tables and demo seed data on first request, or switch to **MySQL 8** via env vars. |
| **High-Speed POS Terminal** | USB/Bluetooth hardware barcode scanner listener, full keyboard shortcuts (`F1`–`F10` + Mac `Alt` fallbacks), Web Audio scan feedback, and parked/held orders. |
| **Bangladesh Retail & MFS Ready** | Native `৳` (BDT) currency, VAT BIN receipts, **Cash, Card, bKash, Nagad, Rocket** (with sender & `TrxID` capture), split payments, and customer credit/due ledger. |
| **Bilingual & Adaptive UI** | Instant **English / বাংলা (Bengali)** switching, **Light / Dark / System Auto** themes, locked full-screen desktop POS, and touch-friendly mobile drawer UI. |
| **Multi-Branch & 6-Role RBAC** | Super Admin cross-store switcher (`All Stores Combined` or individual branches) with strict branch isolation for branch staff. |
| **Security & Auditability** | Session regeneration, `bcrypt` password hashing, `X-CSRF` header protection on all mutations, PDO prepared statements, login history, and JSON audit trails. |

---

## 🧩 Core Modules

Cartivon ships with **14 integrated operational views** inside a clean single-page interface:

### 🛒 Point of Sale & Checkout
- **POS Terminal (`pos`)** — Live catalog search, quick category filters, price check modal (`F7`), fractional quantity support (`kg`, `ltr`, `pc`, `pk`), line-item & cart discounts (`%` or flat `৳`), cash denomination counter, automatic change calculation, and order notes.
- **Thermal & A4 Receipts** — Instant receipt preview, print & reprint with store name, BIN, itemized VAT, payment breakdown, loyalty balance, and customizable header/footer.
- **Shift & Cash Drawer Control** — Open/close counter shifts, record cash-in / cash-out drops, and reconcile expected vs. counted register cash.

### 📦 Inventory, Purchasing & Suppliers
- **Products & Stock (`prod`)** — Multi-branch stock overview, SKU & barcode label printing, stock adjustments, stock returns, purchase vs. selling cost tracking, and low-stock / out-of-stock alerts.
- **Purchases & Suppliers (`purch`)** — Supplier directory, Stock-In purchase orders, automatic inventory replenishment, and full `stock_movements` audit ledger.

### 💳 Sales, CRM, Coupons & Loyalty
- **Sales & Returns (`sales`)** — Filterable invoice history, full or partial refunds/returns with automatic stock restocking, and profit/margin inspection.
- **Promo Coupons (`coupons`)** — Fixed (`৳`) or percentage (`%`) vouchers with minimum order rules, max discount caps, usage caps, and expiry dates.
- **Reward Points (`rewards`)** — Automatic points earning on checkout, live redemption at billing, manual adjustments, and reward voucher conversion.
- **Customers & Due Ledger (`cust`)** — Instant phone/name search (`F3`), purchase history, credit limits, due balances, and one-click due collection.

### 📊 Finance, Multi-Branch & Administration
- **Executive Dashboard (`dash`)** — Real-time KPIs (Sales, Purchase, Expenses, Net Profit, Payables/Receivables) with `7 Days`, `30 Days`, `6 Months`, `This Year`, `Last Year`, and `Custom` date ranges.
- **Expenses (`exp`)** — Categorized store expense logging (Utilities, Supplies, Delivery, Packaging, etc.) integrated into profit calculations.
- **Reports & Exports (`reports`)** — Sales, profit margin, payment method breakdown, and one-click CSV exports (`Products`, `Sales`, `Customers`).
- **Stores (`stores`), Users (`users`), Audit Log (`audit`) & Settings (`settings`)** — Multi-branch administration, staff role assignment, immutable action logs with IP addresses, receipt customization, and one-click SQLite database backup download.

---

## 🏗️ System Architecture

```mermaid
flowchart LR
    subgraph Client["Single-Page Application (index.html)"]
        UI["14 Responsive Views\nEN/বাংলা · Light/Dark"]
        POS["POS Engine\nBarcode Listener · Hotkeys · Audio"]
        STATE["CSRF Session Client\nfetch('api.php?a=...')"]
        UI --> STATE
        POS --> STATE
    end

    subgraph Backend["PHP 8 REST API (api.php)"]
        AUTH["Session Auth + X-CSRF Guard"]
        RBAC["6-Role Permission & Branch Lock"]
        CTRL["45+ Action Handlers\nCheckout · Shifts · Reports · Exports"]
        AUTH --> RBAC --> CTRL
    end

    subgraph DataLayer["Dual-Driver PDO Layer (db.php + config.php)"]
        SQLITE[("SQLite\nsuperpos.db\nZero-Setup Auto-Init")]
        MYSQL[("MySQL 8\nInnoDB / utf8mb4\nProduction Scale")]
    end

    STATE -- "JSON + X-CSRF" --> AUTH
    CTRL -- "Prepared Statements" --> DataLayer
    DataLayer --> SQLITE
    DataLayer --> MYSQL
```

### Database Schema (`35+` Normalized Tables)

Defined in [`superpos_schema.sql`](superpos_schema.sql) and [`superpos_mysql_dump.sql`](superpos_mysql_dump.sql) with `DECIMAL(14,2)` monetary precision and `DECIMAL(14,3)` fractional quantities:

- **Organisation:** `branches`, `settings`, `notifications`
- **Auth & Security:** `roles`, `permissions`, `role_permissions`, `users`, `login_history`, `audit_logs`
- **Catalog & Inventory:** `categories`, `brands`, `units`, `products`, `product_variants`, `inventory`, `stock_movements`, `stock_transfers`, `stock_transfer_items`, `damaged_stock`
- **Procurement:** `suppliers`, `purchases`, `purchase_items`, `purchase_returns`, `purchase_return_items`
- **POS, CRM & Finance:** `customer_groups`, `customers`, `cash_registers`, `shifts`, `coupons`, `sales`, `sale_items`, `payments`, `returns`, `return_items`, `expense_categories`, `expenses`

---

## 🚀 Quick Start

### Prerequisites
- **PHP 8.0+** with `pdo_sqlite` (default) or `pdo_mysql` extension enabled.
- No Composer, Node.js, npm, or build step required.

### Option 1: Instant Local Launch (SQLite — Zero Setup)

```bash
# 1. Clone the repository
git clone https://github.com/riyad-tech/Cartivon.git
cd Cartivon

# 2. Start PHP's built-in development server
php -S localhost:8000
```

Open **[http://localhost:8000](http://localhost:8000)** in your browser. On first load, `db.php` automatically initializes `superpos.db` from `superpos_schema.sql` and seeds demo branches, products, customers, expense categories, and promo coupons.

### Option 2: Production Setup with MySQL 8

1. Create a MySQL database (e.g. `superpos`) with `utf8mb4` collation.
2. Import [`superpos_mysql_dump.sql`](superpos_mysql_dump.sql) (schema + demo seed) **or** import [`superpos_schema.sql`](superpos_schema.sql) and run `install.php`.
3. Configure environment variables (or update [`config.php`](config.php)):

```bash
export DB_DRIVER=mysql
export DB_HOST=127.0.0.1
export DB_PORT=3306
export DB_NAME=superpos
export DB_USER=your_db_user
export DB_PASS=your_strong_password
```

4. Optional diagnostic check during setup: visit `/dbtest.php` to verify driver connectivity and table counts.

---

## 🔐 Demo Credentials & Promo Codes

> **⚠️ Security Notice:** Default accounts are provided for local evaluation. Immediately change passwords (or remove demo accounts) before deploying to a live server.

| Role | Email | Password | Access Scope |
| :--- | :--- | :--- | :--- |
| **Super Admin** | `admin@71mart.com` | `admin123` | Full multi-branch access, staff & store management, audit logs, settings & backups |
| **Cashier** | `cashier@71mart.com` | `cashier123` | POS terminal, shifts, customer lookup, due payments, sales & returns |

**Pre-Seeded Test Coupons:** `SAVE50` (৳50 off ≥ ৳200) · `SUPER10` (10% off ≥ ৳500) · `EID2026` (৳100 off ≥ ৳800) · `WELCOME5` (5% off ≥ ৳100) · `MART20` (৳20 off ≥ ৳100)

---

## ⌨️ Keyboard Shortcuts

Designed for fast cashier throughput — supports standard function keys, macOS `Alt` fallbacks, and global USB/Bluetooth barcode scanners:

| Action | Windows / Linux | macOS Fallback |
| :--- | :---: | :---: |
| Toggle Quick Catalog Drawer | `F1` | `Alt + Q` |
| Focus Barcode / Product Search | `F2` | `Alt + S` |
| Focus Customer Phone Lookup | `F3` | `Alt + C` |
| Clear Current Cart | `F4` | `Alt + X` |
| Open Price Check Modal | `F7` | `Alt + P` |
| Hold / Park Current Order | `F8` | `Alt + H` |
| Exact Cash Tendered & Focus | `F9` | `Alt + M` |
| Complete Sale / Checkout | `F10` or `Ctrl + Enter` | `Cmd + Enter` |
| Print Receipt (when Receipt Modal open) | `Enter` | `Enter` |
| Close Modal / Drawer / Clear Search | `Esc` | `Esc` |

---

## 🛡️ Role-Based Access Control (RBAC)

Enforced server-side in [`api.php`](api.php) on every API request:

| Module / Capability | Super Admin | Shop Owner / Manager | Cashier | Inventory Manager | Accountant |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Dashboard & Financial Reports | ✅ All Branches | ✅ Own Branch | ✅ Own Branch | ✅ Own Branch | ✅ Own Branch |
| POS Terminal, Checkout & Refunds | ✅ | ✅ | ✅ | ❌ | View Sales Only |
| Shift Open / Close & Cash Drawer | ✅ | ✅ | ✅ | ❌ | ❌ |
| Products, Stock Adjust & Returns | ✅ | ✅ | View Only | ✅ | View Only |
| Suppliers & Stock-In Purchases | ✅ | ✅ | View Only | ✅ | View Only |
| Customers & Due Collection | ✅ | ✅ | ✅ | ❌ | Due Pay Only |
| Expenses Management | ✅ | ✅ | ✅ | ❌ | View Only |
| Coupons & Reward Points | ✅ | ✅ | Apply / View | View Only | View Only |
| Staff Management & Audit Logs | ✅ | ✅ | Own Audit View | ❌ | ❌ |
| Multi-Branch Creation & Switching | ✅ | ❌ | ❌ | ❌ | ❌ |

---

## 📡 API Reference

<details>
<summary><strong>Click to expand all REST endpoints in <code>api.php?a=&lt;action&gt;</code></strong></summary>

| Domain | Endpoints (`?a=...`) |
| :--- | :--- |
| **Auth & Session** | `login`, `me`, `logout`, `password_change` |
| **Dashboard & Reports** | `dash`, `reports`, `audit_logs` |
| **POS & Checkout** | `checkout`, `sales`, `sale_get`, `sale_reprint`, `refund` |
| **Shifts & Cash Drawer** | `shift_status`, `shift_open`, `shift_close`, `shift_cash_action` |
| **Catalog & Inventory** | `products`, `product_branch_stock`, `product_save`, `product_delete`, `stock_adjust`, `stock_return` |
| **Purchases & Suppliers** | `suppliers`, `supplier_save`, `purchases`, `purchase_save` |
| **Customers & Loyalty** | `customers`, `customer_save`, `customer_by_phone`, `customer_history`, `customer_due_pay`, `customer_points_adjust`, `reward_points_data`, `reward_points_convert` |
| **Coupons & Expenses** | `coupons`, `coupon_save`, `coupon_delete`, `coupon_check`, `expense_categories`, `expenses`, `expense_save` |
| **Stores, Users & Settings** | `branches`, `branch_save`, `branch_switch`, `branch_delete`, `roles`, `users`, `user_save`, `user_toggle`, `settings_get`, `settings_save` |
| **Backup & CSV Exports** | `backup_download`, `export_products_csv`, `export_sales_csv`, `export_customers_csv` |

> All `POST` requests require a valid session cookie and the `X-CSRF` header issued during `login` / `me`.

</details>

---

## 📁 Project Structure

```text
Cartivon/
├── assets/
│   ├── banner.svg               # Repository hero banner
│   └── screenshots/             # High-DPI application screenshots
├── .github/
│   ├── ISSUE_TEMPLATE/          # Bug report & feature request templates
│   └── pull_request_template.md # PR review checklist
├── index.html                   # Single-page frontend application (EN/বাংলা, Light/Dark)
├── api.php                      # Session + CSRF + RBAC JSON REST API
├── db.php                       # Dual SQLite/MySQL PDO layer & auto-migration/seeder
├── config.php                   # App metadata, currency, timezone & DB configuration
├── install.php                  # Browser/CLI schema installer & re-seeder
├── dbtest.php                   # Setup connectivity & table diagnostics utility
├── superpos_schema.sql          # Full relational schema (35+ tables)
├── superpos_mysql_dump.sql      # MySQL 8 ready schema + initial seed dump
├── favicon.{svg,png,ico}        # Official Cartivon brand icons
├── CHANGELOG.md                 # Release history
├── CONTRIBUTING.md              # Contribution guidelines
├── SECURITY.md                  # Security architecture & disclosure policy
└── LICENSE                      # MIT License
```

---

## 🔒 Production Deployment

Before exposing Cartivon on a public server:

1. **Remove or restrict setup utilities:** Delete or block HTTP access to `dbtest.php` and `install.php` once initialized.
2. **Use environment variables for credentials:** Set `DB_DRIVER=mysql`, `DB_HOST`, `DB_NAME`, `DB_USER`, and `DB_PASS` in your web server or container environment instead of hardcoding secrets in `config.php`.
3. **Protect SQLite files (if using SQLite):** Store `DB_FILE` outside the public webroot or deny access to `*.db` in Nginx/Apache.
4. **Serve over HTTPS:** Enable TLS so session cookies and `X-CSRF` tokens remain encrypted in transit.
5. **Rotate demo accounts:** Update passwords for `admin@71mart.com` and `cashier@71mart.com` immediately after first login.

---

## 🤝 Contributing

Contributions, bug reports, and feature proposals are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a Pull Request, and review [SECURITY.md](SECURITY.md) for responsible vulnerability reporting.

## 📄 License

Distributed under the **MIT License**. See [LICENSE](LICENSE) for full details.

---

<p align="center">
  Built with care by <a href="https://github.com/riyad-tech"><strong>Riyad Hasan</strong></a> · <strong>Codevix Technologies</strong><br>
  <sub>If Cartivon helps your business or project, consider giving the repository a ⭐</sub>
</p>
