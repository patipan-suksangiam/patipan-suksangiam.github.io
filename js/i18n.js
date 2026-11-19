/* ============================================================
   FlowCore website — TH/EN switch (no build step)
   - ใช้พจนานุกรมข้อความไทย → อังกฤษ แบบตรงตัว + กฎ regex สำหรับข้อความที่สร้างจาก JS
   - ปุ่มสลับภาษาถูกฉีดเข้า header อัตโนมัติทุกหน้า (ไม่ต้องแก้ markup)
   - จำภาษาที่เลือกไว้ใน localStorage (ค่าเริ่มต้น = ไทย)
   ============================================================ */
(function () {
  'use strict';

  var DICT = {
    /* nav / ปุ่ม */
    "หน้าแรก": "Home",
    "ผลิตภัณฑ์": "Products",
    "ผลิตภัณฑ์ทุกซีรีส์": "All series",
    "อุตสาหกรรม": "Industries",
    "บริการ": "Service",
    "บริการหลังการขาย": "After-sales service",
    "ติดต่อ": "Contact",
    "ติดต่อเรา": "Contact us",
    "ลิงก์": "Links",
    "ขอใบเสนอราคา": "Request a quote",
    "เลือกปั๊ม": "Select a pump",
    "เริ่มเลือกปั๊ม": "Start selection",
    "ดูซีรีส์ทั้งหมด": "View all series",
    "ดูตารางขนาด": "View size table",
    "โปรแกรมเลือกปั๊ม": "Selection program",
    "เปิดโปรแกรมเลือกปั๊ม": "Open selection program",
    "เปิดโปรแกรมเลือกปั๊ม (ทุกซีรีส์)": "Open selection program (all series)",
    "กลับหน้าแรก": "Back to home",
    "แชทผ่าน LINE": "Chat on LINE",
    "เพิ่มเพื่อน": "Add friend",
    "แชทกับเราผ่าน LINE": "Chat with us on LINE",
    "ตารางขนาด": "Size table",
    "เทียบทั้ง 8 ซีรีส์ →": "Compare all 8 series →",
    "โรงงาน": "Factory",
    "คำนวณ TDH": "TDH Calculation",
    "คำนวณ TDH / NPSHa": "TDH / NPSHa Calculation",
    "ดาวน์โหลด E-Catalog": "Download E-Catalog",
    "หน้าหลักเว็บ": "Main site",
    "โหลดแคตตาล็อกฉบับเต็ม (FlowCore E-Catalog 2024)": "Download Full Catalog (FlowCore E-Catalog 2024)",
    "รวบรวมข้อมูลสเปค กราฟสมรรถนะ และขนาดมิติของปั๊มทั้ง 8 ซีรีส์ ไว้ในเล่มเดียว (PDF ~11.7 MB)": "Specifications, performance curves and dimensions for all 8 series in one volume (PDF ~11.7 MB)",
    "ดาวน์โหลด PDF Catalog": "Download PDF Catalog",
    "โรงงานและกระบวนการผลิต (Factory & Production Facility)": "Factory & Production Facility",
    "กำลังการผลิตมาตรฐานสากล เทคโนโลยีการทดสอบสมรรถนะ และกระบวนการผลิตปั๊มคุณภาพสูงเพื่อความมั่นใจในทุกการใช้งาน": "International standard manufacturing capacity, performance testing technology, and high-quality pump production for absolute reliability",
    "ภาพสายการผลิตและทดสอบปั๊ม": "Production & Testing Line",
    "มาตรฐานการผลิตและประกอบปั๊ม FlowCore / Siamraj": "Manufacturing & Assembly Standards for FlowCore / Siamraj",
    "โรงงานและสายการผลิตปั๊ม FlowCore": "FlowCore Pump Factory & Manufacturing Line",
    "ชมภาพบรรยากาศสายการผลิต เครื่องจักรทันสมัย และมาตรฐานการทดสอบสมรรถนะปั๊มน้ำอุตสาหกรรมในโรงงานผู้ผลิต เพื่อความมั่นใจในคุณภาพระดับสากล": "Explore our manufacturing line, modern machinery, and industrial pump performance testing standards ensuring global quality.",
    "ภาพถ่ายจริงจากสายการผลิตและคลังสินค้า": "Actual photos from the production line and warehouse",

    /* hero / sections */
    "ปั๊มน้ำอุตสาหกรรม": "Industrial pumps",
    "ที่เลือกได้ตรงจุดใช้งาน": "matched to your duty point",
    "8 ซีรีส์ 1,390 ขนาด ตั้งแต่ 1 ถึง 4,076 m³/h และเฮดสูงสุด 280 m — พร้อมโปรแกรมเลือกปั๊มที่คำนวณจากเส้นโค้งจริงของทุกขนาดใบพัด และทีมวิศวกรที่ดูแลตั้งแต่เลือกจนติดตั้ง":
      "8 series, 1,390 sizes from 1 to 4,076 m³/h and heads up to 280 m — with a selection program driven by real curves for every impeller size, backed by engineers from selection to installation.",
    "📚 โหลดแคตตาล็อกฉบับเต็ม (FlowCore E-Catalog 2024)": "📚 Download Full Catalog (FlowCore E-Catalog 2024)",
    "รวบรวมข้อมูลสเปค กราฟสมรรถนะ และขนาดมิติของปั๊มทั้ง 8 ซีรีส์ ไว้ในเล่มเดียว (PDF ~11.7 MB)":
      "Specifications, performance curves and dimensions for all 8 series in one volume (PDF ~11.7 MB)",
    "สนับสนุนโดย Siamraj Public Company Limited · อะไหล่และบริการหลังการขายในประเทศไทย":
      "Supported by Siamraj Public Company Limited · Spare parts and after-sales service in Thailand",
    "เลือกซีรีส์จากการใช้งาน — ช่วงการทำงานด้านล่างคำนวณจากจุดประสิทธิภาพสูงสุด (BEP) ของทุกขนาดในฐานข้อมูล":
      "Pick a series by application — the ranges below are computed at the best efficiency point (BEP) of every size in the database.",
    "ปั๊มที่ดีต้องมีคนดูแล — เราส่งอะไหล่และให้คำปรึกษาเรื่องการบำรุงรักษาโดยตรงจากทีมในประเทศ":
      "A good pump needs good care — we supply spare parts and advise on maintenance directly from our local team.",
    "ส่งจุดใช้งาน ขอใบเสนอราคา หรือสอบถามอะไหล่ — ตอบกลับภายในวันทำการ":
      "Send a duty point, request a quotation or ask about spare parts — we reply within one business day.",
    "กรอกข้อมูลสั้น ๆ ทีมขายจะติดต่อกลับพร้อมรุ่นที่แนะนำ":
      "Fill in a few details and our sales team will come back with a recommended model.",
    "สอบถามเร็ว ๆ ส่งรูปหน้างาน หรือขอใบเสนอราคาผ่าน LINE Official Account":
      "Quick questions, site photos or a quotation through our LINE Official Account",
    "ส่งคำขอใบเสนอราคา": "Send quotation request",
    "คุยกับทีม FlowCore": "Talk to the FlowCore team",
    "ตรวจสภาพและวิเคราะห์ปัญหา": "Inspection & troubleshooting",
    "คำปรึกษาการติดตั้ง": "Installation advice",
    "อะไหล่แท้": "Genuine spare parts",
    "ใบพัด ซีล Mechanical หน้าแปลน และชิ้นส่วนสึกหรอ พร้อมระบุจาก Drawing ของรุ่น":
      "Impellers, mechanical seals, flanges and wear parts — identified from the drawing of your model.",
    "ตรวจ curve เทียบสภาพจริง หาสาเหตุ cavitation / vibration / การสึกของใบพัด":
      "Curve verification against actual performance; root cause of cavitation, vibration or impeller wear.",
    "แนะนำการวางท่อ ระดับ NPSH ที่ต้องการ และการตั้งค่า VSD ให้อยู่ในช่วงประสิทธิภาพดี":
      "Piping layout, required NPSH and VSD settings to keep the pump in its efficient range.",

    /* ฟอร์ม */
    "ชื่อผู้ติดต่อ": "Contact name",
    "ชื่อ-นามสกุล": "Full name",
    "ชื่อบริษัท": "Company",
    "อีเมล": "Email",
    "โทรศัพท์": "Phone",
    "บริษัท": "Company",
    "โทร": "Tel",
    "ที่อยู่": "Address",
    "กรุงเทพมหานคร ประเทศไทย": "Bangkok, Thailand",
    "การใช้งาน": "Application",
    "รายละเอียดเพิ่มเติม": "Additional details",
    "ของเหลว อุณหภูมิ มาตรฐานที่ต้องการ ฯลฯ": "Fluid, temperature, required standard, etc.",
    "อื่น ๆ": "Other",
    "น้ำดี / ระบบอาคาร": "Clean water / building services",
    "กระบวนการผลิต": "Process",
    "ระบายน้ำ / บำบัด": "Drainage / wastewater",
    "ระบบป้องกันอัคคีภัย": "Fire protection",
    "เช่น 120": "e.g. 120",
    "เช่น 45": "e.g. 45",

    /* ตาราง / สเปค */
    "รุ่น": "Model",
    "ขนาด": "Size",
    "ขนาดในฐานข้อมูล": "Sizes in database",
    "ซีรีส์ปั๊ม": "Pump series",
    "ตระกูลรุ่น": "Model families",
    "รุ่นในซีรีส์": "Models in series",
    "มาตรฐาน: EN 733 · ISO 2858": "Standards: EN 733 · ISO 2858",
    "รอบ (rpm)": "Speed (rpm)",
    "ช่วงรอบ (rpm)": "Speed range (rpm)",
    "ขั้ว": "Poles",
    "ใบพัด": "Impeller",
    "ใบพัด (mm)": "Impeller (mm)",
    "ใบพัด min–max (mm)": "Impeller min–max (mm)",
    "จุด BEP (m³/h @ m)": "BEP (m³/h @ m)",
    "ของแข็ง (mm)": "Solids (mm)",
    "เพลา": "Shaft",
    "เพลา (kW)": "Shaft power (kW)",
    "ท่อ": "Port",
    "รหัส": "Code",
    "ทุกรุ่น": "All models",
    "ทุกรอบ": "All speeds",
    "แสดงเพิ่ม": "Show more",
    "η สูงสุด (%)": "Max η (%)",
    "Flow ที่ BEP (m³/h)": "Flow at BEP (m³/h)",
    "Head ที่ BEP (m)": "Head at BEP (m)",
    "ประสิทธิภาพ (%)": "Efficiency (%)",
    "ขนาดที่มีเส้นโค้งในโปรแกรม": "Sizes with curves in the program",
    "ตารางขนาดทั้งหมด": "All sizes",
    "วัสดุและอุปกรณ์": "Materials & components",
    "วัสดุ (Material options)": "Materials",
    "ซีล (Seals)": "Seals",
    "หน้าแปลน / การเชื่อมต่อ": "Flanges / connections",
    "เรือนปั๊ม": "Casing",
    "แหวนสึกหรอ": "Wear ring",
    "รหัสวัสดุที่เลือกได้เมื่อสั่งซื้อ — ระบุให้ตรงกับของเหลวและสภาพการใช้งาน":
      "Material codes available at order — match them to the fluid and duty.",
    "Mechanical seal — สอบถามรายละเอียดตามการใช้งาน":
      "Mechanical seal — details on request, depending on the duty",
    "จุดทำงานแสดงที่ BEP (Best Efficiency Point) ของแต่ละขนาด ค่าด้านล่างมาจากเส้นโค้งจริงในฐานข้อมูลผู้ผลิต — ใช้คัดกรองเบื้องต้นก่อนยืนยันด้วยโปรแกรมเลือกปั๊ม":
      "Duty points are shown at the best efficiency point (BEP) of each size; the values come from real curves in the manufacturer database — use them for a first pass, then confirm with the selection program.",
    "จุดทำงานแสดงที่ BEP (Best Efficiency Point) —":
      "Duty points shown at the best efficiency point (BEP) —",
    "ต้องการจุดทำงานอื่น ส่งรายละเอียดมาให้ทีมวิศวกรคำนวณและออก Datasheet ได้":
      "For other duty points, send the details and our engineers will calculate and issue a datasheet.",
    "รุ่นที่เปิดจำหน่ายปัจจุบัน: EJT3 · EJT4 · EJT6 · EJT10":
      "Currently available models: EJT3 · EJT4 · EJT6 · EJT10",
    "ต้องการให้ยืนยันรุ่นที่เหมาะกับจุดใช้งาน?": "Need the right model confirmed for your duty?",
    "ต้องการรุ่นที่ตรงกับจุดใช้งาน?": "Need a model that matches your duty?",
    "ส่ง Flow / Head / ของเหลวมา ทีมวิศวกรจะตอบกลับพร้อมเส้นโค้งและ Datasheet":
      "Send flow / head / fluid and our engineers will reply with the curve and a datasheet.",
    "ส่ง Flow / Head / ของเหลวมา ทีมวิศวกรจะตอบกลับพร้อมข้อเสนอและ Datasheet":
      "Send flow / head / fluid and our engineers will reply with a proposal and a datasheet.",
    "ข้อมูลเส้นโค้งอ้างอิงจากแคตตาล็อกผู้ผลิต": "Curve data referenced from the manufacturer catalogue",

    /* hero leads ของแต่ละซีรีส์ */
    "ปั๊ม End Suction แบบใบพัดยึดเพลาเดี่ยวตามมาตรฐาน EN 733 ใช้กับน้ำสะอาดและของเหลวใส่อุตสาหกรรมทั่วไป มีขนาดให้เลือกมากที่สุดในกลุ่ม ใบพัดปรับได้จึงเลือกจุดทำงานได้ละเอียด":
      "Single-stage end-suction pump to EN 733 for clean water and general industrial liquids. The widest size range in the family, with trimmed impellers for fine duty-point matching.",
    "ปั๊ม Close-coupled ที่ตัวปั๊มต่อตรงกับเพลามอเตอร์ ไม่ต้องมีฐานรองและคัปปลิ้ง ประหยัดพื้นที่และลดจุดที่ต้องบำรุงรักษา เหมาะกับงานเพิ่มแรงดันและหมุนเวียนน้ำ":
      "Close-coupled design — the pump mounts directly on the motor shaft, so there is no baseplate or coupling. Saves space and cuts maintenance points; ideal for boosting and circulation.",
    "ปั๊ม Inline ที่ทางดูดและทางส่งอยู่ในแนวเดียวกัน ต่อเข้ากับท่อได้โดยตรง ประหยัดพื้นที่ห้องปั๊ม เหมาะกับระบบน้ำดีในอาคารและระบบหมุนเวียน":
      "Inline pump with suction and discharge on the same axis, mounted straight into the pipe run. Saves plant-room space; suited to building water services and circulation loops.",
    "ปั๊ม End Suction ตามมาตรฐาน ISO 2858 ขนาดและหน้าแปลนเป็นไปตามมาตรฐานกระบวนการ จึงเปลี่ยนทดแทนปั๊มยี่ห้ออื่นในระบบเดิมได้ง่าย ใช้ในงานเคมีและกระบวนการผลิต":
      "End-suction pump to ISO 2858 — dimensions and flanges follow the process standard, so it drops into existing installations. Used in chemical and process duty.",
    "ปั๊ม Double Suction ที่มีใบพัดสองด้าน ทำให้แรงตามแนวแกนสมดุลและรองรับอัตราการไหลได้สูงสุดในกลุ่ม ใช้ในงานส่งน้ำปริมาณมากและระบบหล่อเย็นขนาดใหญ่":
      "Double-suction pump with a two-sided impeller: axial thrust is balanced and it handles the highest flows in the range. Used for bulk water transfer and large cooling systems.",
    "ปั๊ม Self-priming สำหรับสูบน้ำเสียและบ่อสูบที่ระดับน้ำต่ำกว่าตัวปั๊ม ตัวปั๊มดูดน้ำเข้าเองได้หลังเติมน้ำครั้งแรก เหมาะกับงานระบายน้ำและบำบัด":
      "Self-priming pump for sewage and sumps where the water level sits below the pump. It primes itself after the first fill — suited to drainage and wastewater duty.",
    "ปั๊ม self-priming สำหรับสูบน้ำเสีย ตัวปั๊มดูดน้ำเข้าเองได้หลังเติมน้ำครั้งแรก ไม่ต้องมีฟุตวาล์ว — ตารางด้านล่างแสดงรุ่นและจุดทำงาน (BEP) ที่มีข้อมูลในระบบ":
      "Self-priming sewage pump — draws water in after the first fill, no foot valve needed. The table below lists the models and BEP duty points held in the system.",
    "ปั๊ม Vertical Multi-stage ที่ให้เฮดสูงในพื้นที่จำกัด มีจำนวนขั้นใบพัดให้เลือกมากถึงหลายร้อยรูปแบบ เหมาะกับระบบเพิ่มแรงดันสูง ถ่ายน้ำขึ้นที่สูง และ fire pump":
      "Vertical multi-stage pump delivering high head in a small footprint, with hundreds of stage combinations. Suited to high-pressure boosting, roof transfer and fire duty.",
    "ปั๊ม Single-stage Pipeline ที่ติดตั้งอยู่ในแนวท่อได้เลย ใช้เพิ่มแรงดันในระบบท่อโดยไม่ต้องมีแท่นวางแยก เหมาะกับงานเพิ่มแรงดันน้ำดีและระบบส่งน้ำ":
      "Single-stage pipeline pump that mounts in-line, adding pressure without a separate foundation. Suited to water boosting and distribution.",
    "ปั๊มน้ำอุตสาหกรรมภายใต้การสนับสนุนของ Siamraj Public Company Limited — เลือกปั๊มจากข้อมูลเส้นโค้งจริง ดูแลด้วยทีมวิศวกรในประเทศ":
      "Industrial pumps supported by Siamraj Public Company Limited — selected from real curve data and looked after by our local engineering team.",

    "งานน้ำสะอาดทั่วไป มาตรฐาน EN 733 ใบพัดปรับได้": "General clean-water duty to EN 733, trimmed impellers",
    "ต่อตรงกับมอเตอร์ ไม่ต้องมีฐาน coupling": "Motor-mounted — no baseplate or coupling",
    "ต่อในแนวท่อ ประหยัดพื้นที่ห้องปั๊ม": "In-line mounting — saves plant-room space",
    "มาตรฐานกระบวนการเคมี ขนาดและหน้าแปลนตาม ISO 2858": "Process-standard dimensions and flanges to ISO 2858",
    "อัตราการไหลสูง ใบพัดสองด้าน ลดแรงตามแนวแกน": "Highest flows; two-sided impeller balances axial thrust",
    "สูบน้ำเสีย/บ่อสูบที่ต้องดูดน้ำเอง": "Sewage and sump duty with self-priming",
    "self-priming ตัวใหญ่ · curve ทุกความเร็ว (VSD) 4 รุ่น": "Large self-priming · curves at every speed (VSD), 4 models",
    "แรงดันสูงในพื้นที่จำกัด": "High head in a small footprint",
    "ติดตั้งในแนวท่อ งานเพิ่มแรงดัน": "In-line installation for pressure boosting",

    /* meta / titles */
    "FlowCore — ปั๊มน้ำอุตสาหกรรม 8 ซีรีส์ | Siamraj Public Company Limited":
      "FlowCore — Industrial Pumps, 8 Series | Siamraj Public Company Limited",

    /* ป้ายทั่วไปที่หลงเหลือ */
    "เมนู": "Menu",
    "📥 ดาวน์โหลด E-Catalog": "📥 Download E-Catalog",
    "📥 ดาวน์โหลด PDF Catalog": "📥 Download PDF Catalog",
    "02 743 5010 (ต่อ EPS)": "02 743 5010 (ext. EPS)",
    "289/9 หมู่ 10 ถนนรถรางสายเก่า สำโรง พระประแดง สมุทรปราการ 10130":
      "289/9 Moo 10, Old Rain Way Road, Samrong, Phrapradaeng, Samutprakarn 10130",
    "ฝาครอบเรือนปั๊ม": "Casing cover",
    "รหัสวัสดุที่ผลิตและใช้งานจริงสำหรับ EJT Series (Cast Iron Construction)":
      "Material codes actually manufactured and used for the EJT Series (cast iron construction)",
    "โรงงาน (Factory)": "Factory",
    "ติดต่อทีมงานวิศวกรและฝ่ายขาย Siamraj เพื่อรับคำปรึกษาและข้อมูลเชิงลึก":
      "Contact Siamraj's engineering and sales team for advice and detailed information.",

    /* TDH calculator page */
    "🏠 หน้าหลัก FlowCore": "🏠 FlowCore Home",
    "🔍 โปรแกรมเลือกปั๊ม": "🔍 Pump Selection",
    "📖 คู่มือการใช้งาน": "📖 User Guide",
    "Diesel Fuel (ดีเซล 20°C)": "Diesel Fuel (20°C)",
    "Gasoline / Benzene (เบนซิน 20°C)": "Gasoline / Benzene (20°C)",
    "1. Process Data & Pipe (ข้อมูลท่อและของไหล)": "1. Process Data & Pipe",
    "2. Equipment Pressure Drop (อุปกรณ์อื่นในเส้นท่อ)": "2. Equipment Pressure Drop",
    "3. Fittings (อุปกรณ์ฟิตติ้ง)": "3. Fittings",
    "GRAND TOTAL (ผลรวม):": "GRAND TOTAL:",
    "โหลดข้อมูลรุ่นไม่สำเร็จ — ต้องเปิดผ่านเว็บเซิร์ฟเวอร์ (ไม่ใช่ file://)":
      "Could not load model data — serve this page over HTTP, not file://"
  };

  var RULES = [
    [/^(\d[\d,]*) \/ (\d[\d,]*) ขนาด$/, "$1 / $2 sizes"],
    [/^ตารางขนาดทั้งหมด \((\d+) รุ่น\)$/, "All models ($1 models)"],
    [/^(\d+) \/ (\d+) รุ่น$/, "$1 / $2 models"],
    [/^แสดงเพิ่ม \((\d+) จาก (\d+)\)$/, "Show more ($1 of $2)"],
    [/^Flow ที่ BEP \(m³\/h\)$/, "Flow at BEP (m³/h)"],
    [/^Head ที่ BEP \(m\)$/, "Head at BEP (m)"],
    [/^ประสิทธิภาพ \(%\)$/, "Efficiency (%)"],
    [/^ตารางขนาดทั้งหมด \((\d[\d,]*) ขนาด\)$/, "All sizes ($1 sizes)"],
    [/^ค้นหารุ่น เช่น (.+)$/, "Search model, e.g. $1"],
    [/^(.+?) Series — มุมมอง (\d+)$/, "$1 Series — View $2"],
    [/^Assembly drawing — (.+) \(ตัวอย่างจากซีรีส์\)$/, "Assembly drawing — $1 (series sample)"],
    [/^(\d[\d,]*) ซีรีส์/, "$1 series"],
    [/^(\d+)p$/, "$1"],
    [/^ภาพสายการผลิตและทดสอบปั๊ม #(\d+)$/, "Production & testing line #$1"],
    [/^ภาพถ่ายจริงจากสายการผลิตและคลังสินค้า \((\d+) ภาพ\)$/, "Actual photos from the production line and warehouse ($1 photos)"]
  ];

  var PAGE_META = {
    "index.html": {
      title: "FlowCore — Industrial Pumps, 8 Series | Siamraj Public Company Limited",
      desc: "FlowCore industrial pumps — 8 series, 1,390 sizes covering end suction, inline, double suction, multi-stage and self-priming, with a selection program driven by real curves."
    },
    "ejt.html": {
      title: "EJT — Self-priming Sewage Pump | FlowCore",
      desc: "EJT self-priming sewage pump — size table and specifications from FlowCore / Siamraj PLC."
    },
    "factory.html": {
      title: "Factory & Production Facility | FlowCore",
      desc: "Factory photos, production line and pump performance testing standards — FlowCore / Siamraj PLC."
    },
    "tdh.html": {
      title: "Pipe Flow & TDH Calculator | FlowCore",
      desc: "Calculate total dynamic head (TDH), friction loss and NPSHa for pump systems — FlowCore / Siamraj PLC."
    }
  };

  var LANG_KEY = 'fc_lang';
  var lang = 'th';
  var originals = new WeakMap();     // node -> ข้อความไทยเดิม
  var attrOriginals = new WeakMap();  // element -> {attr: เดิม}

  function translateText(txt) {
    var t = txt.trim();
    if (!t) return null;
    if (DICT[t]) {
      return txt.replace(t, DICT[t]);
    }
    for (var i = 0; i < RULES.length; i++) {
      if (RULES[i][0].test(t)) return txt.replace(t, t.replace(RULES[i][0], RULES[i][1]));
    }
    return null;
  }

  function walk(node) {
    if (node.nodeType === 3) {
      var p = node.parentNode;
      if (!p || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.nodeName)) return;
      var out = translateText(node.nodeValue);
      if (out !== null && out !== node.nodeValue) {
        if (!originals.has(node)) originals.set(node, node.nodeValue);
        node.nodeValue = out;
      }
      return;
    }
    if (node.nodeType !== 1) return;
    ['placeholder', 'title', 'alt', 'aria-label'].forEach(function (a) {
      var v = node.getAttribute && node.getAttribute(a);
      if (!v) return;
      var out = translateText(v);
      if (out !== null && out !== v) {
        var rec = attrOriginals.get(node) || {};
        if (!(a in rec)) rec[a] = v;
        attrOriginals.set(node, rec);
        node.setAttribute(a, out);
      }
    });
    for (var c = node.firstChild; c; c = c.nextSibling) walk(c);
  }

  function revert(node) {
    if (node.nodeType === 3) {
      if (originals.has(node)) node.nodeValue = originals.get(node);
      return;
    }
    if (node.nodeType !== 1) return;
    var rec = attrOriginals.get(node);
    if (rec) Object.keys(rec).forEach(function (a) { node.setAttribute(a, rec[a]); });
    for (var c = node.firstChild; c; c = c.nextSibling) revert(c);
  }

  function setMeta() {
    var key = (location.pathname.split('/').pop() || 'index.html');
    var m = PAGE_META[key];
    if (!m) return;
    if (lang === 'en') {
      if (!document.documentElement.dataset.thTitle) document.documentElement.dataset.thTitle = document.title;
      document.title = m.title;
      var d = document.querySelector('meta[name="description"]');
      if (d && !d.dataset.thDesc) { d.dataset.thDesc = d.getAttribute('content') || ''; d.setAttribute('content', m.desc); }
    } else {
      if (document.documentElement.dataset.thTitle) document.title = document.documentElement.dataset.thTitle;
      var d2 = document.querySelector('meta[name="description"]');
      if (d2 && d2.dataset.thDesc) d2.setAttribute('content', d2.dataset.thDesc);
    }
  }

  function apply(l) {
    lang = l;
    document.documentElement.lang = (l === 'en' ? 'en' : 'th');
    document.documentElement.dataset.lang = l;
    if (l === 'en') { walk(document.body); } else { revert(document.body); }
    setMeta();
    updateButtons();
    try { localStorage.setItem(LANG_KEY, l); } catch (e) {}
  }

  function updateButtons() {
    document.querySelectorAll('[data-lang-btn]').forEach(function (b) {
      var isActive = b.dataset.langBtn === lang;
      b.classList.toggle('is-active', isActive);
      b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  }

  function mountSwitch() {
    if (document.querySelector('[data-lang-switch]')) return;
    var navCta = document.querySelector('header .nav-cta, header .nav-links');
    if (!navCta) { console.warn('[i18n] no mount point for language switch'); return; }
    var box = document.createElement('div');
    box.setAttribute('data-lang-switch', '');
    box.style.cssText = 'display:inline-flex;align-items:center;gap:2px;border:1px solid #cddae2;border-radius:999px;padding:2px;background:#fff';
    ['th', 'en'].forEach(function (l) {
      var b = document.createElement('button');
      b.type = 'button';
      b.dataset.langBtn = l;
      b.textContent = l.toUpperCase();
      b.style.cssText = 'border:0;background:transparent;font:600 11.5px/1 "IBM Plex Sans Thai",system-ui,sans-serif;letter-spacing:.04em;padding:6px 10px;border-radius:999px;cursor:pointer;color:#5c6e7c';
      b.addEventListener('click', function () { apply(l); });
      box.appendChild(b);
    });
    navCta.insertBefore(box, navCta.firstChild);
    // สไตล์ active
    var st = document.createElement('style');
    st.textContent = '[data-lang-btn].is-active{background:#0a2e47;color:#fff}';
    document.head.appendChild(st);
  }

  function boot() {
    try { lang = localStorage.getItem(LANG_KEY) || 'th'; } catch (e) { lang = 'th'; }
    mountSwitch();
    if (lang !== 'th') apply(lang); else { document.documentElement.lang = 'th'; updateButtons(); }
    // แปลข้อความที่ถูกสร้างภายหลัง (ตาราง/การ์ดจาก JS)
    var obs = new MutationObserver(function (muts) {
      if (lang !== 'en') return;
      muts.forEach(function (m) {
        m.addedNodes.forEach(function (n) { if (n.nodeType === 1 || n.nodeType === 3) walk(n); });
      });
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
