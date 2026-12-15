---
slug: mechanical-seal-selection-application
title: เลือก Mechanical Seal ให้ Centrifugal Pump: ชนิด Seal วัสดุ Seal Face และ API Plan 23/32/52
description: ความผิดปกติของ Mechanical Seal เป็นต้นเหตุราว 70% ของปั๊มที่เสีย และกินงบซ่อมถึง 50 เซนต์ของทุก 1 ดอลลาร์ บทความนี้รวมตารางเทียบ Seal 5 แบบ วัสดุ Seal Face 5 ชนิดพร้อมค่าความร้อนและกำลังอัด เงื่อนไข Plan 23/32/52 และภาพอธิบาย 12 หน้า
cluster: standard
cluster_label: มาตรฐาน วัสดุ & ซีล
primary_query: เลือก Mechanical Seal ให้ Centrifugal Pump อย่างไร
cover: img/mechanical-seal-selection-application.jpg
tags: Mechanical Seal, Seal Face, Carbon, Silicon Carbide, API Plan 23, Plan 32, Plan 52, MTBF
order: 47
date_published: 2026-12-15
date_modified: 2026-12-15
author: ปฏิภาณ สุขเสงี่ยม
role: Product Manager — EPS, Siamraj Public Company Limited
---
เลือก Mechanical Seal ให้ Centrifugal Pump ต้องตอบสามคำถามเรียงกัน: ใช้ Seal แบบใด (Single, Double, Tandem, Cartridge หรือ Metal Bellows), คู่ Seal Face ทำจากวัสดุอะไร และต้องมี API Plan ใดช่วยควบคุมอุณหภูมิกับความดัน — สถิติอุตสาหกรรมปิโตรเคมีระบุว่า **70%** ของการชำรุดของปั๊มเริ่มที่ Seal และคิดเป็น **50 เซนต์ของทุก 1 ดอลลาร์** งบซ่อมบำรุงเครื่องจักรหมุน

## ทำไม Seal ตัดสิน MTBF และงบประมาณ

| ขนาดโรงงาน | จำนวนปั๊ม | กำลังเฉลี่ย | ค่าซ่อมต่อครั้ง |
|---|---|---|---|
| เล็ก/ภาระปานกลาง | 400 เครื่อง | 29 hp (~22 kW) | 5,600 ดอลลาร์ |
| ใหญ่/ภาระหนัก | 2,754 เครื่อง | 73 hp (~54 kW) | 10,287 ดอลลาร์ |

- โรงงาน 400 เครื่อง: MTBF 1.1 ปี → 8.6 ปี ลดการล้มเหลวจาก ~364 ครั้ง/ปี เหลือ ~46.5 ครั้ง/ปี **ประหยัดได้ 1,778,000 ดอลลาร์/ปี**
- โรงงาน 2,754 เครื่อง: จาก ~2,503 ครั้ง/ปี เหลือ ~320 ครั้ง/ปี **ประหยัดได้ 22,456,521 ดอลลาร์/ปี**

## 5 ชนิด Seal และขอบเขตการใช้งาน

| ชนิด | โครงสร้าง | ข้อดี | ข้อจำกัด | ต้นทุน |
|---|---|---|---|---|
| Single Seal | Seal Face เดียว ไม่มี Seal สำรอง | ง่าย ติดตั้งง่าย ราคาต่ำ | รั่วสู่บรรยากาศทันทีเมื่อเสีย · ไม่ทนการกลายเป็นไอ | ต่ำสุด |
| Double Seal (Dual Pressurized) | Back-to-Back หรือ Face-to-Face อัด Barrier Fluid สูงกว่า Seal Chamber **15–25 psi** | แยกสารเด็ดขาด กันของแข็งเข้าหน้าซีล 100% | ต้องมีระบบ Barrier Fluid แรงดันสูง | สูงมาก |
| Tandem Seal (Plan 52) | Seal สองชุดเรียงกัน Buffer Fluid ไม่เพิ่มแรงดัน | มี Seal สำรอง ระบายก๊าซไป Flare ได้ | ต้องมี TS-Vessel และอุปกรณ์วัดแรงดัน/ระดับ | สูง |
| Cartridge Seal | ชุดสำเร็จ ตั้งระยะจากโรงงาน | ไม่ผิดพลาดตอนติดตั้ง หน้าซีลไม่เปื้อน | ต้องมีพื้นที่ Stuffing Box พอดี | กลาง–สูง |
| Metal Bellows Seal | ใช้ Welded Metal Bellows ไม่มี Dynamic O-ring | ไม่เกิด Shaft Fretting · ไม่มี O-ring Hang-up · ทนร้อนสูง | Bellows อาจล้า (Fatigue) หรือถูกกัดกร่อน | สูง |

**Pusher Seal** ใช้ O-ring หรือ PTFE Wedge เลื่อนบน Shaft หรือ Sleeve เพื่อชดเชยการสึก ทำให้เกิด **Shaft Fretting** และเมื่อมีตะกอนหรือของแข็งใต้ O-ring จะเกิด **Dynamic O-ring Hang-up** หน้าซีลแยกและรั่วทันที — Metal Bellows เป็น Non-pusher จึงตัดปัญหานี้ทั้งคู่

## วัสดุ Seal Face: ตารางตัวเลขที่ใช้เลือก

| วัสดุ | Hardness (N/mm²) | Compressive (N/mm²) | Density (g/cm³) | Thermal Conductivity (W/mK) | Thermal Expansion (×10⁻⁶/K) | Stress Crack Factor (W/m) |
|---|---|---|---|---|---|---|
| Carbon Graphite (Antimony/Resin) | 1,280 | 310 | 2.5 | 14 | 4.5 | 5,500 |
| Solid Silicon Carbide (SiC) | 25,000 | 3,500 | 3.1 | 84 | 4.3 | 3,000 |
| Silicon Impregnated Carbon (SiC-C) | 3,100 | 800 | 2.65 | 70 | 4.5 | **12,000** |
| Tungsten Carbide | 15,000 | 5,000 | 15.0 | 79–82 | 5.2 | 12,650 |
| Chromium Casting | 3,200 | 1,200 | 7.5 | 20 | 9.5 | 3,900 |

**Chromium Casting** มีขีดจำกัด **แรงดัน ≤ 230 psi (16 bar)** และ Peripheral Velocity **≤ 50 ft/s (15.2 m/s)** นิยมใช้เป็น Seal รองในระบบ Tandem

**การจับคู่ที่ใช้บ่อย**

| คู่ Seal Face | ของเหลวสะอาด | ของเหลวมีตะกอน/กัดกร่อน | Thermal Shock |
|---|---|---|---|
| Carbon vs SiC | ดีที่สุด (ฝืดต่ำ หล่อลื่นเอง) | ปานกลาง (Carbon สึกถ้าตะกอนหนา) | ดีมาก |
| SiC vs SiC | ดี (ต้องมีฟิล์มหล่อลื่นเสถียร) | ดีที่สุด (ทนขัดสีสูงสุด) | เสี่ยง (นำความร้อนสูง เกิดความเค้น) |
| SiC-C vs SiC | ดีมาก | ดี | ดีที่สุด (Stress Crack Factor 12,000 W/m) |
| Carbon vs Chromium Casting | ดี ราคาประหยัด | ไม่เหมาะ (โลหะสึกง่าย) | ปานกลาง |

## Secondary Sealing Element และ Throat Bushing

O-ring, PTFE Wedge และ Boot ต้องดูทั้งอุณหภูมิ, Compression Set และความเข้ากันทางเคมี — PTFE ทนสารเคมีสูงแต่ยืดหยุ่นต่ำ ส่วน Elastomers (FKM/FFKM) ยืดหยุ่นดีแต่ต้องคุมอุณหภูมิ

วัสดุ **DuPont Vespel CR-6100** (PFA เสริมใยคาร์บอน) เป็น Non-galling จึงใช้ทำ Throat Bushing และ **ลด Clearance ระหว่าง Shaft กับ Bushing ได้ถึง 50% หรือมากกว่า** เทียบกับ Bushing โลหะ โดยไม่ติดคับ ซึ่งส่งผลตรงกับ API Plan สองแบบ:
- **Plan 32:** ลดการไหลของ External Flush ที่จะไปเจือจางผลิตภัณฑ์ แต่ยังกันของแข็งไม่ให้เข้าหน้าซีล
- **Plan 23:** แยกของไหลร้อนในเรือนปั๊มออกจาก Seal Chamber ลด Thermal Cooling Load ของ Heat Exchanger

## API Plan 23 / 32 / 52

| Parameter | Plan 23 | Plan 32 | Plan 52 |
|---|---|---|---|
| แหล่ง Flush | หมุนเวียนของเหลวใน Seal Chamber เอง | ของเหลวสะอาดจากภายนอก | Buffer Fluid ใน TS-Vessel ภายนอก |
| การจัดการความร้อน | ผ่าน Heat Exchanger เฉพาะของเหลวใน Seal Chamber | ฉีดของเหลวเย็นเจือจาง | หมุนเวียนผ่าน TS-Vessel ด้วย Thermo-siphon |
| เงื่อนไขความดัน | ตามสภาวะปั๊ม | ต้องสูงกว่า Seal Chamber **5–15 psi** | Buffer Fluid ต่ำกว่า Seal Chamber (Unpressurized) |
| ของแข็ง | จัดการได้ต่ำ | ป้องกันได้ 100% | ปานกลาง (เน้นกักไอ) |
| เสี่ยงเมื่อ | Pumping Screw เสียหรือ Heat Exchanger ตกรัง | Flush ปนเข้าไปในผลิตภัณฑ์ | TS-Vessel พรวดแห้งหรือท่อ Vent อุดตัน |

- Plan 23 ใช้ **Pumping Screw** ให้ Head สูงกว่า **Pumping Ring** แบบ centrifugal shear และไม่หยุดหมุนเวียนเมื่อท่อมีความเสียดทานสูง — เป็นระบบที่ประหยัดพลังงานที่สุดสำหรับของเหลวร้อน
- TS-Vessel ของ Plan 52: สร้างตาม **ASME Code Section IX** · ความดันขั้นต่ำ **500 psig** · Hydrostatic Test **1.5 เท่า** ของความดันที่ยอมรับได้ · Threaded fitting **3,000 lb rating** · Pipe Nipple **Schedule 160** · ต้องมี Contact Pressure Gauge, Safety Valve, Sight Glass (Max/Min) และท่อ Circulation IN/OUT

**Vaporization ที่หน้าซีล** (ฟิล์มหล่อลื่นขาด เกิด Face Popping) ป้องกันด้วย Balance Holes ที่ Impeller, Throat Bushing ระยะชิด และระบบ Flush ที่รักษา Vapor Pressure Margin ตามเกณฑ์ผู้ผลิต Seal

## ภาพอธิบาย 12 หน้า

![ภาพอธิบายหน้า 1: Mechanical Seal และระบบช่วย Seal ในงานจริง](img/mechanical-seal-selection-application/p01.jpg)

![ภาพอธิบายหน้า 2: ชนิด Seal และการเลือกใช้ตามความเสี่ยงของของไหล](img/mechanical-seal-selection-application/p02.jpg)

![ภาพอธิบายหน้า 3: Seal Face และการทำงานของหน้าสัมผัสทั้งสอง](img/mechanical-seal-selection-application/p03.jpg)

![ภาพอธิบายหน้า 4: วัสดุ Seal Face และการจับคู่ที่เหมาะกับงาน](img/mechanical-seal-selection-application/p04.jpg)

![ภาพอธิบายหน้า 5: Throat Bushing และ Clearance ที่แคบลง](img/mechanical-seal-selection-application/p05.jpg)

![ภาพอธิบายหน้า 6: API Plan 23 การหมุนเวียนผ่าน Heat Exchanger](img/mechanical-seal-selection-application/p06.jpg)

![ภาพอธิบายหน้า 7: API Plan 32 การฉีดของเหลวสะอาดจากภายนอก](img/mechanical-seal-selection-application/p07.jpg)

![ภาพอธิบายหน้า 8: API Plan 52 และถัง TS-Vessel พร้อมอุปกรณ์วัด](img/mechanical-seal-selection-application/p08.jpg)

![ภาพอธิบายหน้า 9: การกลายเป็นไอของของเหลวที่หน้าซีลและการป้องกัน](img/mechanical-seal-selection-application/p09.jpg)

![ภาพอธิบายหน้า 10: การตั้งศูนย์ด้วยเลเซอร์และการขันหน้าแปลนท่อ](img/mechanical-seal-selection-application/p10.jpg)

![ภาพอธิบายหน้า 11: การไล่อากาศในปั๊มแนวตั้งก่อนสตาร์ต](img/mechanical-seal-selection-application/p11.jpg)

![ภาพอธิบายหน้า 12: เช็กลิสต์ก่อนเดินเครื่อง การเก็บรักษา และการรีสตาร์ต](img/mechanical-seal-selection-application/p12.jpg)

## ติดตั้งให้ Seal อยู่ครบอายุ

- **ตั้งศูนย์ด้วย Laser-Optic Shaft Alignment** แทนไม้บรรทัดหรือ Dial Indicator — การตั้งศูนย์ไม่ดีทำให้ Bearing และ Seal ชำรุดก่อนกำหนด
- ขันหน้าแปลนท่อแล้ววัด **Shaft Deflection ≤ 0.002 นิ้ว (0.05 mm) TIR** ด้วยวิธี Face and Rim
- **Field-fit ท่อ 10–15 ฟุต (3–5 เมตร) สุดท้าย** หลังปั๊ม Grouted และตั้งศูนย์เสร็จ
- **Discharge Flange Levelness ≤ 0.001 นิ้ว/ฟุต (~0.1 mm/m)** ในสองทิศทางที่ทำมุม 90°
- **Flange Parallelism ≤ 0.010 นิ้ว (0.25 mm)** ที่ผิวปะเก็น
- **Flange Bolt ต้องสอดเข้าหูได้ด้วยมือ** ห้ามงัด ตอก หรือบังคับท่อ
- Telescoping Shaft Sleeve (Stub Sleeve + Drive Sleeve พร้อม O-ring) ช่วยตั้งระยะ Seal ได้หลังประกอบปั๊มเสร็จ

## เช็กลิสต์ก่อนเดิน · เก็บ · รีสตาร์ต

1. ถอดปลั๊กทุก Portของระบบช่วย Seal · ต่อ Flush/Barrier/Buffer ตรงตาม API Plan
2. ปั๊มแนวตั้งต้องมี **High-Point Vent / Degassing Port** และไล่อากาศจนหมด ไม่งั้นฟองอากาศไปกองรอบ Seal ชุดบน หน้าซีลรันแห้งและพังตอนสตาร์ต
3. เก็บรักษาระยะยาว: อุดช่อง Shaft/Sleeve กับ Gland Plate · ปิดทุก Port ด้วยปลั๊กแน่น · ติด Tag วันที่เริ่มเก็บ · ตรวจ Shelf Life ของ Elastomer
4. รีสตาร์ต: ทำความสะอาด Seal Chamber ด้วย Solvent ที่เข้ากันได้ **หมุน Shaft ด้วยมือ** ระหว่างล้าง · ถ่ายของเหลวค้าง · ต่อระบบช่วย Seal กลับ
5. เปิด **Suction Valve สุด** และแย้ม **Discharge Valve เล็กน้อย** · Vent Seal Chamber จนได้ Liquid Submergence **100%** ก่อนจ่ายไฟสตาร์ทมอเตอร์

## คำถามที่พบบ่อย

### เมื่อไรต้องใช้ Double Seal แทน Tandem Seal

Double Seal ใช้เมื่อต้องแยกสารเด็ดขาด (สารพิษ สารอันตราย สารกัดกร่อน หรือของเหลวมีของแข็ง) โดยอัด Barrier Fluid สูงกว่า Seal Chamber 15–25 psi ส่วน Tandem ใช้เมื่อยอมให้ของเหลวเล็ดลอดไปกักใน TS-Vessel ได้ และระบายต่อไป Flare ผ่าน Plan 52

### ทำไม Metal Bellows Seal ถึงลดปัญหาซีลรั่วซ้ำซาก

เพราะไม่มี Dynamic O-ring ให้เลื่อนบน Shaft จึงไม่เกิด Shaft Fretting และไม่มี Dynamic O-ring Hang-up ที่ทำให้หน้าซีลแยกจากกัน อีกทั้งทนอุณหภูมิสูงเกินขีดของ Elastomer

### ค่า Clearance ของ Throat Bushing แคบลงได้แค่ไหน

ใช้ Bushing ที่เป็น Non-galling อย่าง Vespel CR-6100 ลด Clearance ระหว่าง Shaft กับ Bushing ได้ถึง 50% หรือมากกว่าเทียบกับ Bushing โลหะ โดยไม่เสี่ยงติดคับ

## แหล่งอ้างอิง

- API 610 / API 682 — ข้อกำหนด Mechanical Seal และ 시스템ช่วย Seal สำหรับ Centrifugal Pump
- ASME Code Section IX — การออกแบบและรับรองถัง TS-Vessel ของ API Plan 52
- ISO 21049 (API 682) — Piping Plans สำหรับ Seal Support Systems
- คู่มือเชิงลึก: การเลือกและการประยุกต์ใช้ Mechanical Seal (ชุดเดียวกับภาพอธิบาย 12 หน้าในบทความนี้)
