---
slug: oil-mist-lubrication
title: ระบบ Oil Mist Lubrication: อากาศ 200,000 ส่วนต่อน้ำมัน 1 ส่วน กับการเก็บรักษาปั๊ม
description: Oil Mist ผสมน้ำมัน 1 ส่วนกับอากาศสะอาด 200,000 ส่วน ละออง 1–3 ไมครอน ความดัน 20–30 นิ้วน้ำ ทำให้ปั๊มในโรง Petrochemical ลดอัตราตลับลูกปืนเสียจาก 100 เหลือ 25 ครั้ง/ปี และลดอุณหภูมิ Bearing ลง 6–12 °C พร้อม SOP เก็บรักษาปั๊มก่อน Restart
cluster: troubleshoot
cluster_label: อาการเสีย & ซ่อมบำรุง
primary_query: ระบบ Oil Mist Lubrication ทำงานอย่างไร
cover: img/oil-mist-lubrication.jpg
tags: Oil Mist, Lubrication, Bearing, Storage Preservation, Bearing Isolator
order: 52
date_published: 2026-12-15
date_modified: 2026-12-15
author: ปฏิภาณ สุขเสงี่ยม
role: Product Manager — EPS, Siamraj Public Company Limited
---
Oil Mist (ละอองน้ำมัน) คือน้ำมัน 1 ส่วนผสมกับอากาศสะอาด 200,000 ส่วนโดยปริมาตร ละอองขนาด 1–3 ไมครอนส่งด้วยความดันต่ำ 20–30 นิ้วน้ำ ผ่าน Reclassifier เข้าเรือนตลับลูกปืนแบบไหลผ่านต่อเนื่อง ไม่มีน้ำมันขังจึงไม่มีการกวนน้ำมัน Bearing (ตลับลูกปืน) เย็นลง 6–12 °C และความชื้นเข้าไม่ได้เพราะมีแรงดันบวกตลอดเวลา

## Oil Mist คืออะไร: อัตราส่วน 200,000 : 1 และขนาดละออง 1–3 ไมครอน

ในโรงกลั่นและ Petrochemical ปั๊มหอยโข่ง (Centrifugal Pump) เป็น Critical Rotating Equipment ที่กำหนดว่าโรงงานจะได้ MTBF (Mean Time Between Failures) ระดับไหน โรงงานที่ยังบำรุงรักษาแบบซ่อมเมื่อพังมักได้ MTBF เพียง **1.1 · 2.7 · 3.9 ปี** ขณะที่ Best-of-Class อยู่ที่ **8.6 ปี** ช่องว่างนี้ส่วนใหญ่มาจากสาเหตุเดียว คือ น้ำและความชื้นในน้ำมันหล่อลื่น

น้ำปนเปื้อนเพียง 0.002% (20 ppm) แทรกเข้าไปในฟิล์มหล่อลื่นที่หนาเพียงไม่กี่ไมครอน ทำให้เกิด Hydrogen Embrittlement (ไฮโดรเจนเปราะ) ตามด้วย Micro-cracking (รอยแตกร้าวจุลภาค) และ Spalling (ผิวโลหะหลุดเป็นแผ่นเนื่องจากความล้า) ข้อมูลทดสอบ Rolling Four-Ball ที่ Hertzian Stress 8.6 GPa (1.25 × 10⁶ psi) ยืนยันตัวเลขนี้:

| น้ำมันฐาน | ปริมาณน้ำปนเปื้อน | Fatigue Life (อายุความล้า) ลดลง |
|---|---|---|
| Base Mineral Oil | 0.002% (20 ppm) | 48% |
| Base Mineral Oil | 0.014% (140 ppm) | 54% |
| Base Mineral Oil | 3.0% | 78% |
| Base Mineral Oil | 6.0% | 83% |
| Squalene (+0.001% water) | 0.01% | 32%–43% |

ดังนั้นเป้าหมายของ Oil Mist Lubrication ไม่ใช่แค่ "ส่งน้ำมันให้ถึง" แต่คือการ **ตัดการเข้าถึงของน้ำและความชื้นทิ้งทั้งกระบวนการ** ด้วยการจ่ายละอองน้ำมันสดเข้า Housing ตลอดเวลาและระบายอากาศชื้นทิ้งผ่านแรงดันบวก

พารามิเตอร์พื้นฐานของระบบมี 4 ตัว:

- **อัตราส่วนผสม:** น้ำมัน 1 ส่วน ต่ออากาศ 200,000 ส่วนโดยปริมาตร
- **ขนาดละออง:** 1–3 ไมครอน ลอยตัวได้โดยไม่ตกตะกอนก่อนถึงจุดใช้งาน
- **ความดันในท่อ:** ประมาณ 20–30 นิ้วน้ำ (Inches of Water) เป็นความดันต่ำ ไม่ใช่ความดันลมเครื่องมือทั่วไป
- **คุณภาพอากาศ:** ต้องเป็น Clean and Dry Instrument Air เท่านั้น ความชื้นในลมจะกลายเป็น Condensate (น้ำมันควบแน่น) ในท่อ

## Pure Oil Mist (Dry Sump) กับ Purge Oil Mist (Wet Sump) ต่างกันอย่างไร

สองแบบนี้ใช้ Generator ตัวเดียวกัน แต่บทบาทในเรือนตลับลูกปืนคนละเรื่อง การเลือกให้ผิดเป็นต้นเหตุที่พบบ่อยของปัญหา "ติดตั้งแล้วยังร้อน"

| ประเด็น | Pure Oil Mist (Dry Sump) | Purge Oil Mist (Wet Sump) |
|---|---|---|
| Bearing ที่รองรับ | Rolling Element Bearing (Ball & Roller) | Sleeve / Journal Bearing หรือ Rolling ที่ต้องมีน้ำมันขัง |
| ระดับน้ำมันใน Housing | ไม่มีระดับน้ำมันขัง (Drain Valve เปิด) | รักษาระดับน้ำมันตามปกติ |
| เกณฑ์ `dn` | เหมาะกับ `dn ≤ 300,000` และถ้า `ndm > 300,000` ต้องใช้ Directed Mist | ไม่จำกัด `dn` เพราะอาศัยมวลน้ำมันขังระบายความร้อนเป็นหลัก |
| เบอร์น้ำมัน | ISO VG 68 Mineral หรือ ISO VG 32/46 Synthetic (PAO/Ester) | ISO VG 32 (Sleeve) หรือ ISO VG 32/46 Synthetic |
| การระบายความร้อน | ไม่มี Oil Churning ความร้อนสะสมลด 6–12 °C | อาศัยมวลน้ำมันขัง + Purge ช่วยพาความร้อนออก |
| หน้าที่หลักของ Mist | หล่อลื่นโดยตรงแบบ Through-flow และสร้างแรงดันบวก | เป็น Purge Gas กันความชื้นและเติม Fresh Oil Make-up |
| ข้อจำกัด | ใช้กับ Sleeve Bearing ไม่ได้ | ยังเสี่ยง Thermal Stratification ถ้าไม่มี Flinger Disc |

จุดที่ต้องเข้าใจให้ชัดคือ **Dry Sump ไม่ใช่ "น้ำมันน้อย"** แต่เป็นการออกแบบให้ทุกโมเลกุลที่ไหลผ่านถูกใช้ครั้งเดียวแล้วระบายทิ้ง ตามแนวทาง API-610 8th/9th Edition ข้อดีคือ Bearing หมุนโดยไม่มีแรงต้าน hydrodynamic ในเรือน จึงทั้งเย็นและได้น้ำมันใหม่ตลอดเวลา ไม่มี Oxidation หรือโคลน (Old Sludge) สะสม ในทางกลับกัน **Purge Oil Mist ไม่ได้ทำหน้าที่หล่อลื่น** แต่ทำหน้าที่เป็น Purge Gas เหนือผิวน้ำมันใน Vapor Space กันไม่ให้อากาศชื้นจากภายนอกเข้ามาควบแน่นเป็นหยดน้ำในอ่าง แล้วยังควบแน่นเป็นน้ำมันใหม่เติมอ่างตามธรรมชาติ

การนำไปใช้กับมอเตอร์ทำได้เช่นกัน: มอเตอร์ TEFC (Totally Enclosed, Fan-Cooled) ใช้ Pure Oil Mist หล่อลื่น Bearing แบบ Through-the-bearings ได้โดยตรง ไม่ต้องมีซีลภายในพิเศษ แม้น้ำมันจะกลั่นตัวสะสมใน Casing ก็ไม่กระทบฉนวนขดลวด แต่เมื่อใช้ Closed Oil Mist System ต้องติดตั้ง Hermetic Magnetic Shaft Face Seal (Bearing Isolator แบบแม่เหล็ก) ร่วมกับ Oil Mist Collector เพื่อดัก Stray Emissions ไม่ให้ละอองออกสู่บรรยากาศ

## เกณฑ์ ndm / dn และการเลือกเบอร์ความหนืดน้ำมัน

ก่อนออกแบบท่อต้องตรวจพารามิเตอร์ Bearing ก่อนเสมอ เมื่อ `d` คือ bore diameter (มม.) และ `n` คือความเร็วรอบ (rpm):

| เกณฑ์ | ข้อกำหนด | เหตุผล |
|---|---|---|
| `ndm > 300,000` | ต้องใช้ Directed Oil Mist ฉีดเข้าที่ Raceway และ Cage | ละอองทั่วไปไปไม่ถึงโซนรับแรง |
| Bearing รับ High Axial Load | ต้องใช้ Directed Oil Mist | โหลด Axial สูงทำให้ฟิล์มบางลงที่ด้านหนึ่ง |
| `dn > 300,000` | ห้ามใช้ Grease | Re-greasing Interval สั้นจนไม่คุ้มเชิงปฏิบัติการ |
| `dn > 80,000` | ห้ามใช้ Sealed / Lifetime Lubricated Bearing ในปั๊มเดินต่อเนื่อง | ความร้อนสะสมทำลายซีลยางและสารหล่อลื่น |

**การเลือกเบอร์ความหนืด (ISO Viscosity Grade):**

- **Rolling Element Bearing:** เดิมนิยม Naphthenic ISO VG 100 แต่โรงงานที่เน้น Reliability เปลี่ยนมาใช้ **ISO VG 68 Mineral Oil** หรือน้ำมันสังเคราะห์ **PAO / Dibasic Ester ISO VG 32 หรือ 46** ซึ่งอุณหภูมิทำงานต่ำกว่าและประหยัดพลังงานได้ดีกว่า
- **Sleeve Bearing:** ต้องเป็น **ISO VG 32**
- **Combined Bearing Housing** (มีทั้ง Rolling และ Sleeve ในเรือนเดียว): มาตรฐานบังคับให้ใช้ **PAO หรือ Diester Synthetic ISO VG 32 หรือ 46** เพื่อให้ฟิล์มน้ำมันหนาพอสำหรับทั้งสองชนิด

## หลักการออกแบบท่อส่งจ่าย: Laminar Flow, Slope 1:40 และ Up/Over/Down

ท่อส่งจ่าย (Distribution Piping) คือส่วนที่ทำให้ระบบล้มเหลวได้มากที่สุด ทั้งที่ Generator ทำงานปกติดี ปัญหาคือละอองน้ำมันต้องคงสภาพ Mist ไว้ตลอดทาง ถ้าเกิด Premature Coalescence ก่อนถึง Housing จะกลายเป็นของเหลวไหลไปกองที่จุดต่ำและ Bearing ขาดน้ำมัน

| รายการออกแบบ | เกณฑ์ | สาเหตุ |
|---|---|---|
| ความเร็วใน Header | Laminar Flow `v < 20 ft/sec` (6 m/s) | เกินนี้เป็น Turbulent Flow ละอองชนผนังท่อแล้วรวมตัว |
| ความลาดเอียงท่อ | ≥ `1 : 40` (ประมาณ 0.25 นิ้ว ต่อ 10 ฟุต) | เอียงกลับ Generator หรือไป Low-point Drain Trap |
| รูปแบบท่อแยก | `Up / Over / Down` เท่านั้น | กันฟิล์มของเหลวที่เกาะผนัง Header ไหลย้อยลง Branch |
| วัสดุท่อ | Galvanized หรือ Stainless Steel Schedule 40/80 | ต้องไม่มีเสี้ยน สนิม หรือคราบภายใน |
| Condensate Drain | ติดตั้งทุกจุดต่ำสุดของ Header | ระบายน้ำมันควบแน่นไม่ให้ท่อตัน |

เหตุผลของ `Up / Over / Down` ง่ายมาก: น้ำมันที่ควบแน่นเป็นฟิล์มบางๆ จะเกาะอยู่ด้านล่างของ Header ถ้าต่อ Branch ออกจาก Header ในแนวราบหรือดัดลงตรงๆ ฟิล์มนั้นจะไหลย้อยเข้าท่อแยกไปอุด Reclassifier ที่ปลายทาง การยกท่อขึ้นก่อนข้ามแล้วจึงดัดลง จึงเป็นการบังคับให้ฟิล์มไหลย้อนกลับไปตามความลาดเอียงไปยัง Drain Trap เท่านั้น

## Reclassifier และ Bearing Isolator แบบแม่เหล็ก

**Reclassifier (Application Fitting)** เป็นอุปกรณ์ที่ติดตั้งตรงทางเข้าเรือนตลับลูกปืน ทำหน้าที่เปลี่ยนขนาดละอองให้เหมาะกับความเร็วรอบ:

- **Mist Reclassifier:** เปลี่ยนละออง Mist เล็กให้เป็น Coalesced Droplets ขนาดใหญ่ขึ้น สำหรับ Bearing ความเร็วรอบปานกลางถึงสูง
- **Spray Reclassifier:** เปลี่ยนละอองเป็นสเปรย์ทิศทางแน่นอนสำหรับ Bearing ความเร็วรอบต่ำ หรือ Bearing ที่รับ Axial Load สูง

ส่วน **Bearing Isolator** แบบ Hermetic Magnetic Shaft Face Seal ใช้แม่เหล็กแท่งเล็ก (Small Bar Magnets) ปรับ Face Contacting Pressure ระหว่างแผ่นหมุนกับแผ่นอยู่กับที่ ให้ผลสองด้านพร้อมกัน: กันละอองน้ำมันไหลออก (Stray Emissions) ได้ 100% และกันความชื้น ฝุ่น ทราย จากภายนอกเข้า Housing ได้เช่นเดียวกัน โดยมี Residual Torque (แรงบิดต้าน) น้อยมากเมื่อเทียบกับแรงบิดที่ Bearing ต้องใช้อยู่แล้ว

## ผลลัพธ์หน้างาน: Failure Reduction 75% และ 90%

ตัวเลขจากการใช้งานจริงในโรง Petrochemical แถบ US Gulf Coast หลังติดตั้ง Oil Mist:

| กลุ่มเครื่องจักร | ก่อนติดตั้ง | หลังติดตั้ง Oil Mist | อัตราลดลง |
|---|---|---|---|
| Pump Bearing (ทั้ง Wet และ Dry Sump) | 100 ครั้ง/ปี | 25 ครั้ง/ปี | 75% |
| Motor Bearing ใน Phenol Unit 2 (มอเตอร์ 35 ตัว) | 10 ครั้ง/ปี (Grease) | 1 ครั้ง/ปี (Pure Oil Mist Dry Sump) | 90% |
| ผลตอบแทนการลงทุน (80 เครื่อง, DCF) | — | 19% | — |
| อุณหภูมิทำงาน Bearing | — | ลดลง 6–12 °C | — |

การลดอุณหภูมิ 6–12 °C ไม่ได้มาจากการหาวัสดุมาบัง Housing แต่มาจากการ **ขจัด Oil Churning Friction (แรงเสียดทานจากการกวนน้ำมัน)** ทั้งหมด เพราะไม่มีอ่างน้ำมันให้ชิ้นส่วนหมุนตีวนน้ำมัน มอเตอร์ก็ได้ประโยชน์จากข้อนี้โดยตรงเพราะ Loss กำลังที่เกิดจากความร้อนในเรือน Bearing ลดลง

## Storage Preservation: ปั๊มสำรองเป็นกลุ่มที่เสี่ยงที่สุด

ปั๊มสำรอง (Standby Pump) ปั๊มที่รอติดตั้ง (Pre-erection Storage) และปั๊มที่ปิดยาว (Mothballing) ไม่ได้พังเพราะใช้งานหนัก แต่พังเพราะ **จอดนิ่งจนความชื้นกัดกร่อนชิ้นส่วนโดยไม่มีน้ำมันปกป้อง** ทำให้เกิด Infant Mortality คือเสียทันทีที่เปิดเครื่องครั้งแรก งาน Preservation มีข้อกำหนดพื้นฐาน 2 ข้อ: การกีดกันน้ำและความชื้น (Exclusion of Water) และการกีดกันสารขัดถู (Exclusion of Abrasives)

กลไกความเสียหายที่เกิดกับ Mechanical Seal ระหว่างเก็บ:

- **Lapped Faces Damage:** หน้าสัมผัส Carbon, Silicon Carbide, Tungsten Carbide ถูกเจียระไนจนราบเรียบระดับแสง เมื่อปั๊มหยุดนิ่ง ความชื้นควบแน่นเป็นหยดน้ำบนหน้าเหล่านี้ เกิดสนิมและ Pitting (การกัดกร่อนแบบรูเข็ม) เมื่อมีฝุ่นทรายแทรกเพิ่มขึ้น หน้าสัมผัสจะเกิดรอยขีดข่วน และ Seal รั่วทันทีเมื่อ Restart
- **Compression Set ของ O-ring:** Secondary Seal ถูกอัดในแนวรัศมี (Radial Compression) 10%–15% ตลอดเวลาเมื่อจอดนิ่งเป็นเวลานานโดยไม่มีการเคลื่อนตัว ยางจะเสียความยืดหยุ่นแบบถาวร และไม่คืนตัวเพื่อปิดผนึกเมื่อเพลาหมุน

ข้อได้เปรียบของ Oil Mist ในงาน Preservation คือจ่าย Mist ความดันต่ำเข้า Housing และ Seal Chamber ของเครื่องที่หยุดเดินอย่างต่อเนื่อง สร้างบรรยากาศเฉื่อยที่แรงดันบวก ปกคลุมผิวโลหะด้วยฟิล์มน้ำมันบางๆ กันความชื้น กันสารขัดถู และกัน Compression Set ของ O-ring โดยไม่ต้องใส่น้ำมันขังเต็มอ่าง

## SOP 4 ขั้นตอนและ Pre-Restart Commissioning

ขั้นตอนด้านล่างนี้ใช้เฉพาะ **Pumps where no fluid has been introduced** (ปั๊มใหม่หรือปั๊มสำรองที่ยังไม่เคยใส่น้ำประมวลผลเข้า Casing) เท่านั้น

1. **ถอดระบบควบคุมสิ่งแวดล้อมของซีล:** ถอด Seal Flush Piping และท่อ API Plan 11, 23, 32, 52 ออกทั้งหมด
2. **อุดพอร์ตซีลทั้งหมด:** ใช้เกลียว NPT Plug อุดช่องเข้า-ออกทุกช่องของ Mechanical Seal Gland Plate ให้แน่น
3. **ปิดผนึกช่องว่างเพลา/ปลอกซีลกับ Gland:** ใช้ Heavy-duty Masking Tape ปิดช่องว่างวงแหวนกันฝุ่น ทราย และสารขัดถู
4. **ติดป้าย Tag:** ระบุวันที่ทำ Preservation ชนิดสารรักษาสภาพ และชื่อวิศวกรผู้รับผิดชอบ

ลำดับตอนปลดการรักษาสภาพก่อน Restart (System Flushing & Venting SOP):

| ลำดับ | ขั้นตอน | เกณฑ์ตรวจสอบ |
|---|---|---|
| 1 | Valve Out the Pump | ปิด Suction/Discharge, ถอด Plug ซีล |
| 2 | Flush Seal Chamber with Solvent | ฉีดสารละลายที่เข้ากันได้กับซีล และ **ใช้มือหมุนเพลาช้าๆ หลายรอบ** ระหว่างล้าง |
| 3 | Drain Fluid from Casing | ระบายสารละลายและคราบตกค้างออกให้หมด |
| 4 | Reconnect Environmental Controls | ต่อ API Flush Plan กลับตามแบบ หรืออุดพอร์ตตามวิศวกรรม |
| 5 | Open Suction / Crack Open Discharge | Suction เปิดเต็ม, Discharge แย้มเล็กน้อย |
| 6 | Vent the Seal Chamber | ไล่อากาศจนของเหลวท่วมเต็มห้องซีล (Seal Chamber Submerged) กัน Dry Running |

และก่อนเริ่มทุกครั้งต้องตรวจ **Seal Shelf Life** ของ Secondary Seal (Nitrile, FKM, FFKM O-rings) กับผู้ผลิตซีล โดยทั่วไปไม่ควรเกิน **2–5 ปี** ขึ้นกับวัสดุ ถ้าครบกำหนดต้องเปลี่ยน ไม่ใช่แค่ตรวจด้วยตา

## Checklist 6 ข้อก่อนเดินเครื่อง

| รายการตรวจสอบ | เกณฑ์ผ่าน |
|---|---|
| 1. Suction Strainer | มี Temporary Cone Strainer และทำความสะอาดคราบเศษเชื่อมแล้ว |
| 2. Lube System & Oil Mist Setup | ระดับน้ำมันได้ Center Glass (Wet Sump) หรือ Oil Mist จ่ายเข้า Housing และตรวจแรงดันกับ Reclassifier แล้ว |
| 3. Motor Rotation Direction | ทิศทางหมุนตรงกับลูกศรบน Casing ก่อนต่อ Coupling Spacer |
| 4. Vent & Drain Valves | Vent ห้องซีลปิดสนิทหลังไล่อากาศ, Drain Casing/Housing ปิดล็อกสมบูรณ์ |
| 5. Shaft Free Rotation | หมุนด้วยมือราบเรียบ ไม่มีเสียงครูดหรือติดขัด |
| 6. Laser Shaft Alignment | ค่า TIR อยู่ในเกณฑ์ตามความเร็วรอบ |

## ภาพอธิบาย 12 หน้า

![ภาพอธิบายหน้า 1: การเปลี่ยนแนวคิดจาก Repair-Focus สู่ Reliability-Focus และเป้าหมาย MTBF 8.6 ปี](img/oil-mist-lubrication/p01.jpg)

![ภาพอธิบายหน้า 2: น้ำปนเปื้อน 0.002% ลด Fatigue Life ของ Bearing ลง 48%](img/oil-mist-lubrication/p02.jpg)

![ภาพอธิบายหน้า 3: อัตราการล้มเหลวของปั๊มลดจาก 100 เหลือ 25 ครั้งต่อปี และผลตอบแทน DCF 19%](img/oil-mist-lubrication/p03.jpg)

![ภาพอธิบายหน้า 4: หลักการทำงานของ Oil Mist Generator ที่อัตราส่วนอากาศ 200,000 ต่อน้ำมัน 1](img/oil-mist-lubrication/p04.jpg)

![ภาพอธิบายหน้า 5: Pure Oil Mist แบบ Dry Sump ไม่มีระดับน้ำมันขัง ไหลผ่าน Bearing ต่อเนื่อง](img/oil-mist-lubrication/p05.jpg)

![ภาพอธิบายหน้า 6: Purge Oil Mist แบบ Wet Sump ทำหน้าที่เป็น Purge Gas เหนือผิวน้ำมัน](img/oil-mist-lubrication/p06.jpg)

![ภาพอธิบายหน้า 7: ท่อ Header เอียง 1:40 และควบคุมความเร็วให้อยู่ใน Laminar Flow](img/oil-mist-lubrication/p07.jpg)

![ภาพอธิบายหน้า 8: รูปแบบท่อแยก Up/Over/Down กันน้ำมันควบแน่นไหลลง Branch Drop](img/oil-mist-lubrication/p08.jpg)

![ภาพอธิบายหน้า 9: Reclassifier แบบ Mist และ Spray กับ Bearing Isolator แบบแม่เหล็ก](img/oil-mist-lubrication/p09.jpg)

![ภาพอธิบายหน้า 10: ความเสียหายของ Lapped Faces และ Compression Set ของ O-ring ระหว่างเก็บรักษา](img/oil-mist-lubrication/p10.jpg)

![ภาพอธิบายหน้า 11: SOP 4 ขั้นตอนการทำ Storage Preservation สำหรับปั๊มที่ยังไม่ใส่น้ำประมวลผล](img/oil-mist-lubrication/p11.jpg)

![ภาพอธิบายหน้า 12: Checklist ก่อน Restart ตั้งแต่ Valve Out จนถึง Vent Seal Chamber](img/oil-mist-lubrication/p12.jpg)

## คำถามที่พบบ่อย

### ทำไม Oil Mist ถึงกันความชื้นได้ดีกว่าการใส่น้ำมันขังในอ่าง

เพราะระบบจ่ายละอองน้ำมันเข้า Housing อย่างต่อเนื่องพร้อมระบายอากาศชื้นออกตลอดเวลา ทำให้ภายในเรือนมีแรงดันบวกอยู่เสมอ อากาศภายนอกที่มีความชื้นจึงถูกดันไม่ให้เล็ดลอดเข้า ขณะเดียวกันไม่มีอ่างน้ำมันให้ความชื้นไปควบแน่นสะสมเหมือนระบบ Wet Sump

### Pure Oil Mist ใช้กับ Sleeve Bearing ได้ไหม

ไม่ได้ — Sleeve Bearing ต้องการปริมาณน้ำมันและความสามารถระบายความร้อนสูง จึงต้องใช้ Purge Oil Mist ที่ Mist ทำหน้าที่เป็น Purge Gas เหนือผิวน้ำมันในอ่าง และต้องใช้ ISO VG 32 สำหรับ Sleeve Bearing

### ท่อ Header ต้องเอียงเท่าไรและเร็วแค่ไหน

ต้องเอียงอย่างน้อย `1 : 40` (ประมาณ 0.25 นิ้วต่อ 10 ฟุต) เอียงกลับ Generator หรือไป Low-point Drain Trap และต้องคุมความเร็วให้อยู่ใน Laminar Flow ไม่เกิน `20 ft/sec` (6 m/s) ถ้าเป็น Turbulent Flow ละอองจะชนผนังท่อและรวมตัวเป็นหยดก่อนถึง Bearing

## แหล่งอ้างอิง

- API-610 8th/9th Edition — ข้อกำหนดระบบหล่อลื่นและ Through-flow Oil Mist สำหรับปั๊มหอยโข่ง
- ตารางทดสอบ Rolling Four-Ball ที่ Hertzian Stress 8.6 GPa — ผลของน้ำปนเปื้อนต่อ Fatigue Life ของ Bearing
- สถิติการใช้งาน Oil Mist ในโรง Petrochemical แถบ US Gulf Coast — Failure Reduction และ DCF
- คู่มือวิศวกรรม: ระบบ Oil Mist Lubrication และแนวทางการเก็บรักษาปั๊มอุตสาหกรรม (ชุดเดียวกับภาพอธิบาย 12 หน้าในบทความนี้)
