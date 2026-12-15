---
slug: pump-failure-analysis-rcfa
title: RCFA วิเคราะห์ปั๊มเสียซ้ำซาก: 7% ของปั๊ม กินงบซ่อม 60%
description: ปั๊มกลุ่ม Bad Actor เพียง 7% ของโรงงานกินงบซ่อมถึง 60% และ 70% ของการเสียเริ่มที่ Mechanical Seal บทความนี้รวมขั้นตอน RCFA 5 ขั้น พิกัด Shop Standard ตั้งแต่ช่องว่าง Wear Ring ถึง Vane Tip 4%/6% ตารางวินิจฉัยรอยบน Seal Face และตัวเลขค่าไฟที่เสียเปล่าจาก Wear Ring 167 kW
cluster: troubleshoot
cluster_label: อาการเสีย & ซ่อมบำรุง
primary_query: วิเคราะห์ความเสียหายปั๊มซ้ำซากด้วย RCFA อย่างไร
cover: img/pump-failure-analysis-rcfa.jpg
tags: RCFA, Bad Actor, Root Cause, Mechanical Seal, Wear Ring, Vibration, MTBF
order: 48
date_published: 2026-12-15
date_modified: 2026-12-15
author: ปฏิภาณ สุขเสงี่ยม
role: Product Manager — EPS, Siamraj Public Company Limited
---
RCFA (Root Cause Failure Analysis) คือกระบวนการหาต้นเหตุจริงก่อนเปลี่ยนอะไหล่ เริ่มจากเก็บข้อมูล Data Sheet, Operating History, ตรวจร่องรอยตอนถอด และวิเคราะห์กลไกความเสียหาย ก่อนออกมาตรการแล้วอัปเดต Shop Standard เป้าหมายคือดึง MTBF จาก 1.1–3.9 ปีขึ้นไปที่ 8.6 ปี และกำจัด Bad Actor Pumps ที่มีเพียง 7% แต่กินงบซ่อม 60%

## Bad Actor Pumps: กลุ่มเล็กที่กินงบส่วนใหญ่

นิยามของ Bad Actor คือปั๊มที่ล้มเหลวเกิน **3 ครั้งใน 12 เดือน** หรือทำให้กระบวนการหยุด

| ประเด็น | Repair-Focused (แบบเดิม) | Reliability-Focused (แบบที่ควรเป็น) |
|---|---|---|
| เป้าหมาย | ซ่อมให้เร็วที่สุด | ขจัดสาเหตุรากเหง้า ไม่ให้ซ้ำ |
| KPI | ปิดงานซ่อม + ค่าซ่อมต่อครั้ง | MTBF (เป้า 4.0–8.6 ปี) และ LCC รวม |
| จัดการ Bad Actor | เปลี่ยนอะไหล่ตามเดิม | วิเคราะห์ 7% Problem Pumps เพื่อลดงบ 60% |
| ข้อมูล | อาศัยความชำนาญรายคน | RCFA Framework + Checklists + Shop Standards |

ตัวเลขเป้าหมาย: MTBF 1.1–3.9 → **4.0–8.6 ปี** · ลดงบซ่อม **25–40%** · ยืด MTBF 12 → 18 เดือนให้ผลตอบแทนราว **2,500 ดอลลาร์/เครื่อง/ปี** (ยังไม่รวมค่าไฟที่ประหยัดได้) · ลด Bad Actor จาก 7% → 0%

## RCFA 5 ขั้นตอนที่ทำได้จริง

1. **Equipment Identification & Data Collection** — Data Sheet ที่กรอกครบ, Pump Cross-Section, Performance Curve, Mechanical Seal Drawing (กำหนดในสัญญาซื้อว่าต้องส่ง **Fully Dimensioned Cross-Sections, Data Sheets และ Seal Drawing ก่อนอนุมัติงวดสุดท้าย** กัน Vendor อ้าง Proprietary)
2. **Operating History & Condition Assessment** — Flow, Head, คุณสมบัติของเหลว, NPSHa, Nozzle Load, สถิติ Vibration และอุณหภูมิย้อนหลัง
3. **Disassembly Inspection** — ถ่ายรูปครบ, บันทึก Clearance ทุกตัว, ตรวจรอยบน Seal Face และสภาพ Bearing ตาม Checklist
4. **Failure Mechanism & Root Cause** — แยกให้ออกว่าเป็นไฮดรอลิก (Cavitation, Recirculation), เชิงกล (Misalignment, Shaft Deflection) หรือระบบสนับสนุน (Flush, Barrier)
5. **Corrective Action & Standard Updating** — แก้แบบ อัปเดต Shop Standard และแก้ Checklist ไม่ให้เกิดซ้ำ

## Shop Standard: พิกัดที่ต้องอยู่ในใบตรวจ

| รายการ | ค่าที่ต้องได้ | ทำไม |
|---|---|---|
| Wear Ring Clearance | ตาม API-610 หรือคู่มือผู้ผลิต | กว้างเกิน = Recirculation ภายใน ประสิทธิภาพตก กินไฟเพิ่ม |
| ความต่างความแข็ง Wear Ring | ต่างชนิดกัน และต่างกัน **≥ 150 BHN** | กัน Galling / Seizure เมื่อสัมผัสชั่วขณะ |
| ร่อง Wear Ring | ร่อง Spiral ขวา กว้าง **3/32" (2.2 mm)** ลึก **1/32" (0.7 mm)** ระยะ 3 ร่อง/นิ้ว (pitch ~8 mm) | ลดการรั่วและกันติด ทำในตัวที่อ่อนกว่า |
| Throat Bushing Fit | Interference fit กับ Casing **0.002"–0.003"** | Bushing ไม่คลอน/หลุด |
| Throat Bushing กับ Shaft | Clearance **0.015"–0.020"** (Inline pump **0.003"–0.012"**) | คุมแรงดันและอัตราการไหลใน Seal Chamber |
| Sleeve | Chamfer OD/ID + Undercut ใต้ Set Screw | ไม่บาด O-ring และ Set Screw ไม่ทำเนื้อโลหะนูนจนติดคับ |
| Degassing Hole | ปั๊มแนวตั้งต้องมีที่จุดสูงสุดของ Seal Housing | กันแก๊สสะสม → Dry Running |
| Vane Tip Clearance | **≥ 4%** ของรัศมี Impeller (Diffuser) · **≥ 6%** (Volute) | ใช้กับ High Energy Pump (Head > 900 ft / 274 m และ Ns < 1,300) กัน pressure pulsation |

## Mechanical Seal: ต้นเหตุ 70% ของปั๊มที่เสีย

**70%** ของเหตุการณ์ปั๊มเสียมาจาก Mechanical Seal · คิดเป็น **50 เซนต์ของทุก 1 ดอลลาร์** งบซ่อมเครื่องจักรหมุน · ค่าซ่อมเฉลี่ย **5,600 ดอลลาร์/ครั้ง** (ปั๊ม 29 hp, 400 เครื่อง) ถึง **10,287 ดอลลาร์/ครั้ง** (ปั๊ม 73 hp, 2,754 เครื่อง)

**อ่าน Seal Face (ตารางวินิจฉัย)**

| รอยที่เห็น | สาเหตุที่เป็นไปได้ | ทางแก้ |
|---|---|---|
| Wide Wear Track (รอยกว้างกว่าปกติ) | Shaft Deflection, Misalignment, Bearing ชำรุด | Laser Alignment · ตรวจค่าโก่งเพลาและระยะ Bearing |
| Uneven / Non-concentric | Gland Distortion จากการขันโบลต์ไม่สม่ำเสมอ, Piping Stress, หน้า Seal ไม่ขนาน | ขันโบลต์ฝาครอบ Seal ตามลำดับด้วย Torque Wrench · ขจัด Piping Stress |
| Thermal Distress / Thermocracking | Dry Running, Vaporization ที่หน้าซีล, Flush System ล้มเหลว | แก้ Flush Plan · เพิ่มอัตราการหล่อลื่น · ไม่เดินต่ำกว่า Minimum Flow |

O-ring: **Dynamic O-ring ต้องถูกบีบในแนวรัศมี 10–15%** · อาการที่เห็นคือ Compression Set (แบน เสียความยืดหยุ่น), บวม/แข็ง/กร่อนจากสารเคมี หรือ Shaft Sleeve Runout ใต้ O-ring ของ Pusher Seal

**Plan 23 vs Plan 32**

- **Plan 23 (Cooled Seal Recirculation):** หมุนของเหลวใน Seal Chamber ผ่าน Heat Exchanger กลับเข้าห้อง — ประหยัดพลังงานมากและไม่มีของเหลวภายนอกเจือปน แต่ต้องมี Restriction (Throat) Bushing และใช้ **Pumping Screw** ที่ให้ Flow สูงกว่า Pumping Ring
- **Plan 32 (External Flush):** ฉีดของเหลวสะอาดจากภายนอก แรงดันต้อง **สูงกว่า Seal Chamber 5–15 psi (0.35–1.03 bar)** — กันของขัดถูได้ 100% แต่สิ้นเปลืองพลังงานและเจือจางผลิตภัณฑ์

## Troubleshooting: Bearing / Low Flow / Vibration

**Bearing อายุสั้น — น้ำใน Lubricant (Grunberg & Scott, 1960)**

| Base Oil | น้ำปนเปื้อน | Fatigue Life ลดลง |
|---|---|---|
| Mineral (Sodium-cleaned) | 0.002% (20 ppm) | 48% |
| Mineral | 0.014% | 54% |
| Mineral | 3.0% | 78% |
| Mineral | 6.0% | 83% |

- Cage Polyamide (P-suffix) ห้ามในงานต่อเนื่อง: Outer Ring **≤ 100 °C (212 °F)** และ **Vibration Analyzer มองไม่เห็น** การเสื่อมก่อนพัง
- ขับด้วย VFD: มี Stray Current ทำรอย Fluting/Pitting บน Raceway และมอเตอร์ร้อนขึ้น **40%** → ต้อง De-rate มอเตอร์ **10–15%**, ใช้ Insulated Bearing / Grounding Brush, Inverter-Duty Motor
- Lubricant: Rolling Element **ISO VG 68** · Sleeve **ISO VG 32** · Housing ที่มีทั้งสองอย่าง **ISO VG 32 หรือ 46 PAO/Diester** · Oil Mist แบบ Dry-sump

**Low Flow / แรงดันไม่พอ — ค่าไฟที่หายไปกับ Wear Ring**

เคสปั๊ม 230 kW ที่ Wear Ring สึก: ต้องใช้กำลังเพิ่ม **150 kW ÷ ประสิทธิภาพมอเตอร์ 90% = 167 kW** คิดเป็น **167 kW × 8,760 ชม./ปี × 0.10 $/kWh = 146,292 ดอลลาร์/ปี ต่อเครื่อง**

| สาเหตุ | ตรวจอย่างไร | แก้อย่างไร |
|---|---|---|
| รอบมอเตอร์ต่ำ | Tachometer / ความถี่ VFD | ปรับสัญญาณควบคุมหรือตรวจแรงดันไฟ |
| Wear Ring กว้างเกิน | Feeler Gauge / ไมโครมิเตอร์ตอน Overhaul | เปลี่ยนใหม่ หรือใช้ **Dupont Vespel CR-6100** ลด Clearance ได้ **มากกว่า 50%** ของค่ามาตรฐาน API-610 |
| Impeller อุดตัน | แรงดัน Suction/Discharge + ถอดดู | ล้างช่อง Impeller |
| เกจไม่เที่ยง | เทียบกับเกจมาตรฐาน | สอบเทียบก่อนเก็บข้อมูลเสมอ |
| Cavitation / แก๊สสะสม | NPSHa เทียบ NPSHr + หารอยรั่วอากาศ | เพิ่มระดับของเหลวฝั่ง Suction, ลดความต้านทานท่อ, ติด Gas Separation Chamber |

**Vibration: จับคู่ความถี่กับสาเหตุ**

| ความถี่ | สาเหตุ | จุดสังเกต |
|---|---|---|
| 1X RPM | Rotor Unbalance | สั่นสูงแนวรัศมี ทิศทางเดียวกับความเร็วรอบ |
| 1X, 2X (หรือ 3X/4X) | Shaft Misalignment / Bent Shaft | สั่นสูงทั้งแนว Axial และ Radial |
| Vane Pass (N × RPM) | Vane Tip Clearance น้อย หรือ Cutwater Interaction | ปลาย Impeller น้อยกว่า 4% (Diffuser) / 6% (Volute) |
| ความถี่สูงไม่เป็นพหุคูณ | Bearing Defect / Cavitation | สเปกตรัมตามจำนวนลูกกลิ้ง หรือเสียงซ่าคล้ายกรวด |
| Shock wave | Water Hammer | คลื่นความดันวิ่งในน้ำเร็วถึง **4,720 ft/s (1,438.7 m/s)** |

**Laser-Optic Alignment** ให้ความแม่นยำ **0.04 mils** เทียบกับ Traditional Visual 4.00 mils และ Cantilever Dial Gauge 0.40 mils (โดน Bar Sag) — ช่วยขจัดทั้ง Bar Sag และ Rim-Face Reading Errors

**Piping Checklist (ย่อ)** — Piping Away ใน 10–15 ฟุตสุดท้ายหลัง Grouted · Discharge Flange Level ≤ **0.001"/ฟุต (0.1 mm/m)** ในสองทิศทาง 90° · Flange Parallelism ≤ **0.010" (0.25 mm)** · โบลต์สอดได้ด้วยมือ · Pipe Support ครบ · ขันโบลต์แบบ Crisscross ด้วย Torque Wrench + Anti-seize · **Shaft Deflection ≤ 0.002" (0.05 mm) TIR** ขณะขัน · มี Drop-out Spool Piece และ Temporary Cone Strainer ที่ Suction (ถอดออกเมื่อระบบสะอาด)

## ภาพอธิบาย 12 หน้า

![ภาพอธิบายหน้า 1: ทีมซ่อมรับปั๊มเสียซ้ำซากเข้าสู่กระบวนการ RCFA](img/pump-failure-analysis-rcfa/p01.jpg)

![ภาพอธิบายหน้า 2: Bad Actor Pumps 7% ของโรงงานที่กินงบซ่อม 60%](img/pump-failure-analysis-rcfa/p02.jpg)

![ภาพอธิบายหน้า 3: ขั้นตอนเก็บข้อมูลและตรวจก่อนถอดชิ้นส่วน](img/pump-failure-analysis-rcfa/p03.jpg)

![ภาพอธิบายหน้า 4: การอ่านร่องรอยบน Seal Face เพื่อหาต้นเหตุ](img/pump-failure-analysis-rcfa/p04.jpg)

![ภาพอธิบายหน้า 5: พิกัด Clearance ในโรงงานซ่อมตาม Shop Standard](img/pump-failure-analysis-rcfa/p05.jpg)

![ภาพอธิบายหน้า 6: Wear Ring และผลของ Clearance ที่กว้างเกินต่อค่าไฟ](img/pump-failure-analysis-rcfa/p06.jpg)

![ภาพอธิบายหน้า 7: อาการไหลต่ำและแรงดันไม่พอที่ต้องไล่ทีละสาเหตุ](img/pump-failure-analysis-rcfa/p07.jpg)

![ภาพอธิบายหน้า 8: น้ำใน Lubricant กับอายุ Fatigue Life ของ Bearing](img/pump-failure-analysis-rcfa/p08.jpg)

![ภาพอธิบายหน้า 9: ความสั่นสะเทือนแต่ละความถี่บอกสาเหตุคนละอย่าง](img/pump-failure-analysis-rcfa/p09.jpg)

![ภาพอธิบายหน้า 10: การตั้งศูนย์ด้วยเลเซอร์เทียบกับไดอัลเกจแบบดั้งเดิม](img/pump-failure-analysis-rcfa/p10.jpg)

![ภาพอธิบายหน้า 11: แรงเค้นจากท่อที่ส่งถึงตัวเรือนปั๊มและการขันหน้าแปลน](img/pump-failure-analysis-rcfa/p11.jpg)

![ภาพอธิบายหน้า 12: อะไหล่แท้กับอะไหล่เทียบเท่าและ checklist ปิดงาน](img/pump-failure-analysis-rcfa/p12.jpg)

## อะไหล่แท้ (OEM) หรือเทียบเท่า (Non-OEM): เกณฑ์ 12 ข้อ

ดูจากการรับประกันและความรับผิดของผู้ผลิต · การยอมรับพิกัดความเผื่อตามสเปกเดิม · ผลิตจาก Original Drawing หรือคัดลอกมิติ · ได้ Design Update ล่าสุด · ระบบ Quality Control สม่ำเสมอ · Metallurgy ตรงกับ OEM · มีตัวเลือกโลหะวิทยาหลายเกรด · มี R&D ต่อเนื่อง · รับงานทั้งล็อตเล็กและใหญ่ · ส่งของได้ทันที · มีระบบแนะนำ รายการอะไหล่ลดสต็อก · ฝ่ายขายมีความรู้วิศวกรรมพอแก้ปัญหา

**Closed-loop Oil Mist** ในโรงงานเคมีแห่งหนึ่งลด Bearing ของปั๊มเสียจาก **100 ครั้ง/ปี เหลือ 25 ครั้ง/ปี** และมอเตอร์ไฟจาก **10 ครั้ง/ปี เหลือ 1 ครั้ง/ปี**

## คำถามที่พบบ่อย

### เริ่มทำ RCFA จากปั๊มตัวไหนก่อน

เลือกจากกลุ่ม Bad Actor ที่ล้มเหลวเกิน 3 ครั้งใน 12 เดือนก่อน เพราะมีเพียงราว 7% ของปั๊มทั้งหมดแต่กินงบซ่อมถึง 60% แก้กลุ่มนี้ก่อนจึงเห็นผลไวที่สุด

### ทำไมต้องบังคับผู้ขายส่ง Cross-Section และ Seal Drawing

เพราะถ้าไม่มีแบบก็วิเคราะห์กลไกความเสียหายไม่ได้ และ Vendor มักอ้าง Proprietary กัน — ใส่เป็นเงื่อนไขใน Purchase Specification / API 610 Addenda ก่อนอนุมัติงวดเงินสุดท้าย

### Wear Ring กว้างเกินทำให้เสียค่าไฟเท่าไร

เคสปั๊ม 230 kW ที่ Wear Ring สึกต้องจ่ายเพิ่ม 167 kW (จาก 150 kW ÷ 0.9) คิดเป็น 146,292 ดอลลาร์ต่อปีที่ 8,760 ชั่วโมงและ 0.10 ดอลลาร์/kWh

## แหล่งอ้างอิง

- API 610 / ISO 13709 — Internal Clearances และข้อกำหนด Mechanical Seal
- Grunberg & Scott (1960) — Water Contamination กับ Fatigue Life ของ Rolling Four-Ball ที่ 8.6 GPa
- คู่มือการวิเคราะห์ความเสียหายและการแก้ไขปัญหาปั๊มหอยโข่ง (ชุดเดียวกับภาพอธิบาย 12 หน้าในบทความนี้)
