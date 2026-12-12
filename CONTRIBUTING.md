# Contributing to Cartivon

Thank you for your interest in contributing to **Cartivon**! We appreciate bug reports, feature suggestions, translations, documentation improvements, and pull requests.

## Getting Started

1. **Fork** the repository on GitHub.
2. **Clone** your fork locally:
   ```bash
   git clone https://github.com/<your-username>/Cartivon.git
   cd Cartivon
   ```
3. **Create a feature or fix branch**:
   ```bash
   git checkout -b feat/your-feature-name
   ```
4. **Run locally** with PHP's built-in server:
   ```bash
   php -S localhost:8000
   ```
   A local `superpos.db` SQLite database is auto-created on first load and ignored by Git.

## Engineering Standards

Please keep the following principles in mind so Cartivon remains fast, portable, and secure:

- **Zero External Build Dependencies:** Keep `index.html`, `api.php`, `db.php`, and `config.php` runnable directly on PHP 8+ without requiring Node.js or Composer build steps.
- **Dual Database Compatibility:** Any SQL query or schema change must work cleanly on both **SQLite** and **MySQL 8**. Update `superpos_schema.sql`, `superpos_mysql_dump.sql`, and `ensure_database_schema()` in `db.php` when altering tables.
- **Security First:**
  - Always use parameterized PDO prepared statements (`rows()`, `one()`, `run()`). Never interpolate untrusted user input into SQL.
  - Enforce RBAC (`$isSuperAdmin`, `$isAdmin`, `$perm`) and branch isolation (`$BR`) on every new endpoint in `api.php`.
  - Keep `X-CSRF` protection intact for all state-changing `POST` actions.
  - Escape dynamic HTML values in `index.html` using `esc()`.
- **Bilingual UI Parity (`EN` / `বাংলা`):** When adding new UI labels or messages in `index.html`, provide both English and Bengali translations in `I18N`.
- **Responsive & Theme Parity:** Verify UI additions in both **Light** and **Dark** themes as well as mobile/tablet viewports.

## Pull Request Checklist

- Ensure `superpos.db` or any local `.env`/credentials are **not** committed.
- Keep commits focused and descriptive (e.g., `feat(pos): add split MFS receipt reference`, `fix(reports): correct date boundary on SQLite`).
- Clearly explain the problem, solution, and testing steps in your Pull Request description.

Thank you for helping make Cartivon better!
