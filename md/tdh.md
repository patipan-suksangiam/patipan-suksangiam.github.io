# TDH & NPSHa Calculator

> เครื่องมือคำนวณ Total Dynamic Head (TDH), Friction loss และ NPSHa ตามวิธี **Crane TP-410**
> ทำงานฝั่ง client ทั้งหมด ไม่ส่งข้อมูลออกนอกเครื่อง

## Inputs
- Process data: flow rate (m³/h, L/min, L/s), fluid (น้ำ/ดีเซล/เบนซิน/กำหนดเอง), อุณหภูมิ, ความหนาแน่น, ความหนืด
- ท่อ: ขนาด DN, วัสดุ/ความขรุขระ, ความยาวท่อดูดและท่อส่ง
- Fittings: จำนวนข้อศอก วาล์ว ทางแยก ฯลฯ (คำนวณ K-factor)
- Equipment: แรงดันตกคร่อมอุปกรณ์อื่นในเส้นท่อ (filter, heat exchanger ฯลฯ)
- ระดับน้ำ/ความสูง: static head, ระดับน้ำในบ่อ, แรงดันผิวถัง

## Outputs
- Velocity, Reynolds number, friction factor, friction loss (m)
- Fitting/equipment losses
- **TDH (m)** และ **NPSHa (m)** เทียบกับ NPSHr ของปั๊ม
- ตารางรายการคำนวณ (report) ที่เพิ่ม/ลบได้ และล้างทั้งหมดได้
