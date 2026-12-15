---
slug: bearing-selection-application
title: เลือก Bearing ให้ Centrifugal Pump: ชนิด Cage Fits และข้อจำกัดที่ตัดสินอายุ
description: ค่า MTBF ของโรงงานแยกกันที่ 1.1 ถึง 8.6 ปี ขึ้นกับรายละเอียด 6 ข้อ ตั้งแต่ชนิด Bearing วัสดุ Cage พิกัด K5/C3 ไปจนถึงน้ำใน Lubricant แค่ 20 ppm ที่ลด Fatigue Life 48% บทความนี้รวมตารางเลือก Bearing และภาพอธิบาย 12 หน้า
cluster: troubleshoot
cluster_label: อาการเสีย & ซ่อมบำรุง
primary_query: เลือก Bearing ให้ Centrifugal Pump อย่างไร
cover: img/bearing-selection-application.jpg
tags: Bearing, Cage, Preload, Clearance, ISO VG 68, Contamination, MTBF
order: 46
date_published: 2026-12-15
date_modified: 2026-12-15
author: ปฏิภาณ สุขเสงี่ยม
role: Product Manager — EPS, Siamraj Public Company Limited
---
Bearing (ตลับลูกปืน) ใน Centrifugal Pump ไม่ใช่แค่ตัวรองรับเพลา แต่เป็นตัวกำหนดว่า Mechanical Seal และ Impeller จะอยู่ศูนย์หรือไม่ โรงงานที่ได้ MTBF เพียง 1.1 · 2.7 · 3.9 ปี กับโรงงาน Best-of-Class ที่ 8.6 ปี ต่างกันที่รายละเอียดหกข้อ: ชนิด Bearing, วัสดุ Cage, พิกัด Fits, Internal Clearance, Preload และการควบคุมน้ำใน Lubricant

## Radial Load และ Axial Load: ภาระที่ Bearing ต้องแบก

| ชนิดภาระ | เกิดจาก | จุดที่แย่ที่สุด |
|---|---|---|
|Radial Load (แรงแนวรัศมี) | ความดันไฮดรอลิกไม่สมดุลรอบ Impeller (Hydraulic Unbalance) + แรงเหวี่ยงของ Rotor | ปั๊มเดินไกล BEP ในเรือนปั๊ม Single-Volute |
| Axial Load (แรงแนวแกน) | ความต่างความดันระหว่างด้าน Suction กับ Discharge ที่กระทำต่อพื้นที่ Impeller Shrouds ทั้ง Front และ Back | ปั๊มที่ Balance Holes อุดตันหรือ Wear Ring ถูกกลึงผิดขนาด |

เรือนปั๊ม Double-Volute ที่มี Cutwater หักมุม 180° หรือ Impeller ที่มี Balance Holes ช่วยหักล้าง Radial Load ได้มากกว่าแบบ Single-Volute ถ้าแรงสองชนิดนี้ไม่ถูกจัดการ Bearing วงในกับวงนอกจะเสียแนวศูนย์ (Misalignment) และทำให้ Mechanical Seal รั่วตามมาทันที

## ชนิด Bearing กับงานใน Centrifugal Pump

| ชนิด Bearing | รับภาระหลัก | เหมาะกับปั๊มแบบไหน | ข้อกำหนดสำคัญ |
|---|---|---|---|
| Angular Contact Ball Bearing | Radial + Axial สูง | ปั๊ม Horizontal/Vertical งานหนักตาม API 610 / ANSI | วางแบบ Duplex มุมสัมผัส 40° · Shaft Fit ระดับ K5 · ต้องมี Minimum Axial Load กัน Skidding |
| Cylindrical Roller Bearing | Radial สูงมาก | ปั๊ม Horizontal กำลังสูงขนาดใหญ่ | ไม่รับ Axial Load · สวมอัด Shaft Fit เพื่อรับ Radial Load สูง |
| Spherical Roller Thrust Bearing | Axial สูง + Radial บางส่วน | ปั๊มแนวตั้งขนาดใหญ่ เช่น Vertical Turbine / Deep-Well | Overall Axial Clearance **1.0 mm (0.040 นิ้ว)** · Radial Clearance ใน Housing ≥ **2.0 mm (0.080 นิ้ว)** · Shaft Fit ISO j6 |
| Deep Groove Radial Ball Bearing | Radial (และ Axial เบา) | ปั๊ม ANSI / งานทั่วไป | Internal Clearance แบบ **C3** · Shaft Fit K5 |

## Cage Material: จุดที่ทำให้เครื่อง Vibration Analyzer จับไม่ได้

Cage (รังหมอน) แบ่งตาม Suffix: **P** = Polyamide เสริมใยแก้ว · **M** = Machined Brass · **J** = Stamped Steel · **Y** = Stamped Brass

โรงงานที่เน้น Reliability ห้ามใช้ Bearing ที่ใช้ Cage Polyamide (P-suffix) ในปั๊มกระบวนการที่เดินต่อเนื่อง เพราะ Outer Ring ต้องไม่เกิน **100 °C (212 °F)** และที่สำคัญกว่า คือ **Vibration Masking**: Polyamide มี Modulus of Elasticity ต่ำ จึงดูดซับแรงกระแทกช่วงเริ่มเสื่อม ทำให้ Vibration Analyzer แบบพกพาไม่เห็นความผิดปกติ จนกว่าจะแตกหักเฉียบพลัน ในขณะที่ Cage โลหะ (M, J, Y) โชว์ความถี่ผิดปกติให้เห็นตั้งแต่เริ่มสึก

## Fits, Clearance, Preload และ Skidding

- **Shaft Fit:** Angular Contact Ball Bearing และ Deep Groove Radial Ball Bearing ใช้ **K5** · Thrust Bearing ในปั๊มแนวตั้งใช้ **ISO j6**
- **Internal Clearance:** Deep Groove Radial Ball Bearing ต้องเป็น **C3 (Loose)** เพราะถ้าใช้ Normal Clearance ความร้อนจะทำให้เม็ดหมอนขยายและกด Raceway จน Bearing ล็อก
- **Skidding:** ถ้า Angular Contact Ball Bearing ไม่มี Minimum Axial Load เพียงพอ เม็ดหมอนจะไถลแทนการกลิ้ง ขัดฟิล์ม Lubricant ออกและร้อนจนเสียหายในเวลาสั้น

> ความเข้าใจผิดหน้างาน: "Bearing Housing ร้อนจัด ฉีดน้ำเย็นรดเลย" — **ห้ามทำ** Outer Ring จะหดตัวทันทีในขณะที่ Inner Ring ยังขยายตัวจากความร้อนของเพลา เกิด Over-preload รุนแรง Clearance หายทั้งหมด และ Bearing ล็อก (Seize) ทันที

## Lubricant และ Contamination

| รายการ | เกณฑ์ | เหตุผล |
|---|---|---|
| ความหนืด | **ISO VG 68** (κ = ν/ν₁ > 1.5 ที่อุณหภูมิทำงาน) | สร้างฟิล์ม Elastohydrodynamic หนาพอรับภาระ |
| ISO VG 32 | ห้ามใช้ Mineral Oil กับ Rolling Element Bearing (κ < 1.5) | ยกเว้นเป็น PAO/Diester synthetic หรือเรือนที่มี Sleeve Bearing |
| ขีดจำกัดจารบี | **dn ≤ 300,000** (d = bore mm, n = rpm) | เกินนี้ต้องอัดจารบีถี่เกินไปจนไม่คุ้ม เปลี่ยนเป็น Oil Lubrication |
| Directed Oil Mist | เมื่อ **ndm > 300,000** หรือรับ Axial Load สูง | ลดความร้อนและกันสิ่งปนเปื้อน |
| อัตราส่วน Oil Mist | อากาศสะอาด 200,000 ส่วน ต่อน้ำมัน 1 ส่วนโดยปริมาตร | Dry Sump หรือ Closed-loop |
| Magnetic Face Seal | Friction torque 0.13–0.83 เท่าของการหมุนของเม็ดหมอน · Differential Temperature เฉลี่ย **12 °C (22 °F)** | กันความชื้นโดยไม่สร้างความร้อนสะสม |

**น้ำใน Lubricant ลด Fatigue Life (อ้างอิง Grunberg & Scott):**

| น้ำปนเปื้อน | ลดลง |
|---|---|
| 0.002% (20 ppm) | 48% |
| 0.014% (140 ppm) | 54% |
| 3.0% (30,000 ppm) | 78% |
| 6.0% (60,000 ppm) | 83% |

## ภาพอธิบาย 12 หน้า

![ภาพ 1: ช่างกับวิศวกรตรวจ Bearing ที่ชำรุดและไล่หาสาเหตุจาก Cage และสารหล่อลื่น](img/bearing-selection-application/p01.jpg)

![ภาพ 2: Bearing ทำหน้าที่รักษา Alignment และ Concentricity ของ Mechanical Seal และ Impeller](img/bearing-selection-application/p02.jpg)

![ภาพ 3: Radial Load จากความดันไม่สมดุลรอบ Impeller และ Axial Load จากความต่างความดันสองด้าน](img/bearing-selection-application/p03.jpg)

![ภาพ 4: เปรียบเทียบเรือนปั๊ม Single-Volute กับ Double-Volute และผลต่อแรงที่กระทำต่อเพลา](img/bearing-selection-application/p04.jpg)

![ภาพ 5: ชนิด Bearing แต่ละแบบกับงานใน Centrifugal Pump](img/bearing-selection-application/p05.jpg)

![ภาพ 6: Cage Polyamide ดูดซับแรงสั่นสะเทือน ทำให้ Vibration Analyzer จับความผิดปกติไม่ได้](img/bearing-selection-application/p06.jpg)

![ภาพ 7: พิกัด Fits ระดับ K5 และ ISO j6 กับการตั้ง Internal Clearance แบบ C3](img/bearing-selection-application/p07.jpg)

![ภาพ 8: ปรากฏการณ์ Skidding และการตั้ง Preload ของ Angular Contact Ball Bearing](img/bearing-selection-application/p08.jpg)

![ภาพ 9: ห้ามฉีดน้ำเย็นรด Bearing Housing ที่ร้อน เพราะ Outer Ring หดตัวจน Over-preload](img/bearing-selection-application/p09.jpg)

![ภาพ 10: ระบบ Oil Mist Lubrication และอัตราส่วนอากาศต่อน้ำมัน 200,000 ต่อ 1](img/bearing-selection-application/p10.jpg)

![ภาพ 11: Magnetic Face Seal เทียบกับ Lip Seal และผลต่อความชื้นที่เข้า Bearing Housing](img/bearing-selection-application/p11.jpg)

![ภาพ 12: รายการตรวจสอบภาคสนาม 6 ข้อ ก่อนประกอบ Bearing กลับเข้าเรือนปั๊ม](img/bearing-selection-application/p12.jpg)

## Field Checklist ก่อนประกอบกลับ

1. Shaft Fit ของ Angular Contact Ball Bearing และ Deep Groove Radial Ball Bearing ตรงตาม **K5** · Thrust Bearing แนวตั้งตรงตาม **ISO j6**
2. Overall Axial Clearance ของ Spherical Roller Thrust Bearing = **1.0 mm (0.040 นิ้ว)** · Radial Clearance ใน Housing ≥ **2.0 mm (0.080 นิ้ว)**
3. Deep Groove Radial Ball Bearing ต้องเป็น **C3** ก่อนสวมเข้าด้วยทุกครั้ง
4. ห้ามใช้ Cage Polyamide **(P-suffix)** ในปั๊มเดินต่อเนื่องหรืออุณหภูมิเกิน **100 °C** · ใช้ **M / J / Y** แทนเพื่อไม่ให้ Vibration Masking
5. งานจารบีต้องมี **dn ≤ 300,000** · ถ้า **ndm > 300,000** หรือรับ Axial Load สูง ให้ใช้ Directed Oil Mist
6. คุมน้ำใน Lubricant ให้ต่ำกว่า **0.002% (20 ppm)** และตรวจ Bearing Isolator / Magnetic Face Seal ไม่ให้เพลามีรอยถลอก · ห้ามฉีดน้ำเย็นรด Bearing Housing ร้อน

## คำถามที่พบบ่อย

### ทำไม Cage Polyamide ถึงอันตรายกว่ารังหมอนเหล็ก

เพราะ Polyamide มี Modulus of Elasticity ต่ำ ดูดซับแรงสั่นสะเทือนช่วงเริ่มสึก ทำให้ Vibration Analyzer มองไม่เห็นความผิดปกติ และรับอุณหภูมิได้ไม่เกิน Outer Ring 100 °C ซึ่งต่ำกว่างานจริงของปั๊มกระบวนการ

### ต้องใช้ Shaft Fit ระดับไหน

Angular Contact Ball Bearing และ Deep Groove Radial Ball Bearing ใช้ K5 · Thrust Bearing ในปั๊มแนวตั้งใช้ ISO j6 เพื่อให้สมดุลระหว่างการรับ Axial Load กับการขยายตัวทางความร้อน

### น้ำในน้ำมันหล่อลื่นแค่ไหนจึงเรียกว่าปลอดภัย

ต่ำกว่า 0.002% (20 ppm) เพราะที่ระดับนั้น Fatigue Life ลดไปแล้ว 48% · ที่ 3% ลด 78% · และที่ 6% ลดถึง 83%

## แหล่งอ้างอิง

- API 610 / ISO 13709 — ข้อกำหนด Bearing และ Housing สำหรับ Centrifugal Pump
- Grunberg & Scott — ผลของน้ำปนเปื้อนใน Lubricant ต่อ Fatigue Life
- Urbiola Soto & Kettleborough (Texas A&M) — Magnetic Face Seal สำหรับ Bearing Housing
- คู่มือวิศวกรรม: การเลือกและการใช้งาน Bearing ใน Centrifugal Pump (ชุดเดียวกับภาพอธิบาย 12 หน้าในบทความนี้)
