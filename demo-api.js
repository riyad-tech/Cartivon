/**
 * Cartivon Interactive Live Demo Engine (Client-Side Simulation for GitHub Pages)
 * Mirrors api.php endpoints with localStorage persistence so visitors can test
 * POS checkout, shifts, inventory, purchases, coupons, loyalty, reports, and multi-branch RBAC live.
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'cartivon_live_demo_v31_state';
  const SESSION_KEY = 'cartivon_live_demo_v31_session';

  const pad = (n, len = 2) => String(n).padStart(len, '0');
  const fmtDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const fmtDateTime = (d) => `${fmtDate(d)} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  const daysAgoDate = (n, h = 11, m = 20) => {
    const d = new Date();
    d.setDate(d.getDate() - n);
    d.setHours(h, m, 15, 0);
    return d;
  };
  const round2 = (v) => Math.round((Number(v) || 0) * 100) / 100;

  function buildSeedState() {
    const roles = [
      { id: 1, name: 'Super Admin' },
      { id: 2, name: 'Shop Owner' },
      { id: 3, name: 'Manager' },
      { id: 4, name: 'Cashier' },
      { id: 5, name: 'Inventory Manager' },
      { id: 6, name: 'Accountant' }
    ];

    const branches = [
      { id: 1, code: 'MAIN', name: '71 Mart — Dhanmondi', address: 'House 42, Satmasjid Road, Dhanmondi, Dhaka', phone: '01711-000071', email: 'dhanmondi@71mart.com', bin_number: '001234567-0101', is_active: 1 },
      { id: 2, code: 'GUL', name: '71 Mart — Gulshan 2', address: 'Plot 18, Road 71, Gulshan 2, Dhaka', phone: '01811-000072', email: 'gulshan@71mart.com', bin_number: '001234567-0102', is_active: 1 }
    ];

    const users = [
      { id: 1, role_id: 1, branch_id: 1, name: 'Administrator', email: 'admin@71mart.com', password_plain: 'admin123', phone: '01711000001', is_active: 1, last_login_at: fmtDateTime(daysAgoDate(0, 9, 10)) },
      { id: 2, role_id: 4, branch_id: 1, name: 'Cashier One', email: 'cashier@71mart.com', password_plain: 'cashier123', phone: '01711000002', is_active: 1, last_login_at: fmtDateTime(daysAgoDate(0, 9, 30)) },
      { id: 3, role_id: 3, branch_id: 2, name: 'Nusrat Jahan', email: 'manager@71mart.com', password_plain: 'manager123', phone: '01811000003', is_active: 1, last_login_at: fmtDateTime(daysAgoDate(1, 14, 5)) },
      { id: 4, role_id: 5, branch_id: 1, name: 'Tanvir Islam', email: 'inventory@71mart.com', password_plain: 'stock123', phone: '01911000004', is_active: 1, last_login_at: fmtDateTime(daysAgoDate(2, 10, 45)) }
    ];

    const products = [
      { id: 1, name: 'Miniket Rice 5kg', sku: 'RC-005', barcode: '8901001', cat: 'Grocery', unit: 'pc', cost: 420, price: 485, vat: 0, min_stock: 10, stockByBranch: { 1: 64, 2: 38 }, deleted: false },
      { id: 2, name: 'Soybean Oil 1L', sku: 'OL-001', barcode: '8901002', cat: 'Grocery', unit: 'pc', cost: 165, price: 190, vat: 5, min_stock: 12, stockByBranch: { 1: 48, 2: 26 }, deleted: false },
      { id: 3, name: 'Fresh Milk 1L', sku: 'ML-001', barcode: '8901003', cat: 'Dairy', unit: 'pc', cost: 85, price: 98, vat: 0, min_stock: 10, stockByBranch: { 1: 36, 2: 22 }, deleted: false },
      { id: 4, name: 'Farm Eggs (Dozen)', sku: 'EG-012', barcode: '8901004', cat: 'Dairy', unit: 'pc', cost: 130, price: 155, vat: 0, min_stock: 8, stockByBranch: { 1: 28, 2: 19 }, deleted: false },
      { id: 5, name: 'Masoor Dal 1kg', sku: 'DL-001', barcode: '8901005', cat: 'Grocery', unit: 'kg', cost: 120, price: 145, vat: 0, min_stock: 10, stockByBranch: { 1: 42, 2: 30 }, deleted: false },
      { id: 6, name: 'Refined Sugar 1kg', sku: 'SG-001', barcode: '8901006', cat: 'Grocery', unit: 'kg', cost: 115, price: 135, vat: 0, min_stock: 15, stockByBranch: { 1: 50, 2: 24 }, deleted: false },
      { id: 7, name: 'Green Tea 25pk', sku: 'TE-025', barcode: '8901007', cat: 'Beverage', unit: 'pc', cost: 150, price: 195, vat: 15, min_stock: 6, stockByBranch: { 1: 21, 2: 14 }, deleted: false },
      { id: 8, name: 'Orange Juice 1L', sku: 'JC-001', barcode: '8901008', cat: 'Beverage', unit: 'pc', cost: 110, price: 145, vat: 15, min_stock: 6, stockByBranch: { 1: 4, 2: 12 }, deleted: false },
      { id: 9, name: 'Luxury Bath Soap', sku: 'SP-001', barcode: '8901009', cat: 'Personal Care', unit: 'pc', cost: 38, price: 55, vat: 15, min_stock: 20, stockByBranch: { 1: 72, 2: 40 }, deleted: false },
      { id: 10, name: 'Herbal Shampoo 180ml', sku: 'SH-180', barcode: '8901010', cat: 'Personal Care', unit: 'pc', cost: 210, price: 275, vat: 15, min_stock: 6, stockByBranch: { 1: 15, 2: 9 }, deleted: false },
      { id: 11, name: 'Butter Biscuit Pack', sku: 'BS-001', barcode: '8901011', cat: 'Snacks', unit: 'pc', cost: 22, price: 32, vat: 15, min_stock: 20, stockByBranch: { 1: 0, 2: 18 }, deleted: false },
      { id: 12, name: 'Classic Potato Chips', sku: 'CH-001', barcode: '8901012', cat: 'Snacks', unit: 'pc', cost: 30, price: 42, vat: 15, min_stock: 15, stockByBranch: { 1: 58, 2: 34 }, deleted: false },
      { id: 13, name: 'Premium Coffee 200g', sku: 'CF-200', barcode: '8901013', cat: 'Beverage', unit: 'pc', cost: 340, price: 430, vat: 15, min_stock: 8, stockByBranch: { 1: 19, 2: 11 }, deleted: false },
      { id: 14, name: 'Olive Oil 500ml', sku: 'OL-500', barcode: '8901014', cat: 'Grocery', unit: 'pc', cost: 520, price: 650, vat: 5, min_stock: 5, stockByBranch: { 1: 12, 2: 7 }, deleted: false }
    ];

    const customers = [
      { id: 1, name: 'Rahim Ahmed', phone: '01711223344', email: 'rahim@gmail.com', address: 'House 12, Road 5, Dhanmondi, Dhaka', loyalty_points: 245, credit_limit: 5000, due_balance: 450, is_active: 1 },
      { id: 2, name: 'Nasrin Sultana', phone: '01822334455', email: 'nasrin@yahoo.com', address: 'Sector 3, Uttara, Dhaka', loyalty_points: 180, credit_limit: 3000, due_balance: 0, is_active: 1 },
      { id: 3, name: 'Kamal Hossain', phone: '01933445566', email: 'kamal@outlook.com', address: 'Road 44, Gulshan 2, Dhaka', loyalty_points: 410, credit_limit: 10000, due_balance: 1250, is_active: 1 },
      { id: 4, name: 'Farhana Yasmin', phone: '01644556677', email: 'farhana@gmail.com', address: 'Banani Block C, Dhaka', loyalty_points: 95, credit_limit: 4000, due_balance: 0, is_active: 1 }
    ];

    const coupons = [
      { id: 1, code: 'SAVE50', label: 'Flat ৳50 Coupon Discount', type: 'fixed', val: 50, min_order: 200, max_discount: null, usage_limit: 100, used_count: 14, expires_at: null, is_active: 1, created_at: fmtDateTime(daysAgoDate(20)) },
      { id: 2, code: 'SUPER10', label: '10% Cart Coupon Discount', type: 'percent', val: 10, min_order: 500, max_discount: null, usage_limit: 200, used_count: 27, expires_at: null, is_active: 1, created_at: fmtDateTime(daysAgoDate(18)) },
      { id: 3, code: 'EID2026', label: '৳100 Special Voucher Discount', type: 'fixed', val: 100, min_order: 800, max_discount: null, usage_limit: 50, used_count: 9, expires_at: null, is_active: 1, created_at: fmtDateTime(daysAgoDate(12)) },
      { id: 4, code: 'WELCOME5', label: '5% Welcome Coupon', type: 'percent', val: 5, min_order: 100, max_discount: null, usage_limit: 500, used_count: 42, expires_at: null, is_active: 1, created_at: fmtDateTime(daysAgoDate(10)) },
      { id: 5, code: 'MART20', label: '৳20 Quick Discount', type: 'fixed', val: 20, min_order: 100, max_discount: null, usage_limit: 0, used_count: 19, expires_at: null, is_active: 1, created_at: fmtDateTime(daysAgoDate(8)) }
    ];

    const expenseCategories = [
      { id: 1, name: 'Store Supplies' },
      { id: 2, name: 'Tea & Refreshments' },
      { id: 3, name: 'Cleaning & Sanitation' },
      { id: 4, name: 'Utilities & Internet' },
      { id: 5, name: 'Transportation & Delivery' },
      { id: 6, name: 'Packaging Materials' },
      { id: 7, name: 'Other Expenses' }
    ];

    const expenses = [
      { id: 1, branch_id: 1, category_id: 4, amount: 1850, expense_date: fmtDate(daysAgoDate(4)), method: 'bkash', note: 'Fiber internet & POS broadband bill', created_by: 1, created_at: fmtDateTime(daysAgoDate(4, 15, 10)) },
      { id: 2, branch_id: 1, category_id: 6, amount: 920, expense_date: fmtDate(daysAgoDate(2)), method: 'cash', note: 'Eco carry bags & thermal paper rolls', created_by: 2, created_at: fmtDateTime(daysAgoDate(2, 12, 30)) },
      { id: 3, branch_id: 1, category_id: 2, amount: 340, expense_date: fmtDate(daysAgoDate(0)), method: 'cash', note: 'Staff tea & snacks', created_by: 2, created_at: fmtDateTime(daysAgoDate(0, 10, 40)) },
      { id: 4, branch_id: 2, category_id: 3, amount: 650, expense_date: fmtDate(daysAgoDate(1)), method: 'nagad', note: 'Floor sanitizer & glass cleaner', created_by: 3, created_at: fmtDateTime(daysAgoDate(1, 16, 0)) }
    ];

    const suppliers = [
      { id: 1, name: 'Meghna Agro Distributors', contact_person: 'Mahmudul Hasan', phone: '01712-445566', email: 'sales@meghnaagro.com', address: 'Tejgaon I/A, Dhaka', opening_balance: 3200, is_active: 1 },
      { id: 2, name: 'Bengal Dairy & Foods Ltd.', contact_person: 'Sadia Afrin', phone: '01819-778899', email: 'orders@bengaldairy.com', address: 'Mirpur 10, Dhaka', opening_balance: 0, is_active: 1 },
      { id: 3, name: 'Apex Consumer Goods', contact_person: 'Rezaul Karim', phone: '01911-334455', email: 'supply@apexconsumer.com', address: 'Motijheel C/A, Dhaka', opening_balance: 1500, is_active: 1 }
    ];

    const purchases = [
      {
        id: 1, branch_id: 1, supplier_id: 1, reference_no: 'PO-2026-001', supplier_invoice_no: 'INV-MA-882',
        status: 'received', order_date: fmtDate(daysAgoDate(5)), received_date: fmtDate(daysAgoDate(5)),
        subtotal: 19200, grand_total: 19200, paid_amount: 16000, created_by: 1, created_at: fmtDateTime(daysAgoDate(5, 10, 15)),
        items: [{ product_id: 1, qty: 30, cost: 420 }, { product_id: 2, qty: 40, cost: 165 }]
      },
      {
        id: 2, branch_id: 1, supplier_id: 2, reference_no: 'PO-2026-002', supplier_invoice_no: 'INV-BD-419',
        status: 'received', order_date: fmtDate(daysAgoDate(2)), received_date: fmtDate(daysAgoDate(2)),
        subtotal: 7900, grand_total: 7900, paid_amount: 7900, created_by: 1, created_at: fmtDateTime(daysAgoDate(2, 11, 20)),
        items: [{ product_id: 3, qty: 40, cost: 85 }, { product_id: 4, qty: 30, cost: 130 }, { product_id: 13, qty: 2, cost: 300 }]
      },
      {
        id: 3, branch_id: 1, supplier_id: 3, reference_no: 'PO-2026-003', supplier_invoice_no: 'INV-AC-109',
        status: 'received', order_date: fmtDate(daysAgoDate(1)), received_date: fmtDate(daysAgoDate(1)),
        subtotal: 10840, grand_total: 10840, paid_amount: 9500, created_by: 4, created_at: fmtDateTime(daysAgoDate(1, 14, 0)),
        items: [{ product_id: 10, qty: 20, cost: 210 }, { product_id: 14, qty: 10, cost: 520 }, { product_id: 9, qty: 38, cost: 38 }]
      }
    ];

    const shifts = [
      { id: 1, branch_id: 1, register_name: 'Main Counter', user_id: 1, opened_at: fmtDateTime(daysAgoDate(0, 9, 0)), closed_at: null, opening_cash: 5000, expected_cash: 5000, counted_cash: null, difference: null, status: 'open', note: 'Morning Shift Float' }
    ];

    // Seed rich realistic 7-day sales so Dashboard charts, KPIs, Top Products & Reports look vibrant
    const salesSeedSpec = [
      { dayAgo: 6, h: 11, m: 12, br: 1, u: 2, c: 1, pay: [{ method: 'cash', amount: 1715 }], items: [[1, 2], [2, 2], [3, 2], [4, 1]] },
      { dayAgo: 6, h: 17, m: 40, br: 1, u: 1, c: 2, pay: [{ method: 'bkash', amount: 1465, reference: 'From: 01822334455 | TrxID: BK8291A04' }], items: [[14, 1], [13, 1], [7, 1], [2, 1]] },
      { dayAgo: 5, h: 10, m: 25, br: 1, u: 2, c: 3, pay: [{ method: 'card', amount: 2450, reference: 'Card *4821' }], items: [[1, 3], [14, 1], [5, 2], [6, 1]] },
      { dayAgo: 5, h: 19, m: 15, br: 1, u: 2, c: null, pay: [{ method: 'cash', amount: 985 }], items: [[2, 3], [4, 2], [12, 2]] },
      { dayAgo: 4, h: 12, m: 5, br: 1, u: 1, c: 1, pay: [{ method: 'nagad', amount: 2190, reference: 'From: 01711223344 | TrxID: NG7721X9' }], items: [[1, 2], [13, 2], [10, 1], [9, 2]] },
      { dayAgo: 4, h: 16, m: 50, br: 2, u: 3, c: 3, pay: [{ method: 'card', amount: 1860, reference: 'Card *9034' }], items: [[14, 2], [7, 2], [3, 2]] },
      { dayAgo: 3, h: 11, m: 35, br: 1, u: 2, c: 4, pay: [{ method: 'bkash', amount: 1630, reference: 'From: 01644556677 | TrxID: BK9941C21' }], items: [[1, 2], [2, 2], [5, 2]] },
      { dayAgo: 3, h: 18, m: 20, br: 1, u: 1, c: null, pay: [{ method: 'cash', amount: 1320 }], items: [[13, 2], [4, 2], [8, 1]] },
      { dayAgo: 2, h: 10, m: 48, br: 1, u: 2, c: 2, pay: [{ method: 'cash', amount: 2675 }], items: [[1, 3], [14, 1], [2, 2], [3, 2]] },
      { dayAgo: 2, h: 15, m: 30, br: 1, u: 1, c: 3, pay: [{ method: 'rocket', amount: 1590, reference: 'From: 01933445566 | TrxID: RK6182P3' }], items: [[10, 2], [13, 2], [9, 3]] },
      { dayAgo: 1, h: 11, m: 15, br: 1, u: 2, c: 1, pay: [{ method: 'bkash', amount: 2890, reference: 'From: 01711223344 | TrxID: BK4108M55' }], items: [[1, 3], [14, 1], [13, 1], [2, 2]] },
      { dayAgo: 1, h: 17, m: 10, br: 1, u: 1, c: null, pay: [{ method: 'cash', amount: 1640 }], items: [[4, 4], [3, 4], [5, 2], [6, 2], [12, 2]] },
      { dayAgo: 0, h: 9, m: 42, br: 1, u: 1, c: 1, shiftId: 1, pay: [{ method: 'cash', amount: 1975 }], items: [[1, 2], [2, 2], [13, 1], [4, 1], [3, 1]] },
      { dayAgo: 0, h: 11, m: 18, br: 1, u: 1, c: 2, shiftId: 1, pay: [{ method: 'bkash', amount: 1645, reference: 'From: 01822334455 | TrxID: BK5529Z10' }], items: [[14, 1], [10, 2], [7, 1], [12, 6]] },
      { dayAgo: 0, h: 13, m: 5, br: 1, u: 1, c: 3, shiftId: 1, pay: [{ method: 'card', amount: 2380, reference: 'Card *7712' }], items: [[1, 3], [5, 2], [6, 2], [9, 4], [8, 1]] }
    ];

    const sales = [];
    let saleId = 1;
    for (const sp of salesSeedSpec) {
      const dt = daysAgoDate(sp.dayAgo, sp.h, sp.m);
      const items = sp.items.map(([pid, qty]) => {
        const pr = products.find((x) => x.id === pid);
        const line = round2(pr.price * qty);
        const vatAmt = round2(line * pr.vat / (100 + pr.vat));
        return {
          product_id: pr.id,
          name: pr.name,
          qty,
          price: pr.price,
          cost: pr.cost,
          discount: 0,
          vat_rate: pr.vat,
          vat_amount: vatAmt,
          total: line,
          profit: round2(line - pr.cost * qty)
        };
      });
      const sub = round2(items.reduce((s, it) => s + it.total, 0));
      const vat = round2(items.reduce((s, it) => s + it.vat_amount, 0));
      const grand = sub;
      const payments = sp.pay.map((p, idx) => ({
        method: p.method,
        amount: idx === 0 ? grand : p.amount,
        reference: p.reference || (p.method === 'cash' ? 'Cash Tendered' : p.method + ' payment')
      }));
      sales.push({
        id: saleId,
        branch_id: sp.br,
        cashier_id: sp.u,
        customer_id: sp.c,
        shift_id: sp.shiftId || null,
        inv: '71M-' + pad(saleId, 6),
        client_uuid: null,
        status: 'completed',
        subtotal: sub,
        cdv: 0,
        vat,
        grand,
        paid: grand,
        change: 0,
        points_earned: sp.c ? Math.floor(grand / 50) : 0,
        points_redeemed: 0,
        note: '',
        sold_at: fmtDateTime(dt),
        items,
        pay: payments
      });
      saleId++;
    }

    const auditLogs = [
      { id: 1, user_id: 1, branch_id: 1, action: 'shift.open', auditable_type: 'shift', auditable_id: 1, new_values: JSON.stringify({ opening_cash: 5000 }), old_values: null, ip_address: '127.0.0.1', created_at: fmtDateTime(daysAgoDate(0, 9, 0)) },
      { id: 2, user_id: 1, branch_id: 1, action: 'sale.create', auditable_type: 'sale', auditable_id: 13, new_values: JSON.stringify({ invoice_no: '71M-000013', grand_total: sales[12].grand, cashier: 'Administrator' }), old_values: null, ip_address: '127.0.0.1', created_at: sales[12].sold_at },
      { id: 3, user_id: 1, branch_id: 1, action: 'sale.create', auditable_type: 'sale', auditable_id: 14, new_values: JSON.stringify({ invoice_no: '71M-000014', grand_total: sales[13].grand, cashier: 'Administrator' }), old_values: null, ip_address: '127.0.0.1', created_at: sales[13].sold_at },
      { id: 4, user_id: 1, branch_id: 1, action: 'sale.create', auditable_type: 'sale', auditable_id: 15, new_values: JSON.stringify({ invoice_no: '71M-000015', grand_total: sales[14].grand, cashier: 'Administrator' }), old_values: null, ip_address: '127.0.0.1', created_at: sales[14].sold_at },
      { id: 5, user_id: 4, branch_id: 1, action: 'purchase.create', auditable_type: 'purchase', auditable_id: 3, new_values: JSON.stringify({ supplier_id: 3, grand_total: 10840 }), old_values: null, ip_address: '127.0.0.1', created_at: fmtDateTime(daysAgoDate(1, 14, 0)) }
    ];

    const settingsByBranch = {
      1: {
        store_name: '71 Mart — Dhanmondi',
        store_address: 'House 42, Satmasjid Road, Dhanmondi, Dhaka',
        store_phone: '01711-000071',
        bin_number: '001234567-0101',
        currency: '৳',
        currency_code: 'BDT',
        invoice_prefix: '71M',
        loyalty_rate: 50,
        loyalty_value: 1,
        vat_default: 0,
        low_stock_threshold: 5,
        receipt_header: 'Fresh & Quality Superstore',
        receipt_footer: 'Thank you for shopping! Exchange within 7 days with original receipt.',
        sound_enabled: 1,
        allow_negative_stock: 0
      },
      2: {
        store_name: '71 Mart — Gulshan 2',
        store_address: 'Plot 18, Road 71, Gulshan 2, Dhaka',
        store_phone: '01811-000072',
        bin_number: '001234567-0102',
        currency: '৳',
        currency_code: 'BDT',
        invoice_prefix: 'GUL',
        loyalty_rate: 50,
        loyalty_value: 1,
        vat_default: 0,
        low_stock_threshold: 5,
        receipt_header: '71 Mart Express · Gulshan',
        receipt_footer: 'Thank you for shopping with 71 Mart!',
        sound_enabled: 1,
        allow_negative_stock: 0
      }
    };

    return {
      roles,
      branches,
      users,
      products,
      customers,
      coupons,
      expenseCategories,
      expenses,
      suppliers,
      purchases,
      shifts,
      sales,
      auditLogs,
      settingsByBranch,
      nextId: {
        branch: 3,
        user: 5,
        product: 15,
        customer: 5,
        coupon: 6,
        expense: 5,
        supplier: 4,
        purchase: 4,
        shift: 2,
        sale: saleId,
        audit: 6
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    const s = buildSeedState();
    saveState(s);
    return s;
  }

  function saveState(s) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
    } catch (_) {}
  }

  function loadSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return null;
  }

  function saveSession(u) {
    try {
      if (u) localStorage.setItem(SESSION_KEY, JSON.stringify(u));
      else localStorage.removeItem(SESSION_KEY);
    } catch (_) {}
  }

  window.resetCartivonDemo = function () {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(SESSION_KEY);
    location.reload();
  };

  function jsonRes(data, status = 200) {
    return new Response(JSON.stringify(data), {
      status,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  function addAudit(state, session, action, type, id, val) {
    const br = session ? (session.active_branch_id || session.branch_id || 1) : 1;
    state.auditLogs.unshift({
      id: state.nextId.audit++,
      user_id: session ? session.id : 1,
      branch_id: br,
      action,
      auditable_type: type,
      auditable_id: id || null,
      new_values: val ? JSON.stringify(val) : null,
      old_values: null,
      ip_address: 'Demo Browser',
      created_at: fmtDateTime(new Date())
    });
  }

  function buildReceipt(state, sale) {
    const u = state.users.find((x) => x.id === sale.cashier_id) || { name: 'Cashier' };
    const b = state.branches.find((x) => x.id === sale.branch_id) || state.branches[0];
    const c = sale.customer_id ? state.customers.find((x) => x.id === sale.customer_id) : null;
    const set = state.settingsByBranch[sale.branch_id] || state.settingsByBranch[1];
    const cost = round2(sale.items.reduce((s, r) => s + r.cost * r.qty, 0));
    const profit = round2(sale.items.reduce((s, r) => s + r.profit, 0));
    return {
      sale: {
        id: sale.id,
        invoice_no: sale.inv,
        status: sale.status,
        grand_total: sale.grand,
        subtotal: sale.subtotal,
        created_at: sale.sold_at,
        cashier_name: u.name,
        customer_name: c ? c.name : 'Walk-in',
        customer_phone: c ? c.phone : '',
        branch_name: b ? b.name : '71 Mart'
      },
      id: sale.id,
      inv: sale.inv,
      date: sale.sold_at,
      status: sale.status,
      cashier: u.name,
      shift_id: sale.shift_id || 0,
      store: b ? b.name : '71 Mart',
      store_address: b ? b.address : 'Dhaka, Bangladesh',
      store_phone: b ? b.phone : '',
      bin: b ? b.bin_number : '001234567-0101',
      customer: c ? {
        id: c.id,
        name: c.name,
        phone: c.phone,
        points: c.loyalty_points,
        earned: sale.points_earned || 0,
        redeemed: sale.points_redeemed || 0,
        due: c.due_balance || 0
      } : null,
      sub: sale.subtotal,
      cdv: sale.cdv,
      vat: sale.vat,
      grand: sale.grand,
      cost,
      profit,
      margin: sale.grand > 0 ? round2((profit / sale.grand) * 100) : 0,
      change: sale.change || 0,
      header: set.receipt_header || '',
      footer: set.receipt_footer || 'Thank you for shopping!',
      note: sale.note || '',
      items: sale.items.map((r) => ({ name: r.name, qty: r.qty, price: r.price, discount: r.discount || 0, total: r.total, cost: r.cost, profit: r.profit })),
      pay: sale.pay
    };
  }

  function handleApi(urlStr, opts) {
    const url = new URL(urlStr, location.href);
    const a = url.searchParams.get('a') || '';
    const params = url.searchParams;
    let body = {};
    if (opts && opts.body) {
      try { body = JSON.parse(opts.body); } catch (_) {}
    }

    const state = loadState();
    let session = loadSession();

    if (a === 'login') {
      const em = String(body.email || '').trim().toLowerCase();
      const pw = String(body.password || '');
      const u = state.users.find((x) => x.email.toLowerCase() === em && x.is_active);
      if (!u || (u.password_plain && u.password_plain !== pw)) {
        return jsonRes({ error: 'Invalid email or password. Try admin@71mart.com / admin123' }, 401);
      }
      const roleObj = state.roles.find((r) => r.id === u.role_id) || { name: 'Cashier' };
      const brObj = state.branches.find((b) => b.id === u.branch_id) || state.branches[0];
      u.last_login_at = fmtDateTime(new Date());
      saveState(state);
      session = {
        id: u.id,
        name: u.name,
        role: roleObj.name,
        branch_id: brObj.id,
        branch_name: brObj.name,
        active_branch_id: brObj.id,
        active_branch_name: brObj.name
      };
      saveSession(session);
      return jsonRes({ user: session, csrf: 'demo-csrf-token' });
    }

    if (!session) return jsonRes({ error: 'Not signed in' }, 401);
    if (a === 'me') return jsonRes({ user: session, csrf: 'demo-csrf-token' });
    if (a === 'logout') {
      saveSession(null);
      return jsonRes({ ok: 1 });
    }

    const role = session.role;
    const isSuperAdmin = role === 'Super Admin';
    const isAdmin = ['Super Admin', 'Shop Owner', 'Manager', 'Admin'].includes(role);
    const BR = isSuperAdmin ? (session.active_branch_id || 1) : (session.branch_id || 1);

    try {
      switch (a) {
        case 'dash': {
          const period = params.get('period') || '7days';
          const branchParam = params.get('branch_id') || '';
          const targetBranch = (branchParam === 'all' && isSuperAdmin) ? 0 : (isSuperAdmin && branchParam !== '' ? Number(branchParam) : (isSuperAdmin && session.active_branch_id === 0 ? 0 : BR));

          const now = new Date();
          const seriesMap = {};
          let sinceDate = new Date(now);
          let untilDate = new Date(now);
          untilDate.setHours(23, 59, 59, 999);
          let monthly = false;

          if (period === '30days' || period === 'month') {
            sinceDate.setDate(now.getDate() - 29);
            sinceDate.setHours(0, 0, 0, 0);
            for (let i = 29; i >= 0; i--) {
              const d = daysAgoDate(i);
              const k = fmtDate(d);
              seriesMap[k] = { d: k, label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), v: 0, c: 0 };
            }
          } else if (period === '6months' || period === 'this_year' || period === 'last_year') {
            monthly = true;
            const count = period === '6months' ? 6 : (period === 'this_year' ? now.getMonth() + 1 : 12);
            const yr = period === 'last_year' ? now.getFullYear() - 1 : now.getFullYear();
            for (let i = count - 1; i >= 0; i--) {
              const d = period === '6months' ? new Date(now.getFullYear(), now.getMonth() - i, 1) : new Date(yr, (count - 1 - i), 1);
              const k = `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
              seriesMap[k] = { d: k, label: d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }), v: 0, c: 0 };
            }
            sinceDate = new Date(Object.keys(seriesMap)[0] + '-01T00:00:00');
            if (period === 'last_year') untilDate = new Date(`${yr}-12-31T23:59:59`);
          } else if (period === 'custom') {
            sinceDate = new Date((params.get('from') || fmtDate(daysAgoDate(29))) + 'T00:00:00');
            untilDate = new Date((params.get('to') || fmtDate(now)) + 'T23:59:59');
            const cur = new Date(sinceDate);
            while (cur <= untilDate) {
              const k = fmtDate(cur);
              seriesMap[k] = { d: k, label: cur.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), v: 0, c: 0 };
              cur.setDate(cur.getDate() + 1);
            }
          } else {
            sinceDate.setDate(now.getDate() - 6);
            sinceDate.setHours(0, 0, 0, 0);
            for (let i = 6; i >= 0; i--) {
              const d = daysAgoDate(i);
              const k = fmtDate(d);
              seriesMap[k] = { d: k, label: d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }), v: 0, c: 0 };
            }
          }

          const sinceStr = fmtDateTime(sinceDate);
          const untilStr = fmtDateTime(untilDate);
          const todayKey = fmtDate(now);
          const yestKey = fmtDate(daysAgoDate(1));
          const monthPrefix = `${now.getFullYear()}-${pad(now.getMonth() + 1)}`;

          const scopedSales = state.sales.filter((s) => targetBranch === 0 || s.branch_id === targetBranch);
          const completed = scopedSales.filter((s) => s.status === 'completed');
          const inPeriod = completed.filter((s) => s.sold_at >= sinceStr && s.sold_at <= untilStr);

          for (const s of inPeriod) {
            const k = monthly ? s.sold_at.slice(0, 7) : s.sold_at.slice(0, 10);
            if (seriesMap[k]) {
              seriesMap[k].v = round2(seriesMap[k].v + s.grand);
              seriesMap[k].c += 1;
            }
          }
          const series = Object.values(seriesMap);
          const pTotal = round2(series.reduce((a, b) => a + b.v, 0));
          const pCount = series.reduce((a, b) => a + b.c, 0);
          const pAvg = series.length ? round2(pTotal / series.length) : 0;
          const pMax = series.length ? Math.max(...series.map((x) => x.v)) : 0;

          const todaySalesList = completed.filter((s) => s.sold_at.startsWith(todayKey));
          const todaySum = round2(todaySalesList.reduce((a, b) => a + b.grand, 0));
          const yestSum = round2(completed.filter((s) => s.sold_at.startsWith(yestKey)).reduce((a, b) => a + b.grand, 0));
          const monthSum = round2(completed.filter((s) => s.sold_at.startsWith(monthPrefix)).reduce((a, b) => a + b.grand, 0));

          const calcProfitCost = (list) => {
            let p = 0, c = 0;
            for (const s of list) {
              for (const it of s.items) {
                c += it.cost * it.qty;
                p += it.total - it.cost * it.qty;
              }
            }
            return { p: round2(p), c: round2(c) };
          };
          const prPeriod = calcProfitCost(inPeriod);
          const prToday = calcProfitCost(todaySalesList);

          const stockBr = targetBranch || BR;
          const activeProds = state.products.filter((p) => !p.deleted);
          let low = 0, outs = 0, units = 0, valCost = 0, valRetail = 0;
          for (const p of activeProds) {
            const q = Number(p.stockByBranch[stockBr] || 0);
            if (q <= 0) outs++;
            else if (q <= p.min_stock) low++;
            units += q;
            valCost += q * p.cost;
            valRetail += q * p.price;
          }

          const periodExpenses = round2(state.expenses
            .filter((e) => (targetBranch === 0 || e.branch_id === targetBranch) && e.expense_date >= sinceStr.slice(0, 10) && e.expense_date <= untilStr.slice(0, 10))
            .reduce((a, b) => a + Number(b.amount), 0));
          const todayExp = round2(state.expenses
            .filter((e) => (targetBranch === 0 || e.branch_id === targetBranch) && e.expense_date === todayKey)
            .reduce((a, b) => a + Number(b.amount), 0));

          const scopedPurchases = state.purchases.filter((p) => (targetBranch === 0 || p.branch_id === targetBranch) && p.status !== 'cancelled');
          const periodPur = scopedPurchases.filter((p) => p.order_date >= sinceStr.slice(0, 10) && p.order_date <= untilStr.slice(0, 10));
          const periodPurchases = round2(periodPur.reduce((a, b) => a + Number(b.grand_total), 0));
          const purPayable = round2(scopedPurchases.reduce((a, b) => a + (Number(b.grand_total) - Number(b.paid_amount)), 0));
          const supPayable = round2(state.suppliers.filter((s) => s.is_active).reduce((a, b) => a + Number(b.opening_balance || 0), 0));
          const accountReceivable = round2(state.customers.filter((c) => c.is_active).reduce((a, b) => a + Number(b.due_balance || 0), 0));

          const topMap = {};
          for (const s of inPeriod) {
            for (const it of s.items) {
              if (!topMap[it.name]) topMap[it.name] = { n: it.name, q: 0, rev: 0 };
              topMap[it.name].q += it.qty;
              topMap[it.name].rev = round2(topMap[it.name].rev + it.total);
            }
          }
          const top = Object.values(topMap).sort((a, b) => b.q - a.q).slice(0, 6);

          const payAgg = {};
          for (const s of completed) {
            for (const py of s.pay) {
              payAgg[py.method] = round2((payAgg[py.method] || 0) + py.amount);
            }
          }
          const payMethods = Object.entries(payAgg).map(([m, v]) => ({ m, v }));
          const cashPay = payAgg.cash || 0;
          const digitalPay = round2(payMethods.filter((x) => x.m !== 'cash').reduce((a, b) => a + b.v, 0));

          const recent = [...completed].sort((a, b) => b.id - a.id).slice(0, 8).map((s) => ({
            id: s.id,
            inv: s.inv,
            date: s.sold_at,
            grand: s.grand,
            store: (state.branches.find((b) => b.id === s.branch_id) || {}).name || '71 Mart',
            cashier: (state.users.find((u) => u.id === s.cashier_id) || {}).name || 'Cashier'
          }));

          const refundsPeriod = round2(scopedSales.filter((s) => s.status === 'refunded' && s.sold_at >= sinceStr && s.sold_at <= untilStr).reduce((a, b) => a + b.grand, 0));

          return jsonRes({
            period, since: sinceStr, until: untilStr, target_branch: targetBranch,
            sales: pTotal, period_sales: pTotal, period_total: pTotal, period_count: pCount,
            purchases: periodPurchases, period_purchases: periodPurchases, period_purchases_count: periodPur.length,
            expenses: periodExpenses, period_expenses: periodExpenses,
            profit: round2(prPeriod.p - periodExpenses), period_net_profit: round2(prPeriod.p - periodExpenses),
            period_gross_profit: prPeriod.p, period_margin: pTotal > 0 ? round2((prPeriod.p / pTotal) * 100) : 0,
            account_payable: Math.max(0, round2(purPayable + supPayable)),
            account_receivable: accountReceivable,
            stock_cost: round2(valCost), stock_retail: round2(valRetail),
            stock_potential_profit: round2(valRetail - valCost), stock_units: units,
            products: activeProds.length, low, out: outs, value: round2(valCost),
            coupons_active: state.coupons.filter((c) => c.is_active).length, coupons_total: state.coupons.length,
            period_avg: pAvg, period_highest: pMax, period_cost: prPeriod.c,
            aov: pCount > 0 ? round2(pTotal / pCount) : 0,
            today: todaySum, count: todaySalesList.length,
            today_cost: prToday.c, today_profit: prToday.p,
            today_net_profit: round2(prToday.p - todayExp), today_expenses: todayExp,
            today_margin: todaySum > 0 ? round2((prToday.p / todaySum) * 100) : 0,
            today_aov: todaySalesList.length > 0 ? round2(todaySum / todaySalesList.length) : 0,
            yesterday_sales: yestSum,
            today_growth: yestSum > 0 ? round2(((todaySum - yestSum) / yestSum) * 100) : null,
            month: monthSum, customers_total: state.customers.filter((c) => c.is_active).length,
            refunds_period: refundsPeriod, series, top, pay: payMethods,
            cash_total: cashPay, digital_total: digitalPay, recent
          });
        }

        case 'shift_status': {
          const sh = state.shifts.find((s) => s.user_id === session.id && s.status === 'open');
          if (!sh) return jsonRes({ has_shift: false });
          const payMap = { cash: 0, card: 0, bkash: 0, nagad: 0, rocket: 0 };
          const shSales = state.sales.filter((s) => s.shift_id === sh.id && s.status === 'completed');
          for (const s of shSales) {
            for (const py of s.pay) {
              if (payMap[py.method] !== undefined) payMap[py.method] = round2(payMap[py.method] + py.amount);
            }
          }
          const todayKey = fmtDate(new Date());
          const cashExp = round2(state.expenses.filter((e) => e.branch_id === BR && e.created_by === session.id && e.expense_date === todayKey && e.method === 'cash').reduce((a, b) => a + Number(b.amount), 0));
          const expected = round2(sh.opening_cash + payMap.cash - cashExp);
          return jsonRes({
            has_shift: true,
            shift: { id: sh.id, register: sh.register_name, opened_at: sh.opened_at, opening_cash: sh.opening_cash, note: sh.note || '' },
            summary: {
              order_count: shSales.length,
              cash_sales: payMap.cash, card_sales: payMap.card,
              bkash_sales: payMap.bkash, nagad_sales: payMap.nagad, rocket_sales: payMap.rocket,
              mobile_sales: round2(payMap.bkash + payMap.nagad + payMap.rocket),
              cash_expenses: cashExp, expected_cash: expected,
              total_collected: round2(Object.values(payMap).reduce((a, b) => a + b, 0))
            }
          });
        }

        case 'shift_open': {
          if (state.shifts.find((s) => s.user_id === session.id && s.status === 'open')) return jsonRes({ error: 'You already have an open shift' }, 422);
          const sid = state.nextId.shift++;
          state.shifts.push({
            id: sid, branch_id: BR, register_name: 'Main Counter', user_id: session.id,
            opened_at: fmtDateTime(new Date()), closed_at: null,
            opening_cash: Math.max(0, Number(body.opening_cash || 0)), status: 'open',
            note: String(body.note || 'Standard Opening Float').trim()
          });
          addAudit(state, session, 'shift.open', 'shift', sid, { opening_cash: Number(body.opening_cash || 0) });
          saveState(state);
          return jsonRes({ ok: 1, shift_id: sid });
        }

        case 'shift_close': {
          const sh = state.shifts.find((s) => s.user_id === session.id && s.status === 'open');
          if (!sh) return jsonRes({ error: 'No active shift found to close' }, 422);
          const counted = Math.max(0, Number(body.counted_cash || 0));
          const cashSales = round2(state.sales.filter((s) => s.shift_id === sh.id && s.status === 'completed').reduce((sum, s) => sum + s.pay.filter((p) => p.method === 'cash').reduce((a, b) => a + b.amount, 0), 0));
          const cashExp = round2(state.expenses.filter((e) => e.branch_id === BR && e.created_by === session.id && e.expense_date === fmtDate(new Date()) && e.method === 'cash').reduce((a, b) => a + Number(b.amount), 0));
          const expected = round2(sh.opening_cash + cashSales - cashExp);
          const diff = round2(counted - expected);
          sh.status = 'closed';
          sh.closed_at = fmtDateTime(new Date());
          sh.expected_cash = expected;
          sh.counted_cash = counted;
          sh.difference = diff;
          sh.note = String(body.note || '');
          addAudit(state, session, 'shift.close', 'shift', sh.id, { counted, expected, diff });
          saveState(state);
          return jsonRes({
            ok: 1,
            z_report: {
              shift_id: sh.id, opened_at: sh.opened_at, closed_at: sh.closed_at,
              opening_cash: sh.opening_cash, cash_sales: cashSales, cash_expenses: cashExp,
              expected_cash: expected, counted_cash: counted, difference: diff, note: sh.note
            }
          });
        }

        case 'shift_cash_action': {
          const type = body.type === 'out' ? 'out' : 'in';
          const amt = Math.max(0, Number(body.amount || 0));
          if (amt <= 0) return jsonRes({ error: 'Enter a valid amount' }, 422);
          if (type === 'out') {
            state.expenses.unshift({
              id: state.nextId.expense++, branch_id: BR, category_id: 1, amount: amt,
              expense_date: fmtDate(new Date()), method: 'cash',
              note: 'Cash Drawer Payout: ' + (body.note || 'Cash out'),
              created_by: session.id, created_at: fmtDateTime(new Date())
            });
          }
          addAudit(state, session, 'shift.cash_' + type, 'shift', null, { amount: amt, note: body.note || '' });
          saveState(state);
          return jsonRes({ ok: 1 });
        }

        case 'products': {
          const out = state.products.filter((p) => !p.deleted).sort((a, b) => a.name.localeCompare(b.name)).map((p) => {
            const stock = Number(p.stockByBranch[BR] || 0);
            const other = Object.entries(p.stockByBranch).filter(([bid]) => Number(bid) !== BR).reduce((s, [, q]) => s + Number(q || 0), 0);
            return {
              id: p.id, name: p.name, sku: p.sku, barcode: p.barcode, cat: p.cat,
              cost: p.cost, price: p.price, vat: p.vat, min_stock: p.min_stock,
              stock, other_branches_stock: other
            };
          });
          return jsonRes(out);
        }

        case 'product_branch_stock': {
          const pid = Number(params.get('product_id') || params.get('id') || 0);
          const p = state.products.find((x) => x.id === pid && !x.deleted);
          if (!p) return jsonRes({ error: 'Product not found' }, 422);
          return jsonRes({
            product: { id: p.id, name: p.name, sku: p.sku, barcode: p.barcode, selling_price: p.price, purchase_price: p.cost, unit: p.unit || 'pc', category_name: p.cat },
            current_branch_id: BR,
            branches_stock: state.branches.filter((b) => b.is_active).map((b) => ({
              branch_id: b.id, branch_name: b.name, branch_code: b.code,
              branch_address: b.address, branch_phone: b.phone,
              quantity: Number(p.stockByBranch[b.id] || 0), unit: p.unit || 'pc'
            }))
          });
        }

        case 'product_save': {
          const n = String(body.name || '').trim();
          const sku = String(body.sku || '').trim();
          if (!n || !sku) return jsonRes({ error: 'Name and SKU are required' }, 422);
          if (body.id) {
            const p = state.products.find((x) => x.id === Number(body.id));
            if (p) {
              Object.assign(p, {
                name: n, sku, barcode: String(body.barcode || '').trim() || null,
                cat: String(body.cat || 'General').trim() || 'General',
                cost: Math.max(0, Number(body.cost || 0)),
                price: Math.max(0, Number(body.price || 0)),
                vat: Math.min(100, Math.max(0, Number(body.vat || 0))),
                min_stock: Math.max(0, Number(body.min_stock || 0))
              });
              addAudit(state, session, 'product.update', 'product', p.id, { name: n, sku, price: p.price });
            }
          } else {
            const pid = state.nextId.product++;
            const stockByBranch = {};
            for (const b of state.branches) stockByBranch[b.id] = b.id === BR ? Math.max(0, Number(body.stock || 0)) : 0;
            state.products.push({
              id: pid, name: n, sku, barcode: String(body.barcode || '').trim() || null,
              cat: String(body.cat || 'General').trim() || 'General', unit: 'pc',
              cost: Math.max(0, Number(body.cost || 0)), price: Math.max(0, Number(body.price || 0)),
              vat: Math.min(100, Math.max(0, Number(body.vat || 0))),
              min_stock: Math.max(0, Number(body.min_stock || 0)), stockByBranch, deleted: false
            });
            addAudit(state, session, 'product.create', 'product', pid, { name: n, sku, price: Number(body.price || 0) });
          }
          saveState(state);
          return jsonRes({ ok: 1 });
        }

        case 'product_delete': {
          const p = state.products.find((x) => x.id === Number(body.id));
          if (p) {
            p.deleted = true;
            addAudit(state, session, 'product.delete', 'product', p.id, { product_name: p.name, sku: p.sku, price: p.price });
            saveState(state);
          }
          return jsonRes({ ok: 1 });
        }

        case 'stock_adjust': {
          const p = state.products.find((x) => x.id === Number(body.id));
          const q = Number(body.qty || 0);
          if (!p || q <= 0) return jsonRes({ error: 'Enter a valid quantity' }, 422);
          const cur = Number(p.stockByBranch[BR] || 0);
          if (body.type === 'out' && q > cur) return jsonRes({ error: 'Insufficient stock for outward adjustment' }, 422);
          p.stockByBranch[BR] = round2(body.type === 'out' ? cur - q : cur + q);
          addAudit(state, session, 'stock.adjust', 'product', p.id, { type: body.type, qty: q, new_stock: p.stockByBranch[BR] });
          saveState(state);
          return jsonRes({ ok: 1, stock: p.stockByBranch[BR] });
        }

        case 'stock_return': {
          const p = state.products.find((x) => x.id === Number(body.product_id || body.id));
          const q = Number(body.qty || 0);
          if (!p || q <= 0) return jsonRes({ error: 'Enter a valid quantity' }, 422);
          const cur = Number(p.stockByBranch[BR] || 0);
          if (q > cur) return jsonRes({ error: 'Insufficient stock to return' }, 422);
          p.stockByBranch[BR] = round2(cur - q);
          addAudit(state, session, 'stock.return', 'product', p.id, { qty: q, remaining_stock: p.stockByBranch[BR] });
          saveState(state);
          return jsonRes({ ok: 1, remaining_stock: p.stockByBranch[BR], total: round2(q * p.cost), unit_cost: p.cost });
        }

        case 'checkout': {
          const itemsIn = body.items || [];
          if (!itemsIn.length) return jsonRes({ error: 'Cart is empty' }, 422);
          if (body.uuid) {
            const ex = state.sales.find((s) => s.client_uuid === body.uuid);
            if (ex) return jsonRes(buildReceipt(state, ex));
          }
          const lines = [];
          let sub = 0;
          for (const it of itemsIn) {
            const p = state.products.find((x) => x.id === Number(it.id) && !x.deleted);
            const qty = Number(it.qty || 0);
            if (!p || qty <= 0) return jsonRes({ error: 'Invalid item in cart' }, 422);
            const avail = Number(p.stockByBranch[BR] || 0);
            if (qty > avail) return jsonRes({ error: 'Insufficient stock: ' + p.name }, 422);
            const g = qty * p.price;
            const dt = ['percent', 'fixed'].includes(it.dt) ? it.dt : 'none';
            const dv = Math.max(0, Number(it.dv || 0));
            const dd = Math.min(g, dt === 'percent' ? g * Math.min(dv, 100) / 100 : (dt === 'fixed' ? dv : 0));
            lines.push({ p, qty, dt, dv, dd, net: g - dd });
            sub += g - dd;
          }
          const cdt = ['percent', 'fixed'].includes(body.cd?.type) ? body.cd.type : 'none';
          const cdv = Math.max(0, Number(body.cd?.val || 0));
          let disc = Math.min(sub, cdt === 'percent' ? sub * Math.min(cdv, 100) / 100 : (cdt === 'fixed' ? cdv : 0));

          const couponCode = String(body.coupon || '').trim().toUpperCase();
          if (couponCode) {
            const cp = state.coupons.find((x) => x.code.toUpperCase() === couponCode && x.is_active);
            if (cp && sub >= cp.min_order) {
              const cdAmt = cp.type === 'percent' ? (sub * Math.min(cp.val, 100) / 100) : cp.val;
              disc += Math.min(cdAmt, Math.max(0, sub - disc));
              cp.used_count = (cp.used_count || 0) + 1;
            }
          }

          const cid = body.customer_id ? Number(body.customer_id) : null;
          const cust = cid ? state.customers.find((x) => x.id === cid) : null;
          const set = state.settingsByBranch[BR] || state.settingsByBranch[1];
          const ptVal = Number(set.loyalty_value || 1) || 1;
          let ptsRedeemed = 0;
          const reqPts = Number(body.points_to_deduct || body.points_redeemed || 0);
          if (cust && reqPts > 0) {
            ptsRedeemed = Math.min(cust.loyalty_points, reqPts);
            let tk = round2(ptsRedeemed * ptVal);
            if (tk > sub - disc) {
              tk = Math.max(0, sub - disc);
              ptsRedeemed = Math.ceil(tk / ptVal);
            }
            disc += tk;
          }

          let vat = 0;
          const saleItems = lines.map((l) => {
            const tot = round2(l.net - (sub > 0 ? disc * l.net / sub : 0));
            const v = round2(tot * l.p.vat / (100 + l.p.vat));
            vat += v;
            return {
              product_id: l.p.id, name: l.p.name, qty: l.qty, price: l.p.price, cost: l.p.cost,
              discount: round2(l.dd), vat_rate: l.p.vat, vat_amount: v, total: tot,
              profit: round2(tot - l.p.cost * l.qty)
            };
          });

          const grand = round2(sub - disc);
          const pi = body.pay || {};
          const pm = {
            cash: Math.max(0, Number(pi.cash || 0)),
            card: Math.max(0, Number(pi.card || 0)),
            bkash: Math.max(0, Number(pi.bkash || 0)),
            nagad: Math.max(0, Number(pi.nagad || 0)),
            rocket: Math.max(0, Number(pi.rocket || 0)),
            due: Math.max(0, Number(pi.due || 0))
          };
          const paid = round2(Object.values(pm).reduce((a, b) => a + b, 0));
          if (paid + 0.001 < grand) return jsonRes({ error: 'Payment is less than the total' }, 422);
          const chg = round2(paid - grand);
          if (chg > pm.cash + 0.001) return jsonRes({ error: 'Change can only be given from cash' }, 422);

          if (pm.due > 0) {
            if (!cust) return jsonRes({ error: 'Select a customer for Store Credit / Due' }, 422);
            if (cust.due_balance + pm.due > cust.credit_limit + 0.01) {
              return jsonRes({ error: `Customer credit limit of ৳${cust.credit_limit} exceeded` }, 422);
            }
            cust.due_balance = round2(cust.due_balance + pm.due);
          }

          for (const l of lines) {
            l.p.stockByBranch[BR] = round2((l.p.stockByBranch[BR] || 0) - l.qty);
          }

          const ptsEarned = cust ? Math.floor(grand / (Number(set.loyalty_rate || 50) || 50)) : 0;
          if (cust) cust.loyalty_points = Math.max(0, cust.loyalty_points - ptsRedeemed + ptsEarned);

          const openShift = state.shifts.find((s) => s.user_id === session.id && s.status === 'open');
          const sid = state.nextId.sale++;
          const inv = (set.invoice_prefix || '71M') + '-' + pad(sid, 6);
          const payList = [];
          const details = body.pay_details || {};
          for (const [m, amt] of Object.entries(pm)) {
            if (m === 'cash') {
              const netCash = round2(amt - chg);
              if (netCash > 0) payList.push({ method: 'cash', amount: netCash, reference: 'Cash Tendered' });
            } else if (amt > 0) {
              let ref = m + ' payment';
              if (m === 'due') ref = 'Store Credit / Bakir Khata';
              else if (m === 'card' && details.card_last4) ref = 'Card *' + details.card_last4;
              else if (['bkash', 'nagad', 'rocket'].includes(m)) {
                const parts = [];
                if (details.mfs_sender) parts.push('From: ' + details.mfs_sender);
                if (details[m + '_trx']) parts.push('TrxID: ' + details[m + '_trx']);
                if (parts.length) ref = parts.join(' | ');
              }
              payList.push({ method: m, amount: round2(amt), reference: ref });
            }
          }

          const saleObj = {
            id: sid, branch_id: BR, cashier_id: session.id, customer_id: cid,
            shift_id: openShift ? openShift.id : null, inv, client_uuid: body.uuid || null,
            status: 'completed', subtotal: round2(sub), cdv: round2(disc), vat: round2(vat),
            grand, paid, change: chg, points_earned: ptsEarned, points_redeemed: ptsRedeemed,
            note: String(body.note || '').trim(), sold_at: fmtDateTime(new Date()),
            items: saleItems, pay: payList
          };
          state.sales.push(saleObj);
          addAudit(state, session, 'sale.create', 'sale', sid, { invoice_no: inv, grand_total: grand, cashier: session.name });
          saveState(state);
          return jsonRes(buildReceipt(state, saleObj));
        }

        case 'sales': {
          const targetBranch = isSuperAdmin ? Number(params.get('branch_id') ?? (session.active_branch_id || 0)) : BR;
          const list = [...state.sales]
            .filter((s) => targetBranch === 0 || s.branch_id === targetBranch)
            .sort((a, b) => b.id - a.id)
            .map((s) => {
              const items = s.items.reduce((a, b) => a + b.qty, 0);
              const cost = round2(s.items.reduce((a, b) => a + b.cost * b.qty, 0));
              const profit = round2(s.items.reduce((a, b) => a + b.profit, 0));
              return {
                id: s.id, inv: s.inv, date: s.sold_at, status: s.status, grand: s.grand,
                cashier: (state.users.find((u) => u.id === s.cashier_id) || {}).name || 'Cashier',
                store: (state.branches.find((b) => b.id === s.branch_id) || {}).name || '71 Mart',
                customer: s.customer_id ? (state.customers.find((c) => c.id === s.customer_id) || {}).name || null : null,
                items, cost, profit, margin: s.grand > 0 ? round2((profit / s.grand) * 100) : 0
              };
            });
          return jsonRes(list);
        }

        case 'sale_get':
        case 'sale_reprint': {
          const raw = String(params.get('id') || '').replace(/^#/, '');
          const s = state.sales.find((x) => String(x.id) === raw || x.inv === raw || x.inv.endsWith(raw));
          if (!s) return jsonRes({ error: 'Sale not found' }, 422);
          if (a === 'sale_reprint') {
            addAudit(state, session, 'sale.reprint', 'sale', s.id, { invoice_no: s.inv, grand_total: s.grand, reprinted_by: session.name });
            saveState(state);
          }
          return jsonRes(buildReceipt(state, s));
        }

        case 'refund': {
          const s = state.sales.find((x) => x.id === Number(body.id));
          if (!s || s.status !== 'completed') return jsonRes({ error: 'This sale cannot be refunded' }, 422);
          s.status = 'refunded';
          for (const it of s.items) {
            const pr = state.products.find((x) => x.id === it.product_id);
            if (pr) pr.stockByBranch[s.branch_id] = round2((pr.stockByBranch[s.branch_id] || 0) + it.qty);
          }
          if (s.customer_id) {
            const c = state.customers.find((x) => x.id === s.customer_id);
            if (c) c.loyalty_points = Math.max(0, c.loyalty_points - (s.points_earned || 0) + (s.points_redeemed || 0));
          }
          const refNo = 'R' + Date.now();
          addAudit(state, session, 'sale.refund', 'sale', s.id, { refund_total: s.grand, reason: body.reason || 'Customer Return' });
          saveState(state);
          return jsonRes({ ok: 1, refund_total: s.grand, reference_no: refNo });
        }

        case 'customers': {
          const out = state.customers.filter((c) => c.is_active).sort((a, b) => a.name.localeCompare(b.name)).map((c) => {
            const cs = state.sales.filter((s) => s.customer_id === c.id && s.status === 'completed');
            return { ...c, order_count: cs.length, total_spent: round2(cs.reduce((a, b) => a + b.grand, 0)) };
          });
          return jsonRes(out);
        }

        case 'customer_by_phone': {
          const ph = String(params.get('phone') || '').trim();
          if (!ph) return jsonRes(null);
          const clean = ph.replace(/\D/g, '');
          const c = state.customers.find((x) => x.is_active && (x.phone === ph || (clean.length >= 3 && x.phone.includes(clean))));
          if (!c) return jsonRes(null);
          const cs = state.sales.filter((s) => s.customer_id === c.id && s.status === 'completed');
          return jsonRes({ ...c, order_count: cs.length, total_spent: round2(cs.reduce((a, b) => a + b.grand, 0)) });
        }

        case 'customer_save': {
          const n = String(body.name || '').trim();
          const ph = String(body.phone || '').trim();
          if (!n || !ph) return jsonRes({ error: 'Customer Name and Phone number are required' }, 422);
          if (body.id) {
            const c = state.customers.find((x) => x.id === Number(body.id));
            if (c) Object.assign(c, { name: n, phone: ph, email: body.email || null, address: body.address || null, credit_limit: Math.max(0, Number(body.credit_limit || 0)) });
            addAudit(state, session, 'customer.update', 'customer', Number(body.id), { name: n, phone: ph });
            saveState(state);
            return jsonRes({ ok: 1, id: Number(body.id) });
          } else {
            const cid = state.nextId.customer++;
            state.customers.push({ id: cid, name: n, phone: ph, email: body.email || null, address: body.address || null, loyalty_points: 0, credit_limit: Math.max(0, Number(body.credit_limit || 0)), due_balance: 0, is_active: 1 });
            addAudit(state, session, 'customer.create', 'customer', cid, { name: n, phone: ph });
            saveState(state);
            return jsonRes({ ok: 1, id: cid });
          }
        }

        case 'customer_points_adjust': {
          const c = state.customers.find((x) => x.id === Number(body.id));
          if (!c) return jsonRes({ error: 'Customer not found' }, 422);
          c.loyalty_points = Math.max(0, c.loyalty_points + Number(body.points || 0));
          addAudit(state, session, 'customer.points_adjust', 'customer', c.id, { change: Number(body.points || 0), new_total: c.loyalty_points });
          saveState(state);
          return jsonRes({ ok: 1, loyalty_points: c.loyalty_points });
        }

        case 'customer_due_pay': {
          const c = state.customers.find((x) => x.id === Number(body.id));
          const amt = Math.max(0, Number(body.amount || 0));
          if (!c || amt <= 0) return jsonRes({ error: 'Invalid payment amount' }, 422);
          const prev = c.due_balance;
          c.due_balance = Math.max(0, round2(prev - amt));
          addAudit(state, session, 'customer.due_payment', 'customer', c.id, { amount: amt, method: body.method || 'cash', prev_due: prev, new_due: c.due_balance });
          saveState(state);
          return jsonRes({
            ok: 1,
            receipt: {
              customer_name: c.name, customer_phone: c.phone, amount_paid: amt,
              method: body.method || 'cash', previous_due: prev, current_due: c.due_balance,
              date: fmtDateTime(new Date()), cashier: session.name
            }
          });
        }

        case 'customer_history': {
          const c = state.customers.find((x) => x.id === Number(params.get('id')));
          if (!c) return jsonRes({ error: 'Customer not found' }, 422);
          const cs = state.sales.filter((s) => s.customer_id === c.id).sort((a, b) => b.id - a.id).map((s) => ({
            id: s.id, inv: s.inv, date: s.sold_at, grand: s.grand,
            points_earned: s.points_earned, points_redeemed: s.points_redeemed, status: s.status,
            cashier: (state.users.find((u) => u.id === s.cashier_id) || {}).name || 'Cashier',
            store: (state.branches.find((b) => b.id === s.branch_id) || {}).name || '71 Mart'
          }));
          return jsonRes({ customer: c, sales: cs });
        }

        case 'expense_categories':
          return jsonRes(state.expenseCategories);

        case 'expenses': {
          const out = state.expenses.filter((e) => e.branch_id === BR).sort((a, b) => b.id - a.id).map((e) => ({
            ...e,
            category_name: (state.expenseCategories.find((c) => c.id === e.category_id) || {}).name || 'Other',
            user_name: (state.users.find((u) => u.id === e.created_by) || {}).name || 'Staff'
          }));
          return jsonRes(out);
        }

        case 'expense_save': {
          const amt = Math.max(0, Number(body.amount || 0));
          const catId = Number(body.category_id || 0);
          if (catId <= 0 || amt <= 0) return jsonRes({ error: 'Select category and valid amount' }, 422);
          const eid = state.nextId.expense++;
          state.expenses.unshift({
            id: eid, branch_id: BR, category_id: catId, amount: amt,
            expense_date: fmtDate(new Date()), method: body.method || 'cash',
            note: body.note || null, created_by: session.id, created_at: fmtDateTime(new Date())
          });
          addAudit(state, session, 'expense.create', 'expense', eid, { amount: amt, method: body.method || 'cash' });
          saveState(state);
          return jsonRes({ ok: 1, id: eid });
        }

        case 'branches': {
          const list = state.branches.filter((b) => b.is_active && (isSuperAdmin || b.id === BR)).map((b) => ({
            ...b,
            user_count: state.users.filter((u) => u.branch_id === b.id).length,
            sale_count: state.sales.filter((s) => s.branch_id === b.id).length
          }));
          return jsonRes(list);
        }

        case 'branch_switch': {
          if (!isSuperAdmin) return jsonRes({ error: 'Only Super Admin can switch stores' }, 422);
          const newBid = Number(body.branch_id || 0);
          if (newBid === 0) {
            session.active_branch_id = 0;
            session.active_branch_name = 'All Stores';
          } else {
            const b = state.branches.find((x) => x.id === newBid);
            if (!b) return jsonRes({ error: 'Store not found' }, 422);
            session.active_branch_id = b.id;
            session.active_branch_name = b.name;
          }
          saveSession(session);
          return jsonRes({ ok: 1, user: session });
        }

        case 'branch_save': {
          if (!isSuperAdmin) return jsonRes({ error: 'Only Super Admin can manage stores' }, 422);
          const n = String(body.name || '').trim();
          const code = String(body.code || '').trim().toUpperCase();
          if (!n || !code) return jsonRes({ error: 'Store Name and Code are required' }, 422);
          if (body.id) {
            const b = state.branches.find((x) => x.id === Number(body.id));
            if (b) Object.assign(b, { name: n, code, address: body.address || null, phone: body.phone || null, bin_number: body.bin_number || null });
            saveState(state);
            return jsonRes({ ok: 1, id: Number(body.id) });
          } else {
            const bid = state.nextId.branch++;
            state.branches.push({ id: bid, name: n, code, address: body.address || null, phone: body.phone || null, bin_number: body.bin_number || null, is_active: 1 });
            for (const p of state.products) p.stockByBranch[bid] = 0;
            state.settingsByBranch[bid] = { ...state.settingsByBranch[1], store_name: n, invoice_prefix: code };
            addAudit(state, session, 'branch.create', 'branch', bid, { name: n, code });
            saveState(state);
            return jsonRes({ ok: 1, id: bid });
          }
        }

        case 'branch_delete': {
          if (!isSuperAdmin) return jsonRes({ error: 'Only Super Admin can delete stores' }, 422);
          const active = state.branches.filter((b) => b.is_active);
          if (active.length <= 1) return jsonRes({ error: 'Cannot delete the only remaining store' }, 422);
          const b = state.branches.find((x) => x.id === Number(body.id));
          if (b) b.is_active = 0;
          saveState(state);
          return jsonRes({ ok: 1, message: 'Store archived in demo.', active_branch_id: 1 });
        }

        case 'roles':
          return jsonRes(state.roles);

        case 'users': {
          if (!isAdmin) return jsonRes({ error: 'Access denied' }, 403);
          const out = state.users.filter((u) => isSuperAdmin || u.branch_id === BR).map((u) => ({
            id: u.id, name: u.name, email: u.email, phone: u.phone, is_active: u.is_active,
            branch_id: u.branch_id, role_id: u.role_id,
            role: (state.roles.find((r) => r.id === u.role_id) || {}).name || 'Cashier',
            branch_name: (state.branches.find((b) => b.id === u.branch_id) || {}).name || '71 Mart',
            last_login_at: u.last_login_at
          }));
          return jsonRes(out);
        }

        case 'user_save': {
          if (!isAdmin) return jsonRes({ error: 'Access denied' }, 403);
          const n = String(body.name || '').trim();
          const em = String(body.email || '').trim().toLowerCase();
          if (!n || !em) return jsonRes({ error: 'Name and Email are required' }, 422);
          if (body.id) {
            const u = state.users.find((x) => x.id === Number(body.id));
            if (u) {
              Object.assign(u, { name: n, email: em, phone: body.phone || null, role_id: Number(body.role_id || 4), branch_id: Number(body.branch_id || BR) });
              if (body.password) u.password_plain = body.password;
            }
            saveState(state);
            return jsonRes({ ok: 1, id: Number(body.id) });
          } else {
            const uid = state.nextId.user++;
            state.users.push({ id: uid, name: n, email: em, password_plain: body.password || 'demo123', phone: body.phone || null, role_id: Number(body.role_id || 4), branch_id: Number(body.branch_id || BR), is_active: 1, last_login_at: null });
            addAudit(state, session, 'user.create', 'user', uid, { name: n, email: em });
            saveState(state);
            return jsonRes({ ok: 1, id: uid });
          }
        }

        case 'user_toggle': {
          const u = state.users.find((x) => x.id === Number(body.id));
          if (!u || u.id === session.id) return jsonRes({ error: 'Cannot deactivate your own account' }, 422);
          u.is_active = u.is_active ? 0 : 1;
          saveState(state);
          return jsonRes({ ok: 1, is_active: u.is_active });
        }

        case 'suppliers': {
          return jsonRes(state.suppliers.map((s) => {
            const ps = state.purchases.filter((p) => p.supplier_id === s.id);
            return { ...s, purchase_count: ps.length, total_purchased: round2(ps.reduce((a, b) => a + b.grand_total, 0)) };
          }));
        }

        case 'supplier_save': {
          const n = String(body.name || '').trim();
          if (!n) return jsonRes({ error: 'Supplier company name is required' }, 422);
          if (body.id) {
            const s = state.suppliers.find((x) => x.id === Number(body.id));
            if (s) Object.assign(s, { name: n, contact_person: body.contact_person || null, phone: body.phone || null, email: body.email || null, address: body.address || null });
            saveState(state);
            return jsonRes({ ok: 1, id: Number(body.id) });
          } else {
            const id = state.nextId.supplier++;
            state.suppliers.push({ id, name: n, contact_person: body.contact_person || null, phone: body.phone || null, email: body.email || null, address: body.address || null, opening_balance: 0, is_active: 1 });
            saveState(state);
            return jsonRes({ ok: 1, id });
          }
        }

        case 'purchases': {
          return jsonRes(state.purchases.filter((p) => p.branch_id === BR).sort((a, b) => b.id - a.id).map((p) => {
            const sup = state.suppliers.find((s) => s.id === p.supplier_id) || {};
            const usr = state.users.find((u) => u.id === p.created_by) || {};
            return {
              ...p, supplier_name: sup.name || 'Supplier', supplier_phone: sup.phone || '',
              created_by_name: usr.name || 'Admin',
              item_count: p.items.length, total_qty: p.items.reduce((a, b) => a + b.qty, 0)
            };
          }));
        }

        case 'purchase_save': {
          const items = body.items || [];
          if (!body.supplier_id || !items.length) return jsonRes({ error: 'Select supplier and add items' }, 422);
          const subtotal = round2(items.reduce((s, i) => s + Number(i.qty || 0) * Number(i.cost || 0), 0));
          const pid = state.nextId.purchase++;
          const refNo = body.reference_no || ('PO-' + Date.now());
          for (const it of items) {
            const pr = state.products.find((x) => x.id === Number(it.product_id));
            if (pr) {
              pr.cost = Number(it.cost || pr.cost);
              pr.stockByBranch[BR] = round2((pr.stockByBranch[BR] || 0) + Number(it.qty || 0));
            }
          }
          state.purchases.unshift({
            id: pid, branch_id: BR, supplier_id: Number(body.supplier_id), reference_no: refNo,
            supplier_invoice_no: body.supplier_invoice_no || null, status: 'received',
            order_date: fmtDate(new Date()), received_date: fmtDate(new Date()),
            subtotal, grand_total: subtotal, paid_amount: Number(body.paid_amount ?? subtotal),
            created_by: session.id, created_at: fmtDateTime(new Date()),
            items: items.map((i) => ({ product_id: Number(i.product_id), qty: Number(i.qty), cost: Number(i.cost) }))
          });
          addAudit(state, session, 'purchase.create', 'purchase', pid, { supplier_id: Number(body.supplier_id), grand_total: subtotal });
          saveState(state);
          return jsonRes({ ok: 1, id: pid, reference_no: refNo });
        }

        case 'coupons':
          return jsonRes([...state.coupons].sort((a, b) => b.id - a.id));

        case 'coupon_save': {
          const code = String(body.code || '').trim().toUpperCase();
          const val = Math.max(0, Number(body.val || 0));
          if (!code || val <= 0) return jsonRes({ error: 'Valid code and discount value required' }, 422);
          if (body.id) {
            const cp = state.coupons.find((x) => x.id === Number(body.id));
            if (cp) Object.assign(cp, { code, label: body.label || (code + ' Discount'), type: body.type || 'fixed', val, min_order: Number(body.min_order || 0), usage_limit: Number(body.usage_limit || 0), expires_at: body.expires_at || null, is_active: body.is_active !== undefined ? (body.is_active ? 1 : 0) : 1 });
            saveState(state);
            return jsonRes({ ok: 1, id: Number(body.id), code });
          } else {
            const id = state.nextId.coupon++;
            state.coupons.unshift({ id, code, label: body.label || (code + ' Discount'), type: body.type || 'fixed', val, min_order: Number(body.min_order || 0), max_discount: null, usage_limit: Number(body.usage_limit || 0), used_count: 0, expires_at: body.expires_at || null, is_active: 1, created_at: fmtDateTime(new Date()) });
            saveState(state);
            return jsonRes({ ok: 1, id, code });
          }
        }

        case 'coupon_delete': {
          state.coupons = state.coupons.filter((c) => c.id !== Number(body.id));
          saveState(state);
          return jsonRes({ ok: 1 });
        }

        case 'coupon_check': {
          const code = String(params.get('code') || '').trim().toUpperCase();
          const cp = state.coupons.find((c) => c.code.toUpperCase() === code);
          if (!cp) return jsonRes({ error: `Coupon code '${code}' is invalid` }, 422);
          if (!cp.is_active) return jsonRes({ error: `Coupon '${code}' is disabled` }, 422);
          return jsonRes({ ok: 1, code: cp.code, coupon: { id: cp.id, code: cp.code, type: cp.type, val: cp.val, min_order: cp.min_order, label: cp.label } });
        }

        case 'reward_points_data': {
          const set = state.settingsByBranch[BR] || state.settingsByBranch[1];
          const ptVal = Number(set.loyalty_value || 1) || 1;
          const rate = Number(set.loyalty_rate || 50) || 50;
          const custs = state.customers.map((c) => {
            const cs = state.sales.filter((s) => s.customer_id === c.id);
            return { ...c, order_count: cs.length, total_spent: round2(cs.reduce((a, b) => a + b.grand, 0)) };
          }).sort((a, b) => b.loyalty_points - a.loyalty_points);
          const rewardCoupons = state.coupons.filter((c) => c.code.startsWith('RWD-'));
          const totalPts = custs.reduce((a, b) => a + b.loyalty_points, 0);
          return jsonRes({
            customers: custs,
            reward_coupons: rewardCoupons,
            stats: {
              total_loyalty_customers: custs.filter((c) => c.loyalty_points > 0).length,
              total_points: totalPts,
              total_points_value: round2(totalPts * ptVal),
              total_reward_coupons: rewardCoupons.length,
              total_reward_discount: round2(rewardCoupons.reduce((a, b) => a + b.val, 0))
            },
            loyalty_value: ptVal,
            loyalty_rate: rate
          });
        }

        case 'reward_points_convert': {
          const cust = state.customers.find((c) => c.id === Number(body.customer_id));
          const pts = Number(body.points || 0);
          if (!cust || pts <= 0 || cust.loyalty_points < pts) return jsonRes({ error: 'Insufficient reward points' }, 422);
          const set = state.settingsByBranch[BR] || state.settingsByBranch[1];
          const ptVal = Number(set.loyalty_value || 1) || 1;
          const tk = round2(pts * ptVal);
          const code = 'RWD-' + String(cust.phone).slice(-4) + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
          const exp = fmtDate(daysAgoDate(-Number(body.expiry_days || 30)));
          const id = state.nextId.coupon++;
          state.coupons.unshift({ id, code, label: `Reward Voucher: ${cust.name} (${pts} pts)`, type: 'fixed', val: tk, min_order: Number(body.min_order || 0), max_discount: null, usage_limit: 1, used_count: 0, expires_at: exp, is_active: 1, created_at: fmtDateTime(new Date()) });
          cust.loyalty_points -= pts;
          addAudit(state, session, 'customer.points_to_coupon', 'coupon', id, { customer_name: cust.name, coupon_code: code, discount_tk: tk });
          saveState(state);
          return jsonRes({ ok: 1, coupon_id: id, coupon_code: code, discount_tk: tk, points_converted: pts, remaining_points: cust.loyalty_points, customer_name: cust.name, customer_phone: cust.phone, expires_at: exp, min_order: Number(body.min_order || 0) });
        }

        case 'reports': {
          const type = params.get('type') || 'profit';
          const from = params.get('from') || fmtDate(daysAgoDate(30));
          const to = params.get('to') || fmtDate(new Date());
          const targetBr = isSuperAdmin ? Number(params.get('branch_id') ?? (session.active_branch_id || 0)) : BR;
          const scoped = state.sales.filter((s) => s.status === 'completed' && (targetBr === 0 || s.branch_id === targetBr) && s.sold_at.slice(0, 10) >= from && s.sold_at.slice(0, 10) <= to);

          if (type === 'profit') {
            const byDay = {};
            for (const s of scoped) {
              const d = s.sold_at.slice(0, 10);
              if (!byDay[d]) byDay[d] = { d, revenue: 0, cost: 0, profit: 0, orders: 0 };
              const c = s.items.reduce((a, b) => a + b.cost * b.qty, 0);
              byDay[d].revenue = round2(byDay[d].revenue + s.grand);
              byDay[d].cost = round2(byDay[d].cost + c);
              byDay[d].profit = round2(byDay[d].revenue - byDay[d].cost);
              byDay[d].orders += 1;
            }
            const rows = Object.values(byDay).sort((a, b) => a.d.localeCompare(b.d));
            const totR = round2(rows.reduce((a, b) => a + b.revenue, 0));
            const totC = round2(rows.reduce((a, b) => a + b.cost, 0));
            const totP = round2(rows.reduce((a, b) => a + b.profit, 0));
            const exp = round2(state.expenses.filter((e) => (targetBr === 0 || e.branch_id === targetBr) && e.expense_date >= from && e.expense_date <= to).reduce((a, b) => a + Number(b.amount), 0));
            return jsonRes({
              rows,
              totals: {
                revenue: totR, cost: totC, gross_profit: totP, expenses: exp,
                net_profit: round2(totP - exp), orders: rows.reduce((a, b) => a + b.orders, 0),
                margin: totR > 0 ? round2((totP / totR) * 100) : 0
              }
            });
          } else if (type === 'cashier') {
            return jsonRes(state.users.filter((u) => u.is_active).map((u) => {
              const us = scoped.filter((s) => s.cashier_id === u.id);
              const rev = round2(us.reduce((a, b) => a + b.grand, 0));
              return {
                id: u.id, name: u.name, role: (state.roles.find((r) => r.id === u.role_id) || {}).name || 'Staff',
                sales_count: us.length, total_revenue: rev, avg_sale: us.length ? round2(rev / us.length) : 0,
                last_sale: us.length ? us[us.length - 1].sold_at : null
              };
            }).sort((a, b) => b.total_revenue - a.total_revenue));
          } else if (type === 'inventory') {
            const bId = targetBr || BR;
            return jsonRes(state.products.filter((p) => !p.deleted).map((p) => {
              const st = Number(p.stockByBranch[bId] || 0);
              return {
                id: p.id, name: p.name, sku: p.sku, cat: p.cat, cost: p.cost, price: p.price,
                stock: st, stock_value: round2(st * p.cost), retail_value: round2(st * p.price),
                min_stock: p.min_stock, status: st <= 0 ? 'out' : (st <= p.min_stock ? 'low' : 'ok')
              };
            }));
          } else if (type === 'category') {
            const cmap = {};
            for (const s of scoped) {
              for (const it of s.items) {
                const pr = state.products.find((p) => p.id === it.product_id);
                const cat = pr ? pr.cat : 'General';
                if (!cmap[cat]) cmap[cat] = { category: cat, prods: new Set(), qty_sold: 0, revenue: 0 };
                cmap[cat].prods.add(it.product_id);
                cmap[cat].qty_sold += it.qty;
                cmap[cat].revenue = round2(cmap[cat].revenue + it.total);
              }
            }
            return jsonRes(Object.values(cmap).map((x) => ({ category: x.category, products: x.prods.size, qty_sold: x.qty_sold, revenue: x.revenue })).sort((a, b) => b.revenue - a.revenue));
          }
          return jsonRes([]);
        }

        case 'audit_logs': {
          const logs = state.auditLogs.map((l) => {
            const u = state.users.find((x) => x.id === l.user_id) || {};
            const r = state.roles.find((x) => x.id === u.role_id) || {};
            const b = state.branches.find((x) => x.id === l.branch_id) || {};
            return { ...l, user_name: u.name || 'System', user_email: u.email || '', user_role: r.name || '', branch_name: b.name || '71 Mart', branch_code: b.code || 'MAIN' };
          });
          const todayKey = fmtDate(new Date());
          return jsonRes({
            logs,
            stats: {
              total: logs.length,
              today: logs.filter((l) => l.created_at.startsWith(todayKey)).length,
              active_users: new Set(logs.map((l) => l.user_id).filter(Boolean)).size,
              sensitive: logs.filter((l) => ['sale.refund', 'product.delete', 'branch.delete', 'coupon.delete'].includes(l.action)).length
            },
            period: params.get('period') || 'all'
          });
        }

        case 'password_change':
          return jsonRes({ ok: 1 });

        case 'settings_get':
          return jsonRes(state.settingsByBranch[BR] || state.settingsByBranch[1]);

        case 'settings_save': {
          state.settingsByBranch[BR] = { ...(state.settingsByBranch[BR] || state.settingsByBranch[1]), ...body };
          if (body.store_name) {
            const b = state.branches.find((x) => x.id === BR);
            if (b) b.name = body.store_name;
            session.active_branch_name = body.store_name;
            saveSession(session);
          }
          addAudit(state, session, 'settings.update', 'settings', BR, body);
          saveState(state);
          return jsonRes({ ok: 1, message: 'Settings updated successfully' });
        }

        default:
          return jsonRes({ error: 'Unknown demo action: ' + a }, 404);
      }
    } catch (err) {
      return jsonRes({ error: err.message || 'Demo error' }, 500);
    }
  }

  // Intercept fetch calls to api.php
  const origFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    const urlStr = typeof input === 'string' ? input : (input && input.url ? input.url : '');
    if (urlStr.includes('api.php')) {
      return Promise.resolve(handleApi(urlStr, init));
    }
    return origFetch(input, init);
  };

  // Intercept download links for CSV / Backup in Live Demo
  document.addEventListener('click', function (e) {
    const a = e.target.closest && e.target.closest('a[href^="api.php"]');
    if (!a) return;
    e.preventDefault();
    const state = loadState();
    const href = a.getAttribute('href') || '';
    let content = '', filename = 'cartivon_demo_export.csv', mime = 'text/csv;charset=utf-8';
    if (href.includes('backup_download')) {
      content = JSON.stringify(state, null, 2);
      filename = `cartivon_demo_backup_${fmtDate(new Date())}.json`;
      mime = 'application/json';
    } else if (href.includes('export_products_csv')) {
      const rows = [['ID', 'SKU', 'Barcode', 'Name', 'Category', 'Cost', 'Price', 'VAT%', 'Stock']];
      state.products.filter((p) => !p.deleted).forEach((p) => rows.push([p.id, p.sku, p.barcode || '', p.name, p.cat, p.cost, p.price, p.vat, p.stockByBranch[1] || 0]));
      content = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
      filename = `cartivon_products_${fmtDate(new Date())}.csv`;
    } else if (href.includes('export_sales_csv')) {
      const rows = [['Invoice', 'Status', 'Subtotal', 'Discount', 'VAT', 'Grand Total', 'Date']];
      state.sales.forEach((s) => rows.push([s.inv, s.status, s.subtotal, s.cdv, s.vat, s.grand, s.sold_at]));
      content = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
      filename = `cartivon_sales_${fmtDate(new Date())}.csv`;
    } else if (href.includes('export_customers_csv')) {
      const rows = [['Name', 'Phone', 'Email', 'Loyalty Points', 'Due Balance', 'Credit Limit']];
      state.customers.forEach((c) => rows.push([c.name, c.phone, c.email || '', c.loyalty_points, c.due_balance, c.credit_limit]));
      content = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
      filename = `cartivon_customers_${fmtDate(new Date())}.csv`;
    }
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const tmp = document.createElement('a');
    tmp.href = url;
    tmp.download = filename;
    document.body.appendChild(tmp);
    tmp.click();
    tmp.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  // Inject sleek Demo Quick-Login helper on the login screen
  window.addEventListener('DOMContentLoaded', function () {
    const btn = document.getElementById('btn_login');
    if (btn && btn.parentElement && !document.getElementById('cartivon_demo_box')) {
      const box = document.createElement('div');
      box.id = 'cartivon_demo_box';
      box.style.cssText = 'margin-top:16px;padding:12px;border-radius:12px;background:var(--bg);border:1px dashed var(--bd);font-size:12px';
      box.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
          <span style="font-weight:700;color:var(--pr)">✨ Interactive Live Demo</span>
          <a href="https://github.com/riyad-tech/Cartivon" target="_blank" rel="noopener" style="font-size:11px;color:var(--mu);text-decoration:none">GitHub Repo ↗</a>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          <button type="button" class="b" style="font-size:12px;padding:7px 8px" onclick="quickLogin('admin@71mart.com','admin123')">Admin Demo</button>
          <button type="button" class="b" style="font-size:12px;padding:7px 8px" onclick="quickLogin('cashier@71mart.com','cashier123')">Cashier Demo</button>
        </div>
        <div style="margin-top:8px;display:flex;justify-content:space-between;align-items:center;color:var(--mu);font-size:11px">
          <span>Data saved in browser · Coupons: <b>SAVE50</b>, <b>SUPER10</b></span>
          <button type="button" onclick="resetCartivonDemo()" style="background:none;border:none;color:var(--pr);font-size:11px;cursor:pointer;font-weight:600;padding:0">Reset</button>
        </div>
      `;
      btn.parentElement.appendChild(box);
    }
  });
})();
