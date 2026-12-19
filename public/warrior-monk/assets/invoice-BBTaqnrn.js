import{m as e}from"./cms-DjeebsfD.js";import{d as t,i as n}from"./booking-cUigrKgc.js";import{a as r,t as i}from"./payments-D4BaeauG.js";var a=t(`download`,[[`path`,{d:`M12 15V3`,key:`m9g1x1`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}],[`path`,{d:`m7 10 5 5 5-5`,key:`brsn70`}]]);function o(t,a){let o=e.get(),s=r.get(),c=s.gstPercent>0?Math.round(a.amount*s.gstPercent/(100+s.gstPercent)):0,l=a.amount-c;return`<!doctype html><html><head><meta charset="utf-8"/>
<title>Invoice ${a.invoiceNumber}</title>
<style>
  *{box-sizing:border-box}
  body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Inter,Arial,sans-serif;background:#f4f4f5;color:#111;margin:0;padding:32px}
  .page{max-width:820px;margin:0 auto;background:#fff;border:1px solid #e5e5e5;border-radius:16px;padding:48px}
  .head{display:flex;justify-content:space-between;align-items:flex-start;padding-bottom:24px;border-bottom:2px solid #C9A227}
  .brand{font-family:Georgia,serif;font-size:26px;letter-spacing:.08em;color:#111}
  .brand small{display:block;font-family:Inter,Arial,sans-serif;font-size:10px;letter-spacing:.28em;color:#666;margin-top:6px}
  .invmeta{text-align:right;font-size:12px;color:#444}
  .invmeta h2{margin:0;font-family:Georgia,serif;color:#C9A227;letter-spacing:.16em;font-size:14px;text-transform:uppercase}
  .invno{font-family:Menlo,monospace;font-size:14px;margin-top:6px}
  .grid{display:grid;grid-template-columns:1fr 1fr;gap:32px;margin:32px 0}
  .label{font-size:10px;text-transform:uppercase;letter-spacing:.22em;color:#888}
  .val{margin-top:4px;font-size:14px;color:#111}
  table{width:100%;border-collapse:collapse;margin-top:16px;font-size:14px}
  th,td{padding:12px 14px;text-align:left;border-bottom:1px solid #eee}
  th{background:#faf7ee;font-size:11px;text-transform:uppercase;letter-spacing:.18em;color:#8a6f00}
  .totals{margin-top:16px;margin-left:auto;width:280px;font-size:14px}
  .totals .row{display:flex;justify-content:space-between;padding:6px 0}
  .totals .grand{border-top:2px solid #111;margin-top:8px;padding-top:12px;font-family:Georgia,serif;font-size:20px;color:#111}
  .foot{margin-top:48px;border-top:1px solid #eee;padding-top:16px;color:#666;font-size:11px;display:flex;justify-content:space-between}
  .status{display:inline-block;padding:4px 10px;border-radius:99px;font-size:11px;letter-spacing:.18em;text-transform:uppercase;background:#eaf7ee;color:#0f6b2b}
  .status.failed{background:#fdecec;color:#a11212}
  .status.pending{background:#fdf7e2;color:#8a6f00}
  @media print{
    body{background:#fff;padding:0}
    .page{border:0;border-radius:0;box-shadow:none}
    .no-print{display:none}
  }
</style></head><body>
<div class="page">
  <div class="head">
    <div>
      <div class="brand">${s.companyName}<small>${o.tagline||`Strategic Life Guidance Through Vedic Astrology`}</small></div>
      <div style="margin-top:14px;font-size:12px;color:#555;line-height:1.5">
        ${o.email||``}${o.phone?` · `+o.phone:``}<br/>
        ${o.address||``}
        ${s.gstNumber?`<br/>GSTIN: `+s.gstNumber:``}
      </div>
    </div>
    <div class="invmeta">
      <h2>Tax Invoice</h2>
      <div class="invno">${a.invoiceNumber}</div>
      <div style="margin-top:6px">Issued ${new Date(a.createdAt).toLocaleDateString(`en-IN`,{day:`numeric`,month:`short`,year:`numeric`})}</div>
      <div style="margin-top:12px"><span class="status ${a.status===`Paid`?``:a.status===`Failed`?`failed`:`pending`}">${a.status}</span></div>
    </div>
  </div>

  <div class="grid">
    <div>
      <div class="label">Billed to</div>
      <div class="val" style="font-weight:600">${t.fullName}</div>
      <div style="font-size:13px;color:#555;margin-top:4px">${t.email}<br/>${t.phone}</div>
    </div>
    <div>
      <div class="label">Booking</div>
      <div class="val" style="font-family:Menlo,monospace">${t.bookingId}</div>
      <div style="font-size:13px;color:#555;margin-top:4px">${t.selectedDate} · ${n(t.selectedTime)}</div>
    </div>
  </div>

  <table>
    <thead><tr><th>Description</th><th style="text-align:right">Duration</th><th style="text-align:right">Amount</th></tr></thead>
    <tbody>
      <tr>
        <td>
          <div style="font-weight:600">${t.serviceName}</div>
          <div style="color:#666;font-size:12px;margin-top:2px">Concern: ${t.concernType}</div>
        </td>
        <td style="text-align:right">${t.serviceDuration}</td>
        <td style="text-align:right">${i(l||a.amount)}</td>
      </tr>
    </tbody>
  </table>

  <div class="totals">
    <div class="row"><span>Subtotal</span><span>${i(l||a.amount)}</span></div>
    ${s.gstPercent>0?`<div class="row"><span>GST (${s.gstPercent}%)</span><span>${i(c)}</span></div>`:``}
    <div class="row grand"><span>Total</span><span>${i(a.amount)}</span></div>
  </div>

  <div style="margin-top:32px;padding:14px 16px;border-radius:10px;background:#faf7ee;font-size:12px;color:#5a4a00">
    <strong>Payment</strong> · ${a.method} · ${a.mode.toUpperCase()} mode<br/>
    Order ID: <code>${a.orderId}</code><br/>
    Payment ID: <code>${a.paymentId}</code>
  </div>

  <div class="foot">
    <div>Thank you for choosing ${s.companyName}.</div>
    <div>Page 1 of 1</div>
  </div>

  <div class="no-print" style="text-align:center;margin-top:24px">
    <button onclick="window.print()" style="background:#111;color:#C9A227;border:0;padding:12px 24px;border-radius:99px;font-size:13px;letter-spacing:.14em;cursor:pointer">Print / Save as PDF</button>
  </div>
</div>
</body></html>`}function s(e,t){let n=o(e,t),r=window.open(``,`_blank`,`width=900,height=1000`);r&&(r.document.write(n),r.document.close(),setTimeout(()=>r.focus(),100))}export{a as n,s as t};