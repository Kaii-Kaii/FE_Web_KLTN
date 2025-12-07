import{u as ie,r as g,A as se,C as re,p as O,I as F,j as d,k as f,E as m,m as Y,l as ce,G as de,o as G,a as u,i as o,c as ue,F as he,s as pe,h as w,e as ge,t as C,H as me}from"./index-C8emjbEP.js";import{n as ve}from"./numberUtils-CI8OleRR.js";import{_ as fe}from"./_plugin-vue_export-helper-DlAUqK2U.js";const ye={class:"top-row"},be={class:"filters-row",role:"region","aria-label":"Bộ lọc hóa đơn"},Te={class:"toolbar-right",role:"toolbar","aria-label":"Hành động"},He={style:{"margin-top":"18px"}},we={class:"table-actions"},xe={style:{"margin-top":"12px",display:"flex","justify-content":"flex-end","align-items":"center",gap:"12px"}},Ne={__name:"hoadon",setup(De){const U=ce(),P=ie(),X=(()=>{try{return new URL("/assets/favicon-CojoNmv1.png",import.meta.url).href}catch{return""}})(),q=(()=>{try{return new URL("/assets/logo-C9QqOf5k.png",import.meta.url).href}catch{return""}})(),p=g([]),x=g(!1),N=g(1),_=g(10),V=g(0),Q=se(()=>{const t=(N.value-1)*_.value;return Array.isArray(p.value)?p.value.slice(t,t+_.value):[]}),M=new Date,j=M.getFullYear(),B=String(M.getMonth()+1).padStart(2,"0"),W=String(M.getDate()).padStart(2,"0"),y=g(`${j}-${B}-01`),b=g(`${j}-${B}-${W}`),D=g(null),$=g("HD"),T=g(""),E=[{value:-3,label:"Chưa hoàn tất xử lý huỷ"},{value:-2,label:"Đã hoàn tất xử lý huỷ"},{value:-1,label:"Hủy"},{value:0,label:"Đã đặt"},{value:1,label:"Đã xác nhận"},{value:2,label:"Đã giao"},{value:3,label:"Đã nhận"}],S=()=>{if(!y.value||!b.value){m?.warning&&m.warning("Vui lòng chọn cả Từ ngày và Đến ngày");return}const t={from:H(y.value),to:H(b.value)};D.value!=null&&(t.status=D.value),$.value&&(t.loai=$.value),x.value=!0,Y.hoadon.search(t).then(e=>{const l=e&&e.data&&typeof e.data=="object"?e.data:e,s=l&&Array.isArray(l)?l:l&&l.data?l.data:l||[],h=Array.isArray(s)?s:[];if(p.value=h.map(n=>({MaHD:n.MaHD??n.maHD,NgayLap:n.NgayLap??n.ngayLap,MaKH:n.MaKH??n.maKH,TenKH:n.TenKH??n.tenKH,DiaChiKH:n.DiaChiKH??n.diaChiKH,DienThoaiKH:n.DienThoaiKH??n.dienThoaiKH,MaNV:n.MaNV??n.maNV,TenNV:n.TenNV??n.tenNV,TongTien:n.TongTien??n.tongTien,GhiChu:n.GhiChu??n.ghiChu,TrangThaiGiaoHang:n.TrangThaiGiaoHang??n.trangThaiGiaoHang})),T.value&&T.value.trim()!==""){const n=T.value.trim().toLowerCase();p.value=p.value.filter(r=>r.MaHD&&String(r.MaHD).toLowerCase().includes(n)||r.TenKH&&String(r.TenKH).toLowerCase().includes(n)||r.TenNV&&String(r.TenNV).toLowerCase().includes(n))}V.value=p.value.length,N.value=1}).catch(e=>{console.error("search hoadon error",e),m?.error&&m.error("Tìm hóa đơn thất bại")}).finally(()=>{x.value=!1})},J=t=>{N.value=t},Z=t=>{_.value=t,N.value=1},k=t=>t==null?"":Number(t).toLocaleString("vi-VN",{style:"currency",currency:"VND"}),L=t=>{if(!t)return"";const e=new Date(t);if(Number.isNaN(e.getTime()))return"";const l=e.getFullYear(),s=String(e.getMonth()+1).padStart(2,"0");return`${String(e.getDate()).padStart(2,"0")}/${s}/${l}`},H=t=>{if(!t)return"";const e=new Date(t);if(Number.isNaN(e.getTime()))return"";const l=e.getFullYear(),s=String(e.getMonth()+1).padStart(2,"0"),h=String(e.getDate()).padStart(2,"0");return`${l}-${s}-${h}`},K=t=>{if(t==null)return"";const e=E.find(l=>l.value===t);return e?e.label:String(t)},ee=t=>{const e=t.MaHD||t.maHD;e&&U.push(`/admin/hoadon/${encodeURIComponent(e)}`)},te=t=>{const e=t.MaHD||t.maHD;e&&U.push({path:"/admin/hoadon/them",query:{maHD:e}})},ae=t=>{const e=t.MaHD||t.maHD;e&&me.confirm(`Bạn có chắc muốn hủy hóa đơn "${e}"?`,"Xác nhận",{confirmButtonText:"Hủy",cancelButtonText:"Bỏ qua",type:"warning"}).then(()=>{x.value=!0,Y.hoadon.cancel(e).then(l=>{const s=l&&l.data?l.data:l;if(s&&s.status===-1){m.error(s.message||"Hủy thất bại");return}m.success("Hủy hóa đơn thành công"),S()}).catch(l=>{console.error("cancel hoadon err",l),m.error("Hủy thất bại")}).finally(()=>{x.value=!1})}).catch(()=>{})},ne=()=>{try{const t=Array.isArray(p.value)?p.value:[];if(!t.length){m.info("Không có dữ liệu để xuất");return}const e="DANH SÁCH HÓA ĐƠN",l=`Từ: ${H(y.value)||""} — Đến: ${H(b.value)||""} | Tổng: ${t.length} HĐ`,h=[e,l,"",["Mã HĐ","Ngày lập","Khách hàng","Nhân viên","Tổng tiền","Ghi chú","Trạng thái"].join(",")];t.forEach(v=>{const z=[`"${v.MaHD??""}"`,`"${L(v.NgayLap)??""}"`,`"${(v.TenKH??"").replace(/"/g,'""')}"`,`"${(v.TenNV??"").replace(/"/g,'""')}"`,`"${v.TongTien??""}"`,`"${(v.GhiChu??"").replace(/"/g,'""')}"`,`"${K(v.TrangThaiGiaoHang)??""}"`];h.push(z.join(","))});const n="\uFEFF"+h.join(`\r
`),r=new Blob([n],{type:"text/csv;charset=utf-8;"}),a=document.createElement("a"),c=URL.createObjectURL(r);a.setAttribute("href",c);const A=`HoaDon_${y.value||"from"}_${b.value||"to"}.csv`;a.setAttribute("download",A),a.style.visibility="hidden",document.body.appendChild(a),a.click(),document.body.removeChild(a),URL.revokeObjectURL(c)}catch(t){console.error("export csv err",t),m.error("Xuất Excel thất bại")}},le=async()=>{const t=Array.isArray(p.value)?p.value:[],e=P.currentUser;let l=e?.TenDangNhap||"";if(e?.MaNV)try{const a=await Y.nhanvien.getById(e.MaNV),c=a&&a.data?a.data:a;l=c?.hoTen||c?.tenNV||c?.TenNV||c?.hoVaTen||e.TenDangNhap||""}catch(a){console.error("get nhanvien error",a)}const s=t.reduce((a,c)=>a+(Number(c.TongTien||c.tongTien)||0),0),h=t.length,n=window.open("","_blank");if(!n){m.error("Không thể mở cửa sổ in");return}const r=`
    <!DOCTYPE html>
    <html lang="vi">
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>Danh sách Hóa đơn</title>
      <style>
        body{ font-family: 'Times New Roman', serif; margin:0; padding:20px; color:#111 }
        .container{ max-width:1100px; margin:0 auto }
        .header{ display:flex; align-items:center; gap:12px; border-bottom:2px solid #222; padding-bottom:10px; justify-content:center }
        .company-name{ font-size:28px; font-weight:700; text-transform:uppercase }
        .company-info{ font-size:12px }
        .title{ font-size:22px; text-align:center; font-weight:700; margin:18px 0 }
        .info { display:flex; justify-content:space-between; margin-bottom:12px }
        table{ width:100%; border-collapse: collapse }
        th,td{ border:1px solid #222; padding:8px; font-size:13px }
        th{ background:#f3f3f3 }
        .text-right{ text-align:right }
        .total-section{ margin-top:14px; border-top:1px dashed #333; padding-top:8px }
        .signature{ display:flex; justify-content:space-between; margin-top:28px }
        .print-info{ margin-top:18px; font-size:12px; text-align:right }
        @media print{ body{ margin:0 } }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div style="display:flex;align-items:center;gap:12px;">
            <img src="${X}" onerror="this.onerror=null;this.src='${q}'" style="width:86px;height:auto;flex:0 0 auto" />
            <div style="text-align:center;">
              <div class="company-name">NHÀ THUỐC MEDION</div>
              <div class="company-info">Địa chỉ: 140 Lê Trọng Tấn, Tân Phú, TP.HCM</div>
              <div class="company-info">Điện thoại: (028) 1234-5678</div>
              <div class="company-info">MST: 0123456789</div>
            </div>
          </div>
        </div>

        <div class="title">DANH SÁCH HÓA ĐƠN</div>

        <div class="info">
          <div>Từ: ${H(y.value)||""} — Đến: ${H(b.value)||""}</div>
          <div>Tổng: ${h} hóa đơn</div>
        </div>

        <table>
          <thead>
            <tr>
              <th style="width:5%">STT</th>
              <th style="width:20%">Mã HĐ</th>
              <th style="width:12%">Ngày lập</th>
              <th style="width:20%">Khách hàng</th>
              <th style="width:16%">Nhân viên</th>
              <th style="width:12%" class="text-right">Tổng tiền</th>
              <th style="width:15%">Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            ${t.map((a,c)=>`
              <tr>
                <td class="text-center">${c+1}</td>
                <td>${a.MaHD??a.maHD??""}</td>
                <td class="text-center">${L(a.NgayLap??a.ngayLap)||""}</td>
                <td>${a.TenKH??a.tenKH??""}</td>
                <td>${a.TenNV??a.tenNV??""}</td>
                <td class="text-right">${k(a.TongTien??a.tongTien)||""}</td>
                <td>${K(a.TrangThaiGiaoHang??a.trangThaiGiaoHang)}</td>
              </tr>`).join("")}
          </tbody>
        </table>

        <div class="total-section">
          <div class="text-right">Tổng tiền: <strong>${k(s)}</strong></div>
          <div class="text-right">Bằng chữ: <em>${ve(Math.floor(s))} đồng</em></div>
        </div>

        <div class="signature">
          <div>Người lập</div>
          <div>Quản lý</div>
          <div>Kế toán</div>
        </div>

        <div class="print-info">In lúc: ${new Date().toLocaleString("vi-VN")} — In bởi: ${l}</div>
      </div>
    </body>
    </html>
  `;n.document.open(),n.document.write(r),n.document.close(),n.focus(),setTimeout(()=>n.print(),600)};re(()=>{S()});function oe(t,e=400){let l=null;return(...s)=>{l&&clearTimeout(l),l=setTimeout(()=>t(...s),e)}}const R=oe(()=>S(),450);return O([y,b,D,$],()=>{R()}),O(T,(t,e)=>{R()}),(t,e)=>{const l=f("el-date-picker"),s=f("el-option"),h=f("el-select"),n=f("el-input"),r=f("el-button"),a=f("el-table-column"),c=f("el-table"),A=f("el-pagination"),v=f("el-card"),z=de("loading");return G(),F(v,null,{default:d(()=>[u("div",ye,[u("div",be,[o(l,{modelValue:y.value,"onUpdate:modelValue":e[0]||(e[0]=i=>y.value=i),type:"date",class:"filter-date",placeholder:"Từ ngày",format:"DD/MM/YYYY","value-format":"YYYY-MM-DD",clearable:"",size:"small"},null,8,["modelValue"]),o(l,{modelValue:b.value,"onUpdate:modelValue":e[1]||(e[1]=i=>b.value=i),type:"date",class:"filter-date",placeholder:"Đến ngày",format:"DD/MM/YYYY","value-format":"YYYY-MM-DD",clearable:"",size:"small"},null,8,["modelValue"]),o(h,{modelValue:D.value,"onUpdate:modelValue":e[2]||(e[2]=i=>D.value=i),class:"filter-small",placeholder:"Trạng thái",clearable:"",size:"small"},{default:d(()=>[o(s,{value:null,label:"Tất cả"}),(G(),ue(he,null,pe(E,i=>o(s,{key:i.value,label:i.label,value:i.value},null,8,["label","value"])),64))]),_:1},8,["modelValue"]),o(h,{modelValue:$.value,"onUpdate:modelValue":e[3]||(e[3]=i=>$.value=i),class:"filter-small",placeholder:"Loại",clearable:"",size:"small"},{default:d(()=>[o(s,{value:"",label:"Tất cả"}),o(s,{value:"HD",label:"Hóa đơn trực tiếp"}),o(s,{value:"HDOL",label:"Hóa đơn online"})]),_:1},8,["modelValue"]),o(n,{modelValue:T.value,"onUpdate:modelValue":e[4]||(e[4]=i=>T.value=i),class:"filter-search",placeholder:"Tìm kiếm...",clearable:"",size:"small"},null,8,["modelValue"])]),u("div",Te,[o(r,{type:"primary",class:"btn-create",onClick:e[5]||(e[5]=i=>t.$router.push("/admin/hoadon/them"))},{default:d(()=>[...e[6]||(e[6]=[w("➕",-1)])]),_:1}),o(r,{class:"btn-export",type:"info",onClick:ne,title:"Xuất Excel","aria-label":"Xuất Excel"},{default:d(()=>[...e[7]||(e[7]=[u("i",{class:"fa fa-file","aria-hidden":"true"},null,-1)])]),_:1}),o(r,{class:"btn-print",onClick:le,title:"In"},{default:d(()=>[...e[8]||(e[8]=[u("i",{class:"fa fa-print"},null,-1)])]),_:1})])]),u("div",He,[ge((G(),F(c,{data:Q.value,"element-loading-text":"Đang tải...",style:{width:"100%"},stripe:!1},{default:d(()=>[o(a,{type:"index",label:"STT",width:"60",fixed:"left"}),o(a,{prop:"MaHD",label:"Mã HĐ","min-width":"220",width:"190","show-overflow-tooltip":"","class-name":"col-ellipsis",fixed:"left"}),o(a,{prop:"NgayLap",label:"Ngày lập",width:"120"},{default:d(({row:i})=>[w(C(L(i.NgayLap)),1)]),_:1}),o(a,{prop:"TenKH",label:"Khách hàng","min-width":"200","show-overflow-tooltip":"","class-name":"col-ellipsis"}),o(a,{prop:"TenNV",label:"Nhân viên",width:"180","show-overflow-tooltip":"","class-name":"col-ellipsis"}),o(a,{prop:"TongTien",label:"Tổng tiền",width:"120"},{default:d(({row:i})=>[w(C(k(i.TongTien)),1)]),_:1}),o(a,{prop:"GhiChu",label:"Ghi chú","min-width":"180","show-overflow-tooltip":"","class-name":"col-ellipsis"}),o(a,{prop:"TrangThaiGiaoHang",label:"Trạng thái",width:"140","show-overflow-tooltip":""},{default:d(({row:i})=>[w(C(K(i.TrangThaiGiaoHang)),1)]),_:1}),o(a,{label:"Thao tác",width:"140",fixed:"right"},{default:d(({row:i})=>[u("div",we,[o(r,{class:"action-btn btn-view",circle:"",size:"small",onClick:I=>ee(i),title:"Xem"},{default:d(()=>[...e[9]||(e[9]=[u("i",{class:"fa fa-eye"},null,-1)])]),_:1},8,["onClick"]),o(r,{class:"action-btn btn-edit",circle:"",size:"small",onClick:I=>te(i),title:"Sửa"},{default:d(()=>[...e[10]||(e[10]=[u("i",{class:"fa fa-edit"},null,-1)])]),_:1},8,["onClick"]),o(r,{class:"action-btn btn-delete",circle:"",size:"small",onClick:I=>ae(i),title:"Hủy/Xóa"},{default:d(()=>[...e[11]||(e[11]=[u("i",{class:"fa fa-trash"},null,-1)])]),_:1},8,["onClick"])])]),_:1})]),_:1},8,["data"])),[[z,x.value]]),u("div",xe,[u("div",null,[e[12]||(e[12]=w("Tổng: ",-1)),u("strong",null,C(V.value),1),e[13]||(e[13]=w(" kết quả",-1))]),o(A,{"current-page":N.value,"page-size":_.value,total:V.value,layout:"prev, pager, next, sizes","page-sizes":[10,20,50],onCurrentChange:J,onSizeChange:Z},null,8,["current-page","page-size","total"])])])]),_:1})}}},Ve=fe(Ne,[["__scopeId","data-v-b7220b37"]]);export{Ve as default};
