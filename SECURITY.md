# Security Policy

## Supported Versions

| Version | Supported |
| :--- | :---: |
| `3.1.x` | ✅ Active |
| `< 3.1` | ❌ End of Life |

## Built-in Security Controls

Cartivon incorporates the following safeguards by default:

- **Authentication:** `password_hash()` / `password_verify()` (bcrypt/argon2 via `PASSWORD_DEFAULT`) with login attempt logging (`login_history`).
- **Session Hardening:** Session ID regeneration (`session_regenerate_id(true)`) upon authentication.
- **CSRF Protection:** Per-session 128-bit random token validated via constant-time `hash_equals()` on the `X-CSRF` header for every `POST` request.
- **SQL Injection Defense:** Native PDO prepared statements (`PDO::ATTR_EMULATE_PREPARES => false`) across both SQLite and MySQL drivers.
- **Role & Branch Isolation:** Server-side RBAC whitelist per role and strict branch scoping (`$BR`) preventing non-Super-Admin users from accessing other branches' data.
- **Audit Logging:** Immutable `audit_logs` records capturing actor, branch, action, entity, JSON diff, and IP address.

## Production Hardening Checklist

When deploying Cartivon to a live environment:

1. **Delete or restrict `dbtest.php` and `install.php`** after initial installation.
2. **Rotate default demo credentials** (`admin@71mart.com` and `cashier@71mart.com`) immediately.
3. **Never expose `superpos.db`** inside a publicly downloadable web path; block `*.db` at the web server level or move `DB_FILE` outside the webroot.
4. **Use HTTPS** and configure secure PHP session cookie flags (`session.cookie_secure=1`, `session.cookie_httponly=1`, `session.cookie_samesite=Lax`).
5. **Pass MySQL credentials via environment variables** (`DB_DRIVER`, `DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASS`) rather than committing secrets to version control.

## Reporting a Vulnerability

If you discover a security vulnerability, please **do not open a public GitHub issue**. Instead, report it privately via GitHub Security Advisories on this repository or contact the maintainer directly so it can be investigated and patched responsibly.
