/* Borang tahlil kosong (PDF A4) dijana dalam pelayar. Memerlukan kop.js */
window.janaBorangTahlil=async function(h,m){
  var c=document.createElement('div'); pasangKop(c,true);
  function e(t,css,tag){ var x=document.createElement(tag||'div'); x.textContent=t; x.style.cssText=css||''; c.appendChild(x); return x; }
  function baris(label,tinggi){ var d=document.createElement('div'); d.style.cssText='display:flex;align-items:flex-end;margin:'+(tinggi||14)+'px 0 0'; var l=document.createElement('span'); l.textContent=label; l.style.cssText='white-space:nowrap;padding-right:8px'; var g=document.createElement('span'); g.style.cssText='flex:1;border-bottom:1px solid #000;height:18px'; d.appendChild(l); d.appendChild(g); c.appendChild(d); }
  e('BORANG TAHLIL RAMADAN '+h+'H/'+m+'M','font-weight:800;text-align:center;font-size:1.1em;margin:4px 0 14px');
  e('BUTIRAN PEMOHON','font-weight:700;margin-bottom:2px');
  baris('NAMA :'); baris('ALAMAT :'); baris(''); baris('NO. H/P :');
  e('SENARAI NAMA ARWAH','font-weight:700;margin-top:18px');
  for(var i=1;i<=7;i++) baris(i+'.',10);
  var hr=document.createElement('div'); hr.style.cssText='border-top:2px solid #000;margin:18px 0 10px'; c.appendChild(hr);
  e('Bersama ini disertakan sumbangan ikhlas sebanyak RM ________ untuk tujuan di atas.','margin-bottom:34px');
  var t=document.createElement('div'); t.style.cssText='display:flex;justify-content:space-between;margin-bottom:10px'; ['.............................................\nTandatangan Pemohon','..........................\nTarikh'].forEach(function(x){ var s=document.createElement('div'); s.style.cssText='white-space:pre-line'; s.textContent=x; t.appendChild(s); }); c.appendChild(t);
  var hr2=hr.cloneNode(); c.appendChild(hr2);
  e('REKOD PENGURUSAN SURAU','text-align:center;text-decoration:underline;margin:8px 0 14px');
  var r=document.createElement('div'); r.style.cssText='display:flex;gap:20px'; [['NAMA PENERIMA :'],['TARIKH TERIMA :']].forEach(function(x){ var s=document.createElement('div'); s.style.cssText='flex:1;display:flex;align-items:flex-end'; var a=document.createElement('span'); a.textContent=x[0]; a.style.cssText='white-space:nowrap;padding-right:6px'; var b=document.createElement('span'); b.style.cssText='flex:1;border-bottom:1px solid #000;height:18px'; s.appendChild(a); s.appendChild(b); r.appendChild(s); }); c.appendChild(r);
  return window.sediakanPdf(c,{fontPt:11,lineHeight:1.3,muatSatu:true},'Borang Tahlil Ramadan '+h+'H '+m+'M');
};
