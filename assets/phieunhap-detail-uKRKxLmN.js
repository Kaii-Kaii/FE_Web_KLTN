import{u as A,B as I,r as _,A as j,C as B,c as D,i as e,j as o,k as f,m as L,l as E,G as O,o as M,e as K,a,t as u,h as m,q as w,U as R,V as F,R as q}from"./index-C8emjbEP.js";import{n as Q}from"./numberUtils-CI8OleRR.js";import{_ as W}from"./_plugin-vue_export-helper-DlAUqK2U.js";const Y={class:"admin-phieunhap-detail"},J={class:"detail-header"},X={class:"detail-header-left"},Z={class:"detail-sub"},tt={class:"detail-header-actions"},nt={"element-loading-text":"Đang tải..."},et={class:"top-section"},at={class:"meta-left"},ot={class:"meta-card"},it={class:"value"},st={class:"meta-card"},lt={class:"value"},dt={class:"meta-card"},rt={class:"value"},ct={class:"meta-right"},ht={class:"total-highlight"},ut={class:"value"},pt={class:"muted"},gt={__name:"phieunhap-detail",setup(mt){const C=I(),S=E(),V=A(),y=C.params.maPN||C.query.maPN||"",T=_(!1),l=_(null),p=_([]),x=j(()=>Array.isArray(p.value)?p.value.reduce((t,n)=>{const s=n&&(Number(n.thanhTien)||Number(n.thanhTien)===0)?Number(n.thanhTien):n&&n.soLuong&&n.donGia?Number(n.soLuong)*Number(n.donGia):0;return t+(Number.isFinite(s)?s:0)},0):0),b=t=>{if(!t)return"";const n=typeof t=="string"?new Date(t):t;if(Number.isNaN(n.getTime()))return"";const s=n.getFullYear(),d=String(n.getMonth()+1).padStart(2,"0"),h=String(n.getDate()).padStart(2,"0");return`${s}-${d}-${h}`},v=t=>!t&&t!==0?"":Number(t).toLocaleString("vi-VN",{style:"currency",currency:"VND"}),$=()=>{l.value&&l.value.maPN&&navigator.clipboard.writeText(l.value.maPN).then(()=>{ElMessage.success("Đã sao chép mã phiếu")}).catch(()=>{ElMessage.error("Không thể sao chép")})},k=async()=>{const t=V.currentUser;console.log("Current user:",t),console.log("User properties:",Object.keys(t||{}));let n=t?.TenDangNhap||"";if(t?.MaNV)try{const c=(await L.nhanvien.getById(t.MaNV)).data;n=c?.hoTen||c?.tenNV||c?.TenNV||c?.hoVaTen||t.TenDangNhap||""}catch(i){console.error("Không lấy được thông tin nhân viên:",i)}let s="/assets/img/logo/favicon.png",d="/assets/img/logo/logo.png";try{s=new URL("/assets/favicon-CojoNmv1.png",import.meta.url).href;try{d=new URL("/assets/logo-C9QqOf5k.png",import.meta.url).href}catch{}}catch{}const h=window.open("","_blank"),r=`
    <!DOCTYPE html>
    <html lang="vi">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Phiếu Nhập - ${l.value?.maPN||""}</title>
      <style>
        body { font-family: 'Times New Roman', serif; margin: 0; padding: 20px; font-size: 14px; line-height: 1.4; }
        .container { max-width: 800px; margin: 0 auto; border: 2px solid #000; padding: 20px; }
        .header { display:flex; gap:12px; align-items:center; justify-content:center; border-bottom: 2px solid #000; padding-bottom: 10px; margin-bottom: 20px; }
        .logo-small { width:120px; max-height:120px; object-fit:contain; margin-right:12px; }
        .company-name { font-size: 26px; font-weight: bold; text-transform: uppercase; margin: 0; }
        .company-info { font-size: 12px; margin: 5px 0; }
        .title { font-size: 24px; font-weight: bold; text-transform: uppercase; margin: 20px 0; text-align: center; }
        .info-section { display: flex; justify-content: space-between; margin-bottom: 20px; }
        .info-group { flex: 1; margin: 0 10px; }
        .info-label { font-weight: bold; display: inline-block; width: 120px; }
        table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        th, td { border: 1px solid #000; padding: 8px; text-align: left; vertical-align: top; }
        th { background-color: #f0f0f0; font-weight: bold; text-align: center; }
        .text-center { text-align: center; }
        .text-right { text-align: right; }
        .total-section { margin: 20px 0; padding: 10px; border: 1px solid #000; background-color: #f9f9f9; }
        .total-label { font-weight: bold; font-size: 16px; }
        .total-amount { font-weight: bold; font-size: 18px; color: #d32f2f; }
        .total-words { font-weight: bold; font-size: 16px; color: #0f172a; }
        .signature-section { margin-top: 40px; display: flex; justify-content: space-between; }
        .signature-box { width: 30%; text-align: center; }
        .signature-line { border-top: 1px solid #000; margin-top: 40px; padding-top: 5px; }
        .print-info { margin-top: 20px; font-size: 12px; text-align: right; border-top: 1px dashed #000; padding-top: 10px; }
        @media print { body { margin: 0; } .container { border: none; } }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header" style="display:flex; gap:12px; align-items:center; justify-content:center;">
          <img src="${s}" class="logo-small" onerror="if(this.dataset.fallback=='1'){this.style.display='none';}else{this.dataset.fallback='1'; this.src='${d}';}" />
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
            <div><span class="info-label">Mã phiếu:</span> ${l.value?.maPN||""}</div>
            <div><span class="info-label">Ngày nhập:</span> ${b(l.value?.ngayNhap)||""}</div>
          </div>
          <div class="info-group">
            <div><span class="info-label">Nhà cung cấp:</span> ${l.value?.tenNCC||""}</div>
            <div><span class="info-label">Nhân viên nhập:</span> ${l.value?.tenNV||""}</div>
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th style="width: 5%;">STT</th>
              <th style="width: 10%;">Mã thuốc</th>
              <th style="width: 25%;">Tên thuốc</th>
              <th style="width: 10%;">Đơn vị</th>
              <th style="width: 8%;">Số lượng</th>
              <th style="width: 12%;">Đơn giá</th>
              <th style="width: 15%;">Thành tiền</th>
              <th style="width: 15%;">Hạn dùng</th>
            </tr>
          </thead>
          <tbody>
            ${p.value.map((i,c)=>`
              <tr>
                <td class="text-center">${c+1}</td>
                <td>${i.maThuoc||""}</td>
                <td>${i.tenThuoc||""}</td>
                <td class="text-center">${i.tenLoaiDonVi||""}</td>
                <td class="text-center">${i.soLuong||""}</td>
                <td class="text-right">${v(i.donGia)||""}</td>
                <td class="text-right">${v(i.thanhTien)||""}</td>
                <td class="text-center">${b(i.hanSuDung)||""}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>

        <div class="total-section">
          <div class="text-right">
            <span class="total-label">Tổng cộng: </span>
            <span class="total-amount">${v(x.value)||""}</span>
          </div>
          <div class="text-right" style="margin-top: 10px;">
            <span class="total-label">Bằng chữ: </span>
            <span class="total-words">${Q(Math.floor(x.value))} đồng</span>
          </div>
          <div class="text-right" style="margin-top: 10px;">
            <span class="total-label">Số lượng hàng: </span>
            <span class="total-words">${p.value.length} mặt hàng</span>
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
          <div>Thời gian in: ${new Date().toLocaleString("vi-VN")}</div>
          <div>Nhân viên in: ${n}</div>
        </div>
      </div>
    </body>
    </html>
  `;h.document.write(r),h.document.close(),h.print()},P=t=>t?{maPN:t.maPN||t.MaPN||t.MaPhieu||t.MAPN||"",ngayNhap:t.ngayNhap||t.NgayNhap||t.NgayNhapStr||t.ngayNhapStr||t.NgayNhap||null,tenNV:t.tenNV||t.TenNV||t.hoTen||t.HoTen||t.nguoiLap||"",tenNCC:t.tenNCC||t.TenNCC||t.tenNhaCungCap||t.TenNhaCungCap||t.tenNCC||"",tongTien:t.tongTien||t.TongTien||t.tongTienVND||t.TongTienVND||t.tongTien||0,ghiChu:t.ghiChu||t.GhiChu||t.note||t.ghi_chu||"",__raw:t}:null,G=t=>{if(!t)return null;const n=t.maCTPN||t.MaCTPN||t.MACTPN||t.maCT||t.MaCT||"",s=t.maThuoc||t.MaThuoc||t.MA_THUOC||"",d=t.tenThuoc||t.TenThuoc||t.TEN_THUOC||t.ten||"",h=t.tenLoaiDonVi||t.tenLoaiDon||t.TenLoaiDonVi||t.tenDonVi||t.loaiDonVi||t.tenLoai||"",r=t.maLo||t.MaLo||t.MaLO||t.maLoThuoc||"",i=t.hanSuDung||t.HanSuDung||t.hanSuDungStr||t.HSD||null,c=t.soLuong!==void 0?t.soLuong:t.SoLuong!==void 0?t.SoLuong:t.soLuongCon!==void 0?t.soLuongCon:0,N=t.donGia!==void 0?t.donGia:t.DonGia!==void 0?t.DonGia:0,g=t.thanhTien!==void 0?t.thanhTien:t.ThanhTien!==void 0?t.ThanhTien:c!==void 0&&N!==void 0?c*N:0,z=t.ghiChu||t.GhiChu||t.note||t.ghi_chu||"";return{maCTPN:n,maThuoc:s,tenThuoc:d,tenLoaiDonVi:h,maLo:r,hanSuDung:i,soLuong:c,donGia:N,thanhTien:g,ghiChu:z,__raw:t}},H=async()=>{if(y){T.value=!0;try{const t=await L.phieunhap.getChiTietByMaPN(decodeURIComponent(y)),n=t&&t.data&&t.data.data?t.data.data:t.data||{},s=n.phieuNhap||n.PhieuNhap||n.phieu||n||null,d=n.chiTiet||n.ChiTiet||n.chiTietPN||[];l.value=P(s)||P({maPN:y})||null,p.value=Array.isArray(d)?d.map(G):[]}catch(t){console.error(t),ElMessage.error("Không lấy được chi tiết phiếu nhập")}finally{T.value=!1}}};B(()=>{H()});const U=()=>S.back();return(t,n)=>{const s=f("el-icon"),d=f("el-button"),h=f("el-tooltip"),r=f("el-table-column"),i=f("el-table"),c=f("el-card"),N=O("loading");return M(),D("div",Y,[e(c,{class:"admin-card"},{header:o(()=>[a("div",J,[a("div",X,[n[1]||(n[1]=a("h3",null,"Chi tiết Phiếu Nhập",-1)),a("div",Z,[n[0]||(n[0]=m("Mã phiếu: ",-1)),a("strong",null,u(l.value?.maPN),1)])]),a("div",tt,[e(d,{type:"default",onClick:U},{icon:o(()=>[e(s,null,{default:o(()=>[e(w(R))]),_:1})]),default:o(()=>[n[2]||(n[2]=m(" Quay lại ",-1))]),_:1}),e(h,{content:"Sao chép mã phiếu",placement:"top"},{default:o(()=>[e(d,{type:"primary",onClick:$},{icon:o(()=>[e(s,null,{default:o(()=>[e(w(F))]),_:1})]),default:o(()=>[n[3]||(n[3]=m(" Sao chép ",-1))]),_:1})]),_:1}),e(h,{content:"In phiếu",placement:"top"},{default:o(()=>[e(d,{type:"success",onClick:k},{icon:o(()=>[e(s,null,{default:o(()=>[e(w(q))]),_:1})]),default:o(()=>[n[4]||(n[4]=m(" In ",-1))]),_:1})]),_:1})])])]),default:o(()=>[K((M(),D("div",nt,[a("div",et,[a("div",at,[a("div",ot,[n[5]||(n[5]=a("span",{class:"label"},"Ngày nhập",-1)),a("span",it,u(b(l.value?.ngayNhap)),1)]),a("div",st,[n[6]||(n[6]=a("span",{class:"label"},"Nhà cung cấp",-1)),a("span",lt,u(l.value?.tenNCC),1)]),a("div",dt,[n[7]||(n[7]=a("span",{class:"label"},"Nhân viên",-1)),a("span",rt,u(l.value?.tenNV),1)])]),a("div",ct,[a("div",ht,[n[8]||(n[8]=a("span",{class:"label"},"Tổng tiền",-1)),a("span",ut,u(v(x.value)),1),a("div",pt,u(p.value.length)+" mặt hàng",1)])])]),e(i,{data:p.value,style:{width:"100%","margin-top":"20px"}},{default:o(()=>[e(r,{prop:"maCTPN",label:"Mã CTPN",width:"160"}),e(r,{prop:"maLo",label:"Mã lô",width:"140"}),e(r,{prop:"tenThuoc",label:"Tên thuốc",width:"360"}),e(r,{prop:"tenLoaiDonVi",label:"Loại đơn vị",width:"120"}),e(r,{prop:"soLuong",label:"Số lượng",width:"100"}),e(r,{prop:"donGia",label:"Đơn giá",width:"120"},{default:o(({row:g})=>[m(u(v(g.donGia)),1)]),_:1}),e(r,{prop:"thanhTien",label:"Thành tiền",width:"140"},{default:o(({row:g})=>[m(u(v(g.thanhTien)),1)]),_:1}),e(r,{label:"Hạn sử dụng",width:"140"},{default:o(({row:g})=>[m(u(b(g.hanSuDung)),1)]),_:1}),e(r,{prop:"ghiChu",label:"Ghi chú",width:"200"})]),_:1},8,["data"])])),[[N,T.value]])]),_:1})])}}},bt=W(gt,[["__scopeId","data-v-bdd7263a"]]);export{bt as default};
