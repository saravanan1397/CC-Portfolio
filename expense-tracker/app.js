(() => {
  "use strict";

  const STORAGE_KEY = "monthly-spend-tracker:v1";
  const DEFAULT_CATEGORIES = ["Food", "Transport", "Shopping", "Quick commerce", "Dine In", "Online food", "E-Commerce", "Other"];
  const COLORS = ["#35e0b3", "#55bdff", "#b396ff", "#f4c968", "#ff85a1", "#9aabc0", "#7bd389", "#ff9f5a", "#74c5c2", "#df8ddb"];
  const $ = (id) => document.getElementById(id);
  const els = {
    monthPicker: $("monthPicker"), entryMonth: $("entryMonth"), categorySelect: $("categorySelect"), paymentMethod: $("paymentMethod"), amountInput: $("amountInput"),
    spendForm: $("spendForm"), editingId: $("editingId"), formTitle: $("formTitle"), saveLabel: $("saveLabel"), cancelEdit: $("cancelEdit"), formMessage: $("formMessage"),
    thisMonthTotal: $("thisMonthTotal"), previousMonthTotal: $("previousMonthTotal"), monthChange: $("monthChange"), changePercent: $("changePercent"), changeCard: $("changeCard"), changeIcon: $("changeIcon"), categoriesUsed: $("categoriesUsed"),
    categoryChart: $("categoryChart"), emptyMonth: $("emptyMonth"), entriesList: $("entriesList"), entriesSubtitle: $("entriesSubtitle"), entriesTotal: $("entriesTotal"), categorySubtitle: $("categorySubtitle"), trendChart: $("trendChart"), trendComparison: $("trendComparison"),
    categoryDialog: $("categoryDialog"), categoryForm: $("categoryForm"), newCategory: $("newCategory"), categoryList: $("categoryList"), toast: $("toast"), restoreFile: $("restoreFile")
  };
  const currentMonth = () => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  };
  const safeParse = (value) => {
    try { return JSON.parse(value); } catch { return null; }
  };
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  const money = (cents) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 2, maximumFractionDigits: 2 }).format((Number(cents) || 0) / 100);
  const amountToCents = (raw) => {
    const normalized = String(raw).trim();
    if (!/^\d+(?:\.\d{1,2})?$/.test(normalized)) return null;
    const [rupees, paise = ""] = normalized.split(".");
    return Number(rupees) * 100 + Number((paise + "00").slice(0, 2));
  };
  const makeId = () => globalThis.crypto?.randomUUID?.() || `spend-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const colorIndexFor = (categoryId, index = 0) => {
    const categoryIndex = state.categories.findIndex((category) => category.id === categoryId);
    return (categoryIndex >= 0 ? categoryIndex : index) % COLORS.length;
  };
  const initialState = () => ({
    version: 1,
    categories: DEFAULT_CATEGORIES.map((name) => ({ id: makeId(), name })),
    entries: []
  });
  const validateState = (candidate) => {
    if (!candidate || !Array.isArray(candidate.categories) || !Array.isArray(candidate.entries)) return false;
    if (!candidate.categories.every((c) => c && typeof c.id === "string" && typeof c.name === "string" && c.name.trim().length > 0)) return false;
    const ids = new Set(candidate.categories.map((c) => c.id));
    return candidate.entries.every((e) => e && typeof e.id === "string" && ids.has(e.categoryId) && /^\d{4}-\d{2}$/.test(e.month) && Number.isSafeInteger(e.amountCents) && e.amountCents > 0);
  };
  const stored = safeParse(localStorage.getItem(STORAGE_KEY) || "null");
  let state = validateState(stored) ? stored : initialState();
  if (validateState(stored)) {
    const other = state.categories.find((category) => category.name.trim().toLocaleLowerCase() === "other") || { id: makeId(), name: "Other" };
    if (!state.categories.some((category) => category.id === other.id)) state.categories.push(other);
    const removedIds = new Set(state.categories.filter((category) => ["bills", "health", "gpay"].includes(category.name.trim().toLocaleLowerCase())).map((category) => category.id));
    state.entries.forEach((entry) => { if (removedIds.has(entry.categoryId)) entry.categoryId = other.id; });
    state.categories = state.categories.filter((category) => !removedIds.has(category.id));
    DEFAULT_CATEGORIES.forEach((name) => {
      if (!state.categories.some((category) => category.name.trim().toLocaleLowerCase() === name.toLocaleLowerCase())) state.categories.push({ id: makeId(), name });
    });
  }
  let toastTimer;

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (error) {
      console.error("Local save failed", error);
      showToast("Couldn’t save. Check available browser storage.");
      return false;
    }
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove("visible"), 2800);
  }

  function monthLabel(month, options = { month: "long", year: "numeric" }) {
    const [year, number] = month.split("-").map(Number);
    return new Intl.DateTimeFormat("en-IN", options).format(new Date(year, number - 1, 1));
  }

  function monthOffset(month, offset) {
    const [year, number] = month.split("-").map(Number);
    const date = new Date(year, number - 1 + offset, 1);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
  }

  function selectedMonth() { return els.monthPicker.value || currentMonth(); }
  function entriesFor(month) { return state.entries.filter((entry) => entry.month === month); }
  function totalFor(month) { return entriesFor(month).reduce((sum, entry) => sum + entry.amountCents, 0); }

  function renderCategoryOptions(selectedId = els.categorySelect.value) {
    els.categorySelect.innerHTML = state.categories.map((category) => `<option value="${escapeHtml(category.id)}">${escapeHtml(category.name)}</option>`).join("");
    if (state.categories.some((category) => category.id === selectedId)) els.categorySelect.value = selectedId;
  }

  function renderMonth() {
    const month = selectedMonth();
    const previous = monthOffset(month, -1);
    const currentTotal = totalFor(month);
    const previousTotal = totalFor(previous);
    const delta = currentTotal - previousTotal;
    const used = new Set(entriesFor(month).map((entry) => entry.categoryId));
    const hasPrevious = previousTotal > 0;

    $("categorySubtitle").textContent = monthLabel(month);
    els.entriesSubtitle.textContent = `Category totals for ${monthLabel(month)}`;
    els.thisMonthTotal.textContent = money(currentTotal);
    els.previousMonthTotal.textContent = money(previousTotal);
    els.categoriesUsed.textContent = String(used.size);
    els.entriesTotal.textContent = money(currentTotal);
    els.changeCard.classList.toggle("is-up", hasPrevious && delta > 0);
    els.changeCard.classList.toggle("is-down", hasPrevious && delta < 0);
    els.changeIcon.textContent = hasPrevious ? (delta > 0 ? "↗" : delta < 0 ? "↘" : "＝") : "—";
    els.monthChange.textContent = hasPrevious ? `${delta > 0 ? "+" : delta < 0 ? "−" : ""}${money(Math.abs(delta))}` : "—";
    els.changePercent.textContent = hasPrevious ? `${delta > 0 ? "+" : ""}${((delta / previousTotal) * 100).toFixed(1)}%` : "No previous spend";
    els.trendComparison.classList.toggle("up", hasPrevious && delta > 0);
    els.trendComparison.innerHTML = hasPrevious
      ? `Compared with ${escapeHtml(monthLabel(previous, { month: "long" }))}: <strong>${delta > 0 ? "↑ " : delta < 0 ? "↓ " : ""}${delta === 0 ? "No change" : `${delta > 0 ? "+" : "−"}${money(Math.abs(delta))} (${((delta / previousTotal) * 100).toFixed(1)}%)`}</strong>`
      : "No previous-month spend to compare.";

    renderCategoryBars(month);
    renderEntryRows(month);
    renderTrend(month);
  }

  function renderCategoryBars(month) {
    const data = state.categories.map((category, index) => ({
      category,
      amount: entriesFor(month).filter((entry) => entry.categoryId === category.id).reduce((sum, entry) => sum + entry.amountCents, 0),
      colorIndex: colorIndexFor(category.id, index)
    })).filter((item) => item.amount > 0).sort((a, b) => b.amount - a.amount);
    const max = Math.max(...data.map((item) => item.amount), 1);
    els.emptyMonth.hidden = data.length > 0;
    els.categoryChart.hidden = data.length === 0;
    els.categoryChart.innerHTML = data.map(({ category, amount, colorIndex }) => `
      <div class="category-row category-color-${colorIndex}">
        <div class="category-label"><span class="category-dot" aria-hidden="true"></span><span class="category-name">${escapeHtml(category.name)}</span></div>
        <div class="bar-track" role="meter" aria-label="${escapeHtml(category.name)} spend" aria-valuemin="0" aria-valuemax="${max}" aria-valuenow="${amount}"><svg class="bar-svg" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><rect x="0" y="0" width="${Math.max(2, (amount / max) * 100)}" height="10" rx="5" fill="${COLORS[colorIndex]}" /></svg></div>
        <strong class="category-amount">${money(amount)}</strong>
      </div>`).join("");
  }

  function renderEntryRows(month) {
    const rows = entriesFor(month).slice().sort((a, b) => a.amountCents - b.amountCents).reverse();
    if (!rows.length) {
      els.entriesList.innerHTML = `<div class="entries-empty">Nothing recorded for ${escapeHtml(monthLabel(month))} yet.</div>`;
      return;
    }
    els.entriesList.innerHTML = rows.map((entry) => {
      const category = state.categories.find((item) => item.id === entry.categoryId);
      return `<article class="entry-row" data-entry-id="${escapeHtml(entry.id)}">
        <div class="entry-category category-color-${colorIndexFor(entry.categoryId)}"><span class="category-dot" aria-hidden="true"></span><strong>${escapeHtml(category?.name || "Category")}</strong><small>${escapeHtml(entry.paymentMethod || "Payment method not set")}</small></div>
        <strong class="entry-amount">${money(entry.amountCents)}</strong>
        <div class="entry-actions"><button class="small-button" type="button" data-action="edit" aria-label="Edit ${escapeHtml(category?.name || "category")}">Edit</button><button class="small-button delete" type="button" data-action="delete" aria-label="Delete ${escapeHtml(category?.name || "category")}">Delete</button></div>
      </article>`;
    }).join("");
  }

  function renderTrend(anchorMonth) {
    const months = Array.from({ length: 6 }, (_, index) => monthOffset(anchorMonth, index - 5));
    const values = months.map(totalFor);
    if (values.every((value) => value === 0)) {
      els.trendChart.innerHTML = `<div class="trend-empty">Add monthly spends to see your trend.</div>`;
      return;
    }
    const w = 1000, h = 250, left = 68, right = 22, top = 15, bottom = 48;
    const plotW = w - left - right, plotH = h - top - bottom;
    const maxValue = Math.max(...values, 10000);
    const step = Math.pow(10, Math.floor(Math.log10(maxValue)));
    const ceiling = Math.ceil(maxValue / step) * step;
    const ticks = [0, .25, .5, .75, 1].map((ratio) => Math.round(ceiling * ratio));
    const points = values.map((value, index) => ({
      x: left + (months.length === 1 ? plotW / 2 : (plotW * index) / (months.length - 1)),
      y: top + plotH - (value / ceiling) * plotH,
      value,
      month: months[index]
    }));
    const pointString = points.map((point) => `${point.x},${point.y}`).join(" ");
    const areaPath = `${left},${top + plotH} ${pointString} ${left + plotW},${top + plotH}`;
    const grid = ticks.map((value) => {
      const y = top + plotH - (value / ceiling) * plotH;
      return `<g><line x1="${left}" y1="${y}" x2="${left + plotW}" y2="${y}" stroke="#2b3b4d" stroke-width="1"/><text x="${left - 12}" y="${y + 4}" fill="#91a2b4" font-size="12" text-anchor="end">${escapeHtml(new Intl.NumberFormat("en-IN", { notation: "compact", maximumFractionDigits: 1 }).format(value / 100))}</text></g>`;
    }).join("");
    const xLabels = points.map((point) => `<text x="${point.x}" y="${h - 13}" fill="#a8b6c4" font-size="12" text-anchor="middle">${escapeHtml(monthLabel(point.month, { month: "short" }))}</text>`).join("");
    const circles = points.map((point) => `<circle cx="${point.x}" cy="${point.y}" r="5" fill="#35e0b3" stroke="#e1fff6" stroke-width="2"><title>${escapeHtml(monthLabel(point.month))}: ${escapeHtml(money(point.value))}</title></circle>`).join("");
    els.trendChart.innerHTML = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Total spend over the last six months">
      <defs><linearGradient id="trendFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#35e0b3" stop-opacity=".24"/><stop offset="1" stop-color="#35e0b3" stop-opacity=".01"/></linearGradient></defs>
      ${grid}<polygon points="${areaPath}" fill="url(#trendFill)"/><polyline points="${pointString}" fill="none" stroke="#35e0b3" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${circles}${xLabels}
    </svg>`;
  }

  function renderCategoryManager() {
    const usedIds = new Set(state.entries.map((entry) => entry.categoryId));
    els.categoryList.innerHTML = state.categories.map((category) => {
      const used = usedIds.has(category.id);
      return `<li><span>${escapeHtml(category.name)}${used ? `<small class="used-label"> · has saved spends</small>` : ""}</span><button class="small-button delete" type="button" data-remove-category="${escapeHtml(category.id)}" ${used ? "disabled title=\"Category has saved records\"" : ""}>Remove</button></li>`;
    }).join("");
  }

  function resetForm() {
    els.spendForm.reset();
    els.editingId.value = "";
    els.formTitle.textContent = "Add monthly spend";
    els.saveLabel.textContent = "Save spend";
    els.cancelEdit.hidden = true;
    els.formMessage.textContent = "";
    els.entryMonth.value = selectedMonth();
    renderCategoryOptions();
  }

  function beginEdit(entry) {
    els.editingId.value = entry.id;
    els.categorySelect.value = entry.categoryId;
    els.paymentMethod.value = entry.paymentMethod || "";
    els.amountInput.value = (entry.amountCents / 100).toFixed(2);
    els.entryMonth.value = entry.month;
    els.formTitle.textContent = "Edit monthly spend";
    els.saveLabel.textContent = "Update spend";
    els.cancelEdit.hidden = false;
    els.formMessage.textContent = "";
    document.querySelector("#entryPanel").scrollIntoView({ behavior: "smooth", block: "center" });
    els.amountInput.focus({ preventScroll: true });
  }

  function onSpendSubmit(event) {
    event.preventDefault();
    const amountCents = amountToCents(els.amountInput.value);
    const categoryId = els.categorySelect.value;
    const paymentMethod = els.paymentMethod.value;
    const month = els.entryMonth.value;
    if (!categoryId || !paymentMethod || !month || amountCents === null || amountCents <= 0) {
      els.formMessage.textContent = "Choose a month, category, payment method, and positive amount (up to 2 decimal places).";
      return;
    }
    const editingId = els.editingId.value;
    if (editingId) {
      const current = state.entries.find((entry) => entry.id === editingId);
      if (!current) return resetForm();
      const duplicate = state.entries.find((entry) => entry.id !== editingId && entry.categoryId === categoryId && entry.month === month && entry.paymentMethod === paymentMethod);
      if (duplicate) {
        duplicate.amountCents += amountCents;
        state.entries = state.entries.filter((entry) => entry.id !== editingId);
      } else Object.assign(current, { categoryId, paymentMethod, month, amountCents, updatedAt: new Date().toISOString() });
    } else {
      const existing = state.entries.find((entry) => entry.categoryId === categoryId && entry.month === month && entry.paymentMethod === paymentMethod);
      if (existing) Object.assign(existing, { amountCents, updatedAt: new Date().toISOString() });
      else state.entries.push({ id: makeId(), categoryId, paymentMethod, month, amountCents, updatedAt: new Date().toISOString() });
    }
    if (!persist()) return;
    els.monthPicker.value = month;
    renderMonth();
    resetForm();
    showToast(editingId ? "Monthly spend updated." : "Monthly spend saved.");
  }

  function csvCell(value) {
    let text = String(value ?? "");
    if (/^[=+@\-]/.test(text)) text = `'${text}`;
    return `"${text.replace(/"/g, '""')}"`;
  }

  function download(filename, content, type) {
    const url = URL.createObjectURL(new Blob([content], { type }));
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportCsv() {
    const rows = [["Month", "Category", "Payment method", "Amount INR"]];
    state.entries.slice().sort((a, b) => a.month.localeCompare(b.month)).forEach((entry) => {
      const category = state.categories.find((item) => item.id === entry.categoryId)?.name || "Category";
      rows.push([entry.month, category, entry.paymentMethod || "Not set", (entry.amountCents / 100).toFixed(2)]);
    });
    download("monthly-spends.csv", rows.map((row) => row.map(csvCell).join(",")).join("\r\n"), "text/csv;charset=utf-8");
    showToast("CSV exported. Keep it somewhere private.");
  }

  function bytesToBase64(bytes) { return btoa(String.fromCharCode(...new Uint8Array(bytes))); }
  function base64ToBytes(value) { return Uint8Array.from(atob(value), (char) => char.charCodeAt(0)); }
  async function deriveBackupKey(passphrase, salt) {
    const material = await crypto.subtle.importKey("raw", new TextEncoder().encode(passphrase), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations: 310000, hash: "SHA-256" }, material, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  }

  async function createEncryptedBackup() {
    if (!crypto?.subtle) return showToast("Secure backup requires a modern browser.");
    const passphrase = prompt("Set a password for the encrypted backup (12+ characters):");
    if (!passphrase) return;
    if (passphrase.length < 12) return showToast("Use at least 12 characters for the backup password.");
    const confirm = prompt("Enter the backup password again:");
    if (passphrase !== confirm) return showToast("Passwords didn’t match; no backup was created.");
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveBackupKey(passphrase, salt);
    const ciphertext = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(JSON.stringify(state)));
    const backup = { format: "monthly-spend-tracker-encrypted", version: 1, kdf: "PBKDF2-SHA256-310000", cipher: "AES-256-GCM", salt: bytesToBase64(salt), iv: bytesToBase64(iv), data: bytesToBase64(ciphertext) };
    download(`monthly-spends-backup-${currentMonth()}.json`, JSON.stringify(backup, null, 2), "application/json");
    showToast("Encrypted backup downloaded. Keep its password safe.");
  }

  async function restoreBackup(file) {
    try {
      const bundle = safeParse(await file.text());
      if (bundle?.format !== "monthly-spend-tracker-encrypted" || bundle.version !== 1) throw new Error("Unsupported backup file.");
      const passphrase = prompt("Enter the backup password:");
      if (!passphrase) return;
      const key = await deriveBackupKey(passphrase, base64ToBytes(bundle.salt));
      const clear = await crypto.subtle.decrypt({ name: "AES-GCM", iv: base64ToBytes(bundle.iv) }, key, base64ToBytes(bundle.data));
      const restored = safeParse(new TextDecoder().decode(clear));
      if (!validateState(restored)) throw new Error("Backup data is invalid.");
      if (!confirm("Restore this backup and replace the data currently saved in this browser?")) return;
      state = restored;
      persist();
      renderCategoryOptions();
      renderCategoryManager();
      renderMonth();
      resetForm();
      showToast("Backup restored in this browser.");
    } catch (error) {
      console.error("Restore failed", error);
      showToast(error?.name === "OperationError" ? "Couldn’t decrypt the backup. Check its password." : (error.message || "Couldn’t restore this backup."));
    } finally {
      els.restoreFile.value = "";
    }
  }

  els.monthPicker.value = currentMonth();
  els.entryMonth.value = currentMonth();
  renderCategoryOptions();
  renderMonth();
  persist();

  els.monthPicker.addEventListener("change", () => {
    els.entryMonth.value = selectedMonth();
    renderMonth();
    if (!els.editingId.value) els.formMessage.textContent = "";
  });
  els.entryMonth.addEventListener("change", () => { if (!els.editingId.value) els.monthPicker.value = els.entryMonth.value; });
  els.spendForm.addEventListener("submit", onSpendSubmit);
  els.cancelEdit.addEventListener("click", resetForm);
  $("addSpendTop").addEventListener("click", () => els.categorySelect.focus());
  $("addFirstSpend").addEventListener("click", () => els.categorySelect.focus());
  $("manageCategories").addEventListener("click", () => { renderCategoryManager(); els.categoryDialog.showModal(); });
  els.categoryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = els.newCategory.value.trim().replace(/\s+/g, " ");
    if (!name) return;
    if (state.categories.some((category) => category.name.toLocaleLowerCase() === name.toLocaleLowerCase())) {
      showToast("That category already exists.");
      return;
    }
    state.categories.push({ id: makeId(), name });
    persist();
    renderCategoryOptions();
    renderCategoryManager();
    els.newCategory.value = "";
    showToast("Category added.");
  });
  els.categoryList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-remove-category]");
    if (!button || button.disabled) return;
    state.categories = state.categories.filter((category) => category.id !== button.dataset.removeCategory);
    persist();
    renderCategoryOptions();
    renderCategoryManager();
    renderMonth();
    showToast("Category removed.");
  });
  els.entriesList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const row = button.closest("[data-entry-id]");
    const entry = state.entries.find((item) => item.id === row?.dataset.entryId);
    if (!entry) return;
    if (button.dataset.action === "edit") beginEdit(entry);
    if (button.dataset.action === "delete" && confirm("Delete this monthly category spend?")) {
      state.entries = state.entries.filter((item) => item.id !== entry.id);
      persist();
      renderMonth();
      renderCategoryManager();
      showToast("Spend deleted.");
    }
  });
  $("exportCsv").addEventListener("click", exportCsv);
  $("backupJson").addEventListener("click", createEncryptedBackup);
  $("restoreJson").addEventListener("click", () => els.restoreFile.click());
  els.restoreFile.addEventListener("change", (event) => { const file = event.target.files?.[0]; if (file) restoreBackup(file); });
  window.addEventListener("storage", (event) => {
    if (event.key !== STORAGE_KEY || !event.newValue) return;
    const updated = safeParse(event.newValue);
    if (validateState(updated)) { state = updated; renderCategoryOptions(); renderMonth(); showToast("Updated from another tab on this device."); }
  });
  if (new URLSearchParams(window.location.search).get("embedded") === "1") {
    document.body.classList.add("is-embedded");
    const reportHeight = () => window.parent.postMessage({ type: "expenseTracker:resize", height: document.documentElement.scrollHeight }, "*");
    if (typeof ResizeObserver === "function") new ResizeObserver(reportHeight).observe(document.documentElement);
    window.addEventListener("load", reportHeight, { once: true });
    window.setTimeout(reportHeight, 0);
  }
})();
