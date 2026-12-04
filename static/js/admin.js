"use strict";

/* TIFLIQO ADMIN — يعمل عبر الـ API الخاص بـ Python */

let currentRequests = [];
let selectedId = null;

const loginBox = document.getElementById("loginBox");
const dashboard = document.getElementById("dashboard");
const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");
const detailsBox = document.getElementById("requestDetails");

async function api(path, options = {}) {
  const res = await fetch(path, {
    headers: { "Content-Type": "application/json" },
    ...options
  });
  let data = null;
  try { data = await res.json(); } catch { /* استجابة فارغة */ }
  if (!res.ok) {
    const err = new Error((data && data.error) || "خطأ في الخادم");
    err.status = res.status;
    throw err;
  }
  return data;
}

/* ---------- عرض/إخفاء ---------- */
function showDashboard() {
  loginBox.classList.add("hidden");
  dashboard.classList.remove("hidden");
}

function showLogin() {
  loginBox.classList.remove("hidden");
  dashboard.classList.add("hidden");
}

/* ---------- تسجيل الدخول ---------- */
loginForm.addEventListener("submit", async event => {
  event.preventDefault();
  const pin = document.getElementById("adminPin").value;

  try {
    await api("/api/admin/login", {
      method: "POST",
      body: JSON.stringify({ pin })
    });
    loginError.textContent = "";
    document.getElementById("adminPin").value = "";
    showDashboard();
    await loadDashboard();
  } catch (err) {
    loginError.textContent = "رمز الدخول غير صحيح.";
    loginError.style.color = "red";
  }
});

document.getElementById("logoutBtn").addEventListener("click", async () => {
  try { await api("/api/admin/logout", { method: "POST", body: "{}" }); } catch {}
  currentRequests = [];
  selectedId = null;
  showLogin();
});

document.getElementById("refreshBtn").addEventListener("click", loadDashboard);

/* ---------- استيراد الطلبات المحفوظة محلياً (احتياطي) ---------- */
async function migrateLocalStorage() {
  try {
    const raw = localStorage.getItem("tifliqoRequests");
    if (!raw) return;
    const local = JSON.parse(raw);
    if (!Array.isArray(local) || local.length === 0) return;

    for (const item of local) {
      const { id, status, amount, createdAt, ...fields } = item;
      await api("/api/requests", {
        method: "POST",
        body: JSON.stringify(fields)
      });
    }
    localStorage.removeItem("tifliqoRequests");
  } catch (err) {
    console.warn("تعذر استيراد الطلبات المحلية:", err);
  }
}

/* ---------- تحميل الطلبات ---------- */
async function loadDashboard() {
  try {
    await migrateLocalStorage();
    const data = await api("/api/requests");
    currentRequests = data.requests || [];
    renderDashboard();
  } catch (err) {
    if (err.status === 401) {
      showLogin();
    } else {
      detailsBox.textContent = "تعذر الاتصال بالخادم. تأكد أن app.py يعمل.";
    }
  }
}

/* ---------- الإحصائيات والجدول ---------- */
function renderDashboard() {
  document.getElementById("totalRequests").textContent = currentRequests.length;
  document.getElementById("newRequests").textContent =
    currentRequests.filter(r => r.status === "جديد").length;
  document.getElementById("completedRequests").textContent =
    currentRequests.filter(r => r.status === "مكتمل").length;

  const income = currentRequests.reduce((sum, r) => sum + (Number(r.amount) || 0), 0);
  document.getElementById("totalIncome").textContent = income + " DH";

  const tbody = document.getElementById("requestsTableBody");
  tbody.innerHTML = "";

  currentRequests.slice().reverse().forEach(request => {
    const tr = document.createElement("tr");

    [request.name, request.phone, request.service, request.status,
     (Number(request.amount) || 0) + " DH"].forEach(value => {
      const td = document.createElement("td");
      td.textContent = value || "-";
      tr.appendChild(td);
    });

    const detailsTd = document.createElement("td");
    const detailsBtn = document.createElement("button");
    detailsBtn.className = "admin-button";
    detailsBtn.textContent = "عرض";
    detailsBtn.addEventListener("click", () => showDetails(request.id));
    detailsTd.appendChild(detailsBtn);
    tr.appendChild(detailsTd);

    const deleteTd = document.createElement("td");
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "admin-button";
    deleteBtn.textContent = "حذف";
    deleteBtn.style.background = "#a94442";
    deleteBtn.addEventListener("click", async () => {
      if (!confirm("واش متأكد من حذف هاد الطلب؟")) return;
      try {
        await api(`/api/requests/${request.id}`, { method: "DELETE" });
        if (selectedId === request.id) {
          selectedId = null;
          detailsBox.textContent = "اختار طلباً من الجدول لعرض التفاصيل.";
        }
        await loadDashboard();
      } catch (err) {
        alert("تعذر حذف الطلب.");
      }
    });
    deleteTd.appendChild(deleteBtn);
    tr.appendChild(deleteTd);

    tbody.appendChild(tr);
  });
}

/* ---------- تفاصيل الطلب ---------- */
function showDetails(id) {
  const request = currentRequests.find(r => r.id === id);
  if (!request) return;
  selectedId = id;

  detailsBox.innerHTML = "";

  const fields = [
    ["الاسم", request.name],
    ["الهاتف", request.phone],
    ["النشاط", request.business],
    ["الخدمة", request.service],
    ["الميزانية", request.budget],
    ["تاريخ الإنجاز", request.date],
    ["التفاصيل", request.details],
    ["تاريخ الطلب", request.createdAt ? new Date(request.createdAt).toLocaleString("ar-MA") : ""]
  ];

  fields.forEach(([label, value]) => {
    const p = document.createElement("p");
    p.textContent = `${label}: ${value || "-"}`;
    detailsBox.appendChild(p);
  });

  const statusLabel = document.createElement("label");
  statusLabel.textContent = "الحالة: ";
  const statusSelect = document.createElement("select");
  statusSelect.className = "admin-input";

  ["جديد", "قيد المعالجة", "مكتمل", "ملغي"].forEach(status => {
    const option = document.createElement("option");
    option.value = status;
    option.textContent = status;
    if (request.status === status) option.selected = true;
    statusSelect.appendChild(option);
  });
  statusLabel.appendChild(statusSelect);
  detailsBox.appendChild(statusLabel);

  const amountLabel = document.createElement("label");
  amountLabel.textContent = " المبلغ (DH): ";
  const amountInput = document.createElement("input");
  amountInput.type = "number";
  amountInput.min = "0";
  amountInput.value = Number(request.amount) || 0;
  amountInput.className = "admin-input";
  amountLabel.appendChild(amountInput);
  detailsBox.appendChild(amountLabel);

  const saveButton = document.createElement("button");
  saveButton.className = "admin-button";
  saveButton.textContent = "حفظ التغييرات";
  saveButton.style.margin = "15px 0";

  saveButton.addEventListener("click", async () => {
    try {
      const updated = await api(`/api/requests/${id}`, {
        method: "PATCH",
        body: JSON.stringify({
          status: statusSelect.value,
          amount: Math.max(0, Number(amountInput.value) || 0)
        })
      });
      const index = currentRequests.findIndex(r => r.id === id);
      if (index !== -1) currentRequests[index] = updated;
      renderDashboard();
      showDetails(id);
    } catch (err) {
      alert("تعذر حفظ التغييرات.");
    }
  });

  detailsBox.appendChild(saveButton);
}

/* ---------- تصدير CSV ---------- */
document.getElementById("exportBtn").addEventListener("click", () => {
  const columns = ["الاسم", "الهاتف", "النشاط", "الخدمة", "الميزانية",
                   "التاريخ", "التفاصيل", "الحالة", "المبلغ"];

  const rows = currentRequests.map(r => [
    r.name, r.phone, r.business, r.service, r.budget,
    r.date, r.details, r.status, r.amount
  ]);

  const csv = [columns, ...rows]
    .map(row => row.map(value => `"${String(value ?? "").replace(/"/g, '""')}"`).join(","))
    .join("\n");

  const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "TIFLIQO-requests.csv";
  link.click();
  URL.revokeObjectURL(url);
});

/* ---------- تشغيل أولي ---------- */
loadDashboard();
