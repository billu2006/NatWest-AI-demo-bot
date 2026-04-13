// ── Mock Data ──────────────────────────────────────────────
const MOCK_TRANSACTIONS = {
  "last week": [
    { icon: "🛒", name: "Tesco Express", date: "Mon 7 Apr", amount: -12.40, type: "debit" },
    { icon: "☕", name: "Costa Coffee", date: "Tue 8 Apr", amount: -3.75, type: "debit" },
    { icon: "💳", name: "Salary Credit", date: "Wed 9 Apr", amount: +1250.00, type: "credit" },
    { icon: "🚇", name: "TfL Contactless", date: "Thu 10 Apr", amount: -4.50, type: "debit" },
    { icon: "🍔", name: "McDonald's", date: "Fri 11 Apr", amount: -6.99, type: "debit" },
    { icon: "📱", name: "Netflix", date: "Sat 12 Apr", amount: -10.99, type: "debit" },
  ],
  "last month": [
    { icon: "🏠", name: "Rent Payment", date: "1 Mar", amount: -700.00, type: "debit" },
    { icon: "💡", name: "EDF Energy", date: "3 Mar", amount: -62.00, type: "debit" },
    { icon: "💳", name: "Salary Credit", date: "9 Mar", amount: +1250.00, type: "credit" },
    { icon: "🛒", name: "Sainsbury's", date: "12 Mar", amount: -38.54, type: "debit" },
    { icon: "🏋️", name: "PureGym", date: "15 Mar", amount: -25.99, type: "debit" },
    { icon: "📦", name: "Amazon", date: "20 Mar", amount: -29.99, type: "debit" },
    { icon: "🎓", name: "UniDays Refund", date: "25 Mar", amount: +4.99, type: "credit" },
  ],
  "today": [
    { icon: "☕", name: "Pret A Manger", date: "Today, 08:34", amount: -4.20, type: "debit" },
    { icon: "🚇", name: "TfL Contactless", date: "Today, 09:02", amount: -2.90, type: "debit" },
  ],
  "default": [
    { icon: "🛒", name: "Tesco Express", date: "11 Apr", amount: -12.40, type: "debit" },
    { icon: "☕", name: "Costa Coffee", date: "10 Apr", amount: -3.75, type: "debit" },
    { icon: "💳", name: "Salary Credit", date: "9 Apr", amount: +1250.00, type: "credit" },
    { icon: "🚇", name: "TfL Contactless", date: "8 Apr", amount: -4.50, type: "debit" },
  ]
};

// ── AI Response Logic ──────────────────────────────────────
function getAIResponse(input) {
  const lower = input.toLowerCase();

  if (lower.includes("balance") || lower.includes("how much")) {
    return {
      text: "Your current balance is <strong>£000.00</strong> in your Student/Graduate account. Your secondary account holds £0.00.",
      action: null
    };
  }

  if (lower.includes("send") || lower.includes("transfer") || lower.includes("pay someone") || lower.includes("payment")) {
    return {
      text: "Sure! I've pulled up your saved payees. Please select who you'd like to send money to, or add a new recipient:",
      action: "send_money"
    };
  }

  if (lower.includes("last week") || lower.includes("this week")) {
    return {
      text: "Here are your transactions from last week:",
      action: "show_transactions",
      txKey: "last week",
      txTitle: "Transactions – Last Week"
    };
  }

  if (lower.includes("last month") || lower.includes("march") || lower.includes("previous month")) {
    return {
      text: "Here are your transactions from last month:",
      action: "show_transactions",
      txKey: "last month",
      txTitle: "Transactions – Last Month"
    };
  }

  if (lower.includes("today") || lower.includes("this morning")) {
    return {
      text: "Here are your transactions from today:",
      action: "show_transactions",
      txKey: "today",
      txTitle: "Transactions – Today"
    };
  }

  if (lower.includes("transaction") || lower.includes("history") || lower.includes("record") || lower.includes("statement") || lower.includes("spent") || lower.includes("spending")) {
    return {
      text: "Here are your recent transactions:",
      action: "show_transactions",
      txKey: "default",
      txTitle: "Recent Transactions"
    };
  }

  if (lower.includes("insight") || lower.includes("analyse") || lower.includes("breakdown") || lower.includes("overview")) {
    return {
      text: "📊 <strong>Your spending this month:</strong><br><br>🛒 Groceries — £58.94<br>🚇 Transport — £34.20<br>🍔 Food & Drink — £42.73<br>📱 Subscriptions — £25.98<br>🏠 Bills & Rent — £762.00<br><br>You're spending <strong>12% less</strong> than last month. Great progress!",
      action: null
    };
  }

  if (lower.includes("pot") || lower.includes("savings")) {
    return {
      text: "You don't have any Pots set up yet. Pots let you separate money for specific goals — like holidays, emergencies, or rent. Would you like me to take you to create one?",
      action: null
    };
  }

  if (lower.includes("help") || lower.includes("what can you do")) {
    return {
      text: "Here's what I can help you with:<br><br>• 📅 <span class='suggestion' onclick=\"sendSuggestion('Show my transactions from last week')\">Show transactions by date</span><br>• 💸 <span class='suggestion' onclick=\"sendSuggestion('Send money to someone')\">Send money to contacts</span><br>• 💰 <span class='suggestion' onclick=\"sendSuggestion('What is my balance?')\">Check your balance</span><br>• 📊 <span class='suggestion' onclick=\"sendSuggestion('Show my spending insights')\">Analyse your spending</span><br>• 🏦 Ask about your account details",
      action: null
    };
  }

  if (lower.includes("sort code") || lower.includes("account number") || lower.includes("account detail")) {
    return {
      text: "Your account details:<br><br>🏦 <strong>Account Name:</strong> Ahmed B<br>📋 <strong>Sort Code:</strong> 00-00-00<br>🔢 <strong>Account No:</strong> 00000000<br>🏷️ <strong>Account Type:</strong> Student/Graduate",
      action: null
    };
  }

  return {
    text: "I'm not quite sure about that one yet, but I'm learning! You can try asking me to show transactions, send money, check your balance, or view spending insights.",
    action: null
  };
}

// ── UI Functions ───────────────────────────────────────────
function openAI() {
  document.getElementById('aiOverlay').classList.add('open');
  setTimeout(() => document.getElementById('aiInput').focus(), 400);
}

function closeAI() {
  document.getElementById('aiOverlay').classList.remove('open');
}

function handleKey(e) {
  if (e.key === 'Enter') sendMessage();
}

function sendMessage() {
  const input = document.getElementById('aiInput');
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  addUserMessage(text);
  showTyping();
  setTimeout(() => {
    removeTyping();
    const res = getAIResponse(text);
    addAssistantMessage(res.text);
    if (res.action === 'send_money') {
      setTimeout(() => openModal('sendMoneyModal'), 400);
    } else if (res.action === 'show_transactions') {
      setTimeout(() => showTransactions(res.txKey, res.txTitle), 400);
    }
  }, 900 + Math.random() * 400);
}

function sendSuggestion(text) {
  document.getElementById('aiInput').value = text;
  sendMessage();
}

function addUserMessage(text) {
  const msgs = document.getElementById('aiMessages');
  const div = document.createElement('div');
  div.className = 'ai-msg user';
  div.innerHTML = `<div class="msg-bubble">${text}</div><div class="msg-time">Just now</div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function addAssistantMessage(html) {
  const msgs = document.getElementById('aiMessages');
  const div = document.createElement('div');
  div.className = 'ai-msg assistant';
  div.innerHTML = `<div class="msg-bubble">${html}</div><div class="msg-time">Just now</div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

let typingEl = null;
function showTyping() {
  const msgs = document.getElementById('aiMessages');
  typingEl = document.createElement('div');
  typingEl.className = 'ai-msg assistant';
  typingEl.innerHTML = `<div class="msg-bubble"><div class="typing-dots"><span></span><span></span><span></span></div></div>`;
  msgs.appendChild(typingEl);
  msgs.scrollTop = msgs.scrollHeight;
}
function removeTyping() {
  if (typingEl) { typingEl.remove(); typingEl = null; }
}

function openModal(id) {
  document.getElementById(id).classList.add('open');
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

// Track current statement data for PDF export
let currentStatement = { title: '', dateRange: '', txKey: '', txs: [] };

function showTransactions(key, title) {
  const txs = MOCK_TRANSACTIONS[key] || MOCK_TRANSACTIONS.default;
  currentStatement = { title, txKey: key, txs };

  // Date range label
  const rangeMap = {
    "last week": "7 Apr 2025 – 13 Apr 2025",
    "last month": "1 Mar 2025 – 31 Mar 2025",
    "today": "13 Apr 2025",
    "default": "8 Apr 2025 – 11 Apr 2025"
  };
  const dateRange = rangeMap[key] || "Recent period";
  currentStatement.dateRange = dateRange;

  document.getElementById('txTitle').textContent = title;
  document.getElementById('txDateRange').textContent = dateRange;

  const list = document.getElementById('txList');
  list.innerHTML = txs.map(tx => `
    <div class="tx-item">
      <div class="tx-icon" style="background:rgba(124,58,237,0.1)">${tx.icon}</div>
      <div class="tx-info">
        <div class="tx-name">${tx.name}</div>
        <div class="tx-date">${tx.date}</div>
      </div>
      <div class="tx-amount ${tx.type}">${tx.amount > 0 ? '+' : ''}£${Math.abs(tx.amount).toFixed(2)}</div>
    </div>
  `).join('');

  // Reset button state
  const btn = document.getElementById('downloadPdfBtn');
  btn.classList.remove('generating');
  btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><polyline points="7 10 12 15 17 10" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><line x1="12" y1="15" x2="12" y2="3" stroke="white" stroke-width="2" stroke-linecap="round"/></svg> Download Statement PDF`;

  openModal('txModal');
}

function downloadStatementPDF() {
  const btn = document.getElementById('downloadPdfBtn');
  btn.classList.add('generating');
  btn.textContent = 'Generating…';

  setTimeout(() => {
    try {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const pw = doc.internal.pageSize.getWidth();

      // ── Header band ──────────────────────────────────────
      doc.setFillColor(26, 20, 66);
      doc.rect(0, 0, pw, 38, 'F');

      // NatWest wordmark (block letters)
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(22);
      doc.setFont('helvetica', 'bold');
      doc.text('NatWest', 14, 17);

      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(167, 139, 250);
      doc.text('natwest.com  |  0345 788 8444', 14, 24);

      // Statement title right-aligned
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(11);
      doc.setFont('helvetica', 'bold');
      doc.text('BANK STATEMENT', pw - 14, 17, { align: 'right' });
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(167, 139, 250);
      doc.text(currentStatement.dateRange, pw - 14, 24, { align: 'right' });

      // Generated line
      doc.setFontSize(8);
      doc.setTextColor(200, 200, 220);
      doc.text(`Generated by NatWest AI  •  ${new Date().toLocaleString('en-GB')}`, pw / 2, 33, { align: 'center' });

      // ── Account Info box ──────────────────────────────────
      doc.setFillColor(245, 243, 255);
      doc.roundedRect(14, 44, pw - 28, 28, 3, 3, 'F');

      doc.setTextColor(60, 40, 120);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'bold');
      doc.text('Account Holder', 20, 52);
      doc.text('Account Number', 80, 52);
      doc.text('Sort Code', 140, 52);
      doc.text('Account Type', pw - 14, 52, { align: 'right' });

      doc.setFont('helvetica', 'normal');
      doc.setTextColor(20, 10, 50);
      doc.setFontSize(11);
      doc.text('AHMED B', 20, 62);
      doc.text('00000000', 80, 62);
      doc.text('00-00-00', 140, 62);
      doc.text('Student/Graduate', pw - 14, 62, { align: 'right' });

      // ── Opening balance row ───────────────────────────────
      doc.setDrawColor(220, 210, 255);
      doc.setLineWidth(0.4);
      doc.line(14, 78, pw - 14, 78);

      doc.setFontSize(9);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(80, 60, 140);
      doc.text('Opening Balance', 14, 85);
      doc.setTextColor(20, 150, 80);
      doc.text('£000.00', pw - 14, 85, { align: 'right' });

      doc.line(14, 88, pw - 14, 88);

      // ── Transactions table ────────────────────────────────
      const tableRows = currentStatement.txs.map(tx => [
        tx.date,
        tx.name,
        tx.type === 'debit' ? `£${Math.abs(tx.amount).toFixed(2)}` : '',
        tx.type === 'credit' ? `£${Math.abs(tx.amount).toFixed(2)}` : '',
        '£000.00'
      ]);

      doc.autoTable({
        startY: 92,
        head: [['Date', 'Description', 'Debit', 'Credit', 'Balance']],
        body: tableRows,
        margin: { left: 14, right: 14 },
        styles: {
          font: 'helvetica',
          fontSize: 9,
          cellPadding: 4,
          textColor: [30, 20, 60],
          lineColor: [220, 210, 255],
          lineWidth: 0.3,
        },
        headStyles: {
          fillColor: [124, 58, 237],
          textColor: [255, 255, 255],
          fontStyle: 'bold',
          fontSize: 9,
        },
        alternateRowStyles: { fillColor: [250, 248, 255] },
        columnStyles: {
          0: { cellWidth: 28 },
          1: { cellWidth: 'auto' },
          2: { cellWidth: 24, halign: 'right', textColor: [220, 50, 50] },
          3: { cellWidth: 24, halign: 'right', textColor: [20, 150, 80] },
          4: { cellWidth: 28, halign: 'right', fontStyle: 'bold' },
        },
      });

      // ── Closing balance ───────────────────────────────────
      const finalY = doc.lastAutoTable.finalY + 6;
      doc.setFillColor(124, 58, 237);
      doc.roundedRect(14, finalY, pw - 28, 12, 2, 2, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.text('Closing Balance', 20, finalY + 8);
      doc.text('£000.00', pw - 20, finalY + 8, { align: 'right' });

      // ── Footer ────────────────────────────────────────────
      const pageH = doc.internal.pageSize.getHeight();
      doc.setFillColor(26, 20, 66);
      doc.rect(0, pageH - 18, pw, 18, 'F');
      doc.setTextColor(167, 139, 250);
      doc.setFontSize(7.5);
      doc.setFont('helvetica', 'normal');
      doc.text('NatWest is a trading name of National Westminster Bank Plc. Registered in England & Wales (No. 929027).', pw / 2, pageH - 10, { align: 'center' });
      doc.text('Registered office: 250 Bishopsgate, London EC2M 4AA. Authorised by the PRA and regulated by the FCA and PRA.', pw / 2, pageH - 5, { align: 'center' });

      // ── Save ──────────────────────────────────────────────
      const filename = `NatWest_Statement_${currentStatement.txKey.replace(/\s+/g, '_')}.pdf`;
      doc.save(filename);

      // Update button to success state
      btn.classList.remove('generating');
      btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><polyline points="20 6 9 17 4 12" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg> Downloaded!`;
      btn.style.background = 'linear-gradient(135deg, #059669, #047857)';
      setTimeout(() => {
        btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><polyline points="7 10 12 15 17 10" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><line x1="12" y1="15" x2="12" y2="3" stroke="white" stroke-width="2" stroke-linecap="round"/></svg> Download Statement PDF`;
        btn.style.background = '';
      }, 2500);

    } catch (err) {
      console.error('PDF generation failed:', err);
      btn.classList.remove('generating');
      btn.textContent = 'Download Statement PDF';
      alert('PDF generation failed. Please ensure you are online (jsPDF loads from CDN).');
    }
  }, 300);
}

function selectPayee(name, sortCode, accNo) {
  closeModal('sendMoneyModal');
  document.getElementById('payeeName').textContent = name;
  document.getElementById('payeeSortCode').textContent = '00-00-00';
  document.getElementById('payeeAccNo').textContent = '00000000';
  setTimeout(() => openModal('paymentModal'), 200);
}

function confirmPayment() {
  const amount = document.getElementById('payAmount').value;
  const name = document.getElementById('payeeName').textContent;
  if (!amount || parseFloat(amount) <= 0) {
    document.getElementById('payAmount').style.borderColor = '#f87171';
    setTimeout(() => document.getElementById('payAmount').style.borderColor = '', 1500);
    return;
  }
  closeModal('paymentModal');
  showToast(`✓ Payment of £${parseFloat(amount).toFixed(2)} to ${name} submitted`);
  addAssistantMessage(`✅ Your payment of <strong>£${parseFloat(amount).toFixed(2)}</strong> to <strong>${name}</strong> has been submitted and is pending approval.`);
}

function showToast(msg) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  document.querySelector('.phone').appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// Close overlays when clicking outside panel
document.getElementById('aiOverlay').addEventListener('click', function(e) {
  if (e.target === this) closeAI();
});
['sendMoneyModal', 'txModal', 'paymentModal'].forEach(id => {
  document.getElementById(id).addEventListener('click', function(e) {
    if (e.target === this) closeModal(id);
  });
});
