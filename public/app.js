const DEMO_CASES = [
  {
    id: 'bank-upi',
    form: {
      category: 'Bank/UPI',
      companyName: 'AxisPay / State Bank of India',
      amountLost: '₹12,500',
      date: '2026-11-18',
      whatHappened:
        'I sent ₹12,500 via UPI (Ref: 632219847510) to pay my electricity bill. The app showed "Transaction Failed", but the amount was immediately debited from my bank account and has not been reversed even after 10 days.',
      alreadyTried:
        'Raised an in-app dispute on the UPI app and called bank customer care twice. Both told me to wait 5 working days, which has now passed.',
      language: 'English'
    },
    result: {
      rights: [
        'Under RBI guidelines on failed UPI/electronic transactions, banks must auto-reverse failed debits within T+1 to T+5 working days depending on the transaction type.',
        'If the bank delays reversal beyond the prescribed RBI timeline, you are generally entitled to compensation of ₹100 per day of delay.',
        'You have the right to receive a written complaint reference number and a reasoned response from your bank, and to escalate to the RBI Integrated Ombudsman if unresolved after 30 days.'
      ],
      complaintLetter: `To,
The Branch Manager / Nodal Grievance Redressal Officer,
State Bank of India / AxisPay UPI Support

Subject: Urgent Complaint — Non-reversal of Failed UPI Transaction of ₹12,500 (Ref: 632219847510)

Dear Sir/Madam,

I am writing to formally complain about a failed UPI transaction from my account on 18 November 2026.

Transaction Details:
- Amount Debited: ₹12,500
- UPI Reference / UTR Number: 632219847510
- Date of Transaction: 18 November 2026
- Account Number (Last 4 digits): [XXXX]

Although the payment app displayed "Transaction Failed", ₹12,500 was debited from my account and has not been credited back even after 10 days. I already raised an in-app dispute and contacted customer care twice, but the issue remains unresolved.

As per RBI turnaround-time rules for failed digital transactions, please reverse ₹12,500 to my account immediately, along with applicable delay compensation, and share the complaint reference number in writing.

If this is not resolved within 7 days, I will be constrained to escalate the matter to the RBI Integrated Ombudsman.

Sincerely,
[Your Name]
[Your Phone Number]
[Your Email Address]`,
      escalationSteps: [
        'Email or submit this letter to your bank’s Grievance Redressal Officer / Nodal Officer and note the official complaint number.',
        'Also raise a dispute on the NPCI UPI Dispute Redressal portal (npci.org.in) using your UTR/Transaction Reference number.',
        'If you do not receive a satisfactory resolution within 30 days, file a free complaint online on the RBI Integrated Ombudsman portal (cms.rbi.org.in).'
      ],
      attachments: [
        'Screenshot of the "Transaction Failed" screen showing the UTR / Reference number',
        'Bank statement or SMS alert showing ₹12,500 debited',
        'Screenshots of your previous in-app dispute and customer care ticket numbers',
        'Copy of your ID proof (if submitting at a bank branch)'
      ]
    }
  },
  {
    id: 'rental-pg',
    form: {
      category: 'Rental/PG/Hostel',
      companyName: 'GreenNest Men’s PG',
      amountLost: '₹18,000',
      date: '2026-11-01',
      whatHappened:
        'I vacated my PG room on 1 November 2026 after giving 30 days prior notice on WhatsApp. There was no damage to the room, and I returned the keys. The PG owner is now ignoring my calls and refusing to return my ₹18,000 security deposit.',
      alreadyTried:
        'Sent three polite WhatsApp reminders and visited the PG once in person. The caretaker said only the owner handles refunds.',
      language: 'English'
    },
    result: {
      rights: [
        'A security deposit is refundable upon vacating after deducting only genuine, documented unpaid dues or actual damages beyond normal wear and tear.',
        'Written notice on WhatsApp or email counts as valid evidence of your 30-day notice if acknowledged or delivered to the owner’s regular number.',
        'Wrongfully withholding a security deposit can be challenged through a formal written demand, the local Rent Authority/police mediation for cheating/misappropriation, or Consumer Commission (if PG accommodation services were deficient).'
      ],
      complaintLetter: `To,
The Owner / Management,
GreenNest Men’s PG,
[PG Address]

Subject: Final Notice for Refund of Security Deposit — ₹18,000

Dear Sir/Madam,

I resided at GreenNest Men’s PG (Room No. [Room Number]) and vacated the premises on 1 November 2026 after serving the agreed 30 days’ prior notice via WhatsApp on [Notice Date].

At the time of vacating, I cleared all monthly rent dues, handed over the room keys, and left the room in good condition without any damage. Despite this, my refundable security deposit of ₹18,000 has not been returned, and my follow-up messages and visit have gone unanswered.

Please treat this as a formal request to transfer the full ₹18,000 to my account ([UPI ID / Bank Account Details]) within 7 days of receiving this notice, or provide an itemized written breakdown if any lawful deduction is claimed.

Failing a response within 7 days, I will escalate this matter to the appropriate consumer/legal authorities and local police station.

Sincerely,
[Your Name]
[Your Phone Number]
[Your Email Address]`,
      escalationSteps: [
        'Send this letter via WhatsApp, email, and Registered Post (Speed Post with AD) so you have proof of delivery.',
        'If there is no response after 7 days, file a written grievance at the local police station or online citizen portal for wrongful withholding of deposit.',
        'File a complaint on the National Consumer Helpline (consumerhelpline.gov.in / 1915) or approach the District Consumer Disputes Redressal Commission via edaakhil.nic.in.'
      ],
      attachments: [
        'PG rental agreement, admission form, or rules sheet showing the ₹18,000 deposit',
        'UPI/bank receipt proving payment of the security deposit and final month’s rent',
        'Screenshots of the 30-day vacate notice and follow-up WhatsApp messages',
        'Photos or video of the room taken on the day you vacated and returned the keys'
      ]
    }
  },
  {
    id: 'ecommerce-product',
    form: {
      category: 'E-commerce/Product',
      companyName: 'ShopKart India',
      amountLost: '₹42,999',
      date: '2026-11-12',
      whatHappened:
        'I ordered a laptop worth ₹42,999 (Order #SK-992814). When I opened the package, the screen was cracked and it did not power on. I submitted a return request the same day with unboxing photos, but ShopKart rejected the return claiming "physical damage not covered".',
      alreadyTried:
        'Uploaded unboxing photos in the app and emailed support twice. Both tickets were closed with a generic automated reply.',
      language: 'English'
    },
    result: {
      rights: [
        'Under the Consumer Protection Act, 2019 and E-Commerce Rules, delivering a damaged or defective product is a deficiency in service and unfair trade practice.',
        'You have the right to a replacement or a full refund when a product arrives damaged, regardless of blanket "no return" clauses.',
        'E-commerce platforms must appoint a Grievance Officer whose details are listed on the site and acknowledge consumer complaints within 48 hours.'
      ],
      complaintLetter: `To,
The Grievance Officer,
ShopKart India

Subject: Formal Consumer Complaint — Damaged Product Delivered & Return Rejected (Order #SK-992814, ₹42,999)

Dear Sir/Madam,

I am writing to escalate an unresolved issue regarding Order #SK-992814 placed on your platform for a laptop valued at ₹42,999, delivered on 12 November 2026.

Upon opening the package on the day of delivery, the laptop screen was found cracked and the device failed to power on. I immediately raised a return request on the same day along with clear unboxing photographs. However, my return was unfairly rejected, and my subsequent support tickets were closed with automated responses.

Delivering a damaged item and refusing a refund or replacement violates my rights under the Consumer Protection Act, 2019. I request that you arrange a free pickup and issue a full refund of ₹42,999 (or a sealed, defect-free replacement) within 7 days.

If this is not resolved promptly, I will file a formal complaint with the National Consumer Helpline and the District Consumer Commission.

Sincerely,
[Your Name]
[Your Phone Number]
[Your Email Address]`,
      escalationSteps: [
        'Email this complaint directly to ShopKart India’s Grievance Officer (check the "Grievance Redressal" link in the website footer).',
        'Register the complaint on the National Consumer Helpline (consumerhelpline.gov.in or call 1915) with your Order ID.',
        'If still unresolved, file a consumer case online via e-Daakhil (edaakhil.nic.in) seeking a full refund plus compensation for harassment.',
        'If you paid by credit card, also ask your card-issuing bank about filing a chargeback for damaged goods.'
      ],
      attachments: [
        'Tax invoice and order confirmation email showing Order #SK-992814 and ₹42,999 paid',
        'Unboxing photos/video clearly showing the cracked screen and shipping label',
        'Screenshots of your same-day return request and the rejection message',
        'Copies of closed customer support tickets and emails'
      ]
    }
  }
];

const pages = {
  home: document.getElementById('page-home'),
  form: document.getElementById('page-form'),
  results: document.getElementById('page-results')
};

const els = {
  brandBtn: document.getElementById('brandBtn'),
  startBtn: document.getElementById('startBtn'),
  backToHomeBtn: document.getElementById('backToHomeBtn'),
  toggleDemoBtn: document.getElementById('toggleDemoBtn'),
  demoPanel: document.getElementById('demoPanel'),
  demoChoices: document.querySelectorAll('.demo-choice'),
  viewOfflineDemoBtn: document.getElementById('viewOfflineDemoBtn'),
  form: document.getElementById('complaintForm'),
  formError: document.getElementById('formError'),
  submitBtn: document.getElementById('submitBtn'),
  category: document.getElementById('category'),
  language: document.getElementById('language'),
  companyName: document.getElementById('companyName'),
  amountLost: document.getElementById('amountLost'),
  incidentDate: document.getElementById('incidentDate'),
  whatHappened: document.getElementById('whatHappened'),
  alreadyTried: document.getElementById('alreadyTried'),
  resultsMeta: document.getElementById('resultsMeta'),
  rightsList: document.getElementById('rightsList'),
  complaintLetter: document.getElementById('complaintLetter'),
  copyLetterBtn: document.getElementById('copyLetterBtn'),
  copyStatus: document.getElementById('copyStatus'),
  escalationList: document.getElementById('escalationList'),
  attachmentsList: document.getElementById('attachmentsList'),
  editDetailsBtn: document.getElementById('editDetailsBtn'),
  startOverBtn: document.getElementById('startOverBtn')
};

let activeDemoIndex = null;

function showPage(name) {
  Object.entries(pages).forEach(([key, section]) => {
    const isTarget = key === name;
    section.hidden = !isTarget;
    section.classList.toggle('active', isTarget);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showFormError(message) {
  els.formError.textContent = message;
  els.formError.hidden = false;
}

function clearFormError() {
  els.formError.textContent = '';
  els.formError.hidden = true;
}

function loadDemoCase(index) {
  const demo = DEMO_CASES[index];
  if (!demo) return;

  activeDemoIndex = index;
  els.category.value = demo.form.category;
  els.language.value = demo.form.language;
  els.companyName.value = demo.form.companyName;
  els.amountLost.value = demo.form.amountLost;
  els.incidentDate.value = demo.form.date;
  els.whatHappened.value = demo.form.whatHappened;
  els.alreadyTried.value = demo.form.alreadyTried;

  els.demoChoices.forEach((btn) => {
    btn.classList.toggle('selected', Number(btn.dataset.demoIndex) === index);
  });

  els.viewOfflineDemoBtn.hidden = false;
  clearFormError();
}

function renderList(container, items) {
  container.innerHTML = '';
  items.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    container.appendChild(li);
  });
}

function renderChecklist(container, items) {
  container.innerHTML = '';
  items.forEach((item, idx) => {
    const li = document.createElement('li');
    const label = document.createElement('label');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.id = `attach-${idx}`;

    const span = document.createElement('span');
    span.textContent = item;

    label.appendChild(checkbox);
    label.appendChild(span);
    li.appendChild(label);
    container.appendChild(li);
  });
}

function renderResults(data, sourceLabel) {
  const category = els.category.value || 'General';
  const company = els.companyName.value.trim();
  const parts = [category];
  if (company) parts.push(company);
  if (sourceLabel) parts.push(sourceLabel);
  els.resultsMeta.textContent = parts.join(' • ');

  renderList(
    els.rightsList,
    data.rights?.length ? data.rights : ['No specific rights were returned.']
  );
  els.complaintLetter.value = data.complaintLetter || '';
  renderList(
    els.escalationList,
    data.escalationSteps?.length
      ? data.escalationSteps
      : ['Contact the company’s official grievance officer in writing.']
  );
  renderChecklist(
    els.attachmentsList,
    data.attachments?.length
      ? data.attachments
      : ['Receipts, screenshots, and written communication']
  );

  els.copyStatus.textContent = '';
  showPage('results');
}

// Navigation
els.brandBtn.addEventListener('click', () => showPage('home'));
els.startBtn.addEventListener('click', () => showPage('form'));
els.backToHomeBtn.addEventListener('click', () => showPage('home'));
els.editDetailsBtn.addEventListener('click', () => showPage('form'));

els.startOverBtn.addEventListener('click', () => {
  els.form.reset();
  activeDemoIndex = null;
  els.viewOfflineDemoBtn.hidden = true;
  els.demoPanel.hidden = true;
  els.demoChoices.forEach((btn) => btn.classList.remove('selected'));
  clearFormError();
  showPage('home');
});

// Demo cases
els.toggleDemoBtn.addEventListener('click', () => {
  const willShow = els.demoPanel.hidden;
  els.demoPanel.hidden = !willShow;
  if (willShow && activeDemoIndex === null) {
    loadDemoCase(0);
  }
});

els.demoChoices.forEach((btn) => {
  btn.addEventListener('click', () => {
    loadDemoCase(Number(btn.dataset.demoIndex));
  });
});

els.viewOfflineDemoBtn.addEventListener('click', () => {
  if (activeDemoIndex === null) return;
  const demo = DEMO_CASES[activeDemoIndex];
  renderResults(demo.result, 'Offline Demo');
});

// If user edits the form after loading a demo, keep offline button available only if they want it,
// or let them submit to Gemini API.
els.form.addEventListener('submit', async (e) => {
  e.preventDefault();
  clearFormError();

  const payload = {
    category: els.category.value,
    whatHappened: els.whatHappened.value.trim(),
    companyName: els.companyName.value.trim(),
    amountLost: els.amountLost.value.trim(),
    date: els.incidentDate.value,
    alreadyTried: els.alreadyTried.value.trim(),
    language: els.language.value
  };

  if (!payload.category || !payload.whatHappened) {
    showFormError('Please choose a category and describe what happened.');
    return;
  }

  els.submitBtn.disabled = true;
  els.submitBtn.textContent = 'Generating...';

  try {
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await res.json().catch(() => null);

    if (!res.ok) {
      const msg =
        data?.error ||
        'We could not generate your complaint right now. Please try again or use a demo case.';
      showFormError(msg);
      return;
    }

    renderResults(data, payload.language);
  } catch (err) {
    showFormError(
      'Unable to reach the Resolvia server. Please make sure the server is running, or click "View saved demo result (Offline)".'
    );
  } finally {
    els.submitBtn.disabled = false;
    els.submitBtn.textContent = 'Generate complaint';
  }
});

// Copy letter
els.copyLetterBtn.addEventListener('click', async () => {
  const text = els.complaintLetter.value;
  if (!text) return;

  try {
    await navigator.clipboard.writeText(text);
    els.copyStatus.textContent = 'Copied to clipboard!';
  } catch {
    els.complaintLetter.select();
    document.execCommand('copy');
    els.copyStatus.textContent = 'Copied to clipboard!';
  }

  setTimeout(() => {
    els.copyStatus.textContent = '';
  }, 2500);
});
