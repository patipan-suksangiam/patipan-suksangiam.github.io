---
slug: pump-parallel-and-series
title: ต่อ Pump แบบ Parallel หรือ Series: ทำไม 1+1 ไม่เท่ากับ 2
description: สรุปหลักการทำงานของ Pump แบบ Parallel และ Series จากการรวม Head-Capacity Curve กับ System Curve ไปถึงจุดทำงานจริง อธิบายทำไม 1+1 ไม่เท่ากับ 2 เมื่อต่อขนาน พร้อมตัวอย่างระบบที่ต้องการ 900 gpm และข้อควรระวัง Runout, NPSHR, Stuffing Box ช่วยเลือกวิธีต่อปั๊มให้ได้ Flow และ Head ตามต้องการ
cluster: install
cluster_label: การติดตั้ง & ระบบท่อ
primary_query: ต่อ Pump แบบ Parallel และ Series ต่างกันอย่างไร
cover: img/pump-parallel-and-series.jpg
tags: Parallel Operation, Series Operation, System Curve, Head-Capacity Curve, NPSHR, Runout, Centrifugal Pump
order: 79
date_published: 2026-12-19
date_modified: 2026-12-19
author: ปฏิภาณ สุขเสงี่ยม
role: Product Manager — EPS, Siamraj Public Company Limited
---
> **ข้อแนะนำการใช้งานและคำศัพท์เฉพาะ:** เอกสารนี้จัดทำขึ้นโดยคงคำศัพท์เฉพาะทางวิศวกรรมและชื่ออุปกรณ์เป็นภาษาอังกฤษแบบทับศัพท์ (เช่น *Parallel Operation*, *Series Operation*, *System Curve*, *Head-Capacity Curve*, *BEP*, *NPSHR*, *NPSHA*, *Runout*, *TDH*, *Stuffing Box*, *Mechanical Seal*, *Vertical Turbine Pump*) เพื่อความถูกต้องในการสื่อสารทางเทคนิคและสอดคล้องกับมาตรฐานในคู่มือต้นฉบับ

สรุปและเรียบเรียงจากบทความ 3 เรื่องในชุด **Pump Handbook Series**:
1. *Centrifugal Pumps Operating in Parallel* (โดย Uno Wahren — *CENTRIFUGAL PUMPS HANDBOOK.pdf*)
2. *Pumps in Parallel - When One Is Not Enough* (โดย Robert Krebs — *Pump & System Troubleshooting.pdf*)
3. *Pumps in Series - For More Pressure* (โดย Robert Krebs — *Pump & System Troubleshooting.pdf*)

---

## 1. ภาพรวมความแตกต่างระหว่าง Parallel และ Series Operation

| หัวข้อเปรียบเทียบ | Parallel Operation (ต่อขนาน) | Series Operation (ต่ออนุกรม) |
| :--- | :--- | :--- |
| **วัตถุประสงค์หลัก** | เพิ่ม **Flow Rate (Capacity)** และเพิ่มความยืดหยุ่น / **Back-up** | เพิ่ม **Head (Pressure)** ในกรณีที่ Pump ตัวเดียวทำแรงดันไม่ถึง |
| **หลักการรวม Curve** | รวม **Capacity (Flow)** ของแต่ละ Pump ที่ **Head (Pressure) เดียวกัน** | รวม **Head (Pressure)** ของแต่ละ Pump ที่ **Flow Rate เดียวกัน** |
| **จุดทำงาน (Operating Point)** | จุดตัดระหว่าง **Combined Curve** กับ **System Curve** จะขยับไปทางขวาและสูงขึ้น | Head รวมเพิ่มขึ้นที่ Flow เดียวกัน เพื่อเอาชนะ Static Head และ Friction Loss ที่สูงมาก |
| **ข้อควรระวังสำคัญ** | 1 + 1 ไม่เท่ากับ 2 เสมอไป, ระวัง **Runout** เมื่อเดินเครื่องตัวเดียว, ระวังปั๊มเล็ก **Back off** | ตัวที่ 2 ต้องรับ **Suction & Discharge Pressure** สูงขึ้น (โดยเฉพาะที่ **Stuffing Box**), ระวัง **NPSHR** ระหว่างสถานี |

---

## 2. การทำงานของ Pump แบบ Parallel (*Centrifugal Pumps Operating in Parallel* & *Pumps in Parallel*)

### 2.1 กฎทอง: ทำไม "1 + 1 ไม่ได้เท่ากับ 2"
เมื่อผู้ใช้งานต้องการเพิ่ม Flow Rate เป็น 2 เท่า มักเข้าใจผิดว่าเพียงซื้อ Pump ขนาดเท่ากันอีกตัวมาต่อ **Parallel** เข้ากับ **Discharge Piping** เดิมก็จะทำให้ Flow เพิ่มขึ้นเป็น 2 เท่า แต่ในความเป็นจริง **Flow รวมจะไม่เพิ่มเป็นสองเท่า** เนื่องจาก:
* เมื่อ Flow ในท่อร่วมด้านส่งเพิ่มขึ้น **Fluid Velocity** จะสูงขึ้น ส่งผลให้ **Friction Losses** ในระบบท่อเพิ่มขึ้นตามไปด้วย
* จุดตัดระหว่าง **Combined Head-Capacity Curve (Pump 1 + 2)** กับ **System Curve** จะเลื่อนไปอยู่ที่ **Total Head สูงขึ้น**
* เมื่อไล่ย้อนจาก Head ใหม่กลับมาที่ **Single Pump Curve** จะพบว่า Pump แต่ละตัวจ่าย Flow ได้น้อยลงกว่าตอนที่เดินเครื่องเพียงตัวเดียว

> **ตัวอย่างการคำนวณจากคู่มือ:**
> * ระบบต้องการ **900 gpm** ที่ **Constant Head 82 ft** (Flooded Suction)
> * เมื่อใช้ Pump 1 ตัว (450 gpm @ 68 ft) เพียงตัวเดียว และเพิ่ม Pump ตัวที่ 2 ขนาดเท่ากันเข้ามาในท่อเดิม **Combined Curve (1 + 2)** จะไปตัดกับ **System Curve** ที่ **790 gpm @ 78 ft** (ไม่ถึง 900 gpm)

### 2.2 เหตุผลในการใช้ Parallel Operation
* **Reliability & Back-up:** ป้องกันการหยุดชะงักของกระบวนการใน Critical Services หาก Pump หลักเสีย
* **50% Sparing:** มาตรฐานโครงการมักกำหนดให้ใช้ Pump 1–2 ตัวจ่ายโหลดทั้งหมด และมี Pump สำรองอีก 1 ตัวเป็น Spare เพื่อความยืดหยุ่นในการทำ Maintenance
* **Fluctuating Flow Demands:** รองรับความต้องการ Flow ที่เปลี่ยนแปลงตามช่วงเวลาได้ดีกว่า หรือใช้ร่วมกับ **Variable Speed Drive (VSD)**

### 2.3 ทางเลือกเมื่อต้องการเพิ่ม Flow ให้ได้ตามเป้า (กรณี 790 gpm ไม่พอ)
1. **ขยายขนาดท่อ (Increase Discharge Piping Size):** เช่น เปลี่ยนจากท่อ 6" เป็น 8" เพื่อลด Friction Loss — *แต่มักไม่คุ้มค่าทางเศรษฐศาสตร์สำหรับท่อยาวๆ หรือต้องเปลี่ยน Valves และ Fittings*
2. **เพิ่ม Pump ตัวที่ 3 แบบ Parallel:** ช่วยเพิ่ม Flow ได้ แต่มีต้นทุนอุปกรณ์และค่า Maintenance สูงขึ้น
3. **เปลี่ยนขนาด Impeller ให้ใหญ่ขึ้น (Larger Impeller Diameter):** คำนวณผ่าน **Affinity Laws** สำหรับ Constant Speed Pump:
   ```
D1/D2 = Q1/Q2 = √(H1)/√(H2)
```
   *(ตัวอย่าง: ขยาย Impeller จาก 6" เป็น 6.3" O.D. ได้ Flow เพิ่มจาก 450 gpm @ 68 ft เป็น 472 gpm @ 75 ft — แต่เมื่อเดินคู่กันก็อาจยังไม่ถึง 900 gpm และบางดีไซน์ไม่ตรงตาม Affinity Laws เป๊ะ ต้องปรึกษาผู้ผลิต)*
4. **เพิ่มความเร็วรอบ (Increase Pump Speed):** เช่น เพิ่มจาก 3,560 rpm เป็น 4,200 rpm จะได้ Flow เพิ่มจาก 450 gpm เป็น 530 gpm และ Head เพิ่มจาก 160 ft เป็น 223 ft — *ข้อเสียคือ **NPSHR** สูงขึ้น, เสี่ยง **Internal Recirculation**, **Shaft & Bearings** อาจรับ Torque และ Loads ที่สูงขึ้นไม่ไหว, และอาจต้องใช้ Gear Train หรือ Driver ขนาดใหญ่ขึ้น*

### 2.4 การใช้ Dissimilar Pumps (Pump ต่างขนาด) ในแบบ Parallel
การนำ Pump ต่างขนาดมาเดินคู่กันต้องระวังลำดับการเดินเครื่องและขอบเขตการทำงานอย่างมาก:
* **กรณี Pump เล็กถูกบีบ:** หาก **System Resistance** สูงกว่า **Shutoff Head** ของ Pump ตัวเล็ก Pump ตัวเล็กจะไม่สามารถดันของเหลวเข้าระบบได้เลย และอาจถูกบังคับให้ทำงานต่ำกว่า **Minimum Allowable Flow**
* **ตัวอย่างการเลือก Pump ต่างขนาด:** Pump 1 (450 gpm @ 68 ft) เดินคู่กับ Pump 2 (645 gpm @ TDH 72 ft) เพื่อให้ได้รวม 900 gpm @ 82 ft
  * **Pump 2** จะเป็น **Commanding Pump** ดังนั้น **ต้อง Start Pump 2 ก่อน** จนได้ Full Flow แล้วจึง Start Pump 1 (หาก Start Pump 1 ก่อน ระบบจะถูกดันกลับและจ่ายได้เพียง ~650 gpm @ 72 ft)
  * **ห้าม Throttle ต่ำกว่าจุดตัดวิกฤต** (ในตัวอย่างคือ **525 gpm** ที่ Point A) มิฉะนั้น Pump 1 จะ **Back off** (หยุดจ่ายน้ำเข้าระบบ) เหลือเพียง Pump 2 จ่ายน้ำตัวเดียว
* **การใช้ประโยชน์จากความต่างขนาด + VSD:** สามารถเลือก Pump ตัวเล็กให้รับภาระ Flow ส่วนใหญ่ด้วย Horsepower ที่ต่ำกว่า หรือใช้ **VSD** กับ Pump อีกตัวเพื่อประหยัดพลังงาน

### 2.5 อันตรายจาก Minimum Flow, Runout และท่อสาขาไม่สมดุล
* **Minimum Flow:** ห้ามเดิน Centrifugal Pump ใกล้ Zero Flow โดยทั่วไป Low Head / Low Capacity Pump มี Minimum Flow อยู่ที่ **20–25% ของ BEP** ส่วน Large Multi-Staged Pump อาจสูงถึง **65% ของ BEP**
* **Runout Condition (เมื่อเดินเครื่องตัวเดียว):** Pump 2 ตัวที่ทำงานร่วมกันอาจอยู่ในย่านปลอดภัย แต่เมื่อเดินเพียงตัวเดียว **System Resistance** ที่จุดนั้นจะต่ำลงมาก ทำให้ Pump เดี่ยวอาจไหลเลยไปถึงจุด **Runout** (ปกติอยู่ที่ **10–15% Beyond BEP**)
  * ที่ Flow สูงขึ้น **NPSHR** จะพุ่งขึ้นแบบยกกำลัง (**1.5–2.0 degree** ของ Flow) จนอาจเกิน **NPSHA** ทำให้เกิด **Cavitation**, **Noise**, **Vibration** และ Curve ยุบตัวเสียหายรุนแรง
  * แนวทางที่ดีควรสเปกให้ Pump สามารถทำงานได้อย่างปลอดภัยที่ **120% of Rated Flow**
* **ผลกระทบเมื่อท่อสาขาขนาดไม่เท่ากัน:** หากท่อด้านส่งของ Pump 1 (Pipe 1) เล็กกว่า Pipe 2 มาก จุดที่ Pressure เท่ากันจะเหลือเพียงจุดบรรจบที่ท่อร่วม (Line 3) เท่านั้น ท่อ 1 ที่มี Friction Loss สูงกว่าจะทำให้ Discharge Pressure ของ Pump 1 เพิ่มขึ้นและ Flow ลดลง ส่วน Pump 2 จะยังคงจ่าย Flow ตาม System Curve อย่างอิสระ

### 2.6 Positive Displacement (PD) Pumps ในแบบ Parallel
* ใช้กฎเดียวกันคือ **บวก Flow ของแต่ละ Pump ที่ Pressure เดียวกัน**
* Flow Rate ของ PD Pump จะค่อนข้างคงที่ตาม Pressure (อาจลดลงบ้างจาก **Slippage / Bypass Flow** ซึ่งเพิ่มขึ้นเมื่อ Pressure สูงขึ้น และลดลงเมื่อ **Viscosity** สูงขึ้น)
* **ข้อกำหนดสำคัญ:** PD Pumps ที่นำมาต่อ Parallel กันต้องมี **Maximum Design Pressures** ใกล้เคียงกัน และหากมี **Internal / Adjustable Pressure Relief Valves** ต้องปรับตั้งค่าแรงดันเปิดให้ถูกต้องตรงกัน

### 2.7 แนวทางปฏิบัติ (Guidelines) สำหรับ Pumps in Parallel
1. ใช้ Pumps in Parallel เป็น **Back-up** ใน Critical Services
2. ใช้ 2 ตัวขึ้นไปเพื่อรองรับ **Fluctuating Flow Demands** หรือพิจารณาใช้ **Variable Speed Control (VSD)**
3. ตรวจสอบจุดทำงานของ Pump ทั้งตอนเดินเครื่อง **ตัวเดียว (Individually)** และ **พร้อมกัน (In Parallel)** เพื่อยืนยันว่ามี Reserve เพียงพอและไม่หลุดย่านทำงาน
4. ในระบบที่ใช้หลายตัว แม้ Pump ตัวใหญ่ที่สุดจะหยุดซ่อม (**Out of Service**) ตัวที่เหลือต้องยังสามารถจ่าย **Maximum Flow** ได้
5. สำหรับ Pump ที่เหมือนกัน ควรติดตั้ง **Elapsed Hour Meters** และสลับเดินเครื่อง (**Alternation**) อย่างสม่ำเสมอเพื่อเฉลี่ยอายุการใช้งาน (**Service Life**)
6. **การคำนวณ System Resistance อย่างแม่นยำ** ตลอดช่วง Flow Range คือขั้นตอนที่สำคัญที่สุด

---

## 3. การทำงานของ Pump แบบ Series (*Pumps in Series - For More Pressure*)

### 3.1 เมื่อไรควรใช้ Series Operation
โดยปกติหาก Single-Stage Centrifugal Pump ทำ Pressure ไม่ถึงที่ Design Flow มักเลือกใช้ **Two-Stage** หรือ **Multi-Stage Pump** (เช่น End Suction, Double Suction, Vertical Turbine, Regenerative Turbine) ซึ่งมี Impeller หลายใบพัดอยู่บน Drive Shaft เดียวกัน

อย่างไรก็ตาม Pump บางประเภทมีผลิตเฉพาะแบบ **Single-Stage** เช่น:
* **Non-clog Pumps** สำหรับงานของเหลวที่มี Solids
* **Slurry Pumps**
* **Rubber-Lined Pumps**

สำหรับ Pump กลุ่มนี้ หากต้องการ Head หรือ Pressure สูงขึ้น จำเป็นต้องนำ Pump 2 ตัวขึ้นไปมาต่อ **Series** กัน

### 3.2 การต่อ Series ในสถานีสูบน้ำเดียวกัน (Same Pump Station)
* **หลักการ:** ต่อ **Discharge** ของ Pump 1 เข้า **Suction** ของ Pump 2 โดยตรง แล้วจึงจ่ายออกสู่ระบบ
* **การรวม Curve:** นำ **Head (หรือ Pressure)** ของแต่ละ Pump มาบวกกันที่ **Flow Rate เดียวกัน** เพื่อสร้าง **Composite Performance Curve** (หาก Pump เหมือนกันทั้งสองตัว แต่ละตัวจะสร้าง Pressure เท่ากัน)
* **ข้อกำหนดทางกลและท่อ:**
  * **Pump 2** ต้องถูกออกแบบให้รองรับ **Higher Suction Pressure และ Higher Discharge Pressure**
  * แรงดันที่ **Stuffing Box** (Mechanical Seal หรือ Packing) ของ Pump 2 จะสูงกว่าปกติมากเนื่องจาก Suction Pressure ที่รับเข้ามาสูงขึ้น
  * **Inter-connecting Piping** ระหว่าง Pump 1 กับ Pump 2 ควรเดินเป็น **ท่อตรง** และมีขนาด **ไม่เล็กกว่าท่อ Suction ของ Pump**

### 3.3 การต่อ Series แบบแยกสถานีสูบน้ำ (Separated Pump Stations: PS1 & PS2)
การต่ออนุกรมข้ามสถานีสูบน้ำมีความซับซ้อนและเสี่ยงต่อปัญหา Maintenance สูงกว่า:
* **การควบคุมแรงดัน:** ต้องคำนวณ Total Head ของแต่ละสถานีที่ Design Flow อย่างแม่นยำ โดย **PS1** ต้องส่งแรงดันให้เพียงพอที่จะพาของเหลวไปถึง Suction ของ **PS2** พร้อมเหลือแรงดันมากพอสำหรับ **NPSHR ของ PS2** จากนั้น **PS2** จึงทำหน้าที่ส่งต่อไปยังปลายทาง
* **ตำแหน่งสถานี:** ตามอุดมคติ ควรวางตำแหน่ง **PS2** ให้ **Total Head ของ PS1 และ PS2 เท่ากัน**
* **การใช้ Surge Tower / Standpipe:** หาก PS2 อยู่ห่างจาก PS1 การติดตั้ง **Surge Tower** หรือ **Standpipe** ที่ด้าน Suction ของ PS2 จะช่วยแยกปัญหาให้กลายเป็นระบบอิสระ 2 ระบบ ออกแบบและควบคุมได้ง่ายขึ้นมาก
* **กรณีส่งตรงเข้า Suction (ไม่มี Storage):** เช่น ระบบท่อส่งน้ำดิบระยะทาง 16 ไมล์ สูงกว่า 500 ft ที่ต้องตั้ง Booster Pump Stations 3 แห่งเพื่อจำกัด Pipe Design Pressure โดยส่งตรงจาก Discharge สถานีหนึ่งเข้า Suction สถานีถัดไป กรณีนี้ต้องคำนวณ **Surge Pressure Effects**, **Starting Considerations** และใช้ระบบ **Control Valves + Sensing Systems** อย่างรัดกุม
* **ข้อแนะนำการเลือก Pump สำหรับ Separated Stations:**
  * ควรใช้ **Impeller Design แบบเดียวกัน** ในทั้ง PS1 และ PS2 (แม้ Impeller Diameter หรือ Rotating Speed อาจต่างกันได้) เพื่อให้ **Curve Shape** มีคุณลักษณะเหมือนกัน ลดปัญหาการควบคุม
  * หากลักษณะงานเอื้ออำนวย **Vertical Turbine Pump** ถือเป็นตัวเลือกที่ยืดหยุ่นและเหมาะสมมากสำหรับการใช้งานแบบ Series ข้ามสถานี

## คำถามที่พบบ่อย

### ทำไมการต่อ Pump แบบ Parallel 1+1 จึงไม่เท่ากับ 2 ในระบบที่ต้องการ 900 gpm ที่ Constant Head 82 ft

ในระบบที่ต้องการ 900 gpm ที่ Constant Head 82 ft เมื่อใช้ปั๊ม 1 ตัว (450 gpm @ 68 ft) และเพิ่มปั๊มขนาดเท่ากันอีกตัวต่อ Parallel ในท่อเดิม จุดตัดของ Combined Curve (1 + 2) กับ System Curve จะอยู่ที่ 790 gpm @ 78 ft จึงไม่ถึง 900 gpm. สาเหตุคือเมื่อ Flow ในท่อร่วมด้านส่งเพิ่มขึ้น Fluid Velocity สูงขึ้น ทำให้ Friction Losses เพิ่มขึ้น และจุดทำงานเลื่อนไปที่ Total Head สูงขึ้น จนปั๊มแต่ละตัวจ่าย Flow ได้น้อยลงกว่าตอนเดินตัวเดียว.

### กรณีใช้ Pump ต่างขนาดต่อแบบ Parallel ต้องเริ่มเดินเครื่องอย่างไร และมีจุดตัดวิกฤตใดที่ห้าม Throttle ต่ำกว่า

ในตัวอย่างการเลือกปั๊มต่างขนาด Pump 1 (450 gpm @ 68 ft) เดินคู่กับ Pump 2 (645 gpm @ TDH 72 ft) เพื่อให้ได้รวม 900 gpm @ 82 ft นั้น Pump 2 เป็น Commanding Pump จึงต้อง Start Pump 2 ก่อนจนได้ Full Flow แล้วจึง Start Pump 1. หาก Start Pump 1 ก่อน ระบบจะถูกดันกลับและจ่ายได้เพียง ~650 gpm @ 72 ft และห้าม Throttle ต่ำกว่าจุดตัดวิกฤต 525 gpm ที่ Point A มิฉะนั้น Pump 1 จะ Back off เหลือเพียง Pump 2 จ่ายน้ำตัวเดียว.

### Minimum Flow และ Runout ของ Centrifugal Pump มีค่าประมาณเท่าใด และส่งผลต่อ NPSHR อย่างไร

โดยทั่วไป Low Head / Low Capacity Pump มี Minimum Flow อยู่ที่ 20–25% ของ BEP ส่วน Large Multi-Staged Pump อาจสูงถึง 65% ของ BEP. เมื่อเดินเครื่องตัวเดียว System Resistance ที่จุดนั้นจะต่ำลงมาก ทำให้ Pump เดี่ยวอาจไหลเลยไปถึงจุด Runout ซึ่งปกติอยู่ที่ 10–15% Beyond BEP. ที่ Flow สูงขึ้น NPSHR จะพุ่งขึ้นแบบยกกำลัง (1.5–2.0 degree ของ Flow) จนอาจเกิน NPSHA ทำให้เกิด Cavitation, Noise, Vibration และ Curve ยุบตัว.
