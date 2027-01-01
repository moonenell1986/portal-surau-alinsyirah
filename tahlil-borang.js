/* Borang tahlil kosong (PDF A4) dijana dalam pelayar. Memerlukan kop.js */
window.janaBorangTahlil=async function(h,m,d){
  d=d||null;
  function ms(s){ return s?new Date(s).toLocaleString('ms-MY',{timeZone:'Asia/Kuala_Lumpur',day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit',hour12:true}):''; }
  function tk(s){ if(!s) return ''; var p=s.split('-'); return new Date(Date.UTC(+p[0],+p[1]-1,+p[2])).toLocaleDateString('ms-MY',{timeZone:'UTC',day:'numeric',month:'long',year:'numeric'}); }
  var c=document.createElement('div'); pasangKop(c,true);
  function e(t,css,tag){ var x=document.createElement(tag||'div'); x.textContent=t; x.style.cssText=css||''; c.appendChild(x); return x; }
  function baris(label,tinggi,val){ var d2=document.createElement('div'); d2.style.cssText='display:flex;align-items:flex-end;margin:'+(tinggi||14)+'px 0 0'; var l=document.createElement('span'); l.textContent=label; l.style.cssText='white-space:nowrap;padding-right:8px'; var g=document.createElement('span'); g.style.cssText='flex:1;border-bottom:1px solid #000;min-height:18px;padding-left:4px;font-weight:700'; if(val) g.textContent=val; d2.appendChild(l); d2.appendChild(g); c.appendChild(d2); }
  e('BORANG TAHLIL RAMADAN '+h+'H/'+m+'M','font-weight:800;text-align:center;font-size:1.1em;margin:4px 0 14px');
  e('BUTIRAN PEMOHON','font-weight:700;margin-bottom:2px');
  baris('NAMA :',14,d&&d.nama); baris('ALAMAT :',14,d&&d.alamat); baris(''); baris('NO. H/P :',14,d&&d.no_hp);
  e('SENARAI NAMA ARWAH','font-weight:700;margin-top:18px');
  for(var i=1;i<=7;i++) baris(i+'.',10,d&&d.arwah&&d.arwah[i-1]);
  var hr=document.createElement('div'); hr.style.cssText='border-top:2px solid #000;margin:18px 0 10px'; c.appendChild(hr);
  e('Bersama ini disertakan sumbangan ikhlas sebanyak RM '+(d&&d.sumbangan!=null?Number(d.sumbangan).toFixed(2):'________')+' untuk tujuan di atas.','margin-bottom:34px');
  var t=document.createElement('div'); t.style.cssText='display:flex;justify-content:space-between;margin-bottom:10px'; ['.............................................\nTandatangan Pemohon','..........................\nTarikh'+(d?': '+ms(d.dihantar||d.created_at):'')].forEach(function(x){ var s=document.createElement('div'); s.style.cssText='white-space:pre-line'; s.textContent=x; t.appendChild(s); }); c.appendChild(t);
  var hr2=hr.cloneNode(); c.appendChild(hr2);
  e('REKOD PENGURUSAN SURAU','text-align:center;text-decoration:underline;margin:8px 0 14px');
  var r=document.createElement('div'); r.style.cssText='display:flex;gap:20px'; [['NAMA PENERIMA :',d&&d.status==='diterima'?d.nama_penerima:''],['TARIKH TERIMA :',d&&d.status==='diterima'?ms(d.tarikh_terima):'']].forEach(function(x){ var s=document.createElement('div'); s.style.cssText='flex:1;display:flex;align-items:flex-end'; var a=document.createElement('span'); a.textContent=x[0]; a.style.cssText='white-space:nowrap;padding-right:6px'; var b=document.createElement('span'); b.style.cssText='flex:1;border-bottom:1px solid #000;min-height:18px;padding-left:4px;font-weight:700'; if(x[1]) b.textContent=x[1]; s.appendChild(a); s.appendChild(b); r.appendChild(s); }); c.appendChild(r);
  if(d){ baris('NO. RUJUKAN :',10,d.rujukan); baris('JUMLAH DITERIMA (RM) :',10,d.status==='diterima'&&d.sumbangan_diterima!=null?Number(d.sumbangan_diterima).toFixed(2):''); baris('TARIKH BACAAN TAHLIL :',10,tk(d.tarikh_bacaan)); }
  return window.sediakanPdf(c,{fontPt:11,lineHeight:1.3,muatSatu:true},d?('Borang Tahlil '+d.rujukan):('Borang Tahlil Ramadan '+h+'H '+m+'M'));
};
