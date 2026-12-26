// Shared wireframe records. These are illustrative service topics, not active offers.
window.PROMOTIONS=[
['Khám và chăm sóc răng miệng định kỳ','Nha khoa tổng quát và chăm sóc định kỳ'],
['Cạo vôi và chăm sóc răng miệng','Nha khoa tổng quát và chăm sóc định kỳ'],
['Thăm khám và tư vấn nhổ răng khôn','Điều trị bệnh lý và tiểu phẫu'],
['Tư vấn điều trị bệnh lý răng miệng','Điều trị bệnh lý và tiểu phẫu'],
['Niềng răng mắc cài kim loại','Chỉnh nha – Niềng răng'],
['Chỉnh nha khay trong suốt Invisalign','Invisalign – Chỉnh nha khay trong suốt'],
['Tư vấn cấy ghép Implant','Implant – Cấy ghép và phục hồi răng mất'],
['Phục hình răng sứ thẩm mỹ','Răng sứ thẩm mỹ và phục hình răng']
].map(([title,serviceCategory],index)=>{const n=String(index+1).padStart(2,'0');return {promotionId:`promotion-${n}`,slug:`promotion-${n}`,title,serviceCategory,image:null,originalPrice:null,promotionalPrice:null,discountLabel:null,shortDescription:'Nội dung minh họa — chương trình chưa được xác nhận.',startDate:null,endDate:null,status:'placeholder',detailUrl:['uu-dai-kham-cham-soc-rang-mieng-dinh-ky.html','uu-dai-cao-voi-cham-soc-rang-mieng.html','uu-dai-tham-kham-tu-van-nho-rang-khon.html','uu-dai-tu-van-dieu-tri-benh-ly-rang-mieng.html','uu-dai-nieng-rang-mac-cai-kim-loai.html','uu-dai-chinh-nha-khay-trong-suot-invisalign.html','uu-dai-tu-van-cay-ghep-implant.html','uu-dai-phuc-hinh-rang-su-tham-my.html'][index]}});
