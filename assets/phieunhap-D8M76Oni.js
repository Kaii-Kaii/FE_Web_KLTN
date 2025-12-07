import{r as c,u as ht,p as O,A as mt,C as gt,c as E,i,j as m,k as g,m as S,l as vt,G as ft,o as w,a as s,e as Nt,F as q,s as G,I as H,q as T,Q as Ct,h as z,R as yt,t as bt,M as xt,N as wt,O as Tt,S as Vt,E as V,H as _t}from"./index-C8emjbEP.js";import{n as Dt}from"./numberUtils-CI8OleRR.js";import{_ as Mt}from"./_plugin-vue_export-helper-DlAUqK2U.js";const kt={class:"admin-phieunhap"},St={class:"header-content"},$t={class:"filter-container"},Pt={class:"filter-group"},zt={class:"filter-item"},At={class:"filter-item"},Lt={class:"filter-item"},Bt={class:"filter-item"},Ut={class:"filter-item"},Et={class:"filter-actions"},Ht={class:"table-action-cell"},Yt={__name:"phieunhap",setup(jt){const Q=(()=>{try{return new URL("/assets/favicon-CojoNmv1.png",import.meta.url).href}catch{return""}})(),W=(()=>{try{return new URL("/assets/logo-C9QqOf5k.png",import.meta.url).href}catch{return""}})(),_=c([]),h=c([]),Y=new Date,C=c(new Date(Y.getFullYear(),Y.getMonth(),1)),y=c(new Date),$=c(""),b=c(null),x=c(""),D=c(1),M=c(10),A=vt(),Z=ht(),v=c([]),f=c([]),L=c(0),B=c(!1),j=c(!1),F=c(!1),I=e=>{if(!e)return;const t=typeof e=="string"?new Date(e):e instanceof Date?e:new Date(e);if(Number.isNaN(t.getTime()))return;const l=String(t.getMonth()+1).padStart(2,"0"),a=String(t.getDate()).padStart(2,"0");return`${t.getFullYear()}-${l}-${a}`},R=e=>{Array.isArray(e)&&e.sort((t,l)=>{const a=(t&&(t.maPN||t.MaPN||"")).toString();return(l&&(l.maPN||l.MaPN||"")).toString().localeCompare(a,void 0,{numeric:!0,sensitivity:"base"})})},k=async()=>{B.value=!0;const e={},t=I(C.value),l=I(y.value);t&&(e.startDate=t),l&&(e.endDate=l),x.value&&(e.maNV=x.value),b.value&&(e.maNCC=b.value);try{const a=await S.phieunhap.getByDateRange(e);if(a&&a.data){const u=a.data&&a.data.data?a.data.data:a.data||[];_.value=Array.isArray(u)?u:[],h.value=Array.isArray(_.value)?_.value.slice():[],R(h.value),L.value=h.value.length}}catch(a){console.error(a),_.value=[]}finally{B.value=!1}},J=async()=>{j.value=!0;try{const e=await S.nhacungcap.getAll();v.value=e&&e.data&&e.data.data?e.data.data:e.data||[],Array.isArray(v.value)&&v.value.length>0&&(v.value=v.value.map(t=>({id:t.id||t.maNCC||t.MaNCC||null,maNCC:t.maNCC||t.MaNCC||t.id||null,tenNCC:t.tenNCC||t.tenNhaCungCap||t.TenNCC||t.ten||"",__raw:t})))}catch(e){console.error(e),v.value=[{id:1,tenNCC:"Công ty Dược ABC"},{id:2,tenNCC:"Nhà thuốc XYZ"},{id:3,tenNCC:"Dược phẩm DEF"}]}finally{j.value=!1}},tt=async()=>{F.value=!0;try{const e=await S.nhanvien.getAll();f.value=e&&e.data&&e.data.data?e.data.data:e.data||[],Array.isArray(f.value)&&f.value.length>0&&(f.value=f.value.map(t=>({id:t.id||t.maNV||t.MaNV||t.MANV||null,maNV:t.maNV||t.MaNV||t.MANV||t.id||null,tenNV:t.tenNV||t.hoTen||t.hoten||t.TenNV||t.Ten||"",__raw:t})))}catch(e){console.error(e),f.value=[{id:1,tenNV:"Nguyễn Văn A"},{id:2,tenNV:"Trần Thị B"},{id:3,tenNV:"Lê Văn C"}]}finally{F.value=!1}},P=e=>!e&&e!==0?"":Number(e).toLocaleString("vi-VN",{style:"currency",currency:"VND"}),N=e=>{if(!e)return"";const t=typeof e=="string"?new Date(e):e;if(Number.isNaN(t.getTime()))return"";const l=t.getFullYear(),a=String(t.getMonth()+1).padStart(2,"0"),u=String(t.getDate()).padStart(2,"0");return`${l}-${a}-${u}`},et=()=>{const e=($.value||"").toLowerCase().trim(),t=b.value,l=(x.value||"").toLowerCase().trim();h.value=_.value.filter(a=>{let u=!0;e&&(u=(a.maPN||"").toLowerCase().includes(e)||(a.tenNCC||a.TenNCC||"").toLowerCase().includes(e));let o=!0;t&&(o=(a.maNCC||a.MaNCC||a.nhaCungCap||"").toString()===t.toString()||(a.tenNCC||a.TenNCC||"").toLowerCase().includes((t&&v.value.find(p=>(p.maNCC||p.MaNCC)==t)?.tenNCC||"").toLowerCase()));let r=!0;return l&&(r=[a.nhanVien||a.tenNV||a.TenNV||a.maNV||a.MaNV||a.nguoiLap||a.createdBy||""].map(d=>(d||"").toString().toLowerCase()).some(d=>d.includes(l))),u&&o&&r}),R(h.value),D.value=1,L.value=h.value.length};let X=null;O($,e=>{clearTimeout(X),X=setTimeout(()=>{et()},350)});const at=mt(()=>{const e=(D.value-1)*M.value;return h.value.slice(e,e+M.value)}),nt=e=>{const t=e&&(e.maPN||e.MaPN||e.id)||e||"";t&&A.push({name:"admin-phieunhap-detail",params:{maPN:t}})};gt(()=>{J(),tt(),k()}),O([C,y,b,x],()=>{k()});const lt=()=>{A.push("/admin/phieunhap/them")},it=e=>{const t=e&&(e.maPN||e.MaPN||e.id);if(!t){V.error("Không xác định mã phiếu để sửa");return}A.push({path:"/admin/phieunhap/them",query:{maPN:t}})},ot=async e=>{const t=e&&(e.maPN||e.MaPN||e.id||e);if(!t){V.error("Không xác định mã phiếu để xóa");return}try{await _t.confirm("Bạn có chắc chắn muốn xóa phiếu nhập này?","Xác nhận xóa",{confirmButtonText:"Xóa",cancelButtonText:"Hủy",type:"warning"});const l=await S.phieunhap.deletePhieuNhap(t),a=l&&l.data&&typeof l.data=="object"?l.data:l;if(a&&a.status===-1){V.error(a.message||"Xóa phiếu nhập thất bại");return}V.success("Xóa phiếu nhập thành công"),k()}catch(l){l&&l!=="cancel"&&(console.error("deleteItem error",l),V.error(l&&l.message?l.message:"Xóa phiếu nhập thất bại"))}},st=e=>{M.value=e,k()},rt=e=>{D.value=e,k()},dt=()=>{const e=h.value.reduce((d,U)=>d+(Number(U.tongTien)||0),0),t=h.value.length,l="DANH SÁCH PHIẾU NHẬP",a=`Từ ngày: ${N(C.value)||""}, Đến ngày: ${N(y.value)||""}, Tổng số phiếu: ${t}, Tổng tiền: ${P(e)}`,o="\uFEFF"+[l,a,"",["Mã phiếu","Ngày nhập","Nhà cung cấp","Nhân viên","Tổng tiền","Ghi chú"].join(","),...h.value.map(d=>[d.maPN||"",N(d.ngayNhap)||"",d.tenNCC||"",d.tenNV||"",P(d.tongTien)||"",d.ghiChu||d.GhiChu||""].join(","))].join(`
`),r=new Blob([o],{type:"text/csv;charset=utf-8;"}),p=document.createElement("a");p.href=URL.createObjectURL(r),p.download="danh-sach-phieu-nhap.csv",p.click(),V.success("Đã xuất file Excel")},ct=async()=>{const e=Z.currentUser;console.log("Current user:",e),console.log("User properties:",Object.keys(e||{}));let t=e?.TenDangNhap||"";if(e?.MaNV)try{const r=(await S.nhanvien.getById(e.MaNV)).data;t=r?.hoTen||r?.tenNV||r?.TenNV||r?.hoVaTen||e.TenDangNhap||""}catch(o){console.error("Không lấy được thông tin nhân viên:",o)}const l=h.value.reduce((o,r)=>o+(Number(r.tongTien)||0),0),a=window.open("","_blank"),u=`
    <!DOCTYPE html>
    <html lang="vi">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Danh sách Phiếu Nhập</title>
      <style>
        body { font-family: 'Times New Roman', serif; margin: 0; padding: 20px; font-size: 14px; line-height: 1.4; }
        .container { max-width: 1000px; margin: 0 auto; border: 2px solid #000; padding: 20px; }
        .header { display:flex; align-items:center; justify-content:center; gap:8px; border-bottom: 2px solid #000; padding-bottom: 10px; margin-bottom: 20px; }
        .company-name { font-size: 28px; font-weight: bold; text-transform: uppercase; margin: 0; }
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
        <div class="header">
                <img src="${Q}" onerror="this.onerror=null;this.src='${W}'" style="width:86px;height:auto;margin-right:6px;flex:0 0 auto;" />
                <div style="flex:0 1 auto;min-width:0;text-align:left;">
                  <div class="company-name">NHÀ THUỐC MEDION</div>
                  <div class="company-info">Địa chỉ: 140 Lê Trọng Tấn, Tân Phú, Thành phố Hồ Chí Minh</div>
                  <div class="company-info">Điện thoại: (028) 1234-5678 | Email: medion@thuoc.com</div>
                  <div class="company-info">MST: 0123456789</div>
                </div>
              </div>

        <div class="title">DANH SÁCH PHIẾU NHẬP</div>

        <div class="info-section">
          <div class="info-group">
            <div><span class="info-label">Từ ngày:</span> ${N(C.value)||""}</div>
            <div><span class="info-label">Đến ngày:</span> ${N(y.value)||""}</div>
          </div>
          <div class="info-group">
            <div><span class="info-label">Tổng số phiếu:</span> ${h.value.length}</div>
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th style="width: 5%;">STT</th>
              <th style="width: 15%;">Mã phiếu</th>
              <th style="width: 15%;">Ngày nhập</th>
              <th style="width: 25%;">Nhà cung cấp</th>
              <th style="width: 20%;">Nhân viên</th>
              <th style="width: 20%;">Tổng tiền</th>
            </tr>
          </thead>
          <tbody>
            ${h.value.map((o,r)=>`
              <tr>
                <td class="text-center">${r+1}</td>
                <td>${o.maPN||""}</td>
                <td class="text-center">${N(o.ngayNhap)||""}</td>
                <td>${o.tenNCC||""}</td>
                <td>${o.tenNV||""}</td>
                <td class="text-right">${P(o.tongTien)||""}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>

        <div class="total-section">
          <div class="text-right">
            <span class="total-label">Tổng cộng: </span>
            <span class="total-amount">${P(l)||""}</span>
          </div>
          <div class="text-right" style="margin-top: 10px;">
            <span class="total-label">Bằng chữ: </span>
            <span class="total-words">${Dt(Math.floor(l))} đồng</span>
          </div>
        </div>

        <div class="signature-section">
          <div class="signature-box">
            <div>Người lập danh sách</div>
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
          <div>Nhân viên in: ${t}</div>
        </div>
      </div>
    </body>
    </html>
  `;a.document.write(u),a.document.close(),a.print()};return(e,t)=>{const l=g("el-button"),a=g("el-date-picker"),u=g("el-option"),o=g("el-select"),r=g("el-input"),p=g("el-table-column"),d=g("el-table"),U=g("el-pagination"),ut=g("el-card"),pt=ft("loading");return w(),E("div",kt,[i(ut,{class:"admin-card"},{header:m(()=>[s("div",St,[t[8]||(t[8]=s("h3",null,"Danh sách Phiếu Nhập",-1)),i(l,{type:"primary",onClick:lt,icon:T(Vt)},{default:m(()=>[...t[7]||(t[7]=[z(" Thêm mới ",-1)])]),_:1},8,["icon"])])]),default:m(()=>[s("div",$t,[s("div",Pt,[s("div",zt,[t[9]||(t[9]=s("label",{class:"filter-label"},"Từ ngày",-1)),i(a,{modelValue:C.value,"onUpdate:modelValue":t[0]||(t[0]=n=>C.value=n),type:"date",placeholder:"Chọn ngày",format:"DD/MM/YYYY",size:"small",class:"filter-input"},null,8,["modelValue"])]),s("div",At,[t[10]||(t[10]=s("label",{class:"filter-label"},"Đến ngày",-1)),i(a,{modelValue:y.value,"onUpdate:modelValue":t[1]||(t[1]=n=>y.value=n),type:"date",placeholder:"Chọn ngày",format:"DD/MM/YYYY",size:"small",class:"filter-input"},null,8,["modelValue"])]),s("div",Lt,[t[11]||(t[11]=s("label",{class:"filter-label"},"Nhà cung cấp",-1)),i(o,{modelValue:b.value,"onUpdate:modelValue":t[2]||(t[2]=n=>b.value=n),placeholder:"Chọn...",clearable:"",size:"small",class:"filter-input"},{default:m(()=>[(w(!0),E(q,null,G(v.value,n=>(w(),H(u,{key:n.maNCC||n.id||n.MaNCC,label:n.tenNCC||n.tenNhaCungCap||n.TenNCC||n.ten||"",value:n.maNCC||n.id||n.MaNCC},null,8,["label","value"]))),128))]),_:1},8,["modelValue"])]),s("div",Bt,[t[12]||(t[12]=s("label",{class:"filter-label"},"Nhân viên",-1)),i(o,{modelValue:x.value,"onUpdate:modelValue":t[3]||(t[3]=n=>x.value=n),placeholder:"Chọn...",clearable:"",size:"small",class:"filter-input"},{default:m(()=>[(w(!0),E(q,null,G(f.value,n=>(w(),H(u,{key:n.maNV||n.id||n.MaNV,label:n.tenNV||n.hoTen||n.hoTen||n.ten||"",value:n.maNV||n.id||n.MaNV},null,8,["label","value"]))),128))]),_:1},8,["modelValue"])]),s("div",Ut,[t[13]||(t[13]=s("label",{class:"filter-label"},"Tìm kiếm",-1)),i(r,{modelValue:$.value,"onUpdate:modelValue":t[4]||(t[4]=n=>$.value=n),placeholder:"Mã phiếu, nhà cung cấp...",size:"small",class:"filter-input",clearable:""},null,8,["modelValue"])])]),s("div",Et,[i(l,{type:"success",onClick:dt,icon:T(Ct),size:"small",class:"action-btn export-btn"},{default:m(()=>[...t[14]||(t[14]=[z(" Xuất Excel ",-1)])]),_:1},8,["icon"]),i(l,{type:"info",onClick:ct,icon:T(yt),size:"small",class:"action-btn print-btn"},{default:m(()=>[...t[15]||(t[15]=[z(" In ",-1)])]),_:1},8,["icon"])])]),Nt((w(),H(d,{data:at.value,style:{width:"100%"},"element-loading-text":"Đang tải..."},{default:m(()=>[i(p,{prop:"maPN",label:"Mã phiếu",width:"200"}),i(p,{label:"Ngày nhập",width:"120"},{default:m(({row:n})=>[z(bt(N(n.ngayNhap)),1)]),_:1}),i(p,{prop:"tenNCC",label:"Nhà cung cấp"}),i(p,{prop:"tenNV",label:"Nhân viên",width:"160"}),i(p,{prop:"tongTien",label:"Tổng tiền",width:"180"}),i(p,{label:"Thao tác",width:"220"},{default:m(n=>[s("div",Ht,[i(l,{class:"table-btn btn-view",size:"small",circle:"",onClick:K=>nt(n.row),icon:T(xt),title:"Xem"},null,8,["onClick","icon"]),i(l,{class:"table-btn btn-edit",size:"small",circle:"",onClick:K=>it(n.row),icon:T(wt),title:"Sửa"},null,8,["onClick","icon"]),i(l,{class:"table-btn btn-delete",size:"small",circle:"",onClick:K=>ot(n.row),icon:T(Tt),title:"Xóa"},null,8,["onClick","icon"])])]),_:1})]),_:1},8,["data"])),[[pt,B.value]]),i(U,{"current-page":D.value,"onUpdate:currentPage":t[5]||(t[5]=n=>D.value=n),"page-size":M.value,"onUpdate:pageSize":t[6]||(t[6]=n=>M.value=n),"page-sizes":[10,20,50],total:L.value,layout:"total, sizes, prev, pager, next",onSizeChange:st,onCurrentChange:rt},null,8,["current-page","page-size","total"])]),_:1})])}}},Xt=Mt(Yt,[["__scopeId","data-v-b3627884"]]);export{Xt as default};
