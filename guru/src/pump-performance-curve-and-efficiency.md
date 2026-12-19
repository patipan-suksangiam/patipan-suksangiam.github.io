---
slug: pump-performance-curve-and-efficiency
title: อ่าน Performance Curve vs System Curve: 4 ปัจจัยขยับกราฟและจุดทำงานปั๊ม
description: อธิบายวิธีอ่าน Performance Curve คู่กับ System Curve ตั้งแต่ Static Head, Friction Head และ Velocity Head Losses ไปจนถึง Operating Point ที่ 1,800 rpm พร้อม 4 ปัจจัยที่ทำให้ Pump Curve เปลี่ยน และ 2 ปัจจัยหลักที่ขยับ System Curve เพื่อช่วยหาสาเหตุ Efficiency ตกและเลือกจุดทำงานให้ใกล้ BEP
cluster: sizing
cluster_label: เลือกปั๊ม & Hydraulics
primary_query: จุดทำงานของปั๊มเปลี่ยนเมื่อ System Curve ขยับอย่างไร
cover: img/pump-performance-curve-and-efficiency.jpg
tags: performance curve, system curve, BEP, efficiency, static head, friction loss, operating point
order: 80
date_published: 2026-12-19
date_modified: 2026-12-19
author: ปฏิภาณ สุขเสงี่ยม
role: Product Manager — EPS, Siamraj Public Company Limited
---
> **ข้อแนะนำการใช้งานคำศัพท์เฉพาะ:** เอกสารนี้คงคำศัพท์เฉพาะทางวิศวกรรมและชื่ออุปกรณ์เป็นภาษาอังกฤษแบบทับศัพท์ (เช่น *Performance Curve*, *System Curve*, *Best Efficiency Point (BEP)*, *Static Head*, *Friction Loss*, *Specific Speed*, *Impeller*, *VFD*) เพื่อความถูกต้องในการสื่อสารและใช้อ้างอิงร่วมกับคู่มือต้นฉบับ

สรุปเนื้อหาจากชุดบทความ **Performance Curve vs. System Curve** (*Pump & System Troubleshooting.pdf*, หน้า 64–66), **Centrifugal Pump Efficiency** (*CENTRIFUGAL PUMPS HANDBOOK.pdf*, หน้า 30–31), และ **Tips on Pump Efficiency** (*CENTRIFUGAL PUMPS HANDBOOK.pdf*, หน้า 39–41)

---

## 1. Performance Curve vs. System Curve

### 1.1 องค์ประกอบของกราฟทั้งสองเส้น
* **Pump Head-Capacity (H-Q) Curve:** กราฟจากผู้ผลิตที่แสดงพลังงาน (**Head** ในหน่วยฟุต) ที่ปั๊มสามารถส่งจ่ายได้ ณ **Flow Rate** และ **Shaft Speed** ต่าง ๆ มักแสดงร่วมกับกราฟ **Efficiency**, **Brake Horsepower (BHP)** และ **NPSHR**
* **System Head Curve:** กราฟแสดงพลังงานที่ระบบต้องการเพื่อเอาชนะแรงต้านทานทั้งหมดในระบบท่อ ณ อัตราไหลต่าง ๆ ประกอบด้วย 3 ส่วนหลัก ได้แก่
  1. **Static Pressure / Static Head (\(h_s\)):** ความแตกต่างของระดับความสูง (Elevation) หรือแรงดันสถิตที่ปั๊มต้องเอาชนะก่อนที่ของไหลจะเริ่มเคลื่อนที่ (ค่าคงที่ต่ออัตราไหลในระบบที่มีระดับน้ำคงที่ หากไม่มีความต่างระดับ \(h_s = 0\))
  2. **Friction Head:** การสูญเสียจากความเสียดทานในท่อ วาล์ว และข้อต่อต่าง ๆ ซึ่งแปรผันตามกำลังสองของอัตราไหล (\(Q^2\))
  3. **Velocity Head Losses:** การสูญเสียเมื่อหน้าตัดการไหลเปลี่ยนแปลงอย่างฉับพลัน (โดยทั่วไปมีค่าน้อยมากและมักถูกละไว้ในการคำนวณเบื้องต้น)

### 1.2 Operating Point และการเปลี่ยนแปลงของกราฟ
* **Operating Point:** จุดตัดระหว่าง **Pump H-Q Curve** กับ **System Head Curve** คือจุดทำงานจริงของปั๊ม (เช่น จุด \(A_1\) ที่ 1,800 rpm) ทั้งนี้ ปั๊มจะสูบส่งได้ก็ต่อเมื่อสร้าง **Head** ได้สูงกว่า **Static Head (\(h_s\))** ของระบบ
* **สาเหตุที่ทำให้ Pump Curve เปลี่ยนแปลง:** เกิดขึ้นได้จาก 4 ปัจจัยเท่านั้น ได้แก่
  1. การสึกหรอของ **Impeller** (*Wear of the impeller*)
  2. การเปลี่ยนแปลงความเร็วรอบ (*Change in rotational speed*)
  3. การเปลี่ยนขนาดเส้นผ่านศูนย์กลาง **Impeller** (*Change in impeller diameter*)
  4. การเปลี่ยนแปลงความหนืดของของเหลว (*Change in liquid viscosity*)
* **สาเหตุที่ทำให้ System Curve เปลี่ยนแปลง:** หากสภาพการทำงานเปลี่ยนอย่างฉับพลัน มักเกิดจาก **System Curve** ขยับตัว ซึ่งเกิดจาก 2 ปัจจัยหลักคือ
  * **Static Head เปลี่ยน:** เช่น ระดับน้ำในถัง **Suction Tank** ลดลงเรื่อย ๆ ขณะสูบถ่าย (*Variable Static Head*) ทำให้ **System Curve** ทั้งเส้นขยับตัวสูงขึ้น ส่งผลให้อัตราไหลลดลง
  * **Friction Head เปลี่ยน:** เช่น การปรับเปิด-ปิดวาล์ว หรือการอุดตันของตะแกรงกรอง (**Strainer**) ทำให้ความชันของ **System Curve** เปลี่ยนไป

### 1.3 Best Efficiency Point (BEP) และ Affinity Laws
* **Best Efficiency Point (BEP):** จุดที่อัตราส่วนระหว่าง **Hydraulic Power** ต่อ **Input Power** มีค่าสูงสุด ควรเลือกปั๊มให้ **BEP** อยู่ใกล้เคียงกับ **System Head Curve** มากที่สุด
  * การเดินปั๊มขนาดใหญ่กำลังสูงห่างจาก **BEP** มากเกินไป จะทำให้เกิดความเสียหายต่อปั๊ม การสึกหรอรุนแรง และระดับ **Vibration** สูง (ความเสี่ยงจะลดลงเมื่อลดความเร็วรอบ)
* **Affinity Laws (การคำนวณเมื่อเปลี่ยนความเร็วรอบ \(N\)):**
  ```
Q1/Q2 = N1/N2, H1/H2 = (N1/N2)^2, HP1/HP2 = (N1/N2)^3
```
* **การคำนวณจุดใหม่บน System Curve (กรณี Static Head คงที่):** เมื่อทราบจุดทำงานหนึ่ง \((q_1, h_1)\) และ \(h_s\) คงที่ สามารถหา Head ของระบบ ณ อัตราไหล \(q_2\) ได้จาก:
  ```
h2 = (q2/q1)^2 × (h1 - hs) + hs
```

### 1.4 ข้อควรระวังเมื่อปรับเปลี่ยนความเร็วรอบ (Variable Speed)
1. **Natural Frequency:** ความเร็วรอบบางช่วงอาจไปตรงกับความถี่ธรรมชาติจนเกิด **Vibration** สูง (พบบ่อยใน **Vertical Pump Units**)
2. **Mechanical & Driver Capacity:** หากเพิ่มความเร็วรอบ ต้องตรวจสอบว่าโครงสร้างปั๊มรับภาระได้ และมอเตอร์มีกำลัง (**Horsepower**) เพียงพอ เนื่องจากกำลังงานเพิ่มขึ้นตามกำลังสามของอัตราส่วนความเร็วรอบ
3. **NPSH Margin:** ค่า **NPSHR** ของปั๊มจะเพิ่มขึ้นตามกำลังสองของความเร็วรอบเช่นเดียวกับ **Head** จึงต้องตรวจสอบว่า **NPSHA** ของระบบยังเพียงพอ

---

## 2. Centrifugal Pump Efficiency

### 2.1 สมการกำลังงานและ Specific Speed (\(N_s\))
ในระบบหน่วยสหรัฐฯ กำลังงานที่ปั๊มใช้คำนวณได้จาก:
```
HP = (H × Q × S.G.)/(3960 × η)
```
โดยที่ \(H\) = Total Dynamic Head (feet), \(Q\) = Flow Rate (gpm), \(S.G.\) = Specific Gravity และ \(\eta\) = Pump Efficiency (ทศนิยม)

* **Specific Speed (\(N_s\)):** เป็นตัวแปรที่เชื่อมโยงสมรรถนะของปั๊มเข้ากับรูปทรงของ **Impeller** (ตั้งแต่ **Radial Flow** ที่ \(N_s\) ต่ำ ไปจนถึง **Axial Flow** ที่ \(N_s\) สูง)
  ```
Ns = (N × Q^0.5)/H^0.75
```
* โดยทั่วไป ปั๊มที่มีขนาดใหญ่ขึ้นและมีจุดทำงานใกล้ **BEP** จะให้ **Hydraulic Efficiency** สูงกว่า และใช้พลังงานน้อยที่สุด

### 2.2 การสูญเสียประสิทธิภาพ 3 ด้านหลัก (Efficiency Losses)
1. **Hydraulic Losses:**
   * เกิดจาก **Boundary Layer Effects**, ความปั่นป่วนของ **Velocity Profile**, และ **Flow Separation** (เกิดขึ้นเมื่อเดินปั๊มห่างจาก **BEP** ทำให้มุมปะทะของของไหลไม่สอดคล้องกับมุมใบพัด)
   * **การลดการสูญเสีย:** ทำให้ช่องทางไหลเรียบ สม่ำเสมอ และสะอาด เช่น การเจียรแต่งผิว (**Mechanical Grinding & Polishing**) หรือใช้เทคนิคการหล่อสมัยใหม่ (*Shell Molds*, *Ceramic Cores*)
2. **Mechanical Losses:**
   * เกิดจาก **Viscous Disc Friction** (แรงต้านระหว่างของไหลที่หมุนไปกับ **Impeller** กับผนังห้องปั๊ม ซึ่งจะเพิ่มขึ้นหากระยะห่างด้านข้างมากเกินไป หรือผิวผนังหยาบ), ความสูญเสียที่ **Bearing**, **Mechanical Seal / Packing**, และอุปกรณ์หมุนเวียนภายใน (**Auxiliary Impellers / Pumping Rings**)
   * ในปั๊มแบบ **Open Impeller / Partial Emission** หากความหยาบผิวของ **Backing Plate** เพิ่มจาก 62 micro-inch RMS เป็น 250 micro-inch RMS อาจทำให้ **Hydraulic Efficiency** ตกลงได้ถึง 10 จุด
3. **Internal Leakage:**
   * การไหลย้อนกลับจากด้าน **Discharge** มายัง **Suction** ผ่านระยะ **Clearances** ระหว่างชิ้นส่วนหมุนกับชิ้นส่วนอยู่กับที่ (เช่น **Wear Rings**) รวมถึงการดึงน้ำออกเพื่อ **Thrust Balancing**, หล่อลื่น **Bearing**, หรือหล่อเย็น **Seal**
   * การลด **Clearances** ช่วยลดการรั่วไหลได้ แต่ต้องเลือกวัสดุคู่สัมผัสให้เหมาะสมเพื่อไม่ให้เกิดปัญหาการติดขัดหรือสึกหรอ

### 2.3 Overall Efficiency และ Wire-to-Water Efficiency (WWE)
* **Overall Efficiency** คือผลคูณของ **Pump Efficiency (\(E_P\))** และ **Driver Efficiency (\(E_D\))**
* สำหรับปั๊มที่ขับด้วยมอเตอร์ไฟฟ้า จะเรียกว่า **Wire-to-Water Efficiency (WWE)** ซึ่งคำนวณจาก **Hydraulic Horsepower (HHP)** หารด้วยกำลังไฟฟ้าที่วัดได้เข้ามอเตอร์ (kW แปลงเป็น HP)
* **Premium Efficiency Motors** มีประสิทธิภาพขั้นต่ำสูงขึ้นตามขนาดแรงม้า (ตั้งแต่ ~87–88% ที่ 5 HP จนถึง 94.5–95.4% ที่ 100–200+ HP) ทั้งนี้ มอเตอร์ประสิทธิภาพสูงมี **Slip** ต่ำลง ทำให้รอบหมุนจริงสูงขึ้นเล็กน้อย (เช่น 1,780 rpm แทน 1,725 rpm) ซึ่งส่งผลให้ปั๊มกินกำลังเพิ่มขึ้นตามกฎกำลังสามของความเร็วรอบ

---

## 3. Tips on Pump Efficiency: แนวทางปรับลดอัตราไหลและประหยัดพลังงาน

เมื่อระบบความต้องการน้ำลดลงกว่าค่าออกแบบเดิม มี **3 แนวทางหลัก** สำหรับปรับลดกำลังการผลิตของปั๊ม:

### 3.1 การเปรียบเทียบ 3 วิธีในการลด Capacity

| วิธีปรับลดอัตราไหล | หลักการทำงาน | ข้อดี / ประสิทธิภาพ | ข้อควรระวัง |
| :--- | :--- | :--- | :--- |
| **1. Adjustable-Speed Drives (VFD / ASD)** | ลดความเร็วรอบของมอเตอร์ไฟฟ้า (AC/DC Solid-State Drives) | ประหยัดพลังงานสูงสุด (ลดได้ **50%–80%** ที่ 60% flow/head เทียบกับการหรี่วาล์ว) ลดความร้อนสะสมในของไหล และอาจตัด **Throttling / Bypass Valve** ออกได้ | ต้นทุนเริ่มต้นสูง ควรประเมินความคุ้มค่าทางเศรษฐศาสตร์สำหรับปั๊มเก่า และระวังเรื่อง **Natural Frequency** |
| **2. Impeller Trimming** | กลึงลดขนาดเส้นผ่านศูนย์กลาง **Impeller** ลงถาวร | ประหยัดพลังงานมากกว่าการหรี่วาล์ว เหมาะกับระบบที่อัตราไหลลดลงแบบถาวร | สำหรับปั๊มพลังงานสูง (>200 HP, >650 ft/stage) ควรกลึงเฉพาะใบพัดแบบเฉียง (**Oblique Cut**) เพื่อรักษาความแข็งแรงของ **Shroud** และคงระยะ **Gap "A"** (~0.050") กับ **Gap "B"** (6%–10%) เพื่อลดแรงสั่นสะเทือน **Vane-Passing Frequency** ได้ 80–85% |
| **3. Discharge Throttling** | หรี่วาล์วด้านจ่ายเพื่อเพิ่ม **Friction Loss** เทียมให้ **System Curve** สูงขึ้น | ทำได้ทันทีโดยไม่ต้องดัดแปลงปั๊มหรือติดตั้ง **VFD** | สิ้นเปลืองพลังงาน (ส่วนต่าง Head ระหว่างจุดหลังวาล์วกับก่อนวาล์วสูญเสียเป็นความร้อนและเสียง) เปรียบเสมือนเปิดฮีตเตอร์เต็มที่แล้วเปิดหน้าต่างระบายความร้อน |

> **คำเตือนสำคัญ:** **ห้ามหรี่วาล์วด้าน Suction เด็ดขาด** (*Throttling the Pump Suction* หรือการเดินเครื่อง *Operating in the "Break"*) เพราะจะทำให้เกิด **Cavitation**, ประสิทธิภาพตกต่ำอย่างรุนแรง และทำลายชิ้นส่วนภายในปั๊ม

### 3.2 แนวทางปฏิบัติเพิ่มเติมเพื่อรักษาประสิทธิภาพ
* **ตรวจสอบ Operating Point บน Curve:** ใช้เกจวัดแรงดัน **Suction / Discharge** เพื่อหาค่า **Differential Head** เทียบกับกราฟ (หาก **Low Flow / High Head** แสดงว่าเดินเครื่องถอยหลังมากเกินไป เสี่ยงต่อ **Bearing** และ **Seal**; หาก **High Flow / Low Head** แสดงว่าเดินเครื่อง **Runout** เสี่ยงต่อ **Cavitation**)
* **ประมาณค่า Flow จากกระแสไฟฟ้ามอเตอร์:** ในจุดที่ไม่มี **Flow Meter** สามารถวัด **Motor Amperage Draw** เพื่อคำนวณย้อนกลับหาค่า **Horsepower** และนำไปเทียบจุดตัดบน **Performance Curve** (ภายใต้เงื่อนไขว่า **Specific Gravity** ใกล้เคียงกับกราฟ)
* **ฟื้นฟูผิวสัมผัสภายใน (Surface Reconditioning):** การกลึงปาดผิวบาง ๆ (*Skin Cuts* 0.005–0.010 นิ้ว) บน **Backing Plate** และผนังห้องปั๊มเพื่อคืนค่าความเรียบระดับ ~62 micro-inch RMS ช่วยกู้คืน **Hydraulic Efficiency** ที่สูญเสียไปจากการกัดกร่อนหรือความหยาบของผิวได้

## ภาพอธิบาย 12 หน้า

ภาพชุดนี้สรุปเนื้อหาบทความ «อ่าน Performance Curve vs System Curve» ทีละหน้า — เปิดดูประกอบกับตัวเลขในตารางด้านบนได้เลย

![ภาพอธิบายหน้า 1: อ่าน Performance Curve vs System Curve](img/pump-performance-curve-and-efficiency/p01.jpg)

![ภาพอธิบายหน้า 2: อ่าน Performance Curve vs System Curve](img/pump-performance-curve-and-efficiency/p02.jpg)

![ภาพอธิบายหน้า 3: อ่าน Performance Curve vs System Curve](img/pump-performance-curve-and-efficiency/p03.jpg)

![ภาพอธิบายหน้า 4: อ่าน Performance Curve vs System Curve](img/pump-performance-curve-and-efficiency/p04.jpg)

![ภาพอธิบายหน้า 5: อ่าน Performance Curve vs System Curve](img/pump-performance-curve-and-efficiency/p05.jpg)

![ภาพอธิบายหน้า 6: อ่าน Performance Curve vs System Curve](img/pump-performance-curve-and-efficiency/p06.jpg)

![ภาพอธิบายหน้า 7: อ่าน Performance Curve vs System Curve](img/pump-performance-curve-and-efficiency/p07.jpg)

![ภาพอธิบายหน้า 8: อ่าน Performance Curve vs System Curve](img/pump-performance-curve-and-efficiency/p08.jpg)

![ภาพอธิบายหน้า 9: อ่าน Performance Curve vs System Curve](img/pump-performance-curve-and-efficiency/p09.jpg)

![ภาพอธิบายหน้า 10: อ่าน Performance Curve vs System Curve](img/pump-performance-curve-and-efficiency/p10.jpg)

![ภาพอธิบายหน้า 11: อ่าน Performance Curve vs System Curve](img/pump-performance-curve-and-efficiency/p11.jpg)

![ภาพอธิบายหน้า 12: อ่าน Performance Curve vs System Curve](img/pump-performance-curve-and-efficiency/p12.jpg)

## คำถามที่พบบ่อย

### จุดทำงานของปั๊มคืออะไร และเกิดจากอะไร

จุดทำงานคือจุดตัดระหว่าง Pump H-Q Curve กับ System Head Curve เช่น จุด A1 ที่ 1,800 rpm และปั๊มจะสูบส่งได้ก็ต่อเมื่อสร้าง Head ได้สูงกว่า Static Head (hs) ของระบบ. System Curve เปลี่ยนแปลงหลักจาก 2 ปัจจัย ได้แก่ Static Head เปลี่ยน หรือ Friction Head เปลี่ยน. หาก Static Head เปลี่ยน เช่น ระดับน้ำใน Suction Tank ลดลงขณะสูบถ่าย จะทำให้ System Curve ขยับสูงขึ้นและอัตราไหลลดลง.

### ทำไม Performance Curve ของปั๊มจึงเปลี่ยนแปลงได้

เอกสารระบุว่า Pump Curve เปลี่ยนได้จาก 4 ปัจจัยเท่านั้น ได้แก่ การสึกหรอของ Impeller การเปลี่ยนความเร็วรอบ การเปลี่ยนเส้นผ่านศูนย์กลาง Impeller และการเปลี่ยนความหนืดของของเหลว. เมื่อเปลี่ยนความเร็วรอบ N ต้องใช้ Affinity Laws โดย Q1/Q2 = N1/N2, H1/H2 = (N1/N2)^2 และ HP1/HP2 = (N1/N2)^3. ต้องตรวจสอบ Natural Frequency, Mechanical & Driver Capacity และ NPSH Margin ด้วย.

### BEP สำคัญอย่างไร และการเดินปั๊มห่างจาก BEP มีผลอย่างไร

BEP คือจุดที่อัตราส่วน Hydraulic Power ต่อ Input Power สูงสุด และควรเลือกปั๊มให้ BEP อยู่ใกล้เคียงกับ System Head Curve มากที่สุด. การเดินปั๊มขนาดใหญ่กำลังสูงห่างจาก BEP มากเกินไปจะทำให้เกิดความเสียหายต่อปั๊ม การสึกหรอรุนแรง และระดับ Vibration สูง โดยความเสี่ยงจะลดลงเมื่อลดความเร็วรอบ. ในปั๊มแบบ Open Impeller/Partial Emission หากความหยาบผิวของ Backing Plate เพิ่มจาก 62 micro-inch RMS เป็น 250 micro-inch RMS อาจทำให้ Hydraulic Efficiency ตกลงได้ถึง 10 จุด.
