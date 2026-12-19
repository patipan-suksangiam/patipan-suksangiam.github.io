---
slug: pump-nomenclature-basics-and-comparison
title: อ่าน Nomenclature ปั๊มให้ขาดใน 4 บท: Head, Cavitation และ Centrifugal vs PD Pump
description: สรุป Nomenclature ปั๊มจาก 4 บทความหลัก อธิบาย Vapor Pressure, Cavitation, Head และ Static Head พร้อมสูตรแปลงความดันเป็น Head ด้วยตัวคูณ 2.31 และเทียบ Centrifugal Pump กับ Positive Displacement (PD) Pump ให้เห็นภาพในระบบท่อ อ่านแล้วเลือกคำศัพท์และตีความอาการผิดปกติได้ถูกต้อง
cluster: standard
cluster_label: มาตรฐาน วัสดุ & ซีล
primary_query: Centrifugal Pump กับ Positive Displacement Pump ต่างกันอย่างไรในระบบท่อ
cover: img/pump-nomenclature-basics-and-comparison.jpg
tags: Pump Nomenclature, Centrifugal Pump, Positive Displacement Pump, Cavitation, Vapor Pressure, Head, Static Head
order: 85
date_published: 2026-12-19
date_modified: 2026-12-19
author: ปฏิภาณ สุขเสงี่ยม
role: Product Manager — EPS, Siamraj Public Company Limited
---
> **ข้อแนะนำการใช้งานและคำศัพท์เฉพาะ (Terminology Note):**  
> เอกสารฉบับนี้คงคำศัพท์เฉพาะทางวิศวกรรม ชื่ออุปกรณ์ และพารามิเตอร์ทางเทคนิคเป็นภาษาอังกฤษแบบทับศัพท์ (เช่น *Mechanical Seal*, *Centrifugal Pump*, *Positive Displacement (PD) Pump*, *NPSH*, *Cavitation*, *Impeller*, *Volute*) เพื่อความถูกต้องในการสื่อสารและตรงตามมาตรฐานคู่มือต้นฉบับ

เอกสารสรุปเนื้อหาจากชุดคู่มือ *The Pump Handbook Series* ครอบคลุมบทความหลัก 4 เรื่อง ได้แก่:
1. *Nomenclature and Definitions* (*CENTRIFUGAL PUMPS HANDBOOK*)
2. *Centrifugal and Positive Displacement Pumps in the Operating System* (*CENTRIFUGAL PUMPS HANDBOOK* / *Positive Displacement Pumps*)
3. *A Review of Positive Displacement Pumps* และบทความพื้นฐานกลุ่ม *Rotary / Reciprocating Pumps* (*Positive Displacement Pumps*)
4. *Fluid and Material Basics* (*Pump Maintenance and Reliability*)

---

## 1. Nomenclature & Definitions (คำศัพท์และนิยามพื้นฐาน)

### 1.1 Vapor Pressure และ Cavitation
* **Vapor Pressure:** ความดันสัมบูรณ์ (Absolute Pressure, `psia = psig + Atmospheric Pressure`) ที่ทำให้ของเหลว ณ อุณหภูมิหนึ่งๆ เริ่มเดือดหรือเปลี่ยนสถานะเป็นไอ (Flash to a gas)
  * **Pure Liquid vs. Solution:** ของเหลวที่มีก๊าซหรืออากาศละลายอยู่ (Solution) จะมี Vapor Pressure สูงกว่าของเหลวบริสุทธิ์ และเดือดที่อุณหภูมิต่ำกว่า
* **Cavitation:** ปรากฏการณ์ที่ความดันของของเหลวในท่อดูด (Suction Line) หรือทางเข้า Pump ลดลงต่ำกว่า Vapor Pressure จนเกิดฟองไอ (Flashing) เมื่อฟองไอเหล่านี้เคลื่อนที่เข้าสู่บริเวณที่มีความดันสูงขึ้น (บริเวณ Impeller Eye ถัดจากปลายใบพัด/Vane Tips) ฟองไอจะยุบตัวลงอย่างรุนแรง (**Implosion**)
  * **ผลกระทบ:** เกิดเสียงดังคล้ายสูบกรวดหิน (Gravel noise), การสั่นสะเทือน (Vibration) สูง, ความเสียหายแบบ Pitting บน Impeller, **Bearing Failure**, **Shaft Breakage** และ **Mechanical Seal Leakage**

### 1.2 Head, Static Head และ Dynamic Head
ในระบบ Centrifugal Pump นิยมแปลงความดันเป็นความสูงของลำของเหลวที่เรียกว่า **Head** (หน่วยฟุต) เพื่อให้เปรียบเทียบกับของเหลวที่มีความหนาแน่นต่างกันได้:

```
Head (ft) = (Pressure (psi) × 2.31)/(Specific Gravity)
```

#### นิยามด้าน Static System
* **Total Static Head:** ระยะแนวดิ่งระหว่างผิวน้ำฝั่งดูด (Suction Source) ถึงผิวน้ำฝั่งส่ง (Discharge Surface)
* **Static Discharge Head:** ระยะแนวดิ่งจากแนวกึ่งกลางท่อดูด (Centerline of Suction Nozzle) ขึ้นไปยังผิวน้ำฝั่งส่ง
* **Static Suction Head:** ใช้เมื่อระดับของเหลวฝั่งดูดอยู่ **สูงกว่า** ตัว Pump (วัดจาก Suction Nozzle Centerline ขึ้นไปถึงผิวของเหลวฝั่งดูด)
* **Static Suction Lift:** ใช้เมื่อระดับของเหลวฝั่งดูดอยู่ **ต่ำกว่า** ตัว Pump (วัดจาก Suction Nozzle Centerline ลงไปถึงผิวของเหลวฝั่งดูด)

#### นิยามด้าน Dynamic System
* **Velocity Head (`hv`):** พลังงานจลน์ของของเหลวที่เคลื่อนที่ด้วยความเร็ว `V` (ft/sec) โดย `hv = V^2/2g` (`g = 32.2 ft/sec^2`)
* **Friction Head:** Head ที่ใช้เอาชนะแรงเสียดทานในท่อ, Valve และ Fittings ต่างๆ
* **Pressure Head:** ความดันในถังหรือภาชนะฝั่ง Suction หรือ Discharge เมื่อแปลงเป็นหน่วยฟุตของเหลว
* **Total Dynamic Discharge Head:** Static Discharge Head + Velocity Head ที่ Discharge Flange + Total Friction Head ฝั่งส่ง
* **Total Dynamic Suction Lift:** Static Suction Lift - Velocity Head ที่ Suction Flange + Total Friction Head ฝั่งดูด
* **Total Dynamic Head (TDH):**
  * กรณีแหล่งจ่ายอยู่สูงกว่า Pump: `Total Dynamic Discharge Head - Total Dynamic Suction Head`
  * กรณีแหล่งจ่ายอยู่ต่ำกว่า Pump: `Total Dynamic Discharge Head + Total Dynamic Suction Lift`

### 1.3 Net Positive Suction Head (NPSH)
* **NPSHA (NPSH Available):** ค่าความดันสัมบูรณ์ที่เหนือกว่า Vapor Pressure ของของเหลว ณ หน้าแปลนทางดูด (Suction Flange) อ้างอิงที่ระดับ Centerline ของ Pump หรือ Impeller Eye (ขึ้นอยู่กับการออกแบบระบบท่อดูดและระดับถัง)
* **NPSHR (NPSH Required):** ค่าความดันที่สูญเสียไปเมื่อของเหลวไหลจาก Suction Flange ผ่านเข้าสู่ Impeller (เนื่องจาก Friction และ Turbulence) กำหนดจากการทดสอบของโรงงานผู้ผลิต โดยมาตรฐาน **Hydraulic Institute Standard 1.6** กำหนดจุด NPSHR ของ Centrifugal Pump ที่จุดที่ Head ลดลง **3%** ณ อัตราการไหลคงที่
* **หลักเกณฑ์ความปลอดภัย:** ค่า `NPSHA` ของระบบต้องมากกว่า `NPSHR` ของ Pump โดยมี Safety Margin เพียงพอเสมอ เพื่อป้องกัน Cavitation

---

## 2. Centrifugal Pump vs. Positive Displacement (PD) Pump ในระบบปฏิบัติการ

ความแตกต่างสำคัญที่สุดระหว่าง Pump ทั้งสองประเภทคือ **ลักษณะการตอบสนองต่อ Back Pressure ของระบบ**

| หัวข้อเปรียบเทียบ | Centrifugal Pump (Kinetic) | Positive Displacement (PD) Pump |
| :--- | :--- | :--- |
| **หลักการทำงาน** | ใช้ Impeller เพิ่มความเร็ว (Velocity) แล้วแปลงเป็นความดัน (Pressure Energy) ผ่าน Volute/Casing | กักเก็บของเหลวเป็นปริมาตรคงที่ในแต่ละรอบการทำงาน แล้วดันเข้าสู่ระบบโดยตรง (Mechanical Displacement) |
| **ผลกระทบของ Back Pressure** | เมื่อ Back Pressure เพิ่มขึ้น อัตราการไหล (Capacity) จะ **ลดลง** ตาม Pump Curve | ส่งอัตราการไหลค่อนข้าง **คงที่** ไม่ขึ้นกับ Back Pressure (ขึ้นอยู่กับ Design และความเร็วรอบเป็นหลัก) |
| **การควบคุมการไหล** | ใช้ Control Valve (Throttling) หรือปรับความเร็วรอบ (VFD) | ปรับความเร็วรอบ (Speed) หรือเปลี่ยนขนาด/ระยะชัก; หากปิดวาล์วฝั่งส่งความดันจะพุ่งสูงไม่จำกัด |
| **ความจำเป็นของ Relief Valve** | มักไม่จำเป็น (เนื่องจาก Shutoff Pressure ค่อนข้างต่ำ) | **จำเป็นอย่างยิ่ง** ต้องติดตั้ง Full-Capacity Pressure Relief Valve ก่อนถึงวาล์วตัวแรกฝั่ง Discharge |
| **ความสามารถในการรับความหนืด** | ประสิทธิภาพและ Head/Flow ตกอย่างรวดเร็วเมื่อความหนืดสูง (ปกติใช้งานได้ดีไม่เกิน ~3,000 SSU / 600 cSt) | รับความหนืดสูงได้ดีมาก (Rotary Pump รับได้ถึง 100,000 SSU หรือสูงกว่า) และความหนืดสูงช่วยลด Slip ภายใน |
| **มาตรฐานการวัด NPSH (HI)** | ใช้ **3% Head Reduction** | Rotary Pump ใช้ **5% Flow Reduction** (นิยมเรียก **NPIP**); Reciprocating Pump ใช้ **3% Flow Reduction** |

### 2.1 Pump Performance Curve vs. System Curve (สำหรับ Centrifugal Pump)
* **Pump Curve:** แสดงความสัมพันธ์ระหว่าง Head (H) และ Capacity (Q) โดยที่ Capacity เพิ่มขึ้น Head จะลดลง และที่จุด Zero Flow (Shutoff) จะได้ Head สูงสุด
* **System Curve:** แสดงความต้องการ Head ของระบบ ณ อัตราการไหลต่างๆ ประกอบด้วย 3 ส่วน:
  1. **Static Head** (ค่าคงที่ตามความสูงระดับของเหลว)
  2. **Friction Head** (แปรผันตามกำลังสองของอัตราการไหล)
  3. **Velocity Head** (มักมีค่าน้อยและอาจละเลยได้ในระบบทั่วไป)
* **Operating Point:** จุดตัด `(H, Q)` ระหว่าง Pump Curve และ System Curve คือจุดทำงานจริงของ Pump
* **สาเหตุที่จุดทำงานเปลี่ยนแปลง:** เกิดขึ้นได้จาก 2 ทางเท่านั้น:
  1. **Pump Curve เปลี่ยน:** Impeller สึกหรอ, ความเร็วรอบเปลี่ยน, ขนาดเส้นผ่านศูนย์กลาง Impeller เปลี่ยน, หรือความหนืดของของเหลวเปลี่ยน
  2. **System Curve เปลี่ยน:** Static Head เปลี่ยน (เช่น ระดับน้ำในถังลดลง) หรือ Friction Head เปลี่ยน (เช่น ปรับเปิด-ปิด Valve หรือ Strainer อุดตัน) — *การเปลี่ยนแปลงอย่างกะทันหันมักเกิดจาก System Curve*

---

## 3. เจาะลึก Positive Displacement (PD) Pumps

PD Pump แบ่งออกเป็น 2 กลุ่มหลัก ได้แก่ **Rotary Pumps** และ **Reciprocating Pumps**

### 3.1 Rotary Pumps
อาศัยการหมุนของชิ้นส่วนภายในที่สวมพอดีกับ Casing เพื่อสร้างโพรง (Cavity) พาของเหลวจากฝั่ง Suction ไปยัง Discharge อย่างต่อเนื่อง ทำให้ได้การไหลที่ราบเรียบแทบไม่มี Pulsation
* **ประเภทหลักและช่วงการใช้งานทั่วไป (Industrial Hydraulic Range):**
  * **Gear Pump:** สูงสุด ~1,200 gpm / 500 psi
  * **Lobe Pump:** สูงสุด ~1,200 gpm / 500 psi
  * **Progressing Cavity (PC) Pump:** สูงสุด ~1,000 gpm / 1,000 psi (โดดเด่นด้านงานหนืดสูง, มีกากตะกอน, และของเหลวที่ไวต่อแรงเฉือน/Shear-sensitive)
  * **Three-Screw Pump:** สูงสุด ~1,000 gpm / 500 psi
  * **Two-Screw Pump:** สูงสุด ~9,000 gpm / 1,500 psi (รับความหนืดได้สูงมาก)
  * **Vane Pump:** สูงสุด ~1,000 gpm / 150 psi
  * **Peristaltic Pump:** ใช้ท่อยืดหยุ่นในการรีดของเหลว เหมาะกับสารเคมีอันตรายหรือของเหลวที่มีอนุภาค
* **Slippage และ Crossover Point:** ช่องว่าง (Clearance) สำหรับหล่อลื่นชิ้นส่วนหมุนทำให้เกิดการรั่วไหลย้อนกลับ (**Slip**) จากด้านความดันสูงไปต่ำ เมื่อของเหลวหนืดขึ้น Slip จะลดลง ส่งผลให้ Rotary Pump มีประสิทธิภาพสูงกว่า Centrifugal Pump ที่ความหนืดสูง (จุดตัด **Crossover Point** มักอยู่ที่ประมาณ **700–1,000 SSU**)
* **ตัวชี้วัดประสิทธิภาพของ Rotary Pump** (ไม่มีจุด BEP เดียวเหมือน Centrifugal Pump):
  * **Volumetric Efficiency (`Evol`):** `Qactual/Qtheo = (Qtheo - Qslip)/Qtheo` (บ่งชี้การสึกหรอภายใน)
  * **Mechanical Efficiency (`Emech`):** `Ptheo/Pactual`
  * **Overall Efficiency (`Eoverall`):** `Evol × Emech`

### 3.2 Reciprocating Pumps
อาศัยการเคลื่อนที่ชักกลับไปกลับมาของ **Piston**, **Plunger**, หรือ **Diaphragm** ร่วมกับ **Check Valves** (Suction/Discharge)
* **ประเภทหลัก:**
  * **Piston / Plunger Pump:** เหมาะกับงานแรงดันสูงมาก (High Pressure)
  * **Diaphragm Pump (Mechanically / Hydraulically Actuated):** ใช้แผ่น Diaphragm กั้นของเหลวออกจากส่วนขับเคลื่อน จึงไม่มี Dynamic Seal (ช่วยลดการรั่วไหลของสารอันตราย)
  * **Air-Operated Double-Diaphragm (AODD) Pump:** ขับเคลื่อนด้วยลมอัด (Quasi-PD Pump) ทนทานต่อการทำงานแบบ Dry Running, Self-Priming และปรับอัตราการไหลได้ง่าย
  * **Metering / Controlled-Volume Pump:** ใช้สำหรับฉีดจ่ายสารเคมีที่ต้องการความแม่นยำสูงมาก (Steady-state accuracy `≤ 1%`)
* **ข้อควรระวัง (Pulsation & Acceleration Head):** การดูดและอัดเป็นจังหวะทำให้ของเหลวในท่อหยุดนิ่งแล้วเร่งความเร็วสลับกัน เกิดแรงกระเพื่อม (**Pulsation**) และ **Acceleration / Inertia Pressure** จึงมักต้องติดตั้ง **Pulsation Dampener** และ **Suction Stabilizer**

---

## 4. Fluid & Material Basics (พื้นฐานของไหลและวัสดุ)

### 4.1 คุณสมบัติของไหล (Fluid Properties)
* **Viscosity (ความหนืด):**
  * **Dynamic / Absolute Viscosity:** วัดในหน่วย Centipoise (`cP`)
  * **Kinematic Viscosity:** วัดในหน่วย Centistokes (`cSt`) หรือ `SSU` (`Kinematic Viscosity = (Absolute Viscosity)/(Mass Density)`)
* **พฤติกรรมความหนืด (Newtonian vs. Non-Newtonian):**
  * **Newtonian Fluids:** ความหนืดคงที่ไม่ขึ้นกับแรงเฉือน (Shear Rate) เช่น น้ำ, น้ำมัน
  * **Non-Newtonian Fluids:** ความสัมพันธ์ระหว่าง Shear Rate และ Shear Stress ไม่เป็นเชิงเส้น แบ่งเป็น 4 กลุ่ม:
    1. *Bingham-plastic:* ไม่ไหลจนกว่าจะถึงค่า Shear Stress เริ่มต้น จากนั้นความหนืดจะลดลงเมื่อ Shear Rate เพิ่มขึ้น (เช่น Slurry, ซอสมะเขือเทศ)
    2. *Dilatant:* ความหนืด **เพิ่มขึ้น** เมื่อ Shear Rate เพิ่มขึ้น (เช่น น้ำแป้ง, Clay Slurry)
    3. *Pseudo-plastic:* คล้าย Bingham-plastic แต่ไม่มีจุด Yield Stress ที่ชัดเจน (เช่น Emulsions)
    4. *Thixotropic:* ความหนืด **ลดลง** ถึงระดับต่ำสุดเมื่อ Shear Rate เพิ่มขึ้น และขึ้นอยู่กับประวัติการเฉือนก่อนหน้า (เช่น สี, ยางมะตอย, กากน้ำตาล, Drilling Mud)
* **การจำแนกกลุ่มของเหลวสำหรับงาน Sealing:** ควรพิจารณาปัจจัยเพิ่มเติม เช่น ของเหลวที่ไวต่ออุณหภูมิ/ความดัน (Flashing Hydrocarbons), ของเหลวที่ตกผลึก (Crystallizing), ของเหลวที่ก่อตัวเป็นฟิล์ม/คราบโค้ก, ของเหลวที่สร้างอนุภาคแม่เหล็ก (Magnetite ในระบบน้ำร้อน), ของเหลวที่ไม่มีคุณสมบัติหล่อลื่น (Non-lubricating), ก๊าซแห้ง และ Slurry

### 4.2 การแยกแยะ Erosion vs. Corrosion
การวิเคราะห์สาเหตุความเสียหายของชิ้นส่วน Pump ต้องแยกความแตกต่างระหว่างกลไกทั้งสองให้ชัดเจน:
* **Erosion:** เกิดจากอนุภาคของแข็ง (Solids), ความเร็วของไหลสูง, หรือการยุบตัวของฟองไอ (**Cavitation**) ลักษณะหลุมบนผิวโลหะจะมี **ขอบเรียบโค้งมน (Smooth edges)**
* **Corrosion:** เกิดจากปฏิกิริยาทางเคมีระหว่างของเหลวกับวัสดุ ลักษณะหลุมบนผิวโลหะจะมี **ขอบคมและไม่สม่ำเสมอ (Sharp, irregular edges)**

#### ประเภทของ Corrosion ที่พบบ่อย
1. **Uniform Corrosion:** การกัดกร่อนสม่ำเสมอทั่วพื้นผิว (คาดการณ์อายุการใช้งานจาก Corrosion Chart ได้)
2. **Pitting Corrosion:** การกัดกร่อนเฉพาะจุดเมื่อฟิล์มป้องกันผิวถูกทำลาย เกิดเป็นหลุมลึกขอบคม
3. **Stress Corrosion Cracking (SCC):** การแตกร้าวเฉพาะจุดจากความเค้น (Load/Residual Stress) ร่วมกับสภาพแวดล้อม เช่น Austenitic Stainless Steel ที่สัมผัส Chloride อิสระ
4. **Intergranular Corrosion:** การเสื่อมสภาพตามขอบเกรนของโลหะ มักเกิดในงานหล่อหรือบริเวณแนวเชื่อม (Heat-Affected Zone)
5. **Fretting Corrosion:** เกิดจากการเสียดสีระดับไมโครระหว่างผิวโลหะสองชิ้นจนเกิดอนุภาคออกไซด์และหลุดร่อน
6. **Galvanic Corrosion:** ปฏิกิริยาไฟฟ้าเคมีเมื่อโลหะต่างชนิดสัมผัสกันในสารละลายอิเล็กโทรไลต์ (โลหะที่ Noble น้อยกว่า/Anode จะผุกร่อนเร็วขึ้น)
7. **Crevice Corrosion:** การกัดกร่อนในซอกมุมหรือรอยต่อแคบๆ ที่มีสารเคมีขังตัวนิ่ง (Stagnant solution)

### 4.3 Pump Materials of Construction (วัสดุสร้าง Pump)
การเลือกวัสดุต้องสมดุลระหว่างความต้านทานการกัดกร่อน การสึกหรอ อุณหภูมิ ความแข็งแรง และต้นทุน:
* **Metallic Materials:**
  * *กลุ่มเหล็กและเหล็กหล่อ:* Cast Iron, Ductile Iron, Carbon & Low Alloy Steels (1018, 4140, 4130), Chrome Steels (11%, 12%, 13%)
  * *กลุ่มทองแดง:* Bronze
  * *Stainless Steels:* Martensitic (400 series), Precipitation Hardening (17-4 PH, 15-5 PH), Austenitic (300 series, Alloy 20, Nitronic), Duplex (CD4MCU)
  * *Exotic Alloys:* Nickel, Hastelloy, Titanium, Monel, Tantalum, Zirconium
* **Non-Metallic Materials (Solid หรือ Lined บน Carbon Steel):**
  * Polypropylene, PVDF (`Kynar`), PPS (`Ryton`), Polyethylene, Fiberglass, High Silicon
* **Lining Materials:**
  * `Teflon` (PTFE), Glass, Ceramic, และ Rubber Compounds (Neoprene, `Viton`, EPDM, Buna)
* **Positive Material Identification (PMI):** ก่อนดำเนินการซ่อมบำรุงชิ้นส่วน Pump ควรตรวจสอบชนิดวัสดุด้วยเครื่องวิเคราะห์แบบไม่ทำลาย (Non-destructive testing) หรือชุดทดสอบทางเคมี เพื่อป้องกันการใช้วัสดุผิดประเภท

## คำถามที่พบบ่อย

### NPSHA กับ NPSHR ต่างกันอย่างไร และต้องมี Safety Margin เท่าใด?

NPSHA คือค่าความดันสัมบูรณ์ที่เหนือกว่า Vapor Pressure ณ หน้าแปลนทางดูด ขณะที่ NPSHR คือค่าความดันที่สูญเสียไปเมื่อของเหลวไหลจาก Suction Flange เข้าสู่ Impeller ตามมาตรฐาน Hydraulic Institute Standard 1.6 จุด NPSHR ของ Centrifugal Pump กำหนดที่จุด Head ลดลง 3% ณ อัตราการไหลคงที่ และระบบต้องมี NPSHA มากกว่า NPSHR พร้อม Safety Margin เพียงพอเสมอเพื่อป้องกัน Cavitation

### สูตรแปลงความดันเป็น Head ของ Centrifugal Pump คืออะไร?

เอกสารระบุว่า Head (ft) = (Pressure (psi) × 2.31)/(Specific Gravity) เพื่อแปลงความดันเป็นความสูงของลำของเหลวและใช้เปรียบเทียบกับของเหลวที่มีความหนาแน่นต่างกันได้ นอกจากนี้ Velocity Head ใช้ hv = V^2/2g โดย g = 32.2 ft/sec^2

### Centrifugal Pump และ Rotary Pump รับความหนืดได้ต่างกันอย่างไร?

เอกสารระบุว่า Centrifugal Pump มีประสิทธิภาพและ Head/Flow ตกอย่างรวดเร็วเมื่อความหนืดสูง และปกติใช้งานได้ดีไม่เกิน ~3,000 SSU หรือ 600 cSt ขณะที่ Rotary Pump รับความหนืดสูงได้ดีมากถึง 100,000 SSU หรือสูงกว่า และความหนืดสูงช่วยลด Slip ภายใน
