---
slug: pump-pressure-ratings-and-oversizing
title: แรงดัน MAWP Casing ปั๊มถึง 14,000 psig: เลือก Radially หรือ Axially Split อย่างไรไม่ให้ Oversizing
description: เข้าใจ MAWP และ Pressure Rating ของ Casing ปั๊ม พร้อมผลกระทบจาก Oversizing: อุณหภูมิ 450°F ทำให้ความแข็งแรงโลหะลดลง, Radially Split รองรับได้ถึง 14,000 psig ส่วน Axially Split ตาม API-610 8th Ed. จำกัดที่ 1,450 psig จึงต้องเลือก Casing Joint และขนาดปั๊มให้เหมาะกับ Service
cluster: standard
cluster_label: มาตรฐาน วัสดุ & ซีล
primary_query: Pressure Rating ของ Casing ปั๊มถูกจำกัดด้วยอุณหภูมิและรูปแบบรอยต่ออย่างไร
cover: img/pump-pressure-ratings-and-oversizing.jpg
tags: MAWP, Pressure Rating, Casing Joint, Radially Split, Axially Split, Oversizing, API-610
order: 82
date_published: 2026-12-19
date_modified: 2026-12-19
author: ปฏิภาณ สุขเสงี่ยม
role: Product Manager — EPS, Siamraj Public Company Limited
---
> **ข้อแนะนำการใช้งานและคำศัพท์เฉพาะ:** เอกสารฉบับนี้จัดทำขึ้นโดยใช้ **คำศัพท์เฉพาะทางวิศวกรรมแบบทับศัพท์ภาษาอังกฤษ** (เช่น *MAWP*, *Mechanical Seal*, *Centrifugal Pump*, *Impeller*, *BEP*, *Cavitation*, *NPSHA*, *NPSHR*, *Radial Load*, *VFD*) เพื่อให้สอดคล้องกับมาตรฐานสากลและคู่มืออ้างอิงต้นฉบับ

สรุปเนื้อหาจากบทความ *Pump Ratings Vital When Pressure's On* (โดย J. T. "Terry" McGuire) และ *Effects of Oversizing* (โดย Igor J. Karassik) พร้อมข้อมูลเสริมที่เกี่ยวข้องจากชุดคู่มือ **CENTRIFUGAL PUMPS HANDBOOK.pdf** และ **Pump & System Troubleshooting.pdf**

---

## ส่วนที่ 1: Pump Pressure Ratings *(Pump Ratings Vital When Pressure's On)*

### 1.1 นิยามของ MAWP และอิทธิพลของอุณหภูมิ
* **MAWP (Maximum Allowable Working Pressure)** คือ แรงดันสูงสุดที่ Casing ของ Pump สามารถกักเก็บได้อย่างปลอดภัย ณ อุณหภูมิใช้งานที่กำหนด (Service Temperature)
* **ผลกระทบจากอุณหภูมิ:** อุณหภูมิส่งผลโดยตรงต่อ Pressure Rating ของ Casing เนื่องจากความแข็งแรง (Strength) และความแข็งเกร็ง (Stiffness) ของโลหะที่ใช้ทำ Casing จะแปรผันลดลงเมื่ออุณหภูมิสูงขึ้น

### 1.2 รูปแบบรอยต่อของ Casing (Casing Joints)
Casing ของ Pump จำเป็นต้องมีรอยต่อเพื่อให้สามารถประกอบและถอดซ่อมบำรุงได้ โดยมี 2 รูปแบบหลัก:

| คุณลักษณะ | Radially Split Casing | Axially Split Casing |
| :--- | :--- | :--- |
| **แนวการตัดแบ่ง** | ตั้งฉากกับแนวแกนเพลา (Shaft Axis) | ขนานกับแนวแกนเพลา (Horizontal Split) |
| **ลักษณะซีลรอยต่อ** | ใช้ Metallic Spiral-Wound Confined Gasket (มีความน่าเชื่อถือสูงในการกักเก็บแรงดัน) | ใช้ Unconfined Gasket (มีโอกาส Blow Out ได้ง่ายกว่าหากเกิด Thermal Shock) |
| **การใช้งานหลัก** | Small Overhung Pumps, Medium/Large Vertical Pumps และ High Pressure Pumps | Horizontal Single-Stage Double Suction Pumps และ Multistage Pumps (เพื่อลดต้นทุนและซ่อมบำรุงง่าย) |
| **ขีดจำกัดแรงดัน (Pressure Rating)** | รองรับแรงดันได้สูงมาก (มีตัวอย่างที่ออกแบบได้ถึง **14,000 psig**) | ถูกจำกัดด้านแรงดันและความคุ้มค่าทางเศรษฐศาสตร์:<br>• **API-610 (7th Ed.)** แนะนำให้เปลี่ยนไปใช้ Radially Split สำหรับงาน Hydrocarbon เมื่อ: Discharge Pressure **> 1,000 psig (70 bar)**, อุณหภูมิ **> 450°F (235°C)**, หรือ Specific Gravity **< 0.7**<br>• **API-610 (8th Ed.)** ขยายขีดจำกัดแรงดันเป็น **1,450 psig (100 bar)**<br>• งาน Water Injection และ Boiler Feed ใช้ได้ถึง **2,500–2,750 psig (175–190 bar)** |
| **ข้อดี / ข้อควรระวัง** | มี High-Pressure Seal เพียงจุดเดียว สามารถถอดซ่อมได้โดยไม่ต้องถอดท่อ Suction/Discharge หรือย้าย Driver<br>*(หมายเหตุ: แบบ Ring Section / Segmental Ring ที่มีน็อตยึดหลายท่อนไม่เป็นไปตามมาตรฐาน API-610)* | ซ่อมบำรุงชิ้นส่วนหมุนภายในได้ง่าย แต่การบำรุงรักษา Split Joint Gasket ที่แรงดันสูงทำได้ยาก |

### 1.3 การกำหนดค่า MAWP และการคำนวณ Maximum Discharge Pressure
* **เกณฑ์ความเค้นที่ยอมรับได้ (Allowable Stress):**
  * พิจารณาจากค่า Allowable Stress (เว้นแต่การโก่งตัวหรือ Strain ที่ผิวซีลจะกำหนดขีดจำกัดที่ต่ำกว่า) ตามมาตรฐาน **ASME Section VIII, Division 1** (ต้องคูณ Casting Integrity Factor = **0.8** เว้นแต่มีการตรวจสอบ Volumetric NDE)
  * หากใช้วิธีการวิเคราะห์ที่แม่นยำกว่า เช่น **Finite Element Analysis (FEA)** ที่ผ่านการทวนสอบแล้ว สามารถใช้ Allowable Stress จาก **ASME Section VIII, Division 2** ได้
* **การคำนวณ Maximum Allowable Discharge Pressure (`Pd,max`):**
  1. **Fixed Speed Centrifugal Pump (ตาม API-610):** ผลรวมของ Maximum Suction Pressure (`Ps,max`) บวกกับ Maximum Differential Pressure ที่จุด **Shutoff** (รวมค่า Tolerance และความเร็วรอบสูงสุดที่เป็นไปได้)
  2. **Variable Speed Centrifugal Pump (เช่น Boiler Feed Pump):** ใช้สมการ `Pd,max = Ps,max + PCMR` (โดย `PCMR` คือ Differential Pressure ที่ Continuous Maximum Rating) ทั้งนี้ หากเกิด Driver Overspeed ขณะ Pump ถูก Block-in จะถือเป็นเหตุการณ์ชั่วคราว (Momentary Excursion) ที่เข้าไปใช้ Margin ของ Hydrotest Pressure
  3. **Positive Displacement (PD) Pump:** แตกต่างจาก Centrifugal Pump เพราะ PD Pump สามารถสร้างแรงดันได้เท่ากับแรงต้านทานในระบบไปจนถึงขีดจำกัดทางกลของ Pump หรือ Driver ดังนั้น **กฎเหล็ก (Cardinal Rule)** คือต้องติดตั้ง **Full-Capacity Pressure Relief Valve** ที่ด้าน Discharge ก่อนถึงวาล์วหรือสิ่งกีดขวางใดๆ โดย Accumulation Pressure ของ Relief Valve ไม่ควรเกิน ~20% ของ Set Pressure

### 1.4 การปรับแก้ตามอุณหภูมิ, Hydrostatic Test และ Dual-Pressure Casings
* **การปรับแก้ MAWP ตามอุณหภูมิ:** สำหรับ Casing ที่มีแบบมาตรฐานอยู่แล้ว จะแปลงค่า MAWP จาก Design Temperature (ปกติคือ 100°F หรือ 40°C) ไปยัง Service Temperature (`T`) ด้วยอัตราส่วนความเค้นที่ยอมรับได้ (`σT / σ0`) โดยปกติจะใช้ Normal Operating Temperature เป็น Service Temperature
* **Hydrostatic Test Pressure (`Phydro`):** ทดสอบที่แรงดัน:
  ```
Phydro = 1.5 × Pdesign
```
  *(โดย `Pdesign` คือ MAWP ของแบบมาตรฐาน หรือ Minimum Design Pressure - MDP ของ Casing ที่ออกแบบเฉพาะ)*
* **ข้อควรระวังใน Dual-Pressure Casings (เช่น Barrel Pump):**
  * Casing มักแบ่งเป็น 2 โซนแรงดัน คือ **โซน A (Suction Pressure + 75 psi)** และ **โซน B (Maximum Discharge Pressure)**
  * **อันตรายจากการปิดวาล์วผิดลำดับ:** ใน Pump ที่ใช้ Mechanical Seal หากผู้ปฏิบัติงานปิด Suction Block Valve ก่อนเปิด Drain อาจทำให้แรงดันด้าน Discharge รั่วไหลย้อนผ่าน Discharge Valve มาอัดจน **Suction Piping หรือ Suction Casing แตกเสียหาย (Rupture)** ได้ จึงควรติดตั้ง **Burst Disc** หรือ **Relief Valve** ป้องกันไว้

### 1.5 Checklist 6 ข้อสำหรับประเมิน Pump Pressure Ratings
1. รูปแบบ Casing Joint ที่เลือกเหมาะสมกับ Pressure, Temperature และ Specific Gravity ของของเหลวหรือไม่?
2. Maximum Discharge Pressure ที่คำนวณตามมาตรฐานอุตสาหกรรมมีค่าน้อยกว่า Casing MAWP ที่ Service Temperature หรือไม่?
3. มีข้อกำหนด Pressure Rating ขั้นต่ำตามมาตรฐานหรือ Code สำหรับ Pump ประเภทนั้นๆ หรือไม่?
4. Flanges และ Nozzles ของ Casing มี Pressure Rating อย่างน้อยเท่ากับโซนของ Casing ที่เชื่อมต่ออยู่หรือไม่?
5. ค่า Minimum Design Pressure (MDP) ของ Casing ถูกกำหนดจากแรงดันที่เกิดขึ้นระหว่าง Shop Testing ด้วยน้ำหรือไม่?
6. Specification ของผู้ซื้อกำหนดให้ทุกโซนของ Multistage Pump Casing ต้องมี MAWP มากกว่าหรือเท่ากับ Maximum Discharge Pressure หรือไม่?

---

## ส่วนที่ 2: ผลกระทบจากการ Oversizing *(Effects of Oversizing)*

### 2.1 สาเหตุของการ Oversizing
* **แบบตั้งใจ (Intentional Oversizing):** การใส่ Design Safety Factors หรือ "Fudge Factors" เกินความจำเป็นทั้งในด้าน Capacity (Flow) และ Total Head, การเผื่อขนาดไว้สำหรับการขยายกำลังการผลิตในอนาคต หรือการนำ Pump เดิมที่มีอยู่มาใช้งานโดยไม่คำนึงถึงขนาดที่เหมาะสม
* **แบบไม่ตั้งใจ (Unintentional Oversizing):** ความผิดพลาดในการคำนวณ Friction Loss หรือการเปลี่ยนแปลงของระบบท่อและ Process เมื่อเวลาผ่านไป

### 2.2 การสูญเสียพลังงานและกรณีศึกษาเปรียบเทียบ (Igor J. Karassik)
ผู้ใช้งานมักให้ความสำคัญกับ Efficiency ที่ต่างกันเพียง 1% ระหว่าง Pump สองรุ่น แต่มักมองข้ามการสูญเสียพลังงานมหาศาลที่เกิดจากการกำหนดสภาวะออกแบบแบบ Oversizing

* **กลไกการสูญเสียพลังงาน:** เมื่อใช้ **Constant Speed Motor** การลด Flow จากขนาด Pump ที่ใหญ่เกินไปต้องทำโดยการ **Throttling** วาล์วด้าน Discharge (ทำให้เกิดการสูญเสียพลังงานที่วาล์ว) หรือหากปล่อยให้ทำงานแบบ **Unthrottled** ปั๊มจะวิ่งออกไปทางขวา (Runout) จนตัดกับ System-Head Curve

**กรณีศึกษา:** ระบบต้องการ Flow สูงสุด **2,700 gpm** แต่วิศวกรออกแบบเผื่อไว้มากเป็น 3,000 gpm @ 200 ft Total Head โดยเลือก **Impeller ขนาด 14-3/4"** (ต้องใช้ Motor **200 hp**) เทียบกับการลดขนาด Impeller เป็น **14"** (ให้ Flow 2,820 gpm เผื่อ ~4% บน Curve A และใช้ Motor เพียง **150 hp**) และ **13-3/4"**:

| สภาวะการทำงาน (Operating Condition) | Impeller 14-3/4" (Oversized) | Impeller 14" (เหมาะสม) | Impeller 13-3/4" | พลังงานที่ประหยัดได้ (Savings) |
| :--- | :---: | :---: | :---: | :--- |
| **Table 1: Throttled ที่ 2,700 gpm** *(Curve B vs. C)* | 165 bhp *(Motor 200 hp)* | 145 bhp *(Motor 150 hp)* | — | **20 hp (12.1%)** + ลดต้นทุน Motor |
| **Table 2: Unthrottled บน Curve A** *(ท่อเก่าอายุ 15 ปี)* | 3,150 gpm / 177 bhp | 2,820 gpm / 148 bhp | — | **29 hp (16.4%)** |
| **Table 3: Unthrottled บน Curve D** *(ท่อใหม่ Friction 0.613×)* | 3,600 gpm / 187.5 bhp | 3,230 gpm / 156.5 bhp | 3,100 gpm / 147 bhp | • 14": **31 hp (16.5%)**<br>• 13-3/4": **40.5 hp (21.6%)** |

*(หมายเหตุ: การคำนวณ System Curve มักอ้างอิงท่อเก่าอายุ 15 ปี แต่เมื่อเริ่มเดินเครื่องจริงด้วยท่อใหม่ที่มี Friction Loss เพียง 0.613 เท่าของท่อเก่า ปั๊ม Oversized จะกินไฟพุ่งขึ้นเป็น 187.5 bhp และเกิด Runout ถึง 3,600 gpm)*

### 2.3 ผลกระทบทางชลศาสตร์และทางกล (Off-Design Operation)
การเลือก Pump ใหญ่เกินไปทำให้ Pump ต้องทำงานห่างจาก **BEP (Best Efficiency Point)** ซึ่งส่งผลเสียรุนแรงดังนี้:

1. **การทำงานทางซ้ายของ BEP / ใกล้ Shutoff (เมื่อถูก Throttle หรือ Process ใช้น้ำน้อย):**
   * **Suction & Discharge Recirculation:** เกิดกระแสน้ำไหลวนย้อนกลับภายใน Impeller และหลัง Impeller Side-plates ทำให้เกิดการสั่นสะเทือนแนวแกน (Axial Vibration) และความเสียหายจาก Erosion-Corrosion
   * **Radial Load สูงสุด:** แรงกระทำในแนวรัศมีบน Impeller จะสูงที่สุดที่จุด Shutoff และลดลงจนต่ำสุดที่ BEP ทำให้เกิด **Shaft Deflection** และทำลาย **Bearings** และ **Mechanical Seals** เร็วกว่ากำหนด (ลด MTBPM / MTBF)
   * **Hydraulic Temperature Rise:** เมื่อ Flow ต่ำมาก ความร้อนจากการสูญเสียพลังงานจะสะสมในของเหลว ทำให้อุณหภูมิสูงขึ้นอย่างรวดเร็ว เสี่ยงต่อการเกิด **Flashing / Vaporization** ใน Seal Chamber
   * **ผลกระทบต่อ Sealless Pumps:** การลด Flow ทำให้ความสามารถในการระบายความร้อนและหล่อลื่น Bearing/Motor ภายในลดลง และสำหรับของเหลวอย่าง Polymer อาจเกิดการจับตัวเป็นก้อนอุดตันช่องทางไหลภายใน
2. **การทำงานทางขวาของ BEP (Runout) เมื่อระบบท่อใหม่มี Friction ต่ำกว่าที่คำนวณ:**
   * **Cavitation จาก NPSHR พุ่งสูง:** ค่า **NPSHR** ของ Centrifugal Pump จะเพิ่มขึ้นแบบฟังก์ชันยกกำลัง (Power Function ระดับ 1.5–2.0) ตามอัตราการไหล ทำให้ **NPSHR สูงเกิน NPSHA** และเกิด **Cavitation** ได้ง่าย (Pump Oversizing เป็นสาเหตุอันดับ 1 ของ Cavitation)
   * **Motor Overload:** สำหรับ Pump ที่มี Specific Speed ต่ำถึงปานกลาง ค่า **Brake Horsepower (BHP)** จะเพิ่มขึ้นตามอัตราการไหล หากระบบมีความต้านทานต่ำกว่าที่คำนวณไว้ Motor อาจเกิด Overload ได้

### 2.4 แนวทางการป้องกันและแก้ไขปัญหา Oversizing
* **กำหนด Margin อย่างสมเหตุสมผล:** เลือกขนาด Pump ให้ใกล้เคียง BEP หรืออยู่ทางซ้ายของ BEP เล็กน้อย (เช่น เผื่อ Capacity ประมาณ 4–5% แทนการใส่ Fudge Factor ซ้ำซ้อน) และตรวจสอบการทำงานทั้งกรณีท่อเก่าและท่อใหม่
* **Impeller Trimming:** หากติดตั้ง Pump ที่ Oversized ไปแล้ว การกลึงลดขนาดเส้นผ่านศูนย์กลาง Impeller เป็นวิธีที่มีประสิทธิภาพในการลด Head, Flow และการใช้พลังงาน
* **ใช้ Variable Speed Drive (VFD / ASD):** ปรับความเร็วรอบให้สอดคล้องกับความต้องการจริงของระบบ แทนการใช้ Control Valve แบบ Throttling เพื่อประหยัดพลังงานและรักษาตำแหน่งการทำงานให้อยู่ใกล้แนว BEP เสมอ

## คำถามที่พบบ่อย

### MAWP คืออะไร และอุณหภูมิใช้งานมีผลต่อ Pressure Rating ของ Casing อย่างไร?

MAWP คือแรงดันสูงสุดที่ Casing ของ Pump สามารถกักเก็บได้อย่างปลอดภัย ณ อุณหภูมิใช้งานที่กำหนด และอุณหภูมิส่งผลโดยตรงต่อ Pressure Rating เพราะความแข็งแรงและความแข็งเกร็งของโลหะ Casing ลดลงเมื่ออุณหภูมิสูงขึ้น บทความระบุว่าการปรับแก้ MAWP ตามอุณหภูมิสามารถแปลงจาก Design Temperature ปกติ 100°F (40°C) ไปยัง Service Temperature ได้ด้วยอัตราส่วนความเค้นที่ยอมรับได้ σT/σ0

### ควรเลือก Radially Split หรือ Axially Split เมื่อแรงดันสูง และมีเกณฑ์ตัวเลขอะไรบ้าง?

บทความระบุว่า Radially Split Casing รองรับแรงดันได้สูงมาก โดยมีตัวอย่างที่ออกแบบถึง 14,000 psig ขณะที่ Axially Split ถูกจำกัดด้านแรงดันและความคุ้มค่าทางเศรษฐศาสตร์ โดย API-610 (7th Ed.) แนะนำให้เปลี่ยนไปใช้ Radially Split สำหรับงาน Hydrocarbon เมื่อ Discharge Pressure > 1,000 psig (70 bar), อุณหภูมิ > 450°F (235°C) หรือ Specific Gravity < 0.7 และ API-610 (8th Ed.) ขยายขีดจำกัดแรงดันเป็น 1,450 psig (100 bar) ทั้งนี้งาน Water Injection และ Boiler Feed ใช้ได้ถึง 2,500–2,750 psig (175–190 bar)

### Hydrostatic Test Pressure ของ Casing คำนวณอย่างไร และ Dual-Pressure Casing มีข้อควรระวังอะไร?

บทความระบุว่า Hydrostatic Test Pressure คำนวณจาก Phydro = 1.5 × Pdesign โดย Pdesign คือ MAWP ของแบบมาตรฐานหรือ Minimum Design Pressure (MDP) ของ Casing ที่ออกแบบเฉพาะ ใน Dual-Pressure Casing เช่น Barrel Pump มักแบ่งเป็นโซน A ที่ Suction Pressure + 75 psi และโซน B ที่ Maximum Discharge Pressure และหากผู้ปฏิบัติงานปิด Suction Block Valve ก่อนเปิด Drain แรงดันด้าน Discharge อาจรั่วไหลย้อนมาอัดจน Suction Piping หรือ Suction Casing แตกเสียหายได้ จึงควรติดตั้ง Burst Disc หรือ Relief Valve ป้องกันไว้
