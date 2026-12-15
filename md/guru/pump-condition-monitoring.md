---
slug: pump-condition-monitoring
title: ตรวจวัดสภาพปั๊ม (Condition Monitoring): เก็บข้อมูลแบบไหนให้ทำนายก่อนพัง
description: ราคาจัดซื้อปั๊มเป็นเพียง 10–15% ของ Life Cycle Cost ส่วนค่าพลังงานกับซ่อมบำรุงกินเกิน 85% น้ำใน Lubricant แค่ 0.002% (20 ppm) ลด Fatigue Life 48% และปั๊มกลุ่ม Bad Actor 7% ของโรงงานกินงบซ่อมถึง 60% บทความนี้รวมเกณฑ์ Vibration, ตารางวิเคราะห์น้ำมัน และ Checklist ตั้งแต่รายวันถึงรายปี
cluster: troubleshoot
cluster_label: อาการเสีย & ซ่อมบำรุง
primary_query: ตรวจวัดสภาพปั๊มเชิงคาดการณ์ทำอย่างไร
cover: img/pump-condition-monitoring.jpg
tags: Condition Monitoring, Vibration, Tribology, Predictive Maintenance, MTBF
order: 50
date_published: 2026-12-15
date_modified: 2026-12-15
author: ปฏิภาณ สุขเสงี่ยม
role: Product Manager — EPS, Siamraj Public Company Limited
---
Condition Monitoring (การตรวจวัดสภาพ) คือการเก็บค่า Vibration (ความสั่นสะเทือน), อุณหภูมิ Bearing Housing (เรือนรองรับตลับลูกปืน) และผลวิเคราะห์ Lubricant (น้ำมันหล่อลื่น) ตามรอบเวลาที่กำหนด แล้วเทียบกับ Baseline (ค่าฐานอ้างอิง) เพื่อสั่งซ่อมก่อนพัง โรงงานที่ทำจริงขยาย MTBF จาก 1.1–3.9 ปี ไปถึง 8.6 ปี เพราะต้นทุนกว่า 85% อยู่ที่พลังงานกับซ่อมบำรุง ไม่ใช่ราคาซื้อที่เพียง 10–15%

## ต้นทุน LCC: ตัวเลขที่บอกว่าทำไมต้องวัดสภาพ

| รายการ | สัดส่วนของ Life Cycle Cost (LCC) | ผลต่อการตัดสินใจ |
|---|---|---|
| ราคาจัดซื้อเครื่องจักร (Initial Procurement Cost) | 10–15% | จ่ายครั้งเดียว และไม่ใช่ก้อนใหญ่ที่สุดของบัญชี |
| ค่าพลังงานไฟฟ้า (Energy Consumption) + ค่าซ่อมบำรุง (Maintenance Costs) | มากกว่า 85% | เพิ่มขึ้นทุกชั่วโมงที่ปั๊มเสื่อมสภาพ |

ค่าเฉลี่ยระยะเวลาการใช้งานระหว่างการเสียแต่ละครั้ง (Mean Time Between Failures — MTBF) ของ Centrifugal Pump ในโรงงานทั่วไปกระจุกตัวที่ 1.1 ปี, 2.7 ปี และ 3.9 ปี ขณะที่โรงงานกลุ่ม Best-of-Class ซึ่งยึดแนวทาง Reliability-focus ทำได้ 8.6 ปี ความต่างไม่ได้อยู่ที่ราคาปั๊ม แต่อยู่ที่เป้าหมายการทำงาน: กลุ่มหนึ่งเร่งซ่อมให้เดินเครื่องได้เร็วที่สุดเมื่อพัง (Repair-focus) อีกกลุ่มขจัดสาเหตุรากเหง้าเพื่อไม่ให้พังซ้ำ

ในมุมนี้ Predictive Maintenance (การบำรุงรักษาเชิงคาดการณ์) จึงเป็นเครื่องมือทางธุรกิจ ไม่ใช่กิจกรรมของช่างซ่อม เพราะทุกชั่วโมงที่ปั๊มเดินด้วย Wear Ring ที่สึกคือค่าไฟที่จ่ายเพิ่มโดยไม่ได้ผลตอบแทนกลับมา และค่าไฟก้อนนั้นคือส่วนที่ใหญ่ที่สุดใน LCC

## หกสาเหตุของ Vibration ที่ต้องแยกให้ออก

สัญญาณ Vibration ไม่เคยบอกชื่อชิ้นส่วนที่เสีย แต่มันบอกกลไกที่สร้างแรง วิศวกรจึงต้องแยกให้ออกก่อนว่าแรงนั้นมาจาก Rotor, Hydraulic หรือโครงสร้าง ทั้งหกสาเหตุหลักประกอบด้วย:

1. **Rotor Unbalance** — มวล residual unbalance ของ Impeller (ใบพัด) จากโรงงานผลิต หรือการสูญเสียมวลโลหะไม่เท่ากันจากการสึกหรอและการกัดกร่อนระหว่างใช้งาน
2. **Shaft / Coupling Misalignment** — เพลาปั๊มกับเพลามอเตอร์ไม่อยู่ในแนวศูนย์เดียวกัน สร้างแรงพลศาสตร์กดลงบน Bearing และ Mechanical Seal (ซีลเชิงกล) ตลอดเวลา
3. **Liquid Turbulence** — ปั๊มเดินเบี่ยงออกจาก Best Efficiency Point (BEP) ทำให้เกิด Hydraulic Radial Unbalance ภายใน Casing
4. **Cavitation (การเกิดโพรงก๊าซ)** — NPSHa ต่ำกว่าค่า NPSHr ที่ปั๊มต้องการ ฟองอากาศยุบตัวรุนแรงและกัดเนื้อโลหะใบพัด
5. **Pressure Pulsations** — แรงดันสะเทือนจากการปะทะระหว่าง Impeller Vane กับ Cutwater ของ Casing ในปั๊ม High Discharge Energy
6. **Resonance** — ความเร็วรอบเข้าใกล้ Natural Frequency ของ Baseplate ฐานราก หรือระบบท่อ แอมพลิจูดจะถูกขยายเกิน 2.5 เท่า จึงต้องเว้น Engineering Safety Margin ไว้ 15–25% ของความเร็วรอบใช้งาน

ข้อ 4 และ 5 เป็นกรณีที่วัด Vibration แล้วต้องย้อนไปดูเส้นโค้งปั๊มและเงื่อนไขการเดินเครื่องประกอบ เพราะไม่มีชิ้นส่วนใดชำรุด แต่ปั๊มกำลังทำงานผิดจุด ตรงข้ามกับข้อ 1, 2 และ 6 ซึ่งเป็นปัญหาทางกลที่แก้ได้ด้วยการถอด Rotor ออกมาชั่ง ปรับแนวศูนย์ หรือแก้ฐานรองรับ

## Acceleration Enveloping, SPM และกับดัก Polyamide Cage

การวัด Overall Vibration อย่างเดียวไม่พอสำหรับ Rolling Element Bearing เพราะการกระแทกเล็กๆ ที่รอยแตกบน Raceway ถูกกลืนด้วยความสั่นสะเทือนความถี่ต่ำของโครงสร้าง เรือนปั๊ม และท่อ เครื่องมือระดับสูงจึงเพิ่มสองเทคนิคเข้าไป:

- **Acceleration Enveloping** — กรองสัญญาณความถี่ต่ำจากโครงสร้างออก แล้วนำสัญญาณความถี่สูงจากการกระแทกของรอยแตกบน Raceway หรือเม็ดลูกปืนเข้าสู่กระบวนการ Demodulation เพื่อดึง Defect Fundamental Fault Frequency ออกมา เห็นความเสื่อมก่อนที่มีการสึกหรอจริง
- **Shock Pulse Monitoring (SPM)** — วัด Particle Acceleration ณ จุดปะทะระดับโมเลกุล (Molecular Contact Impact) ของเนื้อวัสดุ จึงจับการกระแทกได้ตั้งแต่ก่อนที่เนื้อโลหะจะหลุดล่อน (Actual Material Degradation) และใช้คาดการณ์อายุการใช้งานที่เหลืออยู่ได้แม่นยำกว่า

แม้มีสองเทคนิคนี้ ก็ยังมีกับดักจาก Cage (รังหมอน) ที่ทำจาก Polyamide 6.6 เสริมใยแก้ว หรือรหัสท้าย **P-suffix** แม้จะเงียบและราคาต่ำ แต่เมื่อเสื่อมสภาพจากความร้อนหรือสารเคมี สัญญาณการแตกหักจะไม่แสดงบน Vibration Data Collector หรือ Spectrum Analyzer ทั่วไปเลย กลายเป็น Catastrophic Failure ที่ไม่มีสัญญาณเตือน โรงงาน Best-of-Class จึงกำหนดห้ามใช้ Bearing รหัสท้าย P ในปั๊มกระบวนการผลิตที่สำคัญ และบังคับใช้รังหมอนโลหะ ได้แก่ Machined Brass (**M-suffix**), Stamped Steel (**J-suffix**) หรือ Stamped Brass (**Y-suffix**) พร้อมคุมอุณหภูมิใช้งาน Bearing Housing ไม่ให้เกิน 100 °C (212 °F)

## เกณฑ์ตัดสินใจเมื่อ Vibration เกิน Baseline

| เกณฑ์ | ค่าที่ใช้ตัดสิน | การดำเนินการ |
|---|---|---|
| Field Acceptance Limit | ค่าที่บันทึกหลังติดตั้งเป็น Baseline | ใช้เป็นจุดเทียบทุกครั้งที่เก็บข้อมูล |
| Overall Vibration | เกิน 0.15 in/sec unfiltered ตาม API | บังคับทำ FFT Spectrum Analysis เจาะลึก |
| ระดับเทียบ Baseline | เพิ่มขึ้นเกิน 2 เท่า (มากกว่า 2x) | เข้าสู่กระบวนการเฝ้าระวังพิเศษทันที |
| อุณหภูมิ Bearing Housing | เกิน 100 °C (212 °F) | ตรวจฟิล์มน้ำมันและความเค้นที่เกิดกับ Bearing |
| Resonance | แอมพลิจูดขยายเกิน 2.5 เท่า | เว้นระยะความเร็วรอบห่าง Natural Frequency 15–25% |

เมื่อ Overall Vibration แตะ 2 เท่าของ Field Acceptance Limit ลำดับการทำงานจะเป็นดังนี้: เริ่มจากยืนยันค่า Baseline ที่บันทึกไว้หลังติดตั้ง แล้วทำ FFT Spectrum Follow-up อย่างเร่งด่วน จากนั้นแยกย่านความถี่ว่าเป็น 1X, 2X, Vane Pass หรือ Bearing Frequency เพื่อระบุชิ้นส่วนและกลไก ก่อนจะออก Scheduled Corrective Action Plan ที่กำหนดเวลาและมาตรการซ่อมล่วงหน้า ไม่ใช่รอให้ปั๊มหยุดเอง

## Lube Oil Analysis: น้ำในน้ำมันคือศัตรูตัวหลัก

ฟิล์ม Elastohydrodynamic (EHD Film) ระหว่างเม็ดลูกปืนกับรางวิ่งคือสิ่งที่กันการสัมผัสเนื้อโลหะต่อเนื้อโลหะ (Metal-to-Metal Contact) สิ่งปนเปื้อนที่ทำลายฟิล์มนี้รุนแรงที่สุดคือน้า การปนเปื้อนระดับส่วนในล้านส่วน (Parts per million — ppm) ก็เพิ่มความเค้นและความเหนื่อยล้าของผิวโลหะได้ชัด:

| ปริมาณน้ำใน Lubricant | การลดลงของ Fatigue Life |
|---|---|
| 0.002% (20 ppm) | ลดลง 48% |
| 0.014% (140 ppm) | ลดลง 54% |
| 3.0% (30,000 ppm) | ลดลง 78% |
| 6.0% (60,000 ppm) | ลดลง 83% |

เกณฑ์ที่ใช้ควบคุมความหนืดคือ Viscosity Ratio `kappa = nu / nu1` โดย nu คือความหนืดจริงที่อุณหภูมิทำงาน และ nu1 คือความหนืดต่ำสุดที่ยังสร้างฟิล์มได้ ต้องได้ `kappa > 1.5` จึงจะพอสำหรับ Centrifugal Pump ในทางปฏิบัติ: Rolling Element Bearing ใช้ ISO VG 68 · Sleeve Bearing (Hydrodynamic Bearing) ใช้ ISO VG 32 เพื่อลด Fluid Shear Stress · เรือนที่มีทั้งสองแบบใช้ของสังเคราะห์กลุ่ม Synthetic Hydrocarbon เช่น Polyalphaolefin (PAO) หรือ Dibasic Ester เกรด ISO VG 32 หรือ ISO VG 46 ซึ่งมี Viscosity Index สูง

ข้อจำกัดของจาระบีคำนวณจาก Speed Parameter `dn = d (มม.) × RPM`: ถ้า `dn > 300,000` จาระบีจะไม่ยั่งยืนและร้อนเกินไป ต้องเปลี่ยนเป็น Oil Mist หรือ Circulating Oil · ส่วน Sealed/Lubed-for-life Bearing ที่ `dn > 80,000` ไม่แนะนำในปั๊มเดินต่อเนื่อง เพราะจาระบีเสื่อมเร็วจากความร้อนสะสม และจำไว้ว่า Over-greasing ทำให้ Bearing เสียมากกว่า Grease Starvation เพราะจาระบีส่วนเกินขัดการระบายความร้อนจนอุณหภูมิทะลุเกณฑ์และฉนวนมอเตอร์เสื่อม

## Oil Mist และ Bearing Housing ที่พร้อมวัด

ระบบ Oil Mist Lubrication (ทั้ง Open และ Closed) พ่นละอองน้ำมันผสมอากาศผ่าน Bearing อย่างต่อเนื่อง ช่วยลดอุณหภูมิทำงานและกันสิ่งปนเปื้อนย้อนเข้า Housing ผลที่วัดได้คืออัตราการเสียของ Bearing ในปั๊มลดจาก 100 ครั้ง/ปี เหลือ 25 ครั้ง/ปี และการเสียของมอเตอร์ไฟฟ้าลดจาก 10 ครั้ง/ปี เหลือ 1 ครั้ง/ปี

ก่อนจะติดเซ็นเซอร์ ต้องทำให้ Housing ตรวจวัดได้ก่อน การอัปเกรดตาม ANSI Plus หรือ API 610 ประกอบด้วย:

- **Sight Window / Glass** ขนาดใหญ่ — ดูระดับน้ำมันและความขุ่นมัวได้ชัด
- **Magnetic Oil Plug** — ดักเศษตะไบโลหะเฟอร์โรแมกเนติกในห้องน้ำมัน
- **Expansion Chamber & Magnetic Shaft Seals** — แทน Breather และ Lip Seal เดิม กันความชื้นกับฝุ่นเข้าห้องน้ำมัน
- **Condition Monitoring Sites** — จุดเจาะระบุตำแหน่งติดเซ็นเซอร์อุณหภูมิและ Vibration ที่ Housing ตาม ANSI Plus หรือ API 610

ถ้าไม่มีสี่ข้อนี้ ข้อมูลที่เก็บได้จะมี Noise ปนจนแยกความผิดปกติเล็กๆ ไม่ออก และมักกลายเป็นว่าไปเจอปัญหาตอนถอดฝาออกดูด้วยตาแล้ว

## Head-Flow Curve: คำนวณจุด Overhaul ที่คุ้มทุน

ความเสื่อมทางไฮดรอลิกเกิดจากการสึกของ Impeller และ Wear Ring (แหวนกันสึก) เมื่อ Clearance กว้างขึ้น ของเหลวจึงไหลวนกลับภายใน (Internal Recirculation) ค่า Head กับ Flow Rate ตก มอเตอร์ต้องกินไฟเพิ่มเพื่อรักษาความดันในระบบ และนั่นคือต้นทุนก้อนใหญ่ที่สุดใน LCC

กรณีศึกษา ปั๊มระดับ 230 kW ในระบบ High-Energy Pump System ที่ Duty Flow 825 m³/h เมื่อ Wear Ring สึก เส้นโค้ง Head-Flow ทรุดลง จน Shaft Power เพิ่มจาก 2,150 kW เป็น 2,300 kW ผลต่าง 150 kW เมื่อคิด Motor Efficiency 90%:

`Extra Electric Power = (2,300 - 2,150) / 0.90 = 167 kW`

พลังงาน 167 kW ที่เสียเปล่าต่อเนื่องคือเงินที่เผาทิ้งทุกเดือนก่อนถึงวันซ่อม ก่อนนำตัวเลขไปคำนวณ ต้องสอบเทียบ Pressure Gauge ทั้งฝั่ง Suction และ Discharge ด้วย Dual-Point Recalibration กับ Deadweight Tester เสมอ ห้ามสมมติว่าเกจใหม่ที่เพิ่งแกะกล่องแม่นยำ จุดที่ควรหยุดเครื่องทำ Overhaul คือจุดที่มูลค่าพลังงานไฟฟ้าที่เสียสะสม (Accumulated Energy Waste Cost) เท่ากับหรือมากกว่าค่าใช้จ่ายรวมในการ Overhaul ทั้งค่า Wear Ring, Impeller และค่าแรง ซึ่งทำให้งานซ่อมถูกชดเชยด้วยค่าไฟที่ประหยัดคืนมา

อีกทางที่ลดต้นทุนคือเปลี่ยน Wear Ring โลหะเป็นวัสดุคอมโพสิตคาร์บอนไฟเบอร์ DuPont Vespel CR-6100 ซึ่งลดระยะ Clearance ภายในได้มากกว่า 50% เทียบกับค่ามาตรฐาน API 610 โดยไม่เสี่ยง Galling หรือ Seizure ช่วยดึงประสิทธิภาพทางไฮดรอลิกกลับมาใกล้เครื่องใหม่ และลดแรงที่ Mechanical Seal ต้องรับ

## Checklist การเฝ้าระวัง รายวันถึงรายปี

| ความถี่ | พารามิเตอร์ | เครื่องมือ | เกณฑ์และการดำเนินการ |
|---|---|---|---|
| รายวัน | ระดับและสภาพน้ำมัน · อุณหภูมิ Housing · แรงดัน Suction & Discharge | Sight Glass · Infrared Thermometer หรือ RTD · Pressure Gauge ที่สอบเทียบแล้ว | น้ำมันขุ่นหรือระดับผิดปกติให้หาการรั่วและสิ่งปนเปื้อน · Housing เกิน 100 °C (212 °F) ให้ตรวจฟิล์มน้ำมัน |
| รายเดือน | Overall Vibration Velocity · สัญญาณกระแทกของ Bearing | Vibration Data Collector · Acceleration Enveloping หรือ SPM | เกิน 0.15 in/sec unfiltered หรือเกิน 2 เท่าของ Baseline ให้ทำ FFT เจาะลึก |
| รายไตรมาส | คุณสมบัติน้ำมัน · ปริมาณน้ำ · เศษตะไบเฟอร์โรแมกเนติก | Lube Oil Sampling & Lab Analysis · Magnetic Oil Plug | น้ำเกิน 0.002% (20 ppm) ให้กรองแยกน้ำหรือเปลี่ยนถ่ายทันที · พบเศษโลหะให้วางแผนเปลี่ยน Bearing |
| รายปี | ประสิทธิภาพ Head-Flow · กำลังไฟสูญเสียสะสม · แนวศูนย์เพลา | Hydraulic Performance Testing · Laser-Optic Alignment | มูลค่าพลังงานเสียสะสมเท่ากับหรือเกินค่าซ่อม Overhaul ให้หยุดเครื่องเพื่อเปลี่ยน Wear Ring · Re-align ให้ได้ระดับ 0.04 mils (0.001 mm) |

## ห้าคำสั่งวิศวกรรมสู่ MTBF 8.6 ปี

1. **จัดการปั๊มกลุ่ม Bad Actor ก่อน** — ปั๊มกลุ่มนี้มีเพียง 7% ของปั๊มทั้งหมด แต่กินงบประมาณบำรุงรักษาถึง 60% ใช้กฎ 80/20 ทำ Root Cause Failure Analysis แล้วอัปเกรดกลุ่มนี้ก่อน
2. **เข้มงวดเรื่อง Lubricant** — คุม `kappa > 1.5`, ใช้ ISO VG 68 กับ Rolling Element Bearing, คุมน้ำให้ต่ำกว่า 0.002% (20 ppm), คุม `dn` ไม่เกิน 300,000 สำหรับจาระบี และเลี่ยง Over-greasing ที่มอเตอร์
3. **ใช้ Advanced Condition Monitoring และปฏิเสธ Polyamide Cage** — ผสาน Acceleration Enveloping, SPM และการวิเคราะห์น้ำมันเข้ากับข้อกำหนดห้าม Bearing รหัส P ในปั๊มวิกฤต
4. **เฝ้าระวัง Hydraulic Degradation** — สอบเทียบเกจก่อนทดสอบ คำนวณ Extra Power Consumption หาจุด Overhaul ที่คุ้มทุน และพิจารณา Wear Ring วัสดุ CR-6100 เพื่อลด Clearance ลง 50%
5. **วางแนวศูนย์ด้วย Laser-Optic Alignment** — ระบบเลเซอร์ให้ความแม่นยำถึง 0.04 mils (0.001 mm) และขจัดข้อจำกัด 7 ประการของ Dial Indicator เช่น อาการขาจับ Sag, Axial Float และความผิดพลาดจากการอ่านค่า

ทั้งห้าข้อนี้ไม่ต้องทำพร้อมกันในไตรมาสเดียว เริ่มจาก Baseline ของปั๊มกลุ่ม Bad Actor แล้วค่อยขยายรอบการเก็บข้อมูลให้ครบตาม Checklist ข้างต้น ค่า MTBF ที่ขยับจาก 1.1–3.9 ปี ไปทาง 8.6 ปี จะมาจากความสม่ำเสมอของการเก็บข้อมูล ไม่ใช่จากเครื่องมือราคาแพงที่สุด

## คำถามที่พบบ่อย

### ทำไมวัด Overall Vibration อย่างเดียวจับ Bearing ที่เริ่มเสียไม่ทัน

เพราะการกระแทกเล็กๆ ที่รอยแตกบน Raceway ถูกกลืนด้วยความสั่นสะเทือนความถี่ต่ำของโครงสร้าง ต้องใช้ Acceleration Enveloping เพื่อ Demodulation หา Defect Fundamental Fault Frequency หรือใช้ Shock Pulse Monitoring วัด Particle Acceleration ระดับโมเลกุล และถ้า Bearing ใช้รังหมอน Polyamide (P-suffix) สัญญาณจะไม่โผล่บน Spectrum Analyzer เลยจนกว่าจะแตกหัก

### น้ำใน Lubricant แค่ไหนจึงต้องลงมือแก้

ที่ 0.002% (20 ppm) Fatigue Life ลดไปแล้ว 48% และเกณฑ์ใน Checklist รายไตรมาสให้กรองแยกน้ำหรือเปลี่ยนถ่ายน้ำมันทันทีเมื่อน้ำเกินระดับนี้ ส่วน 3.0% (30,000 ppm) ลดลง 78% และ 6.0% (60,000 ppm) ลดลง 83%

### รู้ได้อย่างไรว่าปั๊มถึงเวลาทำ Overhaul

เมื่อมูลค่าพลังงานไฟฟ้าที่เสียสะสมเท่ากับหรือเกินค่าซ่อมทั้งค่า Wear Ring, Impeller และค่าแรง ในกรณีศึกษา Duty Flow 825 m³/h ที่ Shaft Power เพิ่มจาก 2,150 kW เป็น 2,300 kW คิดเป็น 150 kW และเมื่อหารด้วย Motor Efficiency 90% เท่ากับ 167 kW ที่จ่ายทิ้งอยู่ทุกวัน

## แหล่งอ้างอิง

- คู่มือการตรวจวัดสภาพและการบำรุงรักษาเชิงคาดการณ์สำหรับ Centrifugal Pump เพื่อการยืดอายุการใช้งานและลดต้นทุน Life Cycle Cost (เอกสารต้นฉบับของบทความนี้)
- API 610 / ISO 13709 — เกณฑ์ Overall Vibration 0.15 in/sec unfiltered และข้อกำหนด Bearing Housing
- ANSI Plus — มาตรฐานอุปกรณ์เสริม Bearing Housing สำหรับ Condition Monitoring
- DuPont Vespel CR-6100 — ข้อมูลวัสดุ Wear Ring คอมโพสิตสำหรับปั๊มกระบวนการ
