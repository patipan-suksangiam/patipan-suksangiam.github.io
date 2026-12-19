---
slug: pump-sizing-complex-systems
title: คำนวณ Discharge Pressure ระบบปั๊ม 2 ต้นทางส่ง 1 ปลายทางอย่างไร
description: สรุปวิธี Pump Sizing ระบบComplex: Open Transfer 2 ต้นทางส่ง 1 ปลายทาง และ Closed Circulating คำนวณ Discharge Pressure กับ Operating Head Range ด้วยมือ แปลงเป็น ft of liquid หรือ psi เทียบ Datum ที่ Shaft Centerline ก่อนตรวจด้วย Expert Pipe Network Program ช่วยตรวจสมมติฐานและผลซอฟต์แวร์
cluster: sizing
cluster_label: เลือกปั๊ม & Hydraulics
primary_query: คำนวณ Discharge Pressure ของระบบปั๊ม 2 ต้นทางส่ง 1 ปลายทาง อย่างไร
cover: img/pump-sizing-complex-systems.jpg
tags: Pump Sizing, Complex Systems, Discharge Pressure, Operating Head Range, Open Transfer System, Closed Circulating System
order: 84
date_published: 2026-12-19
date_modified: 2026-12-19
author: ปฏิภาณ สุขเสงี่ยม
role: Product Manager — EPS, Siamraj Public Company Limited
---
> **ข้อแนะนำการใช้งานและคำศัพท์เฉพาะ:** เอกสารฉบับนี้คงคำศัพท์เฉพาะทางวิศวกรรมและชื่ออุปกรณ์เป็นภาษาอังกฤษแบบทับศัพท์ (เช่น *Multi-Source Single-Destination*, *Friction Loss*, *Shutoff Head*, *Best Efficiency Point (BEP)*, *Flow Control Valve (FCV)*, *Relief Valve (RV)*, *Variable Speed Pump*) เพื่อความถูกต้องในการสื่อสารและอ้างอิงร่วมกับคู่มือต้นฉบับ

สรุปเนื้อหาจากบทความชุด **Sizing Pumps for Complex Systems: Part I–III** โดย *J. Robert Krebs, P.E.* จากเอกสาร *Pump & System Troubleshooting.pdf* (หน้า 71–74) ซึ่งอธิบายแนวทางการคำนวณหา **Discharge Pressure** และ **Operating Head Range** ด้วยวิธีคำนวณด้วยมือ (Manual Approach) สำหรับระบบท่อที่มีความซับซ้อนทั้งแบบ **Open Transfer Systems** และ **Closed Circulating Systems** เพื่อใช้เป็นฐานในการเลือกขนาด **Pump** และ **Pipe Size** ก่อนนำไปตรวจสอบด้วยซอฟต์แวร์วิเคราะห์โครงข่ายท่อ (**Expert Pipe Network Program**)

---

## 1. ภาพรวมและหลักการวิเคราะห์ Complex Systems

ในงานออกแบบระบบปั๊มจริง ระบบแบบ **Single-Source Single-Destination Open Transfer** มักพบได้น้อยมาก ในทางปฏิบัติมักเป็นระบบที่ซับซ้อนกว่านั้น แบ่งออกเป็น 2 ประเภทหลัก คือ:

1. **Open / Transfer Systems:** ระบบสูบส่งถ่ายของเหลวจากต้นทางไปยังปลายทาง (อาจมีหลายต้นทางหรือหลายปลายทาง)
2. **Closed / Circulating Systems:** ระบบสูบหมุนเวียนของเหลว (เช่น ระบบ **Chilled Water** หรือ **Heat Transfer Liquid**) ที่ส่งของเหลวจากแหล่งควบคุมอุณหภูมิไปยังจุดแลกเปลี่ยนความร้อนแล้วไหลกลับสู่ต้นทาง

**หลักการสำคัญของการคำนวณด้วยมือ:**
* แม้ซอฟต์แวร์คำนวณโครงข่ายท่อ (**Expert Pipe Network Program**) จะทำงานได้รวดเร็วเมื่อระบบมีความซับซ้อนสูง แต่การเข้าใจวิธีคำนวณด้วยมือจะช่วยสร้างความมั่นใจในการตรวจสอบข้อมูลนำเข้าและวิเคราะห์ผลลัพธ์จากซอฟต์แวร์ได้ถูกต้อง
* **Suction Side Friction Losses** มักถูกตัดออก (ถือว่ามีน้อยมากหรือมีแรงดันเพียงพอส่งเข้าด้านดูดของ Pump) ในการวิเคราะห์เบื้องต้น ส่วน **Source Pressure** ที่สูงกว่าบรรยากาศต้องนำมาคิดรวมด้วย
* ค่าแรงดันและความสูงทั้งหมดต้องแปลงให้อยู่ในหน่วยเดียวกัน (เช่น **ft of liquid flowing** หรือ **psi**) และอ้างอิงเทียบกับระดับ **Datum Reference Elevation** (โดยทั่วไปคือระดับ **Shaft Centerline** ของ Pump)

---

## ตารางสรุปตัวเลขทั้ง 3 Part

| Part | ประเภทระบบ | ข้อมูลตั้งต้น | ขนาดท่อ / อุปกรณ์ | ผลลัพธ์สำคัญ |
|---|---|---|---|---|
| I | Open Transfer — 2 ต้นทาง → 1 ปลายทาง | Q1 = 200 GPM · Q2 = 50 GPM · P3 = 30 psi (69.3 ft) · น้ำ 60°F · Z1 = Z2 = Z3 = 0 | Pipe 1 = 3.5 in. (300 ft) · Pipe 2 = 1.5 in. (100 ft) · Pipe 3 = 4.0 in. (300 ft) | Head ต่างกันเพียง 2–4% ระหว่างเดินเดี่ยว/คู่ · Q2 = 50–60 GPM · Q1 = 230–237 GPM |
| II | Open Transfer — 4 ต้นทาง → 1 ปลายทาง | Q1–Q4 = 50 / 100 / 200 / 300 GPM (รวม 650 GPM) · P5 = 69.3 ft | Pipe 1 200 ft · Pipe 2 100 ft (2 in.) · Pipe 3 200 ft (2.5 in.) · Pipe 4 100 ft (3 in.) · Pipe 5 400 ft (6 in.) · Pipe 6 200 ft (4 in.) · Pipe 7 500 ft (6 in.) | F3 คิดจาก Q1+Q2 · F7 คิดจาก Q1+Q2+Q3+Q4 · Pump 2 หยุด → F3/F5/F7 ไม่รวม Q2 |
| III | Closed / Circulating — 1 ต้นทาง → 3 ปลายทาง (A, B, C) | ระบบปิดแบบหมุนเวียน (Chilled Water / Heat Transfer Liquid) · ปลายทาง A/B/C แบบ Batch หรือ Continuous | FCV ที่แต่ละปลายทาง + RV Bypass กลับด้านดูดที่ Set Pressure | หา Flow จาก Maximum Energy Requirement (BTU/hr), Thermal Capacity และ ΔT ที่ยอมรับได้ |

## 2. Part I: ระบบ Multi-Source Single-Destination (2 Pump Stations)

ระบบตัวอย่างในตอนที่ 1 เป็นระบบ **Open Transfer** ที่มี **2 ต้นทางส่งไปยัง 1 ปลายทาง** (เช่น ระบบ **Blending** หรือ **Injection System** สำหรับการทำ *pH Balancing*, *Polymer Feed Addition* หรือการเติม *Blending Agents*) ซึ่งใช้ **Centrifugal Pump**, **Positive Displacement (PD) Pump** หรือทั้งสองแบบร่วมกัน

### ตัวแปรหลักในระบบ (2-Source System)
* **Flow Rates:** `Q1`, `Q2`
* **Pump Discharge Pressures:** `P1`, `P2`
* **Destination Pressure:** `P3`
* **Liquid Elevation Differences:** `Z1, Z2, Z3` (วัดจาก Datum Reference Elevation)
* **Pipe Friction Losses:** `F1, F2, F3` (อ้างอิงค่าจาก *Cameron Hydraulic Data* สำหรับท่อใหม่ Schedule 40)

### สมการคำนวณ Discharge Pressure ใน 3 สภาวะการทำงาน

1. **สภาวะ A: Pump #1 และ Pump #2 ทำงานพร้อมกัน** (คำนวณ `F3` ที่อัตราไหลรวม `Q1 + Q2`)
   ```
P1 = P3 + F3 + F1 + (Z3 - Z1)
```
   ```
P2 = P3 + F3 + F2 + (Z3 - Z2)
```

2. **สภาวะ B: Pump #1 ทำงาน, Pump #2 หยุด** (คำนวณ `F3` ที่อัตราไหล `Q1`)
   ```
P1 = P3 + F3 + F1 + (Z3 - Z1)
```
   ```
P2 = P3 + F3 + (Z3 - Z2)
```

3. **สภาวะ C: Pump #1 หยุด, Pump #2 ทำงาน** (คำนวณ `F3` ที่อัตราไหล `Q2`)
   ```
P1 = P3 + F3 + (Z3 - Z1)
```
   ```
P2 = P3 + F3 + F2 + (Z3 - Z2)
```

### ตัวอย่างโจทย์และผลเฉลย (Part I Solution)
* **ข้อมูลตั้งต้น:** ของเหลวคือน้ำที่ 60°F, `Z1 = Z2 = Z3 = 0`, `P3 = 30 psi\ (69.3 ft)`
  * **Pipe 1:** ยาว 300 ft, อัตราไหล `Q1 = 200 GPM`
  * **Pipe 2:** ยาว 100 ft, อัตราไหล `Q2 = 50 GPM`
  * **Pipe 3:** ยาว 300 ft (ท่อร่วมปลายทาง)
* **การเลือกขนาดท่อ (Schedule 40) ที่เหมาะสม:**
  * เลือก **Pipe 1 = 3.5 นิ้ว**, **Pipe 2 = 1.5 นิ้ว**, และ **Pipe 3 = 4.0 นิ้ว**
* **หลักการสำคัญในการ Sizing:**
  * วิศวกรสามารถปรับลดช่วงแรงดันใช้งาน (**Operating Head Range**) ของ Pump ได้โดยการเลือกขนาดท่อที่เหมาะสม (แม้ความยาวท่อและอัตราไหลจะถูกกำหนดตายตัวโดยระบบ)
  * การออกแบบให้ **Pipe 1 และ Pipe 2 มี Friction Loss ใกล้เคียงกัน** จะช่วยให้ผลกระทบต่อ **Total Head** เมื่อ Pump ตัวใดตัวหนึ่งหยุดทำงานมีค่าน้อยที่สุด
  * จากการทดสอบด้วย **Pump Curves** ในตัวอย่างนี้ พบว่าผลต่างของ Head ระหว่างเดินเครื่องเดี่ยวกับเดินเครื่องคู่มีเพียง **2–4%** โดยอัตราไหลเปลี่ยนแปลงเล็กน้อยเป็น **50–60 GPM** สำหรับ Pump 2 และ **230–237 GPM** สำหรับ Pump 1
* **ข้อแนะนำในการเลือก Centrifugal Pump ร่วมกัน:**
  1. ควรเลือก Pump ที่มีลักษณะ **Performance Curve** ใกล้เคียงกัน (เช่น หาก Pump ตัวหนึ่งมี Total Head ลดลง 50% จาก **Shutoff Head** ที่ Zero Flow ไปยัง **Best Efficiency Flow** ตัวอื่นก็ควรมีสัดส่วนใกล้เคียงกัน)
  2. ควรเลือกขนาดของ **Pump ที่มีอัตราไหลสูงกว่า (Larger Flow Pumps)** ก่อน แล้วจึงเลือก **Pump ที่มีอัตราไหลต่ำกว่า (Smaller Flow Units)**

---

## 3. Part II: ระบบ Multi-Source Single-Destination (4 Pump Stations)

เมื่อขยายระบบจาก 2 ต้นทางเป็น **4 ต้นทางส่งไปยัง 1 ปลายทาง** (เช่น ระบบ **Wastewater Pumping** ที่มีการต่อขยายสถานีสูบน้ำ PS2, PS3 และ PS4 เพิ่มเข้ากับท่อส่งหลักเดิมของ PS1) การเพิ่มแต่ละ **Pump Station (PS)** จะส่งผลกระทบต่อจุดทำงานของ PS ที่เดินเครื่องอยู่ก่อนแล้ว และอาจต้องปรับเปลี่ยนอุปกรณ์หรือขนาดท่อ

### สมการคำนวณ Discharge Pressure (4-Source System)
อ้างอิงท่อส่งหลักที่เชื่อมรวมกัน (Pipes 1, 3, 5, 7) และท่อย่อยจากแต่ละสถานี (Pipes 2, 4, 6):

```
EQN 1: P1 = P5 + F7 + F5 + F3 + F1 + (Z5 - Z1)^*
```
```
EQN 2: P2 = P5 + F7 + F5 + F3 + F2 + (Z5 - Z2)^*
```
```
EQN 3: P3 = P5 + F7 + F5 + F4 + (Z5 - Z3)^*
```
```
EQN 4: P4 = P5 + F7 + F6 + (Z5 - Z4)^*
```

*\*หมายเหตุ: ค่า Discharge Pressure ของ Pump ทุกตัวต้องปรับแก้เทียบกับระดับ **Pump Centerline***

### ข้อมูลระบบตัวอย่าง (4-Source System)
* **Pipe Lengths & Sizes:**
  * Pipe 1 (200 ft), Pipe 2 (100 ft, 2 in.), Pipe 3 (200 ft, 2.5 in.), Pipe 4 (100 ft, 3 in.), Pipe 5 (400 ft, 6 in.), Pipe 6 (200 ft, 4 in.), Pipe 7 (500 ft, 6 in.)
* **Flows & Conditions:** น้ำที่ 60°F, `Q1 = 50 GPM`, `Q2 = 100 GPM`, `Q3 = 200 GPM`, `Q4 = 300 GPM`, `P5 = 69.3 ft`

### หลักการคำนวณ Friction Loss ในท่อร่วม
* **Friction Loss** ในท่อแต่ละช่วงต้องคำนวณจาก **ผลรวมของอัตราไหลจริงที่ผ่านท่อเส้นนั้นในสภาวะที่พิจารณา** เช่น:
  * หากทุกสถานีทำงานพร้อมกัน: `F7` คำนวณจาก `Q1 + Q2 + Q3 + Q4` และ `F3` คำนวณจาก `Q1 + Q2`
  * หาก **Pump 2 หยุดทำงาน** (เดินเครื่องเฉพาะ Pump 1, 3, 4): ค่า `F3, F5, F7` จะคำนวณโดย **ไม่รวม `Q2`** และแรงดันที่จุด `P2` จะเท่ากับแรงดัน ณ จุดบรรจบของท่อ 2 และ 3 คือ `P5 + F7 + F5 + F3 + (Z5 - Z2)` (ปรับแก้ `Z2` เทียบกับ Centerline ของ Pump 2)
* สำหรับระบบที่มี 4 สถานีขึ้นไป การปรับสมดุลอัตราไหลและเลือกขนาดท่อจะซับซ้อนมาก การใช้ **Expert Pipe Network Program** ร่วมกับการวิเคราะห์สมการด้วยมือจะให้ผลลัพธ์ที่สอดคล้องและแม่นยำ

---

## 4. Part III: ระบบ Closed / Circulating Systems (Single-Source Multi-Destination)

ตอนที่ 3 ศึกษาการทำ Pump Sizing ใน **ระบบปิดแบบหมุนเวียน (Closed / Circulating System)** ที่มี 1 ต้นทางส่งไปยังหลายปลายทาง (Destinations A, B และ C) แล้วไหลกลับสู่ต้นทาง เช่น ระบบ **Chilled Water Systems** หรือระบบ **Heat Transfer Liquid**

### โครงสร้างและการทำงานของระบบตัวอย่าง
* **Destinations A, B, C:** เป็นถังกระบวนการแบบ Batch หรือ Continuous Flow ที่เหมือนกัน (Identical)
* **Flow Control Valve (FCV):** ติดตั้งที่แต่ละปลายทางเพื่อควบคุมอัตราการไหลให้สอดคล้องกับความต้องการพลังงานความร้อน/เย็นของกระบวนการ
* **Relief Valve (RV):** ทำหน้าที่ **Bypass** อัตราการไหลส่วนเกินกลับสู่ด้านดูดที่ความดันตั้งค่า (**Set Pressure**)

### ขั้นตอนการ Sizing Flow Rate และ Head
1. **การหา Flow Rate:** เริ่มคำนวณจาก **Maximum Energy Requirement (BTU/hr)**, **Thermal Capacity** ของของเหลว, และ **Allowable Temperature Gradient** (`ΔT`) ที่ยอมรับได้
2. **การหา Total Head Requirement (กรณีไม่คิด Elevation Head Differentials):**
   * **เมื่อเปิดใช้งานเฉพาะปลายทาง C เพียงจุดเดียว:** แรงดันที่เกจ `P1` จะเท่ากับผลรวมของ Friction Loss ตลอดเส้นทางที่อัตราไหลของ Pump (รวมแรงดัน **Bypass Flow Pressure** จาก **Relief Valve (RV)**):
     ```
P1 = F11 + F10 + F9 + F8 + F7 + F6 + F3 + F2 + F1
```
   * **เมื่อปลายทางที่เหมือนกันทั้ง 3 จุด (A, B, C) ทำงานพร้อมกัน:** จากประสบการณ์การคำนวณด้วยมือ พบว่าการนำ **Boundary Friction Losses** มาบวกกับ **ค่าเฉลี่ยของ Destination Losses** (รวม Pressure Drop ผ่าน RV หากทำงานอยู่) จะให้ผลลัพธ์ใกล้เคียงกับ **Expert Network Software Program** มาก:
     ```
P1 = F11 + F10 + F9 + F8 + F7 + (F6 + F5 + F4)/3 + F3 + F2 + F1
```
   * **กรณีปลายทางมี Friction Loss แตกต่างกันมาก:** ให้ใช้ค่าของ **หน่วยที่มี Friction Loss สูงสุด (Maximum Loss Unit)** เป็นตัวกำหนด **Greatest Head Requirement**

### Constant Speed vs. Variable Speed Pumping ในระบบปิด
* **Constant Speed Operation:** เมื่อมีปลายทางเปิดใช้งานเพียงจุดเดียว หรือทำงานต่ำกว่าอัตราไหลสูงสุด **Relief Valve (RV)** จะต้อง Bypass ของเหลวปริมาณมากตลอดเวลา ทำให้ Pump ต้องทำงานที่อัตราไหล แรงดัน และ **Horsepower** คงที่อยู่ตลอด ซึ่งสิ้นเปลืองพลังงาน
* **Variable Speed Pumping System:** ระบบปิดแบบหลายปลายทางเหมาะอย่างยิ่งสำหรับ **Variable Speed Pump** โดยให้ระบบควบคุมความเร็วรอบมอเตอร์ตรวจจับความต้องการรวมของ **FCV** แล้วปรับความเร็วรอบของ Pump ตามความต้องการจริง (**Demand**) ซึ่งจะช่วย **ลดกำลังงาน (Pump Power) ลงได้อย่างมาก**

---

## สรุปแนวทางปฏิบัติสำคัญ (Key Takeaways)
1. **ลดความแปรผันของ Head ด้วย Pipe Sizing:** ในระบบ Multi-Source การปรับขนาดท่อสาขาให้มี **Friction Loss** ใกล้เคียงกันช่วยให้ Pump ทำงานได้เสถียรแม้มี Pump ตัวอื่นหยุดทำงาน
2. **คัดเลือก Pump Curve ให้สอดคล้องกัน:** เลือก Pump ที่มีความชันของเส้นกราฟ (Shutoff to BEP) ใกล้เคียงกัน และเริ่มต้นเลือกจาก Pump ขนาดใหญ่ก่อน
3. **ใช้สูตรเฉลี่ยสำหรับปลายทางเหมือนกันในระบบปิด:** ค่า Boundary Losses + ค่าเฉลี่ย Destination Losses ใช้ประมาณค่า Head ด้วยมือได้อย่างแม่นยำสำหรับงานเบื้องต้น ก่อนยืนยันด้วยซอฟต์แวร์
4. **พิจารณา Variable Speed Drive สำหรับระบบที่มี Demand เปลี่ยนแปลง:** ช่วยหลีกเลี่ยงการสูญเสียพลังงานจากการ Bypass ผ่าน Relief Valve ในระบบ Closed Loop

## คำถามที่พบบ่อย

### ระบบ 2 ต้นทางส่ง 1 ปลายทาง คำนวณ Discharge Pressure เมื่อ Pump #1 และ Pump #2 ทำงานพร้อมกันอย่างไร

ในสภาวะที่ Pump #1 และ Pump #2 ทำงานพร้อมกัน ให้คำนวณ F3 ที่อัตราไหลรวม Q1 + Q2 แล้วใช้ P1 = P3 + F3 + F1 + (Z3 - Z1) และ P2 = P3 + F3 + F2 + (Z3 - Z2) ตัวอย่างในบทความใช้ P3 = 30 psi (69.3 ft), Q1 = 200 GPM, Q2 = 50 GPM และเลือก Pipe 1 = 3.5 นิ้ว, Pipe 2 = 1.5 นิ้ว, Pipe 3 = 4.0 นิ้ว

### ทำไมจึงควรออกแบบให้ Pipe 1 และ Pipe 2 มี Friction Loss ใกล้เคียงกัน

การออกแบบให้ Pipe 1 และ Pipe 2 มี Friction Loss ใกล้เคียงกันช่วยให้ผลกระทบต่อ Total Head เมื่อ Pump ตัวใดตัวหนึ่งหยุดทำงานมีค่าน้อยที่สุด ในตัวอย่างของบทความ ผลต่างของ Head ระหว่างเดินเครื่องเดี่ยวกับเดินเครื่องคู่มีเพียง 2–4% โดย Q2 เปลี่ยนแปลงเป็น 50–60 GPM และ Q1 เป็น 230–237 GPM

### เมื่อเลือก Centrifugal Pump หลายตัวร่วมกัน ควรพิจารณา Performance Curve อย่างไร

ควรเลือก Pump ที่มี Performance Curve ใกล้เคียงกัน เช่น หาก Pump ตัวหนึ่งมี Total Head ลดลง 50% จาก Shutoff Head ที่ Zero Flow ไปยัง Best Efficiency Flow ตัวอื่นก็ควรมีสัดส่วนใกล้เคียงกัน นอกจากนี้ ควรเลือกขนาดของ Pump ที่มีอัตราไหลสูงกว่า (Larger Flow Pumps) ก่อน แล้วจึงเลือก Pump ที่มีอัตราไหลต่ำกว่า (Smaller Flow Units)
