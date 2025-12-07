import{B as et,r as k,A as C,C as at,p as nt,c as h,i as a,j as i,k as b,m as E,E as F,G as st,o as c,a as s,q as _,Q as ot,h as y,t as r,Y as it,X as P,Z as R,_ as lt,R as dt,U as rt,e as ct,I as ut,F as U,$ as ht,a0 as gt}from"./index-C8emjbEP.js";import{n as pt}from"./numberUtils-CI8OleRR.js";import{_ as vt}from"./_plugin-vue_export-helper-DlAUqK2U.js";const _t={class:"invoice-detail-container"},mt={class:"header-content"},ft={class:"header-left"},yt={class:"invoice-title"},bt={class:"invoice-meta"},Tt={class:"meta-row"},xt={class:"meta-item"},wt={class:"meta-content"},Dt={class:"meta-value"},Nt={class:"meta-item"},St={class:"meta-content"},$t={class:"meta-value"},Ht={class:"meta-subvalue"},kt={class:"meta-row"},Lt={class:"meta-item"},Ct={class:"meta-content"},Gt={class:"meta-value"},Vt={class:"meta-item"},Kt={class:"meta-content"},Mt={class:"header-actions"},At={class:"view-selector"},It={class:"selector-left"},Bt={class:"selector-right"},jt={class:"table-header"},zt={class:"table-title"},Ot={key:0},Et={key:1},Ft={key:0,style:{"font-style":"italic"}},Pt={key:1},Rt={key:0},Ut={key:1},Qt={key:0},Yt={key:1},qt={key:0,style:{"font-style":"italic"}},Wt={key:1},Jt={key:0},Xt={key:1},Zt={key:0},te={key:1},ee={key:0},ae={key:1},ne={class:"footer-content"},se={class:"note-section"},oe={class:"note-header"},ie={class:"note-text"},le={class:"total-section"},de={class:"total-container"},re={class:"total-amount"},ce={__name:"hoadon-detail-fixed",setup(ue){const M=et(),T=M.params.maHD||M.params[0]||"",l=k({}),A=k([]),I=k([]),$=k("khach"),x=C(()=>$.value==="khach"),B=C(()=>x.value?I.value:A.value),j=C(()=>{const n=Array.isArray(B.value)?B.value.slice():[];return n.sort((t,e)=>{const g=(t.maThuoc||"").toString().toLowerCase(),v=(e.maThuoc||"").toString().toLowerCase();if(g<v)return-1;if(g>v)return 1;const m=new Date(t.hanSuDung||t.HanSuDung||t.hanSuDungGanNhat||t.HanSuDungGanNhat||null),f=new Date(e.hanSuDung||e.HanSuDung||e.hanSuDungGanNhat||e.HanSuDungGanNhat||null),S=Number.isNaN(m.getTime())?0:m.getTime(),d=Number.isNaN(f.getTime())?0:f.getTime();return S-d}),n}),H=k(!1),G=C(()=>{const n=Array.isArray(j.value)?j.value:[],t=[];return n.forEach((e,g)=>{t.push(Object.assign({_rtype:"item",_origIndex:g},e));const v=e.tenLD||e.tenLieuDung||e.TenLieuDung||e.tenLieu||"";t.push({_rtype:"dose",_origIndex:g,__dose:v})}),t}),Q=n=>`${n._rtype}_${n._origIndex}_${n.maThuoc||""}`,Y=({row:n,column:t,rowIndex:e,columnIndex:g})=>{if(!n||n._rtype!=="dose")return[1,1];const v=x.value?8:9;return g===0?[1,1]:g===1?[1,v-1]:[0,0]},D=n=>n==null?"":Number(n).toLocaleString("vi-VN",{style:"currency",currency:"VND"}),N=n=>{if(!n)return"";const t=new Date(n);if(Number.isNaN(t.getTime()))return"";const e=t.getFullYear(),g=String(t.getMonth()+1).padStart(2,"0");return`${String(t.getDate()).padStart(2,"0")}/${g}/${e}`},z=[{value:-3,label:"Chưa hoàn tất xử lý huỷ",type:"danger"},{value:-2,label:"Đã hoàn tất xử lý huỷ",type:"danger"},{value:-1,label:"Huỷ",type:"danger"},{value:0,label:"Đã đặt",type:"info"},{value:1,label:"Đã xác nhận",type:""},{value:2,label:"Đã giao",type:"warning"},{value:3,label:"Đã nhận",type:"success"}],q=n=>{if(n==null)return"";const t=z.find(e=>e.value===n);return t?t.label:String(n)},W=n=>{if(n==null)return"info";const t=z.find(e=>e.value===n);return t?t.type:"info"},J=async()=>{if(T){H.value=!0;try{const n=await E.hoadon.getChiTiet(T),t=n&&n.data&&typeof n.data=="object"?n.data:n,e=t&&t.data?t.data:t;l.value=e&&e.invoice?e.invoice:e||{},A.value=e&&e.items&&Array.isArray(e.items)?e.items:[]}catch(n){console.error("load invoice detail err",n),F.error("Không thể tải chi tiết hóa đơn")}finally{H.value=!1}}},X=async()=>{if(T){H.value=!0;try{const n=await E.hoadon.getChiTietSummary(T),t=n&&n.data&&typeof n.data=="object"?n.data:n,e=t&&t.data?t.data:t;l.value=e&&e.invoice?e.invoice:e||{},I.value=e&&e.summary&&Array.isArray(e.summary)?e.summary:[]}catch(n){console.error("load invoice summary err",n),F.error("Không thể tải tổng hợp hóa đơn")}finally{H.value=!1}}},O=async()=>{x.value?await X():await J()},Z=()=>{const n=G.value||[],t=n.filter(p=>p._rtype==="item"),e=l.value.tongTien||l.value.TongTien||t.reduce((p,w)=>p+(Number(w.thanhTien||w.ThanhTien||w.tongThanhTien||0)||0),0);let g=l.value.tenNV||l.value.TenNV||"",v="/assets/img/logo/favicon.png",m="/assets/img/logo/logo.png";try{v=new URL("/assets/favicon-CojoNmv1.png",import.meta.url).href;try{m=new URL("/assets/logo-C9QqOf5k.png",import.meta.url).href}catch{}}catch{}const f=window.open("","_blank"),S=localStorage.getItem("user");let d=g||"";try{if(S){const p=JSON.parse(S);d=d||p?.hoTen||p?.tenNV||p?.TenNV||p?.TenDangNhap||p?.username||""}}catch{}const V=new Date().toLocaleString("vi-VN"),K=(()=>{let p="",w=0;for(const L of n)if(L._rtype==="item"){w+=1;const u=L;x.value?p+=`
<tr>
<td class="text-center">${w}</td>
<td>${u.maThuoc||""}</td>
<td>${u.tenThuoc||""}</td>
<td class="text-center">${u.tenLoaiDonVi||""}</td>
<td class="text-center">${u.tongSoLuong||""}</td>
<td class="text-right">${D(u.donGiaTrungBinh)||""}</td>
<td class="text-right">${D(u.tongThanhTien)||""}</td>
<td class="text-center">${N(u.hanSuDungGanNhat)||""}</td>
</tr>`:p+=`
<tr>
<td class="text-center">${w}</td>
<td>${u.maThuoc||""}</td>
<td>${u.tenThuoc||""}</td>
<td class="text-center">${u.tenLoaiDonVi||""}</td>
<td class="text-center">${u.soLuong||""}</td>
<td class="text-right">${D(u.donGia||u.DonGia)||""}</td>
<td class="text-right">${D(u.thanhTien||u.ThanhTien)||""}</td>
<td class="text-center">${N(u.hanSuDung||u.HanSuDung)||""}</td>
</tr>`}else if(L._rtype==="dose"){const u=L.__dose||"";p+=`
<tr>
<td colspan="7">Liều dùng: ${u}</td>
</tr>`}return p})(),o=x.value?"TỔNG HỢP HÓA ĐƠN":"CHI TIẾT HÓA ĐƠN",tt=`
    <!DOCTYPE html>
    <html lang="vi">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Hóa đơn - ${T}</title>
      <style>
        body { font-family: 'Times New Roman', serif; margin: 0; padding: 20px; font-size: 13px; }
        .container { max-width: 900px; margin: 0 auto; border: 2px solid #000; padding: 16px; }
        .header { display:flex; gap:12px; align-items:center; justify-content:center; border-bottom: 2px solid #000; padding-bottom: 8px; margin-bottom: 12px; }
        .logo-small { width:100px; max-height:100px; object-fit:contain; margin-right:12px; }
        .company-name { font-size: 20px; font-weight: bold; text-transform: uppercase; margin: 0; }
        .company-info { font-size: 12px; margin: 2px 0; }
        .title { font-size: 18px; font-weight: bold; text-transform: uppercase; margin: 12px 0; text-align: center; }
        .info-section { display:flex; justify-content:space-between; margin-bottom: 12px; }
        table { width:100%; border-collapse: collapse; }
        th, td { border:1px solid #000; padding:6px; vertical-align: top; }
        th { background:#f0f0f0; text-align:center; }
        .text-center { text-align:center; }
        .text-right { text-align:right; }
        .total-section { margin-top:12px; text-align:right; }
        .signature-section { margin-top:24px; display:flex; justify-content:space-between; }
        .signature-box { width:30%; text-align:center; }
        @media print { body { margin:0; } .container { border:none; } }
        .print-info { margin-top: 12px; font-size: 12px; text-align: right; border-top: 1px dashed #000; padding-top: 8px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <img src="${v}" class="logo-small" onerror="if(this.dataset.fallback=='1'){this.style.display='none';}else{this.dataset.fallback='1'; this.src='${m}';}" />
          <div>
            <div class="company-name">NHÀ THUỐC MEDION</div>
            <div class="company-info">Địa chỉ: 140 Lê Trọng Tấn, Tây Thạnh, Tân Phú, TP.HCM</div>
            <div class="company-info">Điện thoại: 0123-456-789</div>
          </div>
        </div>

        <div class="title">${o}</div>

        <div class="info-section">
          <div>
            <div><strong>Mã HĐ:</strong> ${T}</div>
            <div><strong>Ngày:</strong> ${N(l.value.ngayLap||l.value.NgayLap)||""}</div>
            <div><strong>Khách:</strong> ${l.value.tenKH||""}</div>
          </div>
          <div>
            <div><strong>Nhân viên:</strong> ${g}</div>
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th style="width:5%">STT</th>
              <th style="width:10%">Mã thuốc</th>
              <th style="width:40%">Tên thuốc</th>
              <th style="width:10%">Đơn vị</th>
              <th style="width:8%">SL</th>
              <th style="width:12%">Đơn giá</th>
              <th style="width:15%">Thành tiền</th>
              <th style="width:12%">Hạn SD</th>
            </tr>
          </thead>
          <tbody>
            ${K}
          </tbody>
        </table>

        <div class="total-section">
          <div><strong>Tổng cộng:</strong> ${D(e)}</div>
          <div><strong>Bằng chữ:</strong> ${pt(Math.floor(e))} đồng</div>
        </div>

        <div class="signature-section">
          <div class="signature-box">Người lập<br/><div class="signature-line">(Ký, ghi rõ họ tên)</div></div>
          <div class="signature-box">Người giao<br/><div class="signature-line">(Ký, ghi rõ họ tên)</div></div>
          <div class="signature-box">Người nhận<br/><div class="signature-line">(Ký, ghi rõ họ tên)</div></div>
        </div>

        <div class="print-info">
          <div>Thời gian in: ${V}</div>
          <div>Người in: ${d}</div>
        </div>
      </div>
    </body>
    </html>
  `;f.document.write(tt),f.document.close(),f.print()};return at(()=>{O()}),nt($,()=>{O()}),(n,t)=>{const e=b("el-icon"),g=b("el-tag"),v=b("el-button"),m=b("el-card"),f=b("el-radio-button"),S=b("el-radio-group"),d=b("el-table-column"),V=b("el-table"),K=st("loading");return c(),h("div",_t,[a(m,{class:"header-card",shadow:"hover"},{default:i(()=>[s("div",mt,[s("div",ft,[s("div",yt,[a(e,{class:"title-icon"},{default:i(()=>[a(_(ot))]),_:1}),t[2]||(t[2]=s("h2",{class:"title-text"},"Chi tiết Hóa đơn",-1)),a(g,{class:"invoice-code",type:"info"},{default:i(()=>[y(r(l.value.maHD||l.value.maHd||_(T)),1)]),_:1})]),s("div",bt,[s("div",Tt,[s("div",xt,[a(e,{class:"meta-icon"},{default:i(()=>[a(_(it))]),_:1}),s("div",wt,[t[3]||(t[3]=s("span",{class:"meta-label"},"Ngày lập",-1)),s("span",Dt,r(N(l.value.ngayLap||l.value.NgayLap)),1)])]),s("div",Nt,[a(e,{class:"meta-icon"},{default:i(()=>[a(_(P))]),_:1}),s("div",St,[t[4]||(t[4]=s("span",{class:"meta-label"},"Khách hàng",-1)),s("span",$t,r(l.value.tenKH||l.value.tenKh||l.value.TenKH),1),s("span",Ht,r(l.value.diaChiKH||l.value.DiaChiKH||l.value.diachiKH||l.value.diaChi||"Không có địa chỉ"),1)])])]),s("div",kt,[s("div",Lt,[a(e,{class:"meta-icon"},{default:i(()=>[a(_(R))]),_:1}),s("div",Ct,[t[5]||(t[5]=s("span",{class:"meta-label"},"Nhân viên",-1)),s("span",Gt,r(l.value.tenNV||l.value.TenNV||""),1)])]),s("div",Vt,[a(e,{class:"meta-icon"},{default:i(()=>[a(_(lt))]),_:1}),s("div",Kt,[t[6]||(t[6]=s("span",{class:"meta-label"},"Trạng thái",-1)),a(g,{class:"status-tag",size:"default",type:W(l.value.trangThaiGiaoHang??l.value.TrangThaiGiaoHang)},{default:i(()=>[y(r(q(l.value.trangThaiGiaoHang??l.value.TrangThaiGiaoHang)),1)]),_:1},8,["type"])])])])])]),s("div",Mt,[a(v,{class:"action-btn",type:"primary",size:"default",onClick:Z},{default:i(()=>[a(e,null,{default:i(()=>[a(_(dt))]),_:1}),t[7]||(t[7]=y(" In hóa đơn ",-1))]),_:1}),a(v,{class:"action-btn",size:"default",onClick:t[0]||(t[0]=o=>n.$router.back())},{default:i(()=>[a(e,null,{default:i(()=>[a(_(rt))]),_:1}),t[8]||(t[8]=y(" Quay lại ",-1))]),_:1})])])]),_:1}),a(m,{class:"view-selector-card",shadow:"never"},{default:i(()=>[s("div",At,[s("div",It,[t[11]||(t[11]=s("span",{class:"selector-label"},"Chế độ xem:",-1)),a(S,{modelValue:$.value,"onUpdate:modelValue":t[1]||(t[1]=o=>$.value=o),class:"view-mode-group"},{default:i(()=>[a(f,{label:"khach"},{default:i(()=>[a(e,null,{default:i(()=>[a(_(P))]),_:1}),t[9]||(t[9]=y(" Khách hàng ",-1))]),_:1}),a(f,{label:"nhanvien"},{default:i(()=>[a(e,null,{default:i(()=>[a(_(R))]),_:1}),t[10]||(t[10]=y(" Nhân viên ",-1))]),_:1})]),_:1},8,["modelValue"])]),s("div",Bt,[a(g,{class:"display-mode-tag",type:"info",effect:"light"},{default:i(()=>[y(r($.value==="khach"?"Hiển thị tổng hợp":"Hiển thị chi tiết"),1)]),_:1})])])]),_:1}),a(m,{class:"table-card",shadow:"hover"},{header:i(()=>[s("div",jt,[s("h3",zt,[a(e,null,{default:i(()=>[a(_(ht))]),_:1}),y(" "+r(x.value?"Tổng hợp sản phẩm":"Chi tiết sản phẩm"),1)]),a(g,{class:"item-count",type:"success",effect:"light"},{default:i(()=>[y(r(Math.floor(G.value.length/2))+" sản phẩm ",1)]),_:1})])]),default:i(()=>[ct((c(),ut(V,{data:G.value,class:"modern-table","element-loading-text":"Đang tải dữ liệu...","span-method":Y,"row-key":Q,stripe:"",border:""},{default:i(()=>[a(d,{label:"STT",width:"90",align:"center"},{default:i(({row:o})=>[o._rtype==="item"?(c(),h("span",Ot,r(o._origIndex+1),1)):(c(),h("span",Et,"Liều dùng:"))]),_:1}),x.value?(c(),h(U,{key:0},[a(d,{prop:"maThuoc",label:"Mã thuốc",width:"110"},{default:i(({row:o})=>[o._rtype==="dose"?(c(),h("span",Ft,"Liều dùng: "+r(o.__dose),1)):(c(),h("span",Pt,r(o.maThuoc),1))]),_:1}),a(d,{prop:"tenThuoc",label:"Tên thuốc","min-width":"240","show-overflow-tooltip":""},{default:i(({row:o})=>[o._rtype==="dose"?(c(),h("span",Rt," ")):(c(),h("span",Ut,r(o.tenThuoc),1))]),_:1}),a(d,{prop:"tenLoaiDonVi",label:"Đơn vị",width:"120"}),a(d,{prop:"tongSoLuong",label:"Tổng SL",width:"120",align:"right"}),a(d,{prop:"donGiaTrungBinh",label:"Đơn giá TB",width:"140",align:"right"}),a(d,{prop:"tongThanhTien",label:"Thành tiền",width:"160",align:"right"}),a(d,{label:"Hạn SD",width:"140",align:"center"},{default:i(({row:o})=>[o._rtype==="dose"?(c(),h("span",Qt," ")):(c(),h("span",Yt,r(N(o.hanSuDungGanNhat||o.hanSuDung||o.HanSuDung||o.HanSuDungGanNhat)),1))]),_:1})],64)):(c(),h(U,{key:1},[a(d,{prop:"maThuoc",label:"Mã thuốc",width:"140"},{default:i(({row:o})=>[o._rtype==="dose"?(c(),h("span",qt,"Liều dùng: "+r(o.__dose),1)):(c(),h("span",Wt,r(o.maThuoc),1))]),_:1}),a(d,{prop:"tenThuoc",label:"Tên thuốc","min-width":"220","show-overflow-tooltip":""},{default:i(({row:o})=>[o._rtype==="dose"?(c(),h("span",Jt," ")):(c(),h("span",Xt,r(o.tenThuoc),1))]),_:1}),a(d,{prop:"maLo",label:"Mã lô",width:"120"},{default:i(({row:o})=>[o._rtype==="dose"?(c(),h("span",Zt," ")):(c(),h("span",te,r(o.maLo),1))]),_:1}),a(d,{label:"Hạn SD",width:"140",align:"center"},{default:i(({row:o})=>[o._rtype==="dose"?(c(),h("span",ee," ")):(c(),h("span",ae,r(N(o.hanSuDung||o.HanSuDung)),1))]),_:1}),a(d,{prop:"soLuong",label:"Số lượng",width:"120",align:"right"}),a(d,{prop:"tenLoaiDonVi",label:"Đơn vị",width:"120",align:"center"}),a(d,{prop:"donGia",label:"Đơn giá",width:"120",align:"right"}),a(d,{prop:"thanhTien",label:"Thành tiền",width:"140",align:"right"})],64))]),_:1},8,["data"])),[[K,H.value]])]),_:1}),a(m,{class:"footer-card",shadow:"hover"},{default:i(()=>[s("div",ne,[s("div",se,[s("div",oe,[a(e,{class:"note-icon"},{default:i(()=>[a(_(gt))]),_:1}),t[12]||(t[12]=s("span",{class:"note-label"},"Ghi chú",-1))]),s("p",ie,r(l.value.ghiChu||l.value.GhiChu||"Không có ghi chú"),1)]),s("div",le,[s("div",de,[t[13]||(t[13]=s("div",{class:"total-label"},"Tổng thanh toán",-1)),s("div",re,r(D(l.value.tongTien||l.value.TongTien||0)),1)])])])]),_:1})])}}},ve=vt(ce,[["__scopeId","data-v-a03fe137"]]);export{ve as default};
