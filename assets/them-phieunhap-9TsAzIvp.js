import{r as N,u as ra,A as Q,p as ma,C as pa,B as ga,m as y,E as G,c as z,i as l,j as u,k as v,l as va,o as T,a as m,h as w,F as E,s as O,I as S,d as R,t as _,q as $,O as fa,S as W,U as La,W as Ta,R as Va,X as Da}from"./index-C8emjbEP.js";import{n as Ca}from"./numberUtils-CI8OleRR.js";import{_ as Na}from"./_plugin-vue_export-helper-DlAUqK2U.js";const ya={class:"add-phieunhap-container"},_a={class:"card-header"},ba={class:"header-left"},Ga={class:"header-desc"},wa={class:"header-right"},Sa={class:"items-section"},Pa={class:"item-two-lines"},Ma={class:"medicine-option"},ka={class:"medicine-option-name"},$a={class:"medicine-option-ingredient"},Ba={class:"expanded-row"},Ua={class:"expanded-left"},Aa={class:"expanded-right"},za={class:"remaining-text"},Ia={class:"price-text",style:{display:"block","text-align":"right"}},Ha={class:"price-text",style:{display:"block","text-align":"right"}},Ka={class:"items-footer"},Ra={key:0,class:"total-section"},ja={class:"total-row"},Ya={class:"total-amount"},qa={class:"form-actions"},Ea={__name:"them-phieunhap",setup(Oa){const X=N(null),J=ga();va();const A=ra(),j=N(!1),P=N(""),L=N(!1),Y=N([]),M=N([]),I=N([]),H=N(!1),t=N({maPN:"",ngayNhap:new Date,maNCC:null,maNV:A.currentUser?.MaNV||"",tongTien:0,ghiChu:"",items:[{maCTPN:"",maThuoc:null,soLuong:1,donGia:0,donGiaBan:null,thanhTien:0,hanSuDung:null,maLoaiDonViNhap:"",ghiChu:""}]}),k=e=>!e&&e!==0?"":Number(e).toLocaleString("vi-VN",{style:"currency",currency:"VND"}),Z=Q(()=>{const e=t.value.ngayNhap?new Date(t.value.ngayNhap):new Date,n=o=>String(o).padStart(2,"0");return`${n(e.getDate())}/${n(e.getMonth()+1)}/${e.getFullYear()} ${n(e.getHours())}:${n(e.getMinutes())}`}),F=Q(()=>t.value.items.reduce((e,n)=>e+(n.thanhTien||0),0));ma(()=>t.value.items,e=>{e.forEach(n=>{n.thanhTien=(n.soLuong||0)*(n.donGia||0)}),t.value.tongTien=F.value},{deep:!0});const x=async()=>{try{const e=await y.nhacungcap.getAll(),n=e&&e.data&&e.data.data?e.data.data:e.data||[];Y.value=(Array.isArray(n)?n:[]).map(o=>({maNCC:o.maNCC||o.MaNCC||o.id||null,tenNCC:o.tenNCC||o.TenNCC||o.ten||o.name||"",sdt:o.sdt||o.SDT||o.phone||o.soDienThoai||"",raw:o}))}catch(e){console.error(e)}},aa=e=>{const n=e?.tenNCC||e?.TenNCC||e?.ten||e?.name||"",o=e?.sdt||e?.SDT||e?.phone||e?.soDienThoai||"";return o?`${n} — ${o}`:n},na=async()=>{try{const e=await y.thuoc.getAll(),n=e&&e.data&&e.data.data?e.data.data:e.data||[];M.value=(Array.isArray(n)?n:[]).map(o=>({maThuoc:o.maThuoc||o.MaThuoc||o.id||null,tenThuoc:o.tenThuoc||o.TenThuoc||o.ten||o.name||"",thanhPhan:o.thanhPhan||o.ThanhPhan||o.thanhPhanDescription||o.moTa||"",urlAnh:o.urlAnh||o.UrlAnh||o.image||"",soLuongCon:o.soLuongCon??o.soLuongTon??o.tonKho??o.ton??null,raw:o})),I.value=[...M.value]}catch(e){console.error(e)}},ea=e=>{H.value=!0;const n=String(e||"").toLowerCase().trim();if(!n){I.value=[...M.value],H.value=!1;return}I.value=M.value.filter(o=>(o.tenThuoc||"").toLowerCase().includes(n)||(o.thanhPhan||"").toLowerCase().includes(n)||(o.maThuoc||"").toLowerCase().includes(n)),H.value=!1},oa=()=>{const e={maCTPN:"",maThuoc:null,soLuong:1,donGia:0,donGiaBan:null,thanhTien:0,hanSuDung:null,maLoaiDonViNhap:"",ghiChu:""};t.value.items.push(e),t.value.items=Array.isArray(t.value.items)?[...t.value.items]:[e],console.log("addItem called, items count =",t.value.items.length)},ta=e=>{t.value.items.splice(e,1)},ia=e=>{if(!e.maThuoc)return;const n=M.value.find(o=>o.maThuoc===e.maThuoc);n&&(e.soLuongCon=n.soLuongCon??e.soLuongCon??0),y.thuoc.getGiaThuocs(e.maThuoc).then(o=>{const c=o&&o.data&&o.data.data?o.data.data:o.data||o,V=Array.isArray(c)?c:Array.isArray(c?.giaThuocs)?c.giaThuocs:[];e.giaThuocs=V.map(a=>({maGiaThuoc:a.maGiaThuoc||a.MaGiaThuoc||null,maLoaiDonVi:a.maLoaiDonVi||a.maLoaiDonVi||a.maLoaiDonVi||a.maLoaiDonVi||a.maLoaiDonVi||a.maLoaiDonVi||a.maLoaiDonVi||a.maLoaiDonVi||a.maLoaiDonVi||a.maLoaiDonVi||a.maLoaiDonVi||a.maLoaiDonVi||a.maLoaiDonVi||a.maLoaiDonVi||a.maLoaiDonVi||a.maLoaiDonVi||a.maLoaiDonVi||a.maLoaiDonVi||a.maLoaiDonVi||a.maLoaiDonVi||a.maLoaiDonVi||a.maLoaiDonVi||a.maLoaiDonVi||a.maLoaiDonVi||a.maLoaiDonVi||a.maLoaiDonVi||a.maLoaiDonVi||a.maLoaiDonVi||a.maLoaiDonVi||a.maLoaiDonVi||a.maLoaiDonVi||a.maLoaiDonVi||a.maLoaiDonVi||a.maLoaiDonVi,tenLoaiDonVi:a.tenLoaiDonVi||a.tenLoaiDonVi||a.tenLoaiDonVi||a.tenLoaiDonVi||a.tenLoaiDonVi||a.tenLoaiDonVi||a.tenLoaiDonVi||a.tenLoaiDonVi||a.tenLoaiDonVi||a.tenLoaiDonVi||a.tenLoaiDonVi||a.tenLoaiDonVi||a.tenLoaiDonVi||a.tenLoaiDonVi||a.tenLoaiDonVi||a.tenLoaiDonVi||a.tenLoaiDonVi||a.tenLoaiDonVi||a.tenLoaiDonVi||a.tenLoaiDonVi||a.tenLoaiDonVi||a.tenLoaiDonVi||a.tenLoaiDonVi||a.tenLoaiDonVi||a.tenLoaiDonVi||a.tenLoaiDonVi||a.tenLoaiDonVi||a.tenLoaiDonVi||a.tenLoaiDonVi||a.tenLoaiDonVi||a.tenLoaiDonVi||a.tenLoaiDonVi||a.tenLoaiDonVi||a.tenLoaiDonVi,soLuong:a.soLuong??a.SoLuong??null,donGia:a.donGia??a.DonGia??0,trangThai:a.trangThai??a.TrangThai??!0,soLuongCon:a.soLuongCon??a.SoLuongCon??0,raw:a}));const f=e.giaThuocs.find(a=>a.trangThai)||e.giaThuocs[0];f&&(e.maLoaiDonViNhap=f.maLoaiDonVi,e.donGiaBan=f.donGia??e.donGiaBan??null,e.soLuongCon=f.soLuongCon??e.soLuongCon??0)}).catch(o=>{console.error("getGiaThuocs error",o)})},la=e=>{if(!e||!e.maLoaiDonViNhap)return;const n=(e.giaThuocs||[]).find(o=>o.maLoaiDonVi===e.maLoaiDonViNhap);n&&(e.donGiaBan=n.donGia??e.donGiaBan??null,e.soLuongCon=n.soLuongCon??e.soLuongCon??0)},sa=e=>{if(!e)return"";const n=M.value.find(o=>o.maThuoc===e||o.MaThuoc===e);return n?n.tenThuoc||n.TenThuoc||"":String(e)},ua=e=>{if(e==null)return"-";if(e.soLuongCon!=null&&e.soLuongCon!=="")return e.soLuongCon;const n=M.value.find(o=>o.maThuoc===e.maThuoc||o.MaThuoc===e.maThuoc);return n?n.soLuongCon??n.soLuongTon??n.soLuong??n.tonKho??n.ton??"-":"-"},da=async()=>{const e=A.currentUser;if(e?.MaNV)try{const o=(await y.nhanvien.getById(e.MaNV)).data;P.value=o?.hoTen||o?.tenNV||o?.TenNV||o?.hoVaTen||e.TenDangNhap||""}catch(n){console.error("Không lấy được thông tin nhân viên:",n),P.value=e?.TenDangNhap||""}},ha=async()=>{if(!t.value.maNCC){G.error("Vui lòng chọn nhà cung cấp");return}j.value=!0;const e={maPN:t.value.maPN,ngayNhap:t.value.ngayNhap?new Date(t.value.ngayNhap).toISOString():new Date().toISOString(),maNCC:t.value.maNCC,maNV:t.value.maNV,tongTien:t.value.tongTien,ghiChu:t.value.ghiChu,chiTietPhieuNhaps:t.value.items.map(n=>({maCTPN:n.maCTPN,maThuoc:n.maThuoc,soLuong:Number(n.soLuong)||0,donGia:Number(n.donGia)||0,thanhTien:Number(n.thanhTien)||0,hanSuDung:n.hanSuDung?new Date(n.hanSuDung).toISOString():null,maLoaiDonViNhap:n.maLoaiDonViNhap,ghiChu:n.ghiChu}))};try{if(t.value.maPN){const n=await y.phieunhap.updatePhieuNhap(t.value.maPN,e),o=n&&n.data&&typeof n.data=="object"?n.data:n;if(o&&o.status===-1){G.error(o.message||"Lỗi khi cập nhật phiếu nhập");return}G.success("Cập nhật phiếu nhập thành công"),L.value=!0}else{const n=await y.phieunhap.addPhieuNhap(e),o=n&&n.data&&typeof n.data=="object"?n.data:n;if(o&&o.status===-1){G.error(o.message||"Lỗi khi lưu phiếu nhập");return}G.success("Thêm phiếu nhập thành công"),L.value=!0}}catch(n){console.error(n),G.error("Không thể lưu phiếu nhập")}finally{j.value=!1}},ca=()=>{try{const e=t.value||{},n=(e.items||[]).map((h,B)=>{const b=sa(h.maThuoc)||h.maThuoc||"",U=(h.giaThuocs||[]).find(K=>K.maLoaiDonVi===h.maLoaiDonViNhap||K.maGiaThuoc===h.maLoaiDonViNhap),q=U?U.tenLoaiDonVi||U.tenLoai||U.maLoaiDonVi:h.maLoaiDonViNhap||"";return{idx:B+1,maThuoc:h.maThuoc||"",name:b,unitName:q,donGia:Number(h.donGia)||0,soLuong:Number(h.soLuong)||0,thanhTien:Number(h.thanhTien)||0}}),o=n.map(h=>`
      <tr>
        <td class="text-center">${h.idx}</td>
        <td class="text-center">${h.maThuoc}</td>
        <td>${h.name}</td>
        <td class="text-center">${h.unitName}</td>
        <td class="text-center">${h.soLuong}</td>
        <td class="text-right">${k(h.donGia)}</td>
        <td class="text-right">${k(h.thanhTien)}</td>
      </tr>
    `).join(""),c=Ca(Math.floor(e.tongTien||0)),V=n.length,f=n.reduce((h,B)=>h+(Number(B.soLuong)||0),0),a=P.value||A.currentUser?.TenDangNhap||A.currentUser?.ten||A.currentUser?.HoTen||"",r=new Date().toLocaleString("vi-VN");let g="",D="";try{const h=document&&document.getElementById&&document.getElementById("app-logo");h&&h.src&&(g=h.src)}catch{}try{const h=new URL("/assets/favicon-CojoNmv1.png",import.meta.url).href;g||(g=h),D=new URL("/assets/logo-C9QqOf5k.png",import.meta.url).href}catch{g||(g="/assets/img/logo/favicon.png"),D||(D="/assets/img/logo/logo.png")}const d=`
      <!DOCTYPE html>
      <html lang="vi">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Phiếu Nhập - ${e.maPN||""}</title>
        <style>
          body { font-family: 'Times New Roman', serif; margin: 0; padding: 20px; font-size: 14px; line-height: 1.4; }
          .container { max-width: 800px; margin: 0 auto; border: 2px solid #000; padding: 20px; }
          .header { text-align: center; border-bottom: 2px solid #000; padding-bottom: 10px; margin-bottom: 20px; display:flex; gap:12px; align-items:center; justify-content:center; }
          .logo-small { width:90px; height:90px; object-fit:contain; margin-right:10px; }
          .company-name { font-size: 22px; font-weight: bold; text-transform: uppercase; margin: 0; }
          .company-info { font-size: 12px; margin: 4px 0; }
          .title { font-size: 20px; font-weight: bold; text-transform: uppercase; margin: 16px 0; text-align: center; }
          .info-section { display: flex; justify-content: space-between; margin-bottom: 16px; }
          .info-group { flex: 1; margin: 0 8px; }
          .info-label { font-weight: bold; display: inline-block; width: 120px; }
          table { width: 100%; border-collapse: collapse; margin: 12px 0; table-layout: fixed; }
          th, td { border: 1px solid #000; padding: 8px; text-align: left; vertical-align: top; font-size:13px; word-break: break-word; white-space: normal; overflow-wrap: anywhere; }
          th { background-color: #f0f0f0; font-weight: bold; text-align: center; }
          .text-center { text-align: center; }
          .text-right { text-align: right; }
          .total-section { margin: 12px 0; padding: 10px; border: 1px solid #000; background-color: #f9f9f9; }
          .total-label { font-weight: bold; font-size: 16px; }
          .total-amount { font-weight: bold; font-size: 18px; color: #d32f2f; }
          .total-words { font-weight: bold; font-size: 14px; color: #0f172a; }
          .signature-section { margin-top: 28px; display: flex; justify-content: space-between; }
          .signature-box { width: 30%; text-align: center; }
          .signature-line { border-top: 1px solid #000; margin-top: 40px; padding-top: 5px; }
          .print-info { margin-top: 12px; font-size: 12px; text-align: right; border-top: 1px dashed #000; padding-top: 10px; }
          @media print { body { margin: 0; } .container { border: none; } }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <img src="${g}" class="logo-small" onerror="if(this.dataset.fallback=='1'){this.style.display='none';}else{this.dataset.fallback='1'; this.src='${D}';}" />
            <div>
              <div class="company-name">NHÀ THUỐC MEDION</div>
              <div class="company-info">Địa chỉ: 140 Lê Trọng Tấn, Tân Phú, Thành phố Hồ Chí Minh</div>
              <div class="company-info">Điện thoại: (028) 1234-5678 | Email: medion@thuoc.com</div>
              <div class="company-info">MST: 0123456789</div>
            </div>
          </div>

          <div class="title">PHIẾU NHẬP HÀNG</div>

          <div class="info-section">
            <div class="info-group">
              <div><span class="info-label">Mã phiếu:</span> ${e.maPN||""}</div>
              <div><span class="info-label">Ngày nhập:</span> ${e.ngayNhap?new Date(e.ngayNhap).toLocaleString("vi-VN"):""}</div>
              <div><span class="info-label">Nhà cung cấp:</span> ${Y.value.find(h=>(h.maNCC||h.MaNCC)==e.maNCC)?.tenNCC||e.maNCC||""}</div>
            </div>
            <div class="info-group">
              <div><span class="info-label">Nhân viên:</span> ${P.value||e.maNV||""}</div>
              <div><span class="info-label">Số mặt hàng:</span> ${V}</div>
              <div><span class="info-label">Tổng số lượng:</span> ${f}</div>
            </div>
          </div>

          <table>
            <thead>
              <tr>
                <th style="width:5%">STT</th>
                <th style="width:12%">Mã thuốc</th>
                <th style="width:33%">Tên thuốc</th>
                <th style="width:10%">Đơn vị</th>
                <th style="width:8%">Số lượng</th>
                <th style="width:12%">Đơn giá</th>
                <th style="width:20%">Thành tiền</th>
              </tr>
            </thead>
            <tbody>
              ${o}
            </tbody>
          </table>

          <div class="total-section">
            <div class="text-right">
              <span class="total-label">Tổng cộng: </span>
              <span class="total-amount">${k(e.tongTien||0)}</span>
            </div>
            <div class="text-right" style="margin-top:10px;">
              <span class="total-label">Bằng chữ: </span>
              <span class="total-words">${c||"Không"} đồng</span>
            </div>
            <div class="text-right" style="margin-top:10px;">
              <span class="total-label">Số lượng hàng: </span>
              <span class="total-words">${V} mặt hàng</span>
            </div>
          </div>

          <div class="signature-section">
            <div class="signature-box">
              <div>Người lập phiếu</div>
              <div class="signature-line">(Ký, ghi rõ họ tên)</div>
            </div>
            <div class="signature-box">
              <div>Thủ kho</div>
              <div class="signature-line">(Ký, ghi rõ họ tên)</div>
            </div>
            <div class="signature-box">
              <div>Kế toán</div>
              <div class="signature-line">(Ký, ghi rõ họ tên)</div>
            </div>
          </div>

          <div class="print-info">
            <div>Thời gian in: ${r}</div>
            <div>Nhân viên in: ${a}</div>
          </div>
        </div>
      </body>
      </html>
    `,s=window.open("","_blank");s.document.write(d),s.document.close(),s.focus(),setTimeout(()=>{try{s.print()}catch(h){console.error(h)}},400)}catch(e){console.error("printPhieu error",e),G.error("Không thể in phiếu")}};return pa(async()=>{await Promise.all([x(),na(),da()]);const e=J.query.maPN;if(e)try{const n=await y.phieunhap.getChiTietByMaPN(e),o=n&&n.data&&n.data.data?n.data.data:n.data||n,c=o.phieuNhap||o.PhieuNhap||o.phieu||o||null,V=o.chiTiet||o.ChiTiet||o.chiTietPN||o.items||[];c&&(t.value.maPN=c.maPN||c.MaPN||c.maPhieu||t.value.maPN,t.value.ngayNhap=c.ngayNhap||c.NgayNhap||t.value.ngayNhap,t.value.maNCC=c.maNCC||c.MaNCC||c.maNhaCungCap||t.value.maNCC,t.value.maNV=c.maNV||c.MaNV||t.value.maNV,t.value.tongTien=c.tongTien||c.TongTien||t.value.tongTien,t.value.ghiChu=c.ghiChu||c.GhiChu||c.note||t.value.ghiChu);const f=Array.isArray(V)?V.map(a=>({maCTPN:a.maCTPN||a.MaCTPN||a.MACTPN||a.id||"",maThuoc:a.maThuoc||a.MaThuoc||a.MA_THUOC||null,soLuong:a.soLuong!==void 0?a.soLuong:a.SoLuong!==void 0?a.SoLuong:1,donGia:a.donGia!==void 0?a.donGia:a.DonGia!==void 0?a.DonGia:0,donGiaBan:a.donGiaBan!==void 0?a.donGiaBan:a.DonGiaBan!==void 0?a.DonGiaBan:null,thanhTien:a.thanhTien!==void 0?a.thanhTien:a.ThanhTien!==void 0?a.ThanhTien:(a.soLuong||a.SoLuong)&&(a.donGia||a.DonGia)?(a.soLuong||a.SoLuong)*(a.donGia||a.DonGia):0,hanSuDung:a.hanSuDung||a.HanSuDung||a.hanSuDungStr||null,maLoaiDonViNhap:a.maLoaiDonViNhap||a.MaLoaiDonVi||a.maLoaiDonVi||a.maDonVi||"",ghiChu:a.ghiChu||a.GhiChu||a.note||"",giaThuocs:[]})):[];await Promise.all(f.map(async a=>{try{const r=await y.thuoc.getGiaThuocs(a.maThuoc),g=r&&r.data&&r.data.data?r.data.data:r.data||r,D=Array.isArray(g)?g:Array.isArray(g?.giaThuocs)?g.giaThuocs:[];a.giaThuocs=D.map(s=>({maGiaThuoc:s.maGiaThuoc||s.MaGiaThuoc||null,maLoaiDonVi:s.maLoaiDonVi||s.maLoaiDonVi||s.maLoaiDonVi||null,tenLoaiDonVi:s.tenLoaiDonVi||s.TenLoaiDonVi||s.tenLoaiDonVi||s.tenLoaiDonVi||"",soLuong:s.soLuong??s.SoLuong??null,donGia:s.donGia??s.DonGia??0,trangThai:s.trangThai??s.TrangThai??!0,soLuongCon:s.soLuongCon??s.SoLuongCon??0,raw:s}));const d=a.giaThuocs.find(s=>s.trangThai)||a.giaThuocs[0];d&&(a.maLoaiDonViNhap=a.maLoaiDonViNhap||d.maLoaiDonVi,a.donGiaBan=d.donGia??a.donGiaBan??null,a.soLuongCon=d.soLuongCon??a.soLuongCon??0)}catch(r){console.warn("prefetch giaThuocs failed",r)}})),t.value.items=f.length?f:t.value.items,await Promise.all(t.value.items.map(async a=>{if(a.maThuoc)try{const r=await y.thuoc.getGiaThuocs(a.maThuoc),g=r&&r.data&&r.data.data?r.data.data:r.data||r,D=Array.isArray(g)?g:[];if(a.giaThuocs=D.map(d=>({maGiaThuoc:d.maGiaThuoc||d.MaGiaThuoc||null,maLoaiDonVi:d.maLoaiDonVi||d.MaLoaiDonVi||d.maLoaiDonVi||"",tenLoaiDonVi:d.tenLoaiDonVi||d.TenLoaiDonVi||d.tenLoai||"",soLuong:d.soLuong??d.SoLuong??null,donGia:d.donGia??d.DonGia??0,trangThai:d.trangThai??d.TrangThai??!0,soLuongCon:d.soLuongCon??d.SoLuongCon??0,raw:d})),a.maLoaiDonViNhap){const d=a.giaThuocs.find(s=>s.maLoaiDonVi===a.maLoaiDonViNhap||s.maGiaThuoc===a.maLoaiDonViNhap);d&&(a.maLoaiDonViNhap=d.maLoaiDonVi,a.donGiaBan=d.donGia??a.donGiaBan??null,a.soLuongCon=d.soLuongCon??a.soLuongCon??0)}else{const d=a.giaThuocs.find(s=>s.trangThai)||a.giaThuocs[0];d&&(a.maLoaiDonViNhap=d.maLoaiDonVi,a.donGiaBan=d.donGia??a.donGiaBan??null,a.soLuongCon=d.soLuongCon??a.soLuongCon??0)}}catch(r){console.error("load giaThuocs for edit error",r)}}))}catch(n){console.error("Không tải được chi tiết phiếu nhập:",n),G.error("Không tải được chi tiết phiếu nhập")}}),(e,n)=>{const o=v("el-icon"),c=v("el-tag"),V=v("el-divider"),f=v("el-input"),a=v("el-form-item"),r=v("el-col"),g=v("el-option"),D=v("el-select"),d=v("el-row"),s=v("el-table-column"),h=v("el-date-picker"),B=v("el-input-number"),b=v("el-button"),U=v("el-table"),q=v("el-form"),K=v("el-card");return T(),z("div",ya,[l(K,{class:"main-card",shadow:"never"},{header:u(()=>[m("div",_a,[m("div",ba,[l(o,{class:"header-icon"},{default:u(()=>[l($(W))]),_:1}),m("div",null,[m("h3",null,_(t.value.maPN?"Sửa Phiếu Nhập":"Thêm Phiếu Nhập Hàng"),1),m("p",Ga,_(t.value.maPN?"Chỉnh sửa phiếu nhập":"Tạo phiếu nhập mới cho nhà thuốc"),1)])]),m("div",wa,[l(c,{type:"info",size:"small"},{default:u(()=>[l(o,null,{default:u(()=>[l($(Da))]),_:1}),w(" "+_(P.value||"Chưa xác định"),1)]),_:1})])])]),default:u(()=>[l(q,{model:t.value,ref_key:"formRef",ref:X,"label-width":"120px",class:"phieu-form"},{default:u(()=>[l(V,null,{default:u(()=>[...n[5]||(n[5]=[w("Thông tin phiếu nhập",-1)])]),_:1}),l(d,{gutter:20},{default:u(()=>[l(r,{span:8},{default:u(()=>[l(a,{label:"Ngày nhập",required:""},{default:u(()=>[l(f,{value:Z.value,readonly:"",style:{width:"100%"}},null,8,["value"])]),_:1})]),_:1}),l(r,{span:8},{default:u(()=>[l(a,{label:"Nhà cung cấp",required:""},{default:u(()=>[l(D,{modelValue:t.value.maNCC,"onUpdate:modelValue":n[0]||(n[0]=i=>t.value.maNCC=i),disabled:L.value,placeholder:"Chọn hoặc nhập nhà cung cấp",filterable:"",clearable:"","allow-create":"",style:{width:"100%"}},{default:u(()=>[(T(!0),z(E,null,O(Y.value,i=>(T(),S(g,{key:i.maNCC||i.MaNCC||i.id,label:aa(i),value:i.maNCC||i.MaNCC||i.id},null,8,["label","value"]))),128))]),_:1},8,["modelValue","disabled"])]),_:1})]),_:1}),l(r,{span:8},{default:u(()=>[l(a,{label:"Nhân viên nhập"},{default:u(()=>[l(f,{modelValue:P.value,"onUpdate:modelValue":n[1]||(n[1]=i=>P.value=i),readonly:"",style:{width:"100%"}},null,8,["modelValue"])]),_:1})]),_:1})]),_:1}),l(d,{gutter:20},{default:u(()=>[l(r,{span:24},{default:u(()=>[l(a,{label:"Ghi chú"},{default:u(()=>[l(f,{modelValue:t.value.ghiChu,"onUpdate:modelValue":n[2]||(n[2]=i=>t.value.ghiChu=i),type:"textarea",rows:2,placeholder:"Nhập ghi chú cho phiếu nhập (tùy chọn)",maxlength:"500","show-word-limit":""},null,8,["modelValue"])]),_:1})]),_:1})]),_:1}),l(V,null,{default:u(()=>[...n[6]||(n[6]=[w("Danh sách mặt hàng",-1)])]),_:1}),m("div",Sa,[l(U,{data:t.value.items,border:"",size:"small",fit:!0,"default-expand-all":!0,style:{width:"100%","margin-top":"16px"},"empty-text":"Chưa có mặt hàng nào"},{default:u(()=>[l(s,{type:"index",label:"STT",width:"60",align:"center","header-class-name":"col-header"}),l(s,{label:"Thuốc","min-width":"140",required:"","header-class-name":"col-header"},{default:u(({row:i,$index:p})=>[m("div",Pa,[l(D,{modelValue:i.maThuoc,"onUpdate:modelValue":C=>i.maThuoc=C,disabled:L.value,filterable:"",remote:"","reserve-keyword":"",placeholder:"Chọn thuốc","remote-method":ea,loading:H.value,"value-key":"maThuoc",onChange:C=>ia(i),clearable:"",class:"item-top-select"},{default:u(()=>[(T(!0),z(E,null,O(I.value,C=>(T(),S(g,{key:C.maThuoc,label:C.tenThuoc,value:C.maThuoc},{default:u(()=>[m("div",Ma,[m("div",ka,_(C.tenThuoc),1),m("div",$a,_((C.thanhPhan||"").slice(0,80)),1)])]),_:2},1032,["label","value"]))),128))]),_:1},8,["modelValue","onUpdate:modelValue","disabled","loading","onChange"])])]),_:1}),l(s,{type:"expand"},{default:u(({row:i})=>[m("div",Ba,[m("div",Ua,[l(a,{label:"Hạn sử dụng",class:"no-label"},{default:u(()=>[l(h,{modelValue:i.hanSuDung,"onUpdate:modelValue":p=>i.hanSuDung=p,disabled:L.value,type:"date",placeholder:"Hạn sử dụng",format:"DD/MM/YYYY","value-format":"YYYY-MM-DD",style:{width:"100%"}},null,8,["modelValue","onUpdate:modelValue","disabled"])]),_:2},1024)]),m("div",Aa,[l(a,{label:"Ghi chú",class:"no-label"},{default:u(()=>[l(f,{modelValue:i.ghiChu,"onUpdate:modelValue":p=>i.ghiChu=p,disabled:L.value,placeholder:"Ghi chú",maxlength:"200",class:"note-control"},null,8,["modelValue","onUpdate:modelValue","disabled"])]),_:2},1024)])])]),_:1}),l(s,{label:"Đơn vị nhập","min-width":"80","header-class-name":"col-header"},{default:u(({row:i})=>[l(D,{modelValue:i.maLoaiDonViNhap,"onUpdate:modelValue":p=>i.maLoaiDonViNhap=p,disabled:L.value,placeholder:"Chọn đơn vị",clearable:"",filterable:"",style:{width:"100%"},onChange:p=>la(i)},{default:u(()=>[(T(!0),z(E,null,O(i.giaThuocs||[],p=>(T(),S(g,{key:p.maGiaThuoc||p.maLoaiDonVi,label:p.tenLoaiDonVi+(p.soLuong?" ("+p.soLuong+")":""),value:p.maLoaiDonVi},null,8,["label","value"]))),128))]),_:2},1032,["modelValue","onUpdate:modelValue","disabled","onChange"])]),_:1}),l(s,{label:"SL Còn",width:"70",align:"center","header-class-name":"col-header"},{default:u(({row:i})=>[m("span",za,_(ua(i)),1)]),_:1}),l(s,{label:"Giá bán",width:"120",align:"right","header-class-name":"col-header"},{default:u(({row:i})=>[m("span",Ia,_(i.donGiaBan!=null?k(i.donGiaBan):i.donGia!=null?k(i.donGia):"-"),1)]),_:1}),l(s,{label:"Số lượng",width:"110",required:"","header-class-name":"col-header"},{default:u(({row:i})=>[l(B,{modelValue:i.soLuong,"onUpdate:modelValue":p=>i.soLuong=p,disabled:L.value,min:1,max:9999,"controls-position":"right",style:{width:"100%"}},null,8,["modelValue","onUpdate:modelValue","disabled"])]),_:1}),l(s,{label:"Đơn giá (VNĐ)","min-width":"100",required:"","header-class-name":"col-header"},{default:u(({row:i})=>[l(B,{modelValue:i.donGia,"onUpdate:modelValue":p=>i.donGia=p,disabled:L.value,min:0,step:1e3,precision:0,"controls-position":"right",style:{width:"100%"}},null,8,["modelValue","onUpdate:modelValue","disabled"])]),_:1}),l(s,{label:"Thành tiền","min-width":"90","header-class-name":"col-header"},{default:u(({row:i})=>[m("span",Ha,_(k(i.thanhTien)),1)]),_:1}),l(s,{label:"Thao tác",width:"70",align:"center","header-class-name":"col-header"},{default:u(({row:i,$index:p})=>[L.value?R("",!0):(T(),S(b,{key:0,size:"small",type:"danger",circle:"",onClick:C=>ta(p),icon:$(fa),title:"Xóa"},null,8,["onClick","icon"]))]),_:1})]),_:1},8,["data"]),m("div",Ka,[L.value?R("",!0):(T(),S(b,{key:0,type:"primary",size:"small",onClick:oa,icon:$(W)},{default:u(()=>[...n[7]||(n[7]=[w(" Thêm mặt hàng ",-1)])]),_:1},8,["icon"]))]),t.value.items.length>0?(T(),z("div",Ra,[l(V),m("div",ja,[n[8]||(n[8]=m("div",{class:"total-label"},"Tổng tiền phiếu nhập:",-1)),m("div",Ya,_(k(F.value)),1)])])):R("",!0)]),l(V),m("div",qa,[l(b,{onClick:n[3]||(n[3]=i=>e.$router.back()),size:"large",icon:$(La)},{default:u(()=>[...n[9]||(n[9]=[w(" Quay lại ",-1)])]),_:1},8,["icon"]),L.value?(T(),S(b,{key:1,type:"warning",size:"large",onClick:n[4]||(n[4]=i=>L.value=!1)},{default:u(()=>[...n[11]||(n[11]=[w(" Chỉnh sửa lại ",-1)])]),_:1})):(T(),S(b,{key:0,type:"primary",size:"large",onClick:ha,loading:j.value,icon:$(Ta)},{default:u(()=>[...n[10]||(n[10]=[w(" Lưu phiếu nhập ",-1)])]),_:1},8,["loading","icon"])),L.value?(T(),S(b,{key:2,type:"primary",size:"large",onClick:ca,icon:$(Va)},{default:u(()=>[...n[12]||(n[12]=[w(" In phiếu ",-1)])]),_:1},8,["icon"])):R("",!0)])]),_:1},8,["model"])]),_:1})])}}},Xa=Na(Ea,[["__scopeId","data-v-9c0f1fdc"]]);export{Xa as default};
