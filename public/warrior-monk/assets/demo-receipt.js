import './jspdf.umd.min.js';

export function downloadReceipt(rows,id) {
  const pdf = new window.jspdf.jsPDF();
  pdf.setFillColor('#fffaf0').rect(0,0,210,297,'F');
  pdf.setDrawColor('#b58b3c').rect(12,12,186,273);
  pdf.setTextColor('#795012').setFont('times','bold').setFontSize(26).text('Warrior Monk Astrology',24,38);
  pdf.setFont('helvetica','bold').setFontSize(13).text('DEMO RECEIPT  /  FREE PREVIEW',24,53);
  rows.forEach(([label,value],i)=>{
    value=value.replace('₹','INR ');
    const y=78+i*17;
    pdf.setFontSize(10).setTextColor('#795012').text(label,24,y);
    pdf.setFontSize(12).setTextColor('#241c10');
    if(/[^ -~]/.test(value)){
      const c=document.createElement('canvas');
      c.width=1320;c.height=100;
      const ctx=c.getContext('2d');
      ctx.font='bold 50px sans-serif';
      ctx.fillStyle='#241c10';
      ctx.fillText(value,0,67,1310);
      pdf.addImage(c,'PNG',70,y-5.6,110,8.33);
    } else pdf.text(value,70,y,{maxWidth:110});
  });
  pdf.setFontSize(11).text('Simulated payment only. No money was charged.',24,250);
  pdf.text('No appointment was reserved. This is not a tax invoice.',24,258);
  pdf.save(id+'.pdf');
}
