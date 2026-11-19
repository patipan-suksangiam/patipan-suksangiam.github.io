# FlowCore Selection Program

> โปรแกรมเลือกปั๊ม FlowCore — คำนวณรุ่นที่เหมาะสมจากเส้นโค้งจริงของทุกขนาดใบพัด (ไม่ใช้ affinity approximation)
> หน้านี้เป็น React SPA ฝังฐานข้อมูลไว้ในไฟล์เดียว (`<script id="pump-db">`) จึงไม่ต้องเรียก API

## What it does
1. ผู้ใช้เลือกความถี่ (50/60 Hz) และชื่อซีรีส์ (EA · EAZ · EGM · EH · ES · EJ · EJT · FDL)
2. กรอก Duty point: Flow, Head, จำนวนปั๊ม, tolerance, ความหนาแน่น/ความหนืด, NPSHa, ค่าไฟ
3. โปรแกรมคัดกรองทุกขนาดที่ครอบจุดทำงาน แล้วจัดอันดับตามประสิทธิภาพ/ระยะห่างจาก BEP
4. ผู้ใช้ปรับขนาดใบพัด (trim) หรือรอบ (VSD) ดูเส้นโค้ง H-Q, η, P, NPSHr แบบเรียลไทม์
5. เลือกวัสดุ (materials) ซีล (seals) หน้าแปลน (connections) แล้วออก Datasheet พร้อม Assembly Drawing

## Outputs
- รุ่น + ขนาด + ขนาดใบพัด/รอบที่แนะนำ, η, กำลังเพลา (kW), NPSHr
- กำลังสูงสุดที่ปลายเส้นโค้ง (End of Curve) + ขนาดมอเตอร์ IEC ที่แนะนำ
- Datasheet (พิมพ์/PDF) และรูป Assembly Drawing
- ปรับสมรรถนะตามความหนืด (HI 9.6.7) และเส้นโค้ง Inverter (VSD)

## Data
- 29 กลุ่มรุ่น / 1,275 ขนาด (ดู [data/catalog-summary.json](../data/catalog-summary.json))
- หน่วยในฐานข้อมูล: Q = L/s, H = m, P = kW (คูณ 3.6 เพื่อเป็น m³/h)
- EJ และ EJT ใช้ได้ทั้ง 50 และ 60 Hz (`freq: 0`)
- EJT เปิดจำหน่าย 4 รุ่น: EJT3 · EJT4 · EJT6 · EJT10 (EJT2/EJT8 ยังซ่อน)
- ต้องเปิดผ่าน HTTP(S) ไม่ใช่ file://
