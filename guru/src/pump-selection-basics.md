---
slug: pump-selection-basics
title: เลือก Pump เบื้องต้นจาก 3 Design Parameters ก่อนกำหนด Operating Point อย่างไร
description: สรุปหลักการเลือก Pump จากชุดบทความ Selecting a Pump 5 ตอน เริ่มจาก Systems Analysis, Liquid Properties และ Process Variables สู่ 3 Design Parameters เพื่อกำหนด Type, Suction Pressure, Efficiency และคาดการณ์ Operating Point จริงในระบบ
cluster: sizing
cluster_label: เลือกปั๊ม & Hydraulics
primary_query: เลือก Pump เบื้องต้นต้องเริ่มจาก Systems Analysis และ 3 Design Parameters อย่างไร
cover: img/pump-selection-basics.jpg
tags: Pump Selection, Systems Analysis, Design Parameters, Suction Pressure, Operating Point, Efficiency
order: 83
date_published: 2026-12-19
date_modified: 2026-12-19
author: ปฏิภาณ สุขเสงี่ยม
role: Product Manager — EPS, Siamraj Public Company Limited
---
> **ข้อแนะนำการใช้งานและคำศัพท์เฉพาะ:** เอกสารฉบับนี้คงคำศัพท์เฉพาะทางวิศวกรรมและชื่ออุปกรณ์เป็นภาษาอังกฤษแบบทับศัพท์ (เช่น *Centrifugal Pump*, *Positive Displacement (PD) Pump*, *Suction Pressure*, *NPSHA / NPSHR*, *Specific Speed*, *Best Efficiency Point (BEP)*, *Wire to Water Efficiency (WWE)*, *System Resistance Curve*) เพื่อให้สอดคล้องกับมาตรฐานงานวิศวกรรมและคู่มือต้นฉบับ

เอกสารฉบับนี้สรุปเนื้อหาจากชุดบทความ **Selecting a Pump** ทั้ง 5 ตอน (หน้า 52–54 และ 60–63) ในคู่มือ *Pump & System Troubleshooting.pdf* โดย J. Robert Krebs, P.E. เพื่อเป็นแนวทางเชิงระบบตั้งแต่การวิเคราะห์ข้อมูลเริ่มต้น การเลือกประเภทปั๊ม การคำนวณด้านดูด การประเมินประสิทธิภาพ ไปจนถึงการคาดการณ์จุดทำงานจริงในระบบ

---

## ตอนที่ 1: จุดเริ่มต้นที่ถูกต้องนำไปสู่ผลลัพธ์ที่สมบูรณ์ (The Right Start Leads to the Right Finish)

การเลือกปั๊มที่เหมาะสมต้องเริ่มจาก **Systems Analysis** อย่างละเอียดก่อนเสมอ เพราะการออกแบบระบบที่ผิดพลาดจะนำไปสู่การเลือกปั๊มที่ไม่เหมาะสมและปัญหาในการเดินเครื่อง

### 1.1 การวิเคราะห์ระบบและสภาพแวดล้อม (System & Environmental Considerations)
* **บทบาทและตำแหน่งของปั๊ม (Location & Function):** พิจารณาว่าติดตั้งปั๊มในตำแหน่งใดของระบบ ใช้เพื่อถ่ายเทของเหลว (**Transfer**) หรือหมุนเวียน (**Circulate**) และเดินเครื่องแบบต่อเนื่อง (**Continuous**) หรือเป็นช่วงๆ (**Intermittent**)
* **สภาพแวดล้อมหน้างาน (Site & Environment):**
  * พื้นที่ติดตั้งแบบชั่วคราวหรือถาวร, ภายในอาคาร (สะอาด ระบายอากาศดี ควบคุมอุณหภูมิ) หรือกลางแจ้ง (สภาพอากาศแปรปรวน)
  * พื้นที่อันตราย (**Hazardous Area** ทั้งด้านไฟฟ้า เครื่องกล หรือไอระเหย) และความเสี่ยงจากน้ำท่วมพื้นที่ (**Flood Plain Areas**)
  * ข้อจำกัดด้านน้ำหนัก พื้นที่ติดตั้ง รวมถึงระดับเสียง (**Noise**) และความสั่นสะเทือน (**Vibration**)
  * ระบบท่อพิเศษสำหรับงานสูบน้ำเสียหรือสถานีเพิ่มแรงดัน เพื่อป้องกันการสะสมของตะกอน/ผลึก และเปิดทางให้ก๊าซหรือไอระเหยระบายออกได้

### 1.2 การประเมินตัวแปรกระบวนการและคุณสมบัติของเหลว
* **Liquid Properties:** ชื่อสารเคมี, เปอร์เซ็นต์และช่วงขนาดของของแข็ง (**Solids**), **Viscosity**, **Specific Gravity (S.G.)**, **Temperatures**, **Vapor Pressure**, และค่า **pH**
* **Process Variables:** ความต้องการ **NPSH**, โอกาสเกิดอากาศหรือก๊าซปนเปื้อน (**Entrained Air or Gas**), แรงดันและอุณหภูมิที่ต้นทางและปลายทางพร้อมช่วงความแปรปรวน, และรูปแบบอัตราการไหล (คงที่ แปรผัน หรือเป็นช่วง)

### 1.3 กรอบข้อกำหนดการออกแบบปั๊ม 3 ด้าน (Three Design Parameters)
ระบบที่ออกแบบไว้จะกำหนดข้อกำหนดให้กับตัวปั๊มใน 3 มิติหลัก พร้อมชุดขับเคลื่อนและการควบคุม:

| ด้านการออกแบบ (Design Area) | รายการที่ต้องกำหนดใน Specification |
| :--- | :--- |
| **Hydraulic Design** | Capacity (Min/Max), Suction & Discharge Pressure, Static Head (Suction/Discharge), NPSHA เหนือ Vapor Pressure, Design (Rated) Capacity และ Differential Pressure |
| **Mechanical Design** | ค่า MTBF ที่คาดหวัง, อายุแบริ่ง (**L-10 Bearing Life Hours**), ลักษณะการใช้งาน (Intermittent/Continuous), ความเร็วรอบ (Constant/Variable Speed), Casing Design Pressure และ Hydrostatic Test Pressure |
| **Materials Design** | การพิจารณาการสึกหรอจาก Abrasive / Erosive Wear, ค่าเผื่อการกัดกร่อน (**Corrosion Allowance**) และความเสี่ยงจากอันตรายหากอุปกรณ์ชำรุด |
| **Drive and Control** | Electric Motor หรือ Engine, Air/Hydraulic Power, ระบบควบคุมความเร็ว, การควบคุม Flow หรือ Pressure, รวมถึง Valves, Sensors และ Actuators |

---

## ตอนที่ 2: ควรเลือกใช้ Pump ประเภทใด? (What Type Should It Be?)

เมื่อกำหนดเกณฑ์ทาง Hydraulic, Mechanical และ Materials จากการออกแบบระบบแล้ว ขั้นตอนถัดไปคือการตัดสินใจเลือกหลักการทำงานระหว่าง **Positive Displacement (PD) Pump** หรือ **Kinetic (Centrifugal) Pump**

### 2.1 เกณฑ์เปรียบเทียบการเลือกประเภท Pump
* **เลือก Positive Displacement (PD) Pump เมื่อ:**
  * ต้องการอัตราการไหลต่ำ (Low Flow) กับของเหลวใสที่มีความหนืดสูง (Highly Viscous) ที่แรงดันสูง (High Pressure)
  * ต้องการอัตราการไหลคงที่แม้แรงดันในท่อปลายทางจะเปลี่ยนแปลงตลอดเวลา (เช่น **Injection Pump** สำหรับจ่ายสารผสมเข้าสู่ท่อที่มีแรงดันแปรผัน)
  * ของเหลวมีความหนืดสูงมาก เนื่องจาก PD Pump ทนทานต่อความหนืดได้ดี และ Hydraulic Efficiency (ขึ้นอยู่กับชนิดของ PD Pump) ได้รับผลกระทบจากความหนืดที่เพิ่มขึ้นไม่มากนักที่แรงดันปานกลาง
* **เลือก Centrifugal Pump เมื่อ:**
  * ต้องการอัตราการไหลสูง (High Flow) กับของเหลวใสที่มีความหนืดต่ำ (Low Viscosity) ที่แรงดันปานกลาง (Modest Pressure)
  * สำหรับงาน Low Viscosity / Clear Liquid ทั่วไป ปั๊มมาตรฐานในท้องตลาดที่นิยมใช้คือ **Single-Stage End Suction**, **Axially Split (Double Suction)** และ **Vertical Turbine Pump** (ซึ่งใช้งานได้ทั้งแบบ Single-Stage และ Multi-Stage ในช่วง Flow และ Head ที่ใกล้เคียงกัน)
* **พื้นที่ทับซ้อน (High Pressure / Low Flow):** ในบางช่วงที่แรงดันสูงและอัตราการไหลต่ำซึ่งปกติมักใช้ PD Pump อาจพิจารณาปั๊มแรงเหวี่ยงชนิดพิเศษได้ เช่น **High-Speed Centrifugal Pump** หรือ **Regenerative Turbine Pump**

### 2.2 ปัจจัยเพิ่มเติมที่มีผลต่อการเลือกประเภท Pump
* **ลักษณะการไหล:** การไหลแบบเป็นจังหวะ (**Pulsed Flow**) เทียบกับการไหลต่อเนื่อง (**Continuous Flow**)
* **จำนวนใบพัด:** **Single-Stage** เทียบกับ **Multi-Stage Centrifugal Pump**
* **ลักษณะของเหลว:** ของเหลวใส (**Clear Liquids**) เทียบกับของเหลวที่มีตะกอนหรือของแข็งปะปน (**Slurry / Solids-Bearing Liquids**)
* **ข้อจำกัดด้าน Viscosity:**
  * สำหรับของเหลวแบบ **Newtonian Liquids** ผู้เขียนบทความแนะนำขีดจำกัดความหนืดสูงสุดสำหรับการใช้งาน Centrifugal Pump ไว้ที่ประมาณ **5,000 SSU** (หากความหนืดสูงขึ้นจะส่งผลกระทบชัดเจนต่อ Capacity-Head Performance และทำให้ Hydraulic Efficiency ลดลงอย่างมาก)
  * สำหรับของเหลวแบบ **Non-Newtonian Liquids** ถือเป็นกรณีพิเศษที่ต้องพิจารณาแยกต่างหาก

---

## ตอนที่ 3: Suction Pressure และปริศนา NPSH (Selecting a Pump — Suction Pressure)

ปัญหาส่วนใหญ่ของปั๊มเกิดขึ้นที่ฝั่งดูด (**Suction Side**) ทั้งจากการวางแนวท่อ การกำหนดขนาด และแรงดันด้านดูด โดยหัวใจสำคัญคือการทำความเข้าใจ **NPSH (Net Positive Suction Head)** สำหรับ Centrifugal Pump และ Rotary Pump (ส่วน Reciprocating PD Pump จะมีวิธีวิเคราะห์เฉพาะที่ต่างออกไป)

### 3.1 ความแตกต่างระหว่าง NPSHA และ NPSHR
* **NPSHA (Available):** แรงดันที่ระบบมีให้ ณ หน้าแปลนด้านดูดของปั๊ม ซึ่งผู้ออกแบบระบบเป็นผู้คำนวณและจัดเตรียม
* **NPSHR (Required):** แรงดันต่ำสุดที่ปั๊มต้องการเพื่อป้องกัน Cavitation ณ อัตราการไหลที่คาดการณ์ ซึ่งผู้ผลิตปั๊มเป็นผู้ระบุบน Performance Curve
* **กฎเหล็ก:** ระบบต้องมีค่า **NPSHA > NPSHR** เสมอ
* **พฤติกรรมของ NPSHR:**
  * เพิ่มขึ้นตามอัตราการไหล (**Flow Rate**) ในช่วงใช้งานของ Centrifugal Pump
  * ลดลงเล็กน้อยเมื่อเพิ่มขนาดเส้นผ่านศูนย์กลางปากทางเข้าใบพัด (**Impeller Eye Diameter**)
  * เพิ่มขึ้นตามความเร็วรอบการทำงาน (**Operating Speed, rpm**)

### 3.2 สูตรคำนวณ NPSHA
```
NPSHA = hp - hvp ± h - hf (หน่วย: ft)
```

โดยที่:
* `hp` = แรงดันสัมบูรณ์บนผิวของเหลวในถังต้นทาง
* `hvp` = **Vapor Pressure** ของของเหลว ณ อุณหภูมิใช้งาน
* `+h` = ระดับของเหลวสูงกว่าจุดศูนย์กลางปั๊ม (**Flooded Suction**)
* `-h` = ระดับของเหลวต่ำกว่าจุดศูนย์กลางปั๊ม (**Suction Lift**)
* `hf` = **Friction Loss** ในท่อด้านดูด ณ อัตราการไหลนั้นๆ

### 3.3 การใช้ Suction Specific Speed (`Ss`) และทางเลือกในการลด NPSHR
* **Suction Specific Speed (`Ss`):** ใช้รูปแบบสมการเดียวกับ Specific Speed โดยแทนค่า System Head ด้วย NPSH
* ตามมาตรฐาน **Hydraulic Institute (HI) Standards** (14th ed., p. 107) ใช้ค่า `Ss = 8,500` (หน่วยอังกฤษ) เป็นเกณฑ์อ้างอิงที่ออกแบบได้จริงสำหรับ Radial และ Mixed Flow Impellers เชิงพาณิชย์ (แม้บางผู้ผลิตจะทำ High `Ss` หรือ "Low NPSH Impellers" ได้สูงกว่านี้)
* **การเลือก Double Suction Pump:** กราฟมาตรฐานของ HI อ้างอิงจาก **Single Suction Impeller** หากเปลี่ยนมาใช้ **Double Suction Pump** จะสามารถรับอัตราการไหลได้เพิ่มขึ้นเป็น **2 เท่า** ที่ค่า NPSHR เท่าเดิม (เช่น Single Suction 2,000 gpm ที่ 1,800 rpm ต้องการ NPSHR 20 ft; แต่แบบ Double Suction จะทำได้ถึง 4,000 gpm ที่ 20 ft เท่ากัน)
* **ตัวอย่างการแก้ปัญหา NPSHA ต่ำด้วยการลดความเร็วรอบ:**
  * *โจทย์:* น้ำที่ 2,000 gpm, Total Head 150 ft และมี **NPSHA = 24 ft**
  * *ที่ 3,600 rpm:* ปั๊ม Single Suction ต้องการ NPSHR มากกว่า 50 ft และ Double Suction (คิดที่ครึ่งหนึ่งคือ 1,000 gpm ต่อข้าง) ยังต้องการมากกว่า 30 ft ซึ่งเกินกว่า 24 ft ที่มี
  * *ทางออก:* ลดความเร็วรอบลงเหลือ **1,800 rpm** จะช่วยลด NPSHR ลงเหลือประมาณ **20 ft** ทำให้ระบบทำงานได้โดยไม่เกิด Cavitation

---

## ตอนที่ 4: นิยามของ Efficiency ก่อนเลือก Pump (Selecting a Pump? Define Efficiency First!)

การเลือกปั๊มที่ประหยัดพลังงานต้องมอง **Overall Efficiency** ของทั้งชุดปั๊มและชุดขับเคลื่อน (**Driver**) ร่วมกัน ไม่ใช่ดูเพียงประสิทธิภาพของตัวปั๊มอย่างเดียว

### 4.1 โครงสร้างกำลังงานและ Wire to Water Efficiency (WWE)
* **Driver Efficiency (`ED`):** `ED = PO/PI` (กำลังงานขาออกจาก Driver หารด้วยกำลังงานขาเข้า Driver; `1 HP = 0.746 kW`)
* **Coupling / Transmission Losses:** อุปกรณ์ส่งกำลังระหว่าง Driver กับปั๊ม เช่น Gear Drive, Belt Drive หรือ Coupling บางชนิดมีการสูญเสียพลังงานที่ต้องนำมาหักลบ (หากต่อตรงจะสูญเสียน้อยมาก)
* **Pump Efficiency (`EP`):** `EP = HHP/PIP` (กำลังงานชลศาสตร์ที่ปั๊มสร้างได้ หารด้วยกำลังงานที่ส่งเข้าเพลาปั๊ม) โดย:
  ```
HHP = (Q × (P2 - P1))/1714 (Q = GPM, P = PSI)
```
* **Overall Efficiency:** `Overall Efficiency = HHP/PI = ED × EP`
  * *ตัวอย่าง:* หากปั๊มมีประสิทธิภาพ 80% และ Driver มีประสิทธิภาพ 70% ประสิทธิภาพรวมของระบบจะอยู่ที่ **`0.80 × 0.70 = 56%`** (บ่อยครั้งที่วิศวกรมักมองข้าม Driver Efficiency)
* **Wire to Water Efficiency (WWE):** เมื่อใช้มอเตอร์ไฟฟ้าเป็น Driver ค่าประสิทธิภาพรวมคือ HHP จากปั๊มหารด้วยกำลังไฟฟ้าที่วัดได้จริงเข้ามอเตอร์ (แปลงหน่วย kW เป็น HP)

### 4.2 ผลกระทบของ Viscosity ต่อ Efficiency
* ค่าประสิทธิภาพที่ผู้ผลิตระบุในแคตตาล็อกอ้างอิงจากการทดสอบด้วยน้ำที่สภาวะ **STP (Standard Temperature and Pressure)**
* **Centrifugal Pump:** ความหนืดที่เพิ่มขึ้นจะลดทั้ง Head, Capacity และ Efficiency อย่างมาก โดยทั่วไปใช้งานกับของเหลวหนืดเป็นประจำได้ถึงประมาณ **3,000 SSU** (หรือประมาณ **600 cSt**) และสามารถใช้แนวทางของ Hydraulic Institute ในการประมาณค่าการเสื่อมสมรรถนะได้
* **Rotary Pump (Gear, Screw, Circumferential Piston):** แม้ประสิทธิภาพรวมจะลดลงเมื่อความหนืดเพิ่มขึ้น แต่เนื่องจากของเหลวที่หนืดขึ้นช่วยลด **Slip** ภายในปั๊ม อัตราการไหลและแรงดันที่ได้จึงได้รับผลกระทบน้อยมาก โดยทั่วไป Rotary Pump มีประสิทธิภาพสูงถึง **70%–80%** ในของเหลวความหนืดต่ำ และปรับใช้กับของเหลวหนืดสูงได้ดี

### 4.3 การประมาณค่า Pump Efficiency จาก Specific Speed (`Ns`)
สำหรับ Centrifugal Pump ขั้นเดียว (หรือ First Stage) เมื่อสูบของเหลวความหนืดต่ำ (เช่น น้ำ) สามารถใช้ค่า **Specific Speed (`Ns`)** ร่วมกับกราฟความสัมพันธ์ของ Worthington เพื่อประเมินประสิทธิภาพและรูปทรงใบพัดเบื้องต้นได้:

```
Ns = (RPM × √(GPM))/H^3/4
```

* **ช่วง `Ns` และรูปทรงใบพัด (Impeller Design):**
  * **Radial-Vane:** `Ns ≈ 500–1,500` (ประสิทธิภาพเพิ่มขึ้นชัดเจนเมื่ออัตราการไหลสูงขึ้น)
  * **Francis-Vane:** `Ns ≈ 1,500–4,000`
  * **Mixed Flow:** `Ns ≈ 4,000–10,000`
  * **Axial Flow:** `Ns ≈ 10,000–15,000`
* **ตัวอย่างการคำนวณ (Total Head = 100 ft):**
  1. อัตราการไหล **200 gpm** ที่ **3,500 rpm** `arrow Ns = 1,565` (ใบพัดแบบ **Radial-Vane**) คาดการณ์ประสิทธิภาพ `≈` **70%**
  2. อัตราการไหล **2,000 gpm** ที่ **1,750 rpm** `arrow Ns ≈ 2,500` (ใบพัดแบบ **Francis-Vane**) คาดการณ์ประสิทธิภาพ `≥` **80%**

---

## ตอนที่ 5: ปั๊มจะทำงานในจุดที่ต้องการหรือไม่? (Will it Operate Where You Want it to?)

หลักการพื้นฐานที่สุดคือ **Centrifugal Pump จะทำงาน ณ จุดตัดระหว่าง Pump Performance Curve กับ System Resistance Curve จริงเท่านั้น** ซึ่งในความเป็นจริง จุดทำงานมักคลาดเคลื่อนจากที่คำนวณไว้เสมอ

### 5.1 สาเหตุที่จุดทำงานจริงต่างจากการคำนวณ
1. **ความดันต้นทางและปลายทางเปลี่ยนไป:** แรงดันในถังต้นทางและถังปลายทางอาจแตกต่างจากค่าออกแบบ
2. **ความเร็วรอบมอเตอร์แปรผันเล็กน้อย:** กราฟทดสอบปั๊มมักอ้างอิงความเร็วรอบคงที่ แต่ความเร็วรอบมอเตอร์จริงจะเปลี่ยนเล็กน้อยตามภาระ Horsepower ที่เพิ่มขึ้น
3. **ความเสียดทานในท่อ (Pipe Friction Losses) เปลี่ยนตามอายุท่อ:** ท่อใหม่กับท่อเก่าที่ใช้งานมาหลายปีมีค่าความต้านทานต่างกันมาก

### 5.2 การวิเคราะห์กราฟระบบ 3 เส้น (Curve A, B และ C)
ในการออกแบบระบบเปิดเพื่อสูบส่งเข้าถังความดัน ผู้เขียนบทความยกตัวอย่างการสร้าง System Head Curves 3 เส้นบนกราฟปั๊ม (Model 6312-3D, 1,750 rpm):
* **Curve A (Worst Case / Design Point):** Static Head สูงสุด + ค่าความต้านทานของ **ท่อเก่า (Aged Pipe ~14–17 ปี)** ตัดกับเส้นใบพัดขนาดใหญ่สุดที่ Design Flow & Head
* **Curve B (New Pipe / Min Static):** Static Head ต่ำสุด + ค่าความต้านทานของ **ท่อใหม่ (New Pipe)**
* **Curve C (Aged Pipe / Min Static):** Static Head ต่ำสุด + ค่าความต้านทานของ **ท่อเก่า (Aged Pipe)**
* **จุดทำงานจริง:** เมื่อเริ่มเดินเครื่องด้วยท่อใหม่ ปั๊มจะวิ่งไปทำงานที่จุดตัดบน **Curve B** (ด้านขวาของกราฟ) และเมื่อท่อเริ่มเก่าขึ้น แรงต้านทานจะเพิ่มขึ้น ทำให้จุดทำงานค่อยๆ เลื่อนไปทางซ้ายอยู่ระหว่าง Curve C และ Curve A (Head สูงขึ้น Flow ลดลง)

### 5.3 ความเสี่ยงเมื่อคำนวณ Head เผื่อมากเกินไป (Overstated Head)
หากระบบจริงมีความต้านทานต่ำกว่าที่คำนวณไว้ ปั๊มจะเลื่อนไปทำงานทางขวาของกราฟ (เช่น วิ่งไปที่ Curve B แทน Curve A) ซึ่งก่อให้เกิดปัญหาใหญ่ 2 ประการแม้ในปั๊มขนาดเล็ก:
1. **ปัญหาด้าน NPSHA:** เมื่อ Flow เพิ่มขึ้น ค่า **NPSHR** ของปั๊มจะพุ่งสูงขึ้นตาม ทำให้ **NPSHA** ที่มีอยู่อาจไม่เพียงพอและเกิด Cavitation
2. **ปัญหา Motor Overload (BHP):** สำหรับปั๊มที่มี Low-to-Medium Specific Speed ค่า **Brake Horsepower (BHP)** จะเพิ่มขึ้นตามอัตราการไหล หาก Flow ไหลออกทางขวามากเกินไป มอเตอร์อาจรับภาระเกินพิกัด (Overload)

### 5.4 แนวทางควบคุมความเสี่ยงในการออกแบบและเลือก Motor
1. ตรวจสอบระดับความสูง (**Elevations**) ของปั๊มและแนวท่อทั้งหมดให้ถูกต้องแม่นยำ
2. คำนวณ System Resistance โดยใช้ **ทั้งค่าท่อใหม่ (New Pipe) และท่อเก่า (Aged Pipe)** ซึ่งต้องสะท้อนอายุการใช้งานจริงที่คาดหวังของระบบ
3. การเลือกปั๊มและขนาดมอเตอร์ (**Motor/Driver Sizing**) ต้องครอบคลุมช่วงการทำงานตลอดอายุการใช้งานจริงของระบบทั้งฝั่งท่อใหม่และท่อเก่า

> **ประเด็นเพิ่มเติมสำหรับการศึกษาต่อ (Operating Range Questions):** ผู้เขียนทิ้งท้ายคำถามสำคัญ 4 ข้อที่ควรวิเคราะห์เพิ่มเติมในการอ่าน Performance Curve ได้แก่:
> 1. เส้น Minimum / Maximum Flow Rate บนกราฟมีความหมายอย่างไร?
> 2. การหาค่า NPSHR ที่เปลี่ยนไปตาม Flow ทำอย่างไร?
> 3. มอเตอร์จะเกิด Overload เมื่อใด?
> 4. ค่าประมาณการของฟังก์ชันต่างๆ จากผู้ผลิต (เช่น NPSHR และ Efficiency) มีความแม่นยำเพียงใด?

## ภาพอธิบาย 12 หน้า

ภาพชุดนี้สรุปเนื้อหาบทความ «เลือก Pump เบื้องต้นจาก 3 Design Parameters ก่อนกำหนด Operating Point » ทีละหน้า — เปิดดูประกอบกับตัวเลขในตารางด้านบนได้เลย

![ภาพอธิบายหน้า 1: เลือก Pump เบื้องต้นจาก 3 Design Parameters ก่อนกำหนด Operating Point ](img/pump-selection-basics/p01.jpg)

![ภาพอธิบายหน้า 2: เลือก Pump เบื้องต้นจาก 3 Design Parameters ก่อนกำหนด Operating Point ](img/pump-selection-basics/p02.jpg)

![ภาพอธิบายหน้า 3: เลือก Pump เบื้องต้นจาก 3 Design Parameters ก่อนกำหนด Operating Point ](img/pump-selection-basics/p03.jpg)

![ภาพอธิบายหน้า 4: เลือก Pump เบื้องต้นจาก 3 Design Parameters ก่อนกำหนด Operating Point ](img/pump-selection-basics/p04.jpg)

![ภาพอธิบายหน้า 5: เลือก Pump เบื้องต้นจาก 3 Design Parameters ก่อนกำหนด Operating Point ](img/pump-selection-basics/p05.jpg)

![ภาพอธิบายหน้า 6: เลือก Pump เบื้องต้นจาก 3 Design Parameters ก่อนกำหนด Operating Point ](img/pump-selection-basics/p06.jpg)

![ภาพอธิบายหน้า 7: เลือก Pump เบื้องต้นจาก 3 Design Parameters ก่อนกำหนด Operating Point ](img/pump-selection-basics/p07.jpg)

![ภาพอธิบายหน้า 8: เลือก Pump เบื้องต้นจาก 3 Design Parameters ก่อนกำหนด Operating Point ](img/pump-selection-basics/p08.jpg)

![ภาพอธิบายหน้า 9: เลือก Pump เบื้องต้นจาก 3 Design Parameters ก่อนกำหนด Operating Point ](img/pump-selection-basics/p09.jpg)

![ภาพอธิบายหน้า 10: เลือก Pump เบื้องต้นจาก 3 Design Parameters ก่อนกำหนด Operating Point ](img/pump-selection-basics/p10.jpg)

![ภาพอธิบายหน้า 11: เลือก Pump เบื้องต้นจาก 3 Design Parameters ก่อนกำหนด Operating Point ](img/pump-selection-basics/p11.jpg)

![ภาพอธิบายหน้า 12: เลือก Pump เบื้องต้นจาก 3 Design Parameters ก่อนกำหนด Operating Point ](img/pump-selection-basics/p12.jpg)

## คำถามที่พบบ่อย

### การเลือก Pump เบื้องต้นต้องเริ่มจาก 3 Design Parameters ด้านใดบ้าง?

เริ่มจาก 3 ด้าน คือ Hydraulic Design, Mechanical Design และ Materials Design โดย Hydraulic Design กำหนด Capacity, Suction & Discharge Pressure, Static Head, NPSHA เหนือ Vapor Pressure และ Differential Pressure. Mechanical Design กำหนดค่า MTBF, อายุแบริ่ง L-10 Bearing Life Hours, ลักษณะการใช้งาน, ความเร็วรอบ, Casing Design Pressure และ Hydrostatic Test Pressure. Materials Design พิจารณาการสึกหรอจาก Abrasive/Erosive Wear และ Corrosion Allowance.

### ควรเลือก Positive Displacement Pump หรือ Centrifugal Pump เมื่อใด?

เลือก Positive Displacement (PD) Pump เมื่อต้องการ Low Flow กับของเหลวใสที่มีความหนืดสูงที่ High Pressure และต้องการอัตราการไหลคงที่แม้แรงดันปลายทางเปลี่ยนแปลง เช่น Injection Pump. เลือก Centrifugal Pump เมื่อต้องการ High Flow กับของเหลวใสที่มีความหนืดต่ำที่แรงดันปานกลาง. สำหรับ Newtonian Liquids บทความแนะนำขีดจำกัดความหนืดสูงสุดสำหรับ Centrifugal Pump ไว้ที่ประมาณ 5,000 SSU.

### NPSHA กับ NPSHR ต่างกันอย่างไร?

NPSHA คือแรงดันที่ระบบมีให้ ณ หน้าแปลนด้านดูดของปั๊ม ซึ่งผู้ออกแบบระบบเป็นผู้คำนวณและจัดเตรียม. NPSHR คือแรงดันต่ำสุดที่ปั๊มต้องใช้ โดยหัวใจสำคัญคือการทำความเข้าใจ NPSH สำหรับ Centrifugal Pump และ Rotary Pump. ใน 3 Design Parameters ด้าน Hydraulic Design ต้องระบุ NPSHA เหนือ Vapor Pressure ด้วย.
