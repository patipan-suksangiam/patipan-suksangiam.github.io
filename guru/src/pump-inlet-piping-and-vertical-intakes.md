---
slug: pump-inlet-piping-and-vertical-intakes
title: วาง Inlet Piping 5 กฎ ลด Air Pocket ในปั๊มหอยโข่ง
description: สรุปจาก 2 บทความใน Pump Handbook Series เจาะกฎ 5 ข้อของ Inlet Piping ตั้งแต่ Eccentric Reducer แบบ Flat Side Up ถึง Reducing Wide Sweep Elbow พร้อมข้อแนะนำ Vertical Pump Intakes หน้า 115 เพื่อลด Air Pocket, Uneven Flow และ Submerged Vortex ก่อนออกแบบท่อดูด
cluster: install
cluster_label: การติดตั้ง & ระบบท่อ
primary_query: ออกแบบ Inlet Piping ด้านดูดปั๊มเพื่อลด Air Pocket ได้อย่างไร
cover: img/pump-inlet-piping-and-vertical-intakes.jpg
tags: Inlet Piping, Eccentric Reducer, Air Pocket, Vertical Pump Intake, Submerged Vortex, NPSH, Suction Piping
order: 78
date_published: 2026-12-19
date_modified: 2026-12-19
author: ปฏิภาณ สุขเสงี่ยม
role: Product Manager — EPS, Siamraj Public Company Limited
---
> **ข้อแนะนำการใช้งานและคำศัพท์เฉพาะ**
> เอกสารฉบับนี้คงคำศัพท์เฉพาะทางวิศวกรรมและชื่ออุปกรณ์เป็นภาษาอังกฤษแบบทับศัพท์ (เช่น *Inlet Piping*, *Eccentric Reducer*, *NPSH*, *Impeller Eye*, *Vertical Turbine Pump*, *Submergence*, *Submerged Vortex*) เพื่อให้สื่อความหมายทางเทคนิคได้ตรงตามมาตรฐานสากลและคู่มือต้นฉบับ

สรุปเนื้อหาจากเอกสารชุด **Pump Handbook Series** ใน 2 บทความหลัก:
1. *Inlet Piping Configuration and Motor Efficiency* — *Pump & System Troubleshooting.pdf* (หน้า 1) ร่วมกับหลักปฏิบัติการวางท่อด้านดูดในชุดคู่มือ
2. *Recommendations For Vertical Pump Intakes* — *CENTRIFUGAL PUMPS HANDBOOK.pdf* (หน้า 115)

---

## ส่วนที่ 1: การจัดวาง Inlet Piping (Inlet Piping Configuration)

### 1.1 หลักการพื้นฐาน: ตำแหน่งถังจ่ายไม่เปลี่ยนกฎของ Inlet Piping
ไม่ว่าปั๊มจะรับของเหลวจาก **Elevated Tank** (ด้านบน), **Sump** (ด้านล่าง) หรือ **Side Suction** (ด้านข้าง) ตำแหน่งทางกายภาพของปั๊มเมื่อเทียบกับแหล่งจ่าย **ไม่ได้ทำให้กฎการออกแบบ Inlet Piping เปลี่ยนไป**

- **เป้าหมายสูงสุดของการวาง Suction Piping:** ต้องส่งของเหลวเข้าสู่ **Impeller Eye** ในลักษณะ **Smooth Parallel Flow of Uniform Velocity** (การไหลที่เรียบ ขนานกัน และมีความเร็วสม่ำเสมอ)

### 1.2 การเลือกใช้ Reducer และ Elbow ด้าน Suction
จากข้อถกเถียงเรื่องการติดตั้ง Reducer เมื่อรับของเหลวจาก Elevated Tank เทียบกับ Sump หรือ Side Suction สามารถสรุปพฤติกรรมการไหลได้ดังนี้:

| รูปแบบการติดตั้ง | ผลกระทบต่อการไหลและปัญหาที่เกิด |
| :--- | :--- |
| **Concentric Reducer** หรือ **Inverted Eccentric Reducer (Flat Side Down)** ในท่อแนวนอน *(Fig. A)* | เกิด **Air Pocket** สะสมบริเวณด้านบนของท่อเหมือนกันทั้งคู่ เสี่ยงต่อการเกิดอาการคล้าย Cavitation และ Flow Obstruction |
| **Elbow** ในท่อแนวนอนหรือแนวดิ่งใกล้ด้านดูด *(Fig. B)* | สร้าง **Uneven Flow Pattern** (ความเร็วไหลด้านนอกโค้งสูงกว่าด้านใน) และอาจเกิด **Air Pocket** |
| **Vertical Line** วิ่งลงผ่าน Elbow เข้าสู่ **Inverted Eccentric Reducer** *(Fig. C)* | **ไม่ได้ช่วยแก้ปัญหา** ยังคงเกิดทั้งการไหลไม่สม่ำเสมอและ **Air Pocket** |
| **Reducing, Wide Sweep Elbow** *(Fig. D)* | **ทางออกกรณีพื้นที่จำกัดมาก (Severe Space Restriction):** หากจำเป็นต้องวาง Elbow และ Reducer ติดกันใกล้ **Pump Suction** ให้รวมสองชิ้นเข้าด้วยกันเป็น Reducing, Wide Sweep Elbow |

> **ข้อกำหนดมาตรฐานสำหรับ Horizontal Suction Piping:** เมื่อท่อด้านดูดวิ่งระดับขึ้นหรือเข้าสู่ปั๊มในแนวนอน **Eccentric Reducer** ต้องติดตั้งแบบ **Flat Side Up (Straight Side Uppermost)** เพื่อป้องกันการเกิดโพรงอากาศสะสม

### 1.3 กฎ 5 ข้อของการออกแบบ Inlet Piping (The Five Rules)
เหตุผลเดียวที่ยอมรับได้ในการลดหย่อนความสมบูรณ์ของ Inlet Piping คือ **Severe Space Restriction** เท่านั้น และการละเมิดกฎข้อใดข้อหนึ่งจะทำให้ **Pump Reliability** ลดลงโดยตรง:

1. **Provide Sufficient NPSH:** จัดเตรียมค่า **NPSHA** ให้เพียงพอเหนือกว่า **NPSHR** ของปั๊มตลอดช่วงการทำงาน
2. **Minimize Friction Loss:** ลดการสูญเสียแรงดันจากความเสียดทานในท่อดูดให้น้อยที่สุด (โดยทั่วไปใช้ท่อดูดขนาดใหญ่กว่า **Suction Nozzle** ของปั๊ม 1–2 ขนาด และคุมความเร็วไหลไม่เกิน 5–10 ft/s)
3. **No Elbows on the Suction Flange:** หลีกเลี่ยงการต่อ Elbow เข้ากับหน้าแปลนด้านดูดโดยตรง
   - ควรมีช่วงท่อตรง (**Straight Run**) ก่อนเข้า Suction Flange **อย่างน้อยที่สุด 5 Pipe Diameters** และแนะนำที่ **7 Pipe Diameters** (หรือ 5–10 เท่าของเส้นผ่านศูนย์กลางท่อ)
   - กรณีมี **Two Elbows in Series** ที่วางต่างระนาบกัน 90° (ที่ความเร็วไหลปกติ 7–8 ft/s) ควรเว้นระยะท่อตรงคั่นระหว่าง Elbow ทั้งสองอย่างน้อย **10 Pipe Diameters** และวาง Reducer ไว้ด้าน **Downstream** ของ Elbow ตัวที่สองเพื่อลด **Swirl**
   - สำหรับ **Double Suction Pump:** Elbow ตัวสุดท้ายก่อนเข้าปั๊มต้องวางในระนาบตั้งฉาก (**Normal / Right Angles**) กับแกน **Pump Shaft** ห้ามวางขนานกับแกนเพลา เพราะจะทำให้ของเหลวเข้า Impeller สองข้างไม่เท่ากัน จนเกิด **Noise**, **Vibration**, การสึกหรอข้างเดียว และ **Thrust Bearing Failure**
4. **Eliminate Vapor from the Suction Line:** กำจัดไอหรือฟองอากาศออกจากท่อดูด ห้ามมีจุดสูงสุด (**High Spots**) ที่กักเก็บอากาศ หลีกเลี่ยงอุปกรณ์สร้างความปั่นป่วน (เช่น **Globe Valve**) และติดตั้ง **Suction Strainer** เฉพาะเมื่อจำเป็นหรือย้ายไปฝั่ง Discharge เพื่อไม่ให้เกิด Pressure Drop สูงเมื่ออุดตัน
5. **Ensure Correct Piping Alignment:** จัดแนวท่อเข้ากับหน้าแปลนปั๊มให้ถูกต้อง เพื่อไม่ให้เกิด **Pipe Strain** ที่ทำให้เพลาเยื้องศูนย์และสร้างภาระเกินต่อ **Pump Casing** และ **Nozzle**

---

## ส่วนที่ 2: ข้อแนะนำสำหรับ Vertical Pump Intakes

การวางตำแหน่งและออกแบบบ่อสูบ (**Sump Layout**) สำหรับ **Vertical Turbine Pump**, **Mixed Flow Pump** และ **Axial Flow Pump** มีผลโดยตรงต่อสมรรถนะและอายุการใช้งานของปั๊ม

### 2.1 เกณฑ์การออกแบบ Sump และระยะจม (Submergence)
เกณฑ์มาตรฐานในคู่มืออ้างอิงจาก **Maximum Bell Entrance Velocity = 6 ft/s** (ต้องปรับสัดส่วนตามขนาด **Pump Bell Diameter, \\(D\\)** ของผู้ผลิตแต่ละราย) และแนวทางของ **U.S. Army Corps of Engineers Design Guide**:

- **ระยะจมที่แนะนำ (Recommended Submergence, \\(S\\)):**
  - **Storm Water & Flood Control Pumps:** แนะนำ \\(S \ge 1.25D\\) โดยต้องติดตั้ง **Vortex Suppressor Beam** ร่วมด้วย
  - **Continuous Service Pumps:** แนะนำให้เพิ่มระยะจมเป็น **\\(S \ge 1.75D\\)**
- **Dimensionless Flow Ratio:** อัตราการไหลไร้มิติผ่านปั๊มแต่ละตัวไม่ควรเกิน **0.40**
- **การแก้ปัญหาเมื่อ Submergence ต่ำกว่าเกณฑ์:** ต้อง **ขยายขนาด Bell Diameter (\\(D\\))** ให้ใหญ่ขึ้น
  - ตัวอย่าง: เพื่อให้สอดคล้องกับระยะจม \\(1.25D\\) ควรขยายขนาด Bell เพื่อลด **Average Entrance Velocity** ลงเหลือประมาณ **3.3 ft/s** ซึ่งมีต้นทุนเพิ่มขึ้นต่ำมากเมื่อเทียบกับความเสถียรและอายุการใช้งานที่ได้
- **สัดส่วนระยะเคลียร์แลนซ์หลักใน Sump Layout:**
  - **Approach Velocity** ในรางเข้าบ่อสูบ: แนะนำให้ต่ำประมาณ **1 ft/sec**
  - **Floor Clearance** (ระยะห่างจากขอบล่างของ Suction Bell ถึงพื้นบ่อ): **\\(0.5D\\)**
  - **Vortex Suppressor Beam:** ขนาดหน้าตัด **\\(0.5D\\)** วางห่างจากแนวกึ่งกลางปั๊ม **\\(1.5D\\)** และอยู่สูงจากขอบล่างของ Bell **\\(1.0D\\)** (ใต้ระดับ **Minimum Water Level** ที่ระยะ \\(S = 1.25D\\))
  - **รูปทรงผนังบ่อสูบ (Pump Bay & Divider Walls):** ใช้ผนังกั้นช่องสูบ (**Divider Walls**) และปรับมุมทางเข้าด้วย **Curved (Wing) Wall** (รัศมี \\(R = 2D\\)) หรือ **45° Wing Wall** (มุม \\(135^\circ\\)) เพื่อจัดระเบียบการไหลเข้าสู่ Pump Bay

### 2.2 การเกิด Vortex และแนวทางแก้ไข (Vortices)
หลักการสำคัญคือ **Vortex ใช้พลังงานน้อยมากในการก่อตัว ดังนั้นจึงใช้พลังงานน้อยมากในการกำจัดเช่นกัน**

- **ลักษณะของ Submerged Vortices:**
  - เกิดจากมวลน้ำที่หมุนวน (**Swirling Masses of Water**) อยู่ข้างๆ หรือใต้ตัวปั๊ม โดยปลายน้ำวนจะแตะกับ **Floor** และ/หรือ **Wall** ของ Intake
  - มักเกิดขึ้นแบบ **ไม่ต่อเนื่อง (Not Continuous)**
  - **ข้อควรระวังในการวินิจฉัย:** **Submerged Vortex** จะสร้างเสียงดังคล้ายกับการเกิด **Cavitation** จากปัญหา **NPSH** ไม่พอ แต่จุดสังเกตที่ต่างกันคือ **เสียงของ Vortex จะดังมาๆ หายๆ (Comes and Goes)** ตามจังหวะที่น้ำวนก่อตัวและสลายตัว
- **4 มาตรการลดการเกิด Submerged Vortex:**
  1. ติดตั้ง **Cone** ไว้ใต้ **Suction Bell** (*Place a cone under the bell*)
  2. ติดตั้งแผ่นกั้นแยกกระแสน้ำ (**Splitters**) (*Employ splitters*)
  3. ก่อเติม/ลบมุมฉากอับภายในบ่อดูด (*Fill-in intake corners*)
  4. ใช้ตะแกรงกระจายการไหล (**Diffuser Screens**) (*Use diffuser screens*)

### 2.3 ผลกระทบจาก High Velocity และความเร็วรอบปั๊ม
- ความเร็วไหลเข้าที่สูงเกินไปทั้งใน **Intake** และที่ **Suction Bell** เป็นสาเหตุโดยตรงที่ทำให้ **อายุการใช้งานของปั๊มลดลง**
- สำหรับค่า **Head** และ **Capacity** เดียวกัน ปั๊มในยุคใหม่มักถูกออกแบบให้ทำงานที่ความเร็วรอบสูงเป็นประมาณ **2 เท่า** เมื่อเทียบกับปั๊มก่อนทศวรรษ 1960 ส่งผลให้ความถี่ในการซ่อมบำรุงเพิ่มขึ้นอย่างมาก
- **ข้อแนะนำเชิงเศรษฐศาสตร์:** สำหรับ **Continuous Service Pumps** การเลือกปั๊มที่มีความเร็วรอบต่ำลงแม้จะมีราคาจัดซื้อเริ่มต้นสูงกว่า แต่ค่าซ่อมบำรุงที่ลดลงในระยะยาวจะคุ้มค่าเกินส่วนต่างราคาปั๊มอย่างชัดเจน

### 2.4 กรณีพิเศษ: Vertical Turbine Pump ที่รับน้ำจากท่อด้านข้าง
หากติดตั้ง **Vertical Turbine Pump** โดยต่อท่อดูดแนวนอนเข้าด้านข้างของห้องดูด น้ำที่เลี้ยว 90° ขึ้นสู่ First Stage Impeller จะมี **Streamlines** เบียดตัวไปที่รัศมีด้านนอก ทำให้เกิด **Uneven Loading** ที่ใบพัดขั้นแรก เกิด **Vibration** และสึกหรอก่อนเวลาอันควร:
- **แนวทางแก้ไขตอนออกแบบ:** ยก **Pump Suction** ขึ้นอีก **2 Bowl Diameters** เพื่อให้การไหลตั้งตรงก่อนเข้าใบพัด และขยายขนาดท่อดูดเพื่อลด **Approach Velocity** ลงเหลือประมาณ **1 ft/s**
- **แนวทางแก้ไขหลังติดตั้งไปแล้ว:** ติดตั้ง **Parallel Turning Vanes** ภายในห้องดูดเพื่อช่วยบังคับทิศทางและกระจายการไหลเข้าสู่ First Stage Impeller ให้สม่ำเสมอ

## คำถามที่พบบ่อย

### กฎ 5 ข้อของ Inlet Piping มีเป้าหมายและข้อกำหนดสำคัญอย่างไร

เป้าหมายคือส่งของเหลวเข้าสู่ Impeller Eye แบบ Smooth Parallel Flow of Uniform Velocity และกฎ 5 ข้อ ได้แก่ จัดให้มี NPSHA เพียงพอกว่า NPSHR, ลด Friction Loss โดยใช้ท่อดูดใหญ่กว่า Suction Nozzle 1–2 ขนาดและคุมความเร็วไม่เกิน 5–10 ft/s, ไม่ต่อ Elbow เข้ากับ Suction Flange โดยตรง และควรมี Straight Run อย่างน้อย 5 Pipe Diameters (แนะนำ 7 Pipe Diameters), กำจัดไอหรือฟองอากาศและ High Spots ในท่อดูด, และจัดแนวท่อให้ถูกต้องเพื่อป้องกัน Pipe Strain การละเมิดกฎข้อใดข้อหนึ่งจะทำให้ Pump Reliability ลดลงโดยตรง

### ควรติดตั้ง Eccentric Reducer ในท่อดูดแนวนอนอย่างไร และเพราะเหตุใด

สำหรับ Horizontal Suction Piping ต้องติดตั้ง Eccentric Reducer แบบ Flat Side Up (Straight Side Uppermost) เพื่อป้องกันการเกิดโพรงอากาศสะสม Concentric Reducer หรือ Inverted Eccentric Reducer (Flat Side Down) ในท่อแนวนอนจะเกิด Air Pocket บริเวณด้านบนของท่อเหมือนกันทั้งคู่ เสี่ยงต่ออาการคล้าย Cavitation และ Flow Obstruction หากมี Two Elbows in Series ที่ต่างระนาบกัน 90° ควรเว้น Straight Run ระหว่าง Elbow อย่างน้อย 10 Pipe Diameters และวาง Reducer ไว้ Downstream ของ Elbow ตัวที่สองเพื่อลด Swirl

### ข้อแนะนำเรื่อง Submergence และ Sump Layout สำหรับ Vertical Pump Intakes มีตัวเลขสำคัญอะไรบ้าง

คู่มือกำหนด Maximum Bell Entrance Velocity = 6 ft/s และแนะนำ Submergence S ≥ 1.25D สำหรับ Storm Water & Flood Control Pumps โดยต้องมี Vortex Suppressor Beam ร่วมด้วย ส่วน Continuous Service Pumps แนะนำ S ≥ 1.75D และ Dimensionless Flow Ratio ไม่ควรเกิน 0.40 หาก Submergence ต่ำกว่าเกณฑ์ให้ขยาย Bell Diameter D โดยตัวอย่างเพื่อให้สอดคล้องกับ 1.25D ควรลด Average Entrance Velocity ลงเหลือประมาณ 3.3 ft/s; สัดส่วนอื่น เช่น Approach Velocity ประมาณ 1 ft/sec, Floor Clearance 0.5D และ Vortex Suppressor Beam ขนาด 0.5D วางห่างจากแนวกึ่งกลางปั๊ม 1.5D และสูงจากขอบล่าง Bell 1.0D
