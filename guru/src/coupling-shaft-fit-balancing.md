---
slug: coupling-shaft-fit-balancing
title: Coupling, Shaft Fit และ Dynamic Balancing: จุดที่ทำให้ปั๊มสั่นและพังซ้ำ
description: ปั๊มกลุ่ม Bad actors เพียง 7% กินงบซ่อมถึง 60% และค่าซ่อมต่อครั้งสูงถึง $5,600–$10,287 บทความนี้รวมตารางเลือก Coupling, พิกัด Shaft Fit ISO k5/j6 คู่ C3 Clearance, เกณฑ์ Laser Alignment 0.04 mils และ Pipe Strain ไม่เกิน 0.002 นิ้ว พร้อมภาพอธิบาย 12 หน้า
cluster: install
cluster_label: การติดตั้ง & ระบบท่อ
primary_query: เลือก Coupling และตั้ง Shaft Fit อย่างไรให้ปั๊มไม่สั่น
cover: img/coupling-shaft-fit-balancing.jpg
tags: Coupling, Shaft Fit, Dynamic Balancing, Runout, Vibration
order: 59
date_published: 2026-12-15
date_modified: 2026-12-15
author: ปฏิภาณ สุขเสงี่ยม
role: Product Manager — EPS, Siamraj Public Company Limited
---
Coupling (ข้อต่อเพลา) ทำหน้าที่ยิ่งกว่าการส่ง Torque — มันกำหนดว่า Misalignment, Unbalance และแรงแกนจะไปลงที่ Bearing กับ Mechanical Seal มากแค่ไหน บทความนี้สรุปการเลือก Disc Pack หรือ Diaphragm แทน Gear, การคุม Shaft Fit ตาม ISO k5/j6 คู่กับ C3 Clearance, และการตั้ง Laser Alignment ที่ 0.04 mils พร้อมค่า Pipe Strain ไม่เกิน 0.002 นิ้ว

## ตารางตัดสินใจ: Coupling, Shaft Fit และ Alignment

ตารางแรกเทียบ Rigid กับ Flexible ตามเกณฑ์ที่หน้างานใช้ตัดสินจริง ตารางที่สองแยกข้อเสียของ Flexible แต่ละชนิด และตารางที่สามจับคู่ชนิดปั๊มกับสิ่งที่ต้องกำหนดในแบบ

| เกณฑ์ | Rigid Coupling | Flexible Coupling |
|---|---|---|
| ชดเชย Misalignment (การเยื้องศูนย์) | ไม่ได้เลย ต้องตั้งศูนย์ให้ตรง 100% ถ้าเยื้องจะเกิด Bending Stress มหาศาล | ชดเชยได้ทั้ง Angular (แนวมุม) · Parallel (แนวขนาน) · Axial (แนวแกน) |
| แรงแนวแกน | ส่งแรงแกนและ Bending Load ทั้งหมดเข้าเพลาและ Bearing โดยตรง ทำให้ Thrust Bearing รับภาระหนัก | ยอมให้เคลื่อนตัวแนวแกนหรือดูดซับแรงดัน ไม่ส่งต่อไปถึง Thrust Bearing |
| Lubrication | ไม่ต้องใช้จารบี | ขึ้นกับชนิด: Mechanically flexible ต้องอัดจารบี · Material-flexible ไม่ต้อง |
| งานบำรุงรักษา | ตัว Coupling ดูแลน้อย แต่ Bearing และ Mechanical Seal พังบ่อยถ้าตั้งศูนย์ไม่ได้ตามมาตรฐาน | ชนิด Non-lubricated บำรุงรักษาต่ำที่สุด · ชนิด Lubricated ต้องหยอดจารบีตามรอบ |
| งานที่เหมาะ | ปั๊มแนวตั้งเฉพาะทาง เช่น Vertical Turbine Pump หรือ Vertical Hollow-Shaft Motor ที่ใช้ Self-releasing Coupling | ปั๊มกระบวนการแนวนอนทั้ง ANSI และ API 610 |

| ชนิด Flexible Coupling | กลุ่ม | ต้องหล่อลื่น | จุดเสี่ยงที่ทำให้อายุปั๊มสั้น |
|---|---|---|---|
| Gear Coupling | Mechanically flexible (ฟันสไลด์ผ่าน Clearance) | ต้องอัดจารบีสม่ำเสมอ | Gear Tooth Frictional Lockup ส่งแรงแกนลง Thrust Bearing · จารบีแยกชั้นจากแรงเหวี่ยง |
| Elastomeric | Material-flexible (ยางใน Compression หรือ Shear) | ไม่ต้อง | Rubber Aging ตามอุณหภูมิและสารเคมี · รับ Torque และรอบสูงไม่ไหว · Permanent Deformation |
| Disc Pack | Material-flexible (แผ่นโลหะซ้อนบาง) | ไม่ต้องตลอดอายุ | ไม่มีชิ้นส่วนสึกภายใน · ส่งแรงแกนต่ำ · รอยร้าวเห็นได้จาก Vibration Monitoring |
| Diaphragm | Material-flexible (ไดอะแฟรมโลหะ) | ไม่ต้องตลอดอายุ | เลือกใช้กับปั๊ม High-Speed / High-Duty ที่มากกว่า 4,000 RPM |

| ชนิดปั๊ม | สภาวะใช้งาน | Coupling ที่แนะนำ | Shaft Fit และ Clearance | Alignment และ Balancing |
|---|---|---|---|---|
| Horizontal End-Suction (ANSI / API 610) | อุณหภูมิและความดันปานกลางถึงสูง เดินเครื่องต่อเนื่อง 24/7 | Disc Pack Coupling (Non-lubricated) | เพลา ISO k5 / j6 · ตลับลูกปืน C3 | Laser-optic 0.04 mils · Pipe Strain ≤ 0.002 นิ้ว TIR |
| High-Speed / High-Duty (> 4,000 RPM) | รอบสูงมาก แรงบิดสูง ต้องการความน่าเชื่อถือสูงสุด | Diaphragm หรือ Metallic Disc Pack | เพลา ISO k5 · ตลับลูกปืน C3 · Hub ฟิตแน่นตามแบบ | Laser-optic ชดเชย Thermal Growth · TIR ตาม f(L, P, RPM) |
| Vertical Turbine / Hollow-Shaft Motor | ปั๊มแนวตั้ง บ่อน้ำ ถังเก็บสารเคมีใต้ดิน | Rigid / Self-releasing Coupling สำหรับ Hollow-shaft | เพลา ISO j6 สำหรับ Thrust Bearing ชุดบน | ตั้งศูนย์แนวตั้ง รักษาความขนานของหน้าแปลนมอเตอร์กับปั๊ม |
| Heavy-Duty Double Suction / Axially Split | อัตราการไหลสูง มีแรงรัศมีและแรงแกนผสม | Disc Pack ขนาดใหญ่ (Power-dense) | เพลา ISO k5 / K5 · ตรวจความเรียวและความเบี้ยวเพลา | Dynamic Balancing ใบพัด (ปลายใบพัดต่างกัน ≤ 2 mm) · Laser-optic |

## ภาพอธิบาย 12 หน้า

![ภาพอธิบายหน้า 1: ช่างและวิศวกรตรวจ Coupling ที่สึกหรอพร้อมรอย Fretting บนเพลา](img/coupling-shaft-fit-balancing/p01.jpg)

![ภาพอธิบายหน้า 2: ตำแหน่ง Coupling ในชุดขับ ตั้งแต่ Motor ถึง Bearing และ Mechanical Seal](img/coupling-shaft-fit-balancing/p02.jpg)

![ภาพอธิบายหน้า 3: Rigid Coupling ส่ง Bending Moment เข้าตลับลูกปืนเมื่อเพลาเยื้องศูนย์](img/coupling-shaft-fit-balancing/p03.jpg)

![ภาพอธิบายหน้า 4: Flexible Coupling ชดเชย Angular, Parallel และ Axial Misalignment](img/coupling-shaft-fit-balancing/p04.jpg)

![ภาพอธิบายหน้า 5: Gear Coupling และกลไก Gear Tooth Frictional Lockup ที่ดัน Thrust Bearing](img/coupling-shaft-fit-balancing/p05.jpg)

![ภาพอธิบายหน้า 6: Elastomeric Coupling เสื่อมสภาพแบบ Rubber Aging และ Permanent Deformation](img/coupling-shaft-fit-balancing/p06.jpg)

![ภาพอธิบายหน้า 7: Disc Pack กับ Diaphragm ใช้การงอของแผ่นโลหะและคืนตัวแนวแกน](img/coupling-shaft-fit-balancing/p07.jpg)

![ภาพอธิบายหน้า 8: Shaft Fit หลวมเกินไป เกิด Slippage และ Fretting Corrosion บนผิวเพลา](img/coupling-shaft-fit-balancing/p08.jpg)

![ภาพอธิบายหน้า 9: Shaft Fit แน่นเกินไป Inner Ring ขยายตัวบดบัง Internal Clearance จน Seizure](img/coupling-shaft-fit-balancing/p09.jpg)

![ภาพอธิบายหน้า 10: วัดเพลาด้วย Outside Micrometer สองแนว 90 องศา สามตำแหน่งตลอดความยาว](img/coupling-shaft-fit-balancing/p10.jpg)

![ภาพอธิบายหน้า 11: Dynamic Balancing Rotor และตรวจความกว้างปลายใบพัดให้ต่างกันไม่เกิน 2 มิลลิเมตร](img/coupling-shaft-fit-balancing/p11.jpg)

![ภาพอธิบายหน้า 12: Laser-optic Alignment พร้อมตรวจ Soft Foot และ Pipe Strain ที่หน้าแปลน](img/coupling-shaft-fit-balancing/p12.jpg)

## ทำไม Coupling ถึงกำหนด MTBF ไม่ใช่แค่อุปกรณ์ส่ง Torque

Coupling (ข้อต่อเพลา) ถูกมองข้ามเพราะอยู่ระหว่างเครื่องสองตัวที่ดูเหมือนทำงานแยกกัน แต่ภาระที่มันรับคือ Misalignment จาก Thermal Growth ของเพลา แรงดึงจากท่อ (Pipe Strain) และความคลาดเคลื่อนจากการติดตั้ง ทั้งสามอย่างนี้ไม่หายไปไหน — ถ้า Coupling ดูดซับไม่ได้ มันจะส่งกลายเป็น Bending Moment เข้าไปที่ Bearing Inner Ring กับ Outer Ring จนสูญเสียความร่วมศูนย์ เกิด Edge Loading ที่ขอบเม็ดลูกปืน และไปทำลาย Mechanical Seal ตามมา

ตัวเลขจากงานวิเคราะห์ความล้มเหลวในอุตสาหกรรมปิโตรเคมีวางน้ำหนักเรื่องนี้ไว้ชัด:

- กว่า **70%** ของเหตุการณ์ Unscheduled Downtime (ปั๊มหยุดโดยไม่ได้วางแผน) มาจากความเสียหายของ Mechanical Seal
- ทุก **1 ดอลลาร์** ของงบซ่อมบำรุงเครื่องจักรหมุน มีถึง **50 เซนต์** ที่หมดไปกับปัญหาซีลรั่ว
- ค่าใช้จ่ายซ่อมปั๊มต่อเหตุการณ์ (Repair Cost per Failure Event) อยู่ที่ **$5,600** ในโรงงานที่ปั๊มเฉลี่ย 29 HP (ประชากรประมาณ 400 เครื่อง) และ **$10,287** ในโรงงานที่ปั๊มเฉลี่ย 73 HP (ประมาณ 2,754 เครื่อง)
- ปั๊มกลุ่ม Bad Actors ที่พังเกิน **3 ครั้งต่อปี** มีเพียง **7%** ของจำนวนปั๊มทั้งหมด แต่กินงบซ่อมปั๊มถึง **60%**
- โรงงานแบบเดิมมี MTBF ราว **0.5–1 ปี** (ค่าเฉลี่ยที่พบคือ 1.1 · 2.7 · 3.9 ปี) ขณะที่โรงงาน Best-of-Class ซึ่งเลือก Coupling ถูกต้อง จัดการ Shaft Fit และตั้งศูนย์ด้วยเลเซอร์ ทำได้ **3–4 ปี** และสูงสุด **8.6 ปี**

แปลว่าการลงทุนเรื่อง Coupling, พิกัดเพลา และ Alignment ไม่ใช่ค่าใช้จ่ายเพื่อความเรียบร้อย แต่เป็นการซื้อ MTBF ตรง ๆ และควรเริ่มที่ปั๊ม 7% ที่พังซ้ำก่อน

## Rigid กับ Flexible: ใครส่งอะไรเข้า Bearing

Rigid Coupling ยึดเพลาทั้งสองเป็นชิ้นเดียวอย่างสมบูรณ์ มันจึงไม่ชดเชย Angular, Parallel หรือ Axial Misalignment ได้เลยแม้แต่นิดเดียว เมื่อเกิดการเยื้องจากการติดตั้ง การขยายตัวทางความร้อน หรือ Pipe Strain Coupling จะส่ง Bending Load และแรงปฏิกิริยาก้อนใหญ่เข้าไปที่ Bearing Inner Ring และ Outer Ring จนความร่วมศูนย์หาย และเกิด Edge Loading ที่ขอบเม็ดลูกปืน ตามมาด้วย Mechanical Seal รั่ว

Flexible Coupling ถูกออกแบบให้มีความยืดหยุ่นในตัวเองเพื่อรับความคลาดเคลื่อนทั้งสามแบบ และลดการถ่ายโอนภาระภายนอกไปยังชุด Bearing แต่ไม่ได้แปลว่าซื้อแล้วจบ — ยังต้องตั้งศูนย์ให้อยู่ในเกณฑ์ที่ความเร็วรอบกำหนดอยู่ดี เพราะ Coupling ทำหน้าที่ "ดูดซับ" ไม่ใช่ "แก้" การเยื้องศูนย์ที่เกินพิกัดของมัน

หลักการเลือกที่ตรงไปตรงมา:

- ปั๊มกระบวนการแนวนอน (Horizontal End-Suction หรือ Axially Split Case) ต้องใช้ Flexible Coupling เป็นข้อกำหนดมาตรฐาน ไม่ใช่ทางเลือก
- Rigid Coupling เหมาะกับโครงสร้างปั๊มแนวตั้งเฉพาะทาง เช่น Vertical Turbine Pump หรือ Hollow-Shaft Vertical Motor ซึ่งออกแบบให้ Thrust Bearing อยู่ที่มอเตอร์ด้านบน ใช้ Self-releasing Anti-reverse Rotation Coupling เชื่อมเพลาปั๊ม
- ห้ามใช้ Rigid Coupling กับปั๊มแนวนอนโดยหวังว่าจะประหยัด เพราะค่า Bearing และ Seal ที่จะพังตามมาแพงกว่า Coupling หลายเท่า

## Gear, Elastomeric, Disc Pack, Diaphragm: ข้อเสียที่ต้องรู้ก่อนเลือก

Flexible Coupling แบ่งเป็นสองกลุ่มตามกลไกการชดเชย คือ Mechanically Flexible ที่อาศัยระยะห่างเชิงกล และ Material-Flexible ที่อาศัยการยืดหยุ่นของเนื้อวัสดุ โรงงานที่เน้น Reliability ได้ทยอยเปลี่ยนจาก Gear และ Elastomeric ไปเป็น Disc Pack กับ Diaphragm ด้วยเหตุผลข้อเสียเป็นตัวกำหนด

**Gear Coupling** จุดเด่นคือ Power-Dense ส่ง Torque ได้สูงมากในขนาดกะทัดรัด แต่ต้องอาศัยฟันเฟืองสไลด์ถูผ่าน Clearance จึงต้องอัดจารบีเป็นรอบ ข้อเสียที่กัดอายุปั๊มมีสามข้อ:

1. **Gear Tooth Frictional Lockup** — เมื่อ Torque สูง แรงเสียดทานที่ฟันเฟืองเพิ่มจน Coupling ล็อกตัวเชิงแกน ไม่ยอมยืดหดตาม Thermal Expansion ของเพลา แรงดันแนวแกนทั้งหมดจึงไหลตรงไปที่ Thrust Bearing จนร้อนและพังฉับพลัน
2. **จารบีแยกชั้น (Oil Separation / Bleed)** — แรงเหวี่ยงที่รอบสูงแยกน้ำมันพื้นฐานออกจากสารเพิ่มความหนา ฟันเฟืองขาดฟิล์ม เกิดการสึกหรอและกัดกร่อนเร็ว
3. **ขัดกับเป้าหมายการเดินเครื่องต่อเนื่อง** — ต้องหยุดเครื่องเพื่ออัดจารบี ขณะที่โรงงานยุคใหม่ต้องการเดิน 3–5 ปีโดยไม่หยุดพัก

**Elastomeric Coupling** ไม่ต้องหล่อลื่น แต่ยางเสื่อมตามอุณหภูมิ ไอสารเคมี และน้ำมัน (Rubber Aging) ทำให้แข็งและแตกร้าว รับ Torque สูงหรือรอบสูงไม่ได้เพราะยางฉีกหรือเสียรูปถาวร (Permanent Deformation) ซึ่งกลายเป็น Unbalance ชุดใหม่ในระบบ

**Disc Pack และ Diaphragm Coupling** ใช้การงอของแผ่นโลหะบางซ้อนกัน (Flexing of Metal Elements) โดยไม่มีชิ้นส่วนที่สไลด์ถูซ้ำ ๆ จึงไม่ต้องหล่อลื่นเลยตลอดอายุ ส่งแรงกระแทกแนวแกนไปที่ Thrust Bearing น้อยมาก และถ้ามีความเค้นสะสมจะเห็นเป็นรอยร้าวบนแผ่นโลหะก่อนพัง ซึ่งจับได้ด้วย Vibration Monitoring — จุดนี้คือความต่างระหว่าง "พังโดยมีสัญญาณ" กับ "พังโดยไม่ทันตั้งตัว"

## Shaft Fit: หลวมก็พัง แน่นก็พัง

Shaft Fit (พิกัดความเผื่อการสวมเพลา) คือปัจจัยพื้นฐานที่กำหนดความร่วมศูนย์ของชุดหมุน ถ้าผิดพลาดแม้ไมครอนเดียว Coupling ที่ดีที่สุดก็ช่วยไม่ได้

**หลวมเกินไป (Loose Fit / Under-sized Shaft):** Bearing Inner Ring หรือ Coupling Hub ไม่ยึดแน่นกับเพลา เกิด Slippage ระดับไมครอนซ้ำ ๆ ทุกครั้งที่สตาร์ต กลายเป็น Fretting Corrosion (รอยกัดกร่อนสีแดงหรือดำตามผิวเพลา) ผิวเพลาสึกจนเสียทรง เกิด Unbalance ใหม่และ Mechanical Seal รั่วตามมา

**แน่นเกินไป (Over-Interference / Over-sized Shaft):** การสวมอัดด้วยความแน่นเกินกำหนดทำให้ Inner Ring ขยายตัวทางรัศมี (Radial Expansion) และไปกิน Radial Internal Clearance ของตลับลูกปืน ถ้าผู้ใช้เลือกตลับลูกปืน Normal Clearance (CN) แทนที่จะเป็น C3 เมื่อปั๊มเดินและเพลาขยายตามความร้อน ระยะวิ่งจะเหลือศูนย์ (Zero Running Clearance) เม็ดลูกปืนขัดถู เกิด Micro-Spalling ความร้อนพุ่ง และตามด้วย Catastrophic Bearing Seizure

| รายการ | ค่า/เกณฑ์ | ใช้ตรวจอะไร |
|---|---|---|
| Shaft Fit — Radial Ball Bearing | ISO k5 หรือ j6 | เพลาตรงจุดติดตั้งตลับลูกปืน |
| Shaft Fit — Angular Contact Thrust Bearing | ISO k5 หรือ j6 | คู่กับ C3 Clearance เสมอ |
| Shaft Fit — ตลับลูกปืนรับแรงผสมในปั๊มเฉพาะทาง | ISO K5 | ให้ Interference พอดี ไม่หลวมจน Fretting และไม่แน่นจน Clearance หมด |
| Shaft Fit — Thrust Bearing ปั๊มแนวตั้ง (ชุดบน) | ISO j6 | สมดุลระหว่างการรับแรงแกนกับการขยายตัว |
| พิกัดที่ต้องเทียบรายจุด | g6 · h6 · h5 · j5 · j6 · k5 | ตรวจกับตาราง ISO และแบบวิศวกรรมก่อนประกอบทุกครั้ง |
| Internal Clearance | C3 จับคู่กับเพลาแบบแน่น (k5) | กัน Zero Running Clearance จาก Radial Expansion |
| การวัดเพลา | Outside Micrometer ที่สอบเทียบ · 2 แนวตัดกัน 90° · 3 ตำแหน่ง | ตรวจ Taper และ Out-of-Roundness |
| อุณหภูมิอบ/ต้มประกอบ | ไม่เกิน 110–120 °C · ห้ามใช้เปลวไฟลนโดยตรง | กัน Bearing เสียรูป |
| Bearing Cage Polyamide (P-suffix) | ห้ามเกิน 100 °C (212 °F) เด็ดขาด | กันรังหมอนเสื่อมสภาพและเสียทรง |
| Chamfer / Undercut | ตรวจ OD/ID Chamfer และ Undercut ก่อนสวม | กันขอบคมบาด O-ring ของ Mechanical Seal และกัน Hub หรือ Sleeve ดันเพลาจนโก่ง |

## Dynamic Balancing: ลบ Unbalance ที่ต้นกำเนิด

Rotor Unbalance และ Shaft Misalignment คือสาเหตุอันดับหนึ่งและอันดับสองของแรงสั่นสะเทือนที่ทำลายล้าง Centrifugal Pump ความไม่สมดุลของใบพัด (Impeller Unbalance) มาจากการสึกหรอ (Wear) และจากขั้นตอนการหล่อหรือการขึ้นรูป (Casting Core Shift) ซึ่งต้องแก้ที่ชุด Rotor ก่อนประกอบกลับ

เกณฑ์เชิงมิติที่ตรวจได้ง่ายที่สุดคือความกว้างของปลายใบพัด (Vane Dimensions at Impeller Outlet) ทุกช่องต้องเท่ากัน โดยต่างกันไม่เกิน **0.08 นิ้ว (2 มิลลิเมตร)** ถ้ามากกว่านั้นจะเกิด Hydraulic Unbalance กดให้แรงสั่นสะเทือนสูงตลอดทั้งช่วงเดินเครื่อง และ Dynamic Balancing แก้ไม่ได้เพราะต้นเหตุไม่ใช่การกระจายมวล

ชุด Rotor Assembly ต้องผ่าน Dynamic Balancing ที่โรงซ่อมตามมาตรฐาน ISO 1940-1 ก่อนประกอบทุกครั้ง โดยทั่วไปปั๊มกระบวนการกำหนด Balance Quality Grade ที่ G6.3 และปั๊มรอบสูงหรือใบพัดเบาจะเข้มที่ G2.5 ค่าความไม่สมดุลที่ยอมรับได้ต่อมวล Rotor คำนวณจากรอบทำงาน:

| Balance Quality Grade (ISO 1940-1) | Permissible e_per ที่ 1,500 rpm | Permissible e_per ที่ 3,600 rpm | ลักษณะงานที่มักกำหนด |
|---|---|---|---|
| G2.5 | 15.9 g·mm/kg | 6.6 g·mm/kg | ปั๊มความเร็วสูง ใบพัดเบา Turbine |
| G6.3 | 40.1 g·mm/kg | 16.7 g·mm/kg | ปั๊มกระบวนการทั่วไปและ Impeller ปั๊มน้ำ ANSI / API 610 |
| G16 | 101.9 g·mm/kg | 42.4 g·mm/kg | งานทั่วไปไม่กังวลแรงสั่นสะเทือน |
| G40 | 254.6 g·mm/kg | 106.1 g·mm/kg | งานหยาบ ชิ้นส่วนประกอบไม่ละเอียด |

ค่า e_per คิดจาก e_per = 9549 × G ÷ n (g·mm/kg โดย n เป็น rpm) ดังนั้นปั๊มยิ่งรอบสูง ระดับ G เดียวกันจะยอมให้ความไม่สมดุลต่อมวลน้อยลงตามรอบ

## Shaft Alignment: 0.04 mils คือเกณฑ์ของโรงงาน Reliability

โรงงานที่มุ่ง Reliability ได้ยกเลิกการทาบสายตาและการใช้ Dial Indicator แบบดั้งเดิม แล้วใช้ Laser-optic Shaft Alignment 100% เพราะผลต่างความแม่นยำไม่ใช่แค่ปรับปรุงเล็กน้อย

| วิธีตั้งศูนย์ | ความคลาดเคลื่อนสูงสุด | ข้อจำกัด |
|---|---|---|
| Straightedge / สายตา | 4 mils | เห็นได้แค่ Parallel Misalignment คร่าว ๆ |
| Dial Indicator (Rim & Face) | 0.4 mils | มีปัญหา Bar Sag ของขาจับ และอ่านค่าตีความต่างกัน |
| Laser-optic Alignment | 0.04 mils | ตัด Human Error และ Bar Sag ออก |

สำหรับปั๊มที่รอบสูงกว่า **4,000 RPM** เกณฑ์ Alignment ต้องคำนวณจากความเร็วรอบ ไม่ใช่ใช้ค่าเดียวทั้งโรงงาน โดยใช้วิธีอ้างอิงแนวทางปิโตรเคมี: TIR_max = f(L, P, RPM) เมื่อ L คือระยะระหว่างระนาบยืดหยุ่นของ Coupling (หรือระยะระหว่างศูนย์กลางฟันเฟือง Coupling) และ P คือระยะจากขาด้านหน้าของ Driver ถึงระนาบยืดหยุ่นของ Coupling ยิ่ง RPM สูง ค่า TIR_max ที่ยอมรับได้ยิ่งลดลงสู่ระดับ sub-mil

อีกสองเรื่องที่ทำปั๊มพังสม่ำเสมอและมักถูกข้าม:

- **Soft Foot** — ขามอเตอร์ลอยไม่แนบแท่น เมื่อขัน Hold-down Bolt แรงขันจะดึงขาลงและบิด Bearing Housing ไปด้วย รูเสื้อ Bearing ออกจากทรงกลม (Out-of-Round Bore) แล้วบังคับให้ Inner และ Outer Ring เอียงในร่องแทร็ก เกิด Internal Raceway Angular Misalignment และ Edge Loading วิธีแก้คือคลายทีละขา ตรวจด้วยเลเซอร์ แล้วชิมด้วยสแตนเลส ห้ามซ้อนเกิน **4–5 แผ่นต่อขา**
- **Pipe Strain** — ก่อนตั้งศูนย์ขั้นสุดท้าย ต้องต่อท่อดูดและท่อส่งเข้ากับหน้าแปลนปั๊มด้วยสลักเกลียว จับ Dial Indicator ที่คอเพลาปั๊ม แล้วขันสลักหน้าแปลนตามลำดับไขว้ (Crisscross) ด้วยประแจปอนด์ ค่าเบี่ยงเบนของเพลาต้องไม่เกิน **0.002 นิ้ว (0.05 mm) TIR** ถ้าเกิน ตัดแต่งดัดท่อใหม่ ห้ามใช้ปั๊มเป็นตัวดึงท่อ

ปั๊มอุณหภูมิสูงยังต้องคำนวณการชดเชย Thermal Growth หรือใช้ระบบตรวจติดตามขณะเดินเครื่อง เช่น Permalign เพื่อยืนยันว่าเพลาตรงกันจริงที่อุณหภูมิทำงาน ไม่ใช่ตอนที่ปั๊มยังเย็นอยู่

## Field Checklist ก่อนประกอบกลับ

1. ระบุชนิดปั๊มแล้วเลือก Coupling ตามตาราง: ปั๊มแนวนอนใช้ Disc Pack หรือ Diaphragm · ปั๊มแนวตั้งใช้ Rigid / Self-releasing ตามแบบ
2. ตรวจว่า Coupling ที่ได้ไม่ใช่ Gear Coupling ที่ต้องอัดจารบี และไม่มีชิ้นส่วน Mechanically Flexible ในปั๊มเดินต่อเนื่อง 24/7
3. วัดขนาดเพลาด้วย Outside Micrometer 2 แนว 90° และ 3 ตำแหน่ง เปรียบกับตาราง ISO g6 / h6 / h5 / j5 / j6 / k5 ให้ได้ Interference ตามแบบ
4. Deep Groove Radial Ball Bearing ต้องเป็น C3 เมื่อจับคู่กับเพลา k5 · ห้ามใช้ Normal Clearance (CN)
5. ประกอบด้วยความร้อนไม่เกิน 110–120 °C · Bearing รัง Polyamide (P-suffix) ห้ามเกิน 100 °C (212 °F) · ห้ามเปลวไฟลน
6. ตรวจความกว้างปลายใบพัดทุกช่องต่างกันไม่เกิน 0.08 นิ้ว (2 mm) และผ่าน Dynamic Balancing ตาม ISO 1940-1 ที่ระดับ Grade ของงานนั้น
7. ตั้งศูนย์ด้วย Laser-optic ที่ 0.04 mils · ตรวจ Soft Foot (ชิมไม่เกิน 4–5 แผ่นต่อขา) · ค่า Pipe Strain ≤ 0.002 นิ้ว (0.05 mm) TIR · ปั๊มเกิน 4,000 RPM ให้ใช้เกณฑ์ TIR_max = f(L, P, RPM)

## คำถามที่พบบ่อย

### ปั๊มแนวนอนใช้ Rigid Coupling ได้ไหม

ไม่ได้ Rigid Coupling ไม่ชดเชย Misalignment ได้เลย การเยื้องที่เกิดจาก Thermal Growth หรือ Pipe Strain จะกลายเป็น Bending Load เข้า Bearing โดยตรง ปั๊มแนวนอน ANSI และ API 610 จึงต้องใช้ Flexible Coupling โดยเลือก Disc Pack หรือ Diaphragm สำหรับงานเดินต่อเนื่อง

### Shaft Fit k5 ต้องคู่กับ C3 เสมอหรือเปล่า

ใช่ เพราะการสวมเพลาแบบแน่นทำให้ Inner Ring ขยายตัวทางรัศมีและกิน Radial Internal Clearance ไปแล้ว ถ้าใช้ตลับลูกปืน Normal Clearance (CN) เมื่อเพลาร้อนจะเหลือ Zero Running Clearance เม็ดลูกปืนขัดถู เกิด Micro-Spalling แล้วล็อก ตัวเลขที่ต้องจำคือการวัด 2 แนว 90° และ 3 ตำแหน่ง ก่อนเทียบตาราง ISO

### ตั้งศูนย์ด้วยเลเซอร์แม่นยำแค่ไหนถึงเรียกว่าผ่าน

Laser-optic ให้ความแม่นยำถึง 0.04 mils เทียบกับ Dial Indicator ที่ราว 0.4 mils และการทาบสายตาที่คลาดได้ถึง 4 mils แต่เกณฑ์ยอมรับจริงต้องดูที่ RPM ถ้าเกิน 4,000 RPM ให้คำนวณ TIR_max = f(L, P, RPM) และต้องผ่านเงื่อนไข Pipe Strain ≤ 0.002 นิ้ว (0.05 mm) TIR ก่อนปิดงาน

## แหล่งอ้างอิง

- API 610 / ISO 13709 — ข้อกำหนด Coupling, Shaft Fit และ Alignment สำหรับปั๊มกระบวนการ
- ISO 1940-1 — Balance Quality Requirements for Rotors in a Constant (Rigid) State
- Bloch, H.P. — Pump Handbook: กฎ Pipe Strain 0.002 นิ้ว TIR และแนวทาง Alignment หน้างาน
- คู่มือวิศวกรรม: การเลือก Coupling, Shaft Fit และ Dynamic Balancing (ชุดเดียวกับภาพอธิบาย 12 หน้าในบทความนี้)
