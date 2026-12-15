---
slug: pump-installation-alignment
title: ติดตั้ง Centrifugal Pump ให้อยู่ตัว: ฐานรองรับ ท่อ และการตั้งศูนย์เพลา
description: โรงงานทั่วไปมี MTBF เพียง 1.1 ถึง 3.9 ปี ขณะที่โรงงาน Best-in-Class ทำได้ 8.6 ปี ต่างกันที่วินัยการติดตั้งสามชั้น: Pipe Strain, Epoxy Grout แบบ Zero-void และ Shaft Alignment ด้วย Laser-optic ที่ละเอียด 0.04 mils (0.001 mm) บทความนี้รวมตารางเกณฑ์ตัวเลขและภาพอธิบาย 12 หน้า
cluster: install
cluster_label: การติดตั้ง & ระบบท่อ
primary_query: ติดตั้ง Centrifugal Pump และตั้งศูนย์เพลาอย่างไร
cover: img/pump-installation-alignment.jpg
tags: Installation, Baseplate, Grouting, Pipe Strain, Shaft Alignment, MTBF
order: 55
date_published: 2026-12-15
date_modified: 2026-12-15
author: ปฏิภาณ สุขเสงี่ยม
role: Product Manager — EPS, Siamraj Public Company Limited
---
ติดตั้ง Centrifugal Pump ให้อยู่ตัวต้องทำสามชั้นตามลำดับ: ขจัด Pipe Strain ด้วย Piping Checklist 10 ข้อ, หล่องวด Baseplate ด้วย Epoxy Grout แบบ Zero-void, และตั้งศูนย์เพลาด้วย Laser-optic ละเอียด 0.04 mils (0.001 mm) พร้อมชดเชย Thermal Growth ชั้นเหล่านี้แยกโรงงานที่ MTBF 1.1 ถึง 3.9 ปี ออกจากโรงงานที่ทำได้ 8.6 ปี

## ทำไมการติดตั้งจึงตัดสิน MTBF มากกว่าการเลือกปั๊ม

ค่า MTBF (Mean Time Between Failures — ค่าเฉลี่ยระยะเวลาการทำงานก่อนเสียหายแต่ละครั้ง) ของปั๊มในโรงงานไม่ได้ขึ้นกับยี่ห้อปั๊มเป็นหลัก แต่ขึ้นกับว่าระบบท่อ ฐานรองรับ และแนวเพลาถูกจัดการอย่างไร ข้อมูลอุตสาหกรรมแยกโรงงานออกเป็นสองกลุ่มชัดเจน

| กลุ่มโรงงาน | MTBF | ลักษณะการทำงาน |
|---|---|---|
| โรงงานทั่วไป (Traditional / Repair-focused) | **1.1 ถึง 3.9 ปี** | ซ่อมตามอาการเมื่อพัง · มอง Pipe Strain เป็นเรื่องรอง · ตั้งศูนย์ด้วย Straightedge |
| โรงงาน Best-in-Class (Reliability-focused) | **8.6 ปี** (สูงกว่า 8 ปี) | ขจัด Pipe Strain ตั้งแต่ติดตั้ง · Epoxy Grout แบบ Zero-void · Laser-optic Alignment + ชดเชย Thermal Growth |

Chain of failure ที่เกิดขึ้นจริงในโรงงานคือ: Pipe Strain จากระบบท่อ → Casing warpage (เรือนปั๊มบิดรูป) → แยกเป็นสองทาง ทางหนึ่งคือ Bearing alignment offset → Edge loading → ฟิล์มน้ำมัน EHD ฉีกขาด → Spalling อีกทางคือ Seal face flutter → สูญเสีย Fluid barrier film → Dry run → หน้าซีลครูด ทั้งสองทางรวมกันเป็น "เครื่องจักรล้มเหลวก่อนเวลาอันควร" ซึ่งเป็นต้นเหตุที่แท้จริงของ MTBF ต่ำ

## Pipe Strain ทำลาย Bearing และ Mechanical Seal อย่างไร

ทั้ง Pump casing และ Baseplate ไม่ได้ถูกออกแบบมาให้รองรับแรงดึงรั้งจากท่อแบบ Zero deflection เมื่อท่อถูกดึง การปรับระยะท่อผิด การขยายตัวทางความร้อนของท่อ หรือ Pipe support ที่ไม่เหมาะสม แรงและโมเมนต์จะถ่ายเข้าสู่ nozzle และบีบให้เรือนปั๊มบิดรูป

| ชิ้นส่วนที่รับผล | กลไกที่เกิด | ผลลัพธ์ปลายทาง |
|---|---|---|
| Rolling Element Bearing | แนวแกนของ Inner ring กับ Outer ring เอียงตัดกัน (Angular tilt) เกิด **Edge loading** ที่ขอบเม็ดลูกปืน | ฟิล์มหล่อลื่น EHD ขาด · ความร้อนสะสม · Spalling · ล้มเหลวจากความล้า |
| Mechanical Seal | หน้าสัมผัสขยับตามแนวแกนและกระพือเอียงขณะหมุน (**Seal face flutter**) | Fluid barrier film ไม่เสถียร · สัมผัสแห้ง (Dry running) · Face scoring · รั่วรุนแรง |

จุดที่ต้องจำคือ แม้จะเลือก Bearing และ Mechanical Seal เกรดพรีเมียมเพียงใด ถ้า Pipe Strain ยังไม่ถูกแก้ อุปกรณ์เหล่านี้ก็ล้มเหลวก่อนกำหนดเสมอ การลงทุนในชิ้นส่วนระดับสูงจึงไม่คุ้มถ้าขั้นตอนติดตั้งท่อปล่อยผ่าน

## Centrifugal Pump Piping Checklist 10 ข้อ

รายการนี้คือเกณฑ์ที่ทีมติดตั้งต้องทำให้ได้ทุกข้อ ก่อนถือว่าระบบท่อเสร็จ

| # | รายการตรวจ | เกณฑ์ตัวเลขและวิธีทำ |
|---|---|---|
| 1 | Piping away (เดินท่อช่วงสุดท้าย) | ระยะ **10 ถึง 15 ฟุต (3 ถึง 5 เมตร)** สุดท้าย ทำหลัง Grout และ Alignment ขั้นต้นแล้ว · ยึดหน้าแปลน suction และ discharge ด้วยสลักเกลียว 4 ตัวเข้ากับหน้าแปลนปั๊ม แล้วจึงตัดประกอบและเชื่อมท่อจริงในสนาม |
| 2 | ระดับหน้าแปลน Discharge | Out-of-level ไม่เกิน **0.001 นิ้วต่อฟุต (ประมาณ 0.1 mm/m)** · วัดในแนวระนาบสองทิศทางที่ทำมุม 90° ต่อกัน |
| 3 | ความขนานของหน้าแปลน (Parallelism) | Out-of-parallelism ไม่เกิน **0.010 นิ้ว (0.25 mm)** ที่บริเวณหน้าสัมผัสปะเก็น |
| 4 | Concentricity | สลักเกลียวหน้าแปลนต้องสอดผ่านรูได้ด้วยมือเปล่า ห้ามใช้แรงบีบ งัด หรือบังคับ |
| 5 | Pipe support | ต้องรับน้ำหนักท่อและน้ำหนักของไหลทั้งหมดเอง ไม่ปล่อยให้ท่อกดลงบน nozzle |
| 6 | Straight pipe ฝั่ง Suction | ยาวอย่างน้อย **5 ถึง 10 เท่าของเส้นผ่านศูนย์กลางท่อ (5–10D)** เพื่อลด Turbulence ก่อนถึง Impeller |
| 7 | การขันสลักเกลียว | ขันแบบไขว้สลับ (Crisscross pattern) ตาม Torque ที่กำหนด · ทา Anti-seize compound ที่เกลียวทุกครั้ง |
| 8 | Shaft deflection ขณะขัน | วัดด้วย Dial indicator แบบ Face and rim · TIR สูงสุดไม่เกิน **0.002 นิ้ว (0.05 mm)** |
| 9 | Drop-out spool piece | เตรียมชิ้นท่อถอดแยกได้ที่หน้าแปลน suction เพื่อใส่และถอด Strainer ชั่วคราวแบบทรงกรวย |
| 10 | Temporary mechanical strainer | ตรวจยืนยันช่วง Start-up และต้องถอดออกหลังล้างท่อเสร็จ · ห้ามทิ้งไว้ถาวร |

ข้อ 1 กับข้อ 8 เชื่อมกัน: การขนานและระดับหน้าแปลนผ่านแล้ว แต่ถ้าการขันสลักเกลียวยึดท่อทำให้เพลาปั๊มโก่งเกิน 0.002 นิ้ว (0.05 mm) แสดงว่าท่อยังบังคับปั๊มอยู่ ต้องคลายและแก้ที่ท่อ ไม่ใช่ฝืนขันต่อ

## Baseplate, Void และ Resonant Vibration

เมื่อท่อผ่านเกณฑ์แล้ว ปัจจัยวิกฤตถัดมาคือความแข็งเกร็ง (Stiffness) ของ Baseplate และฐานรากคอนกรีต ฐานรองรับที่แข็งแรงและหล่องวดเต็มพื้นที่ทำหน้าที่สามอย่าง: แบกรับภาระทางกล, ป้องกันการเคลื่อนตัว และดูดซับพลังงานความสั่นสะเทือนลงสู่ฐานราก

ปัญหาที่พบบ่อยคือโพรงอากาศ (Void areas) ใต้ baseplate หลังการหล่องวด ทำให้โครงสร้างสูญเสียความแข็งเกร็งเฉพาะจุด เมื่อความถี่จากการหมุน (Running speed frequency) หรือความถี่ใบพัด (Vane pass frequency) เข้าใกล้ความถี่ธรรมชาติ (Natural frequency) ของ baseplate หรือฐานราก จะเกิด Resonant vibration ที่ขยายแอมพลิจูดเกินกว่า **2.5 เท่า**

แรงสั่นสะเทือนที่ถูกขยายนี้จะส่ง Fatigue stress ต่อไปยังท่อขนาดเล็กที่ต่อกับตัวปั๊ม เช่น ท่อ Vent, ท่อ Drain และ Seal flush piping ทำให้ข้อต่อท่อแตกร้าวและล้มเหลวรุนแรง จุดนี้คือเหตุผลว่าทำไมปั๊มบางตัว "พังที่ท่อเล็ก" ทั้งที่ปั๊มยังดูปกติ

## Cementitious Grout หรือ Epoxy Grout

วัสดุหล่องวด (Grout) มีผลตรงต่อการซับสั่นสะเทือนและการขจัด Void การเปรียบเทียบเชิงวิศวกรรมระหว่าง Cementitious grout แบบดั้งเดิมกับ Epoxy grout สรุปได้ดังตาราง

| มิติการประเมิน | Cementitious Grout | Epoxy Grout |
|---|---|---|
| Adhesion & Strength | แรงยึดเกาะกับเนื้อเหล็กปานกลาง · ทนแรงกดและแรงดึงได้จำกัด | แรงยึดเกาะกับเหล็กและคอนกรีตสูงมาก · ทนแรงกดและแรงดึงสูง |
| Void Formation | มีโอกาสเกิด Void สูงจากการหดตัวเมื่อแห้ง (Drying shrinkage) | อัตราการหดตัวต่ำมาก · เติมเต็มสมบูรณ์ · บรรลุ **Zero-void installation** |
| Vibration Damping | ดูดซับแรงสั่นสะเทือนได้ต่ำ | Damping capacity สูงกว่าปูนงวดดั้งเดิมหลายเท่า |
| Total Life Cycle Cost | ค่าวัสดุแรกเริ่มต่ำกว่า แต่เสี่ยงค่าซ่อมบำรุงและค่าเสียโอกาสสูง | ค่าวัสดุสูงกว่า แต่ลดต้นทุนการติดตั้งในสนามลง **40% ถึง 50%** และขจัดงาน Field machining |

**การเตรียม Baseplate แบบ Pre-grouted 5 ขั้น** เพื่อกัน Void ตั้งแต่โรงงานและเลี่ยงการเจียระไนหน้าสัมผัสในสนาม:

1. **Sandblast** พื้นผิวด้านล่างของ baseplate ที่จะสัมผัส epoxy grout ให้เป็น White metal กำจัดสี ไพรเมอร์ สนิม และสเกลออกทั้งหมด
2. **อุดรูกลียว (Tapped holes)** ที่ทะลุผ่านด้านบน เช่น รูยึดฝาครอบคัปปลิ้ง ด้วยสลักเกลียวขนาดที่เหมาะสมและชโลม Never-seize กัน epoxy ไหลเข้าไปอุดรู
3. **ลบมุมหรือขัดมนขอบแนวตั้ง (Radiussed / Chamfered edges)** ของ baseplate ส่วนที่สัมผัส epoxy เพื่อลด Stress concentration ที่อาจทำให้ epoxy แตกร้าว
4. **ล้าง Solvent และขัด Break the glaze** พื้นผิวที่หล่อ epoxy ไว้แล้ว ก่อนวางลงบนฐานราก เพื่อเพิ่มแรงยึดเกาะกับชั้นงวดรอบสอง (Secondary pour)
5. **ปรับระดับด้วย Vertical jackscrews** ที่ตำแหน่ง Anchor bolt ทุกจุด ให้ได้ระนาบแม่นยำก่อนขันยึดและหล่องวดขั้นสุดท้าย

## Shaft Alignment: ทำไม Straightedge และ Dial Indicator ไม่พอ

Shaft alignment (การตั้งศูนย์เพลา) เป็นตัวกำหนดอายุ Coupling, Bearing และ Mechanical Seal โดยตรง วิธีดั้งเดิมมีข้อจำกัดเชิงกลศาสตร์ 7 ประการ

1. **Indicator Bracket Sag** — คานยึด dial indicator โก่งตัวตามน้ำหนักเมื่อระยะ span ของ Coupling กว้าง ทำให้ค่าที่อ่านคลาดเคลื่อน
2. **Reading errors** — Parallax error และการอ่านสเกลหน้าปัดผิด
3. **Math errors** — แปลงค่า TIR และคำนวณความหนา Shims ด้วยสูตรเรขาคณิตด้วยมือ
4. **เวลาติดตั้งและความยุ่งยาก** — ต้องยึดฐานและเซ็ต Dial indicator หลายชุด ใช้เวลานาน
5. **Straightedge resolution ต่ำ** — ละเอียดสูงสุดเพียงประมาณ **4 mils (0.1 mm)** ไม่พอสำหรับเครื่องหมุนเร็วสูง
6. **Dial indicator จำกัดที่ 0.4 mils (0.01 mm)** — ขณะที่ Laser-optic ทำได้ **0.04 mils (0.001 mm)** แม่นกว่า 10 เท่า
7. **ติดตามการเคลื่อนที่ dynamic ไม่ได้** — วัดได้เฉพาะสภาวะ Static/Cold ไม่เห็นการขยายตัวทางความร้อนขณะรันจริง

| วิธีตั้งศูนย์ | ความละเอียด | จุดอ่อนหลัก |
|---|---|---|
| Straightedge / Feeler gauge | ประมาณ **4.0 mils (0.100 mm)** | อาศัยสายตา · หยาบที่สุด |
| Dial Indicator Method | ประมาณ **0.4 mils (0.010 mm)** | ต้องชดเชย Bracket Sag และคำนวณ Shims ด้วยมือ |
| Laser-optic Alignment | **0.04 mils (0.001 mm)** | ต้องมีความรู้เรื่อง Thermal growth และ Tolerance ของ Coupling |

## Alignment Tolerances และ Running TIR ที่เกิน 4,000 RPM

เกณฑ์ความคลาดเคลื่อนในการตั้งศูนย์ (Alignment tolerances) ไม่มีค่าเดียวที่ใช้ได้ทุกเครื่อง แต่แปรผันตามปัจจัยสามข้อ

- **ชนิด Coupling** — Gear, Disc, Elastomeric รองรับ Misalignment ได้ต่างกัน
- **ความเร็วรอบเพลา (RPM)** — ยิ่งรอบสูง เกณฑ์ยิ่งต้องเข้มงวด
- **ระยะห่างระหว่างจุดยืดหยุ่น (Distance between flexing planes)** ของ Coupling แบบ spacer

สำหรับปั๊มที่หมุนเกิน **4,000 RPM** เกณฑ์ Misalignment ต้องคิดจากสเกลตามความเร็วรอบ โดยอ้างอิงค่า Total Reverse Indicator Readings (TIR) ขณะเครื่องทำงาน (Running misalignment) ตามมาตรฐานอุตสาหกรรมปิโตรเคมี:

**Maximum Allowed Running TIR = f(L, P, RPM)**

โดย **L** คือระยะห่างระหว่างผืนระนาบยืดหยุ่น (Flexing planes) หรือระยะระหว่างศูนย์กลางฟันเฟือง (Tooth centers) บน Coupling · **P** คือระยะจากผืนระนาบยืดหยุ่นถึงจุดวัดค่า Indicator · **RPM** คือความเร็วรอบทำงานของเพลา การใช้ L และ P ร่วมกับ RPM ทำให้กำหนดพิกัดยอมรับของ Running TIR ได้ถูกต้อง และกันแรงกระทำ dynamic ส่วนเกินที่อาจลงบนเพลาปั๊ม

## Thermal Growth และการตรวจยืนยันขณะเดินเครื่อง

การตั้งศูนย์ที่สภาวะหยุดทำงาน (Cold/Offline condition) แม้วัดด้วยเลเซอร์แม่นยำแล้วก็ยังไม่พอ เพราะปั๊มและชุดขับเคลื่อนจะขยายตัวทางความร้อน (Thermal growth) ไม่เท่ากันเมื่อเข้าสู่สภาวะทำงาน การคำนวณและชดเชย Thermal growth จึงต้องทำเพื่อตั้งค่า Cold offset ให้เพลาปั๊มและเพลามอเตอร์อยู่ศูนย์ร่วมกันที่อุณหภูมิใช้งานจริง

**Rules of thumb ใช้ไม่ได้ผลในสนาม** — สำหรับปั๊มแบบ Foot-mounted ANSI และ ISO การประมาณจากอัตราส่วนความสูงตามอุณหภูมิที่เพิ่มขึ้นให้ผลคลาดเคลื่อนสูง เพราะแรงดึงรั้งจากระบบท่อ กระแสลมแวดล้อม การระบายความร้อนของโครงสร้าง และความร้อนที่ถ่ายลงฐานราก ล้วนบิดทิศทางการขยายตัวทางความร้อน และการคาดเดาด้วยสูตรอย่างง่ายมักล้มเหลว

ทางออกของโรงงาน Reliability-focused คือ Laser-optic ชนิดรันไทม์ เช่นระบบ **Permalign** ที่ติดเลเซอร์ทรานส์ดิวเซอร์ไว้ที่แท่นรับเรือนปั๊มและเรือนมอเตอร์ แล้วบันทึกเวกเตอร์การเคลื่อนที่ในพิกัด 3 มิติ (X, Y, Z) ต่อเนื่องจากวินาทีแรกที่สตาร์ท (Cold start-up) จนถึงสมดุลความร้อน (Thermal equilibrium) ข้อมูลนี้ใช้ตั้งค่า Cold offset ได้แม่นยำ 100% และผลที่ได้คือ Inner ring กับ Outer ring ไม่เอียงตัดกัน (ไม่มี Edge loading) และ Seal face flutter หายไป ฟิล์มของเหลวระหว่างหน้าซีลจึงเสถียร

## ภาพอธิบาย 12 หน้า

![ภาพอธิบายหน้า 1: แรงดึงรั้งจากระบบท่อที่ส่งผ่าน nozzle เข้าสู่เรือนปั๊ม](img/pump-installation-alignment/p01.jpg)

![ภาพอธิบายหน้า 2: Casing warpage บิดเรือนปั๊มและทำให้แนวแกนลูกปืนเอียงตัดกัน](img/pump-installation-alignment/p02.jpg)

![ภาพอธิบายหน้า 3: Edge loading ที่ขอบเม็ดลูกปืนและฟิล์มน้ำมัน EHD ฉีกขาดจนเกิด Spalling](img/pump-installation-alignment/p03.jpg)

![ภาพอธิบายหน้า 4: Seal face flutter ทำให้หน้าซีลสัมผัสแห้งและเกิดรอยครูด](img/pump-installation-alignment/p04.jpg)

![ภาพอธิบายหน้า 5: Piping away ช่วง 10 ถึง 15 ฟุตสุดท้ายหลัง Grout และ Alignment ขั้นต้น](img/pump-installation-alignment/p05.jpg)

![ภาพอธิบายหน้า 6: วัดระดับหน้าแปลน Discharge ด้วยเกณฑ์ 0.001 นิ้วต่อฟุตในสองทิศทางตั้งฉาก](img/pump-installation-alignment/p06.jpg)

![ภาพอธิบายหน้า 7: ตรวจความขนานหน้าแปลน 0.010 นิ้ว และสลักเกลียวสอดผ่านได้ด้วยมือ](img/pump-installation-alignment/p07.jpg)

![ภาพอธิบายหน้า 8: วัด Shaft deflection ด้วย Dial indicator ขณะขันสลักเกลียวหน้าแปลน](img/pump-installation-alignment/p08.jpg)

![ภาพอธิบายหน้า 9: โพรงอากาศใต้ Baseplate ทำให้เกิด Resonant vibration ขยายเกิน 2.5 เท่า](img/pump-installation-alignment/p09.jpg)

![ภาพอธิบายหน้า 10: เปรียบเทียบ Cementitious Grout กับ Epoxy Grout เรื่อง Void และ Damping](img/pump-installation-alignment/p10.jpg)

![ภาพอธิบายหน้า 11: ห้าขั้นตอนเตรียม Baseplate แบบ Pre-grouted รวมถึง Vertical jackscrews](img/pump-installation-alignment/p11.jpg)

![ภาพอธิบายหน้า 12: Laser-optic Alignment ละเอียด 0.04 mils และการชดเชย Thermal Growth แบบ Real-time](img/pump-installation-alignment/p12.jpg)

## Field Checklist ก่อนส่งมอบงานติดตั้ง

1. หน้าแปลน Discharge ได้ระดับไม่เกิน **0.001 นิ้วต่อฟุต (ประมาณ 0.1 mm/m)** ในสองทิศทางที่ทำมุม 90°
2. ความไม่ขนานของหน้าแปลน suction และ discharge ไม่เกิน **0.010 นิ้ว (0.25 mm)** ที่หน้าสัมผัสปะเก็น
3. สลักเกลียวหน้าแปลนสอดผ่านรูได้ด้วยมือทุกตัว · ขันแบบ Crisscross ตาม Torque และทา Anti-seize ทุกเกลียว
4. Shaft deflection ขณะขันสลักเกลียวมีค่า TIR ไม่เกิน **0.002 นิ้ว (0.05 mm)**
5. มีท่อตรงก่อนหน้าแปลน suction อย่างน้อย **5–10D** และมี Pipe support รับน้ำหนักท่อเอง
6. Baseplate หล่องวดแบบ Zero-void · ตรวจไม่มี Void ใต้ขา และไม่มี Resonant vibration ที่ขยายเกิน **2.5 เท่า**
7. ตั้งศูนย์ด้วย Laser-optic ที่ความละเอียด **0.04 mils (0.001 mm)** · สำหรับปั๊มเกิน **4,000 RPM** ยืนยัน Running TIR ตาม f(L, P, RPM)
8. ตั้งค่า Cold offset จากการชดเชย Thermal growth แล้วบันทึกค่าไว้เป็น Baseline ของเครื่อง
9. Temporary mechanical strainer ถูกถอดออกหลังล้างท่อ และ Drop-out spool piece ติดตั้งเรียบร้อย

## คำถามที่พบบ่อย

### ต้องใช้เกณฑ์อะไรตัดสินว่า Pipe Strain หมดไปแล้ว

ผ่านทั้งสามข้อ: หน้าแปลน Discharge ได้ระดับไม่เกิน 0.001 นิ้วต่อฟุต (ประมาณ 0.1 mm/m), ความไม่ขนานไม่เกิน 0.010 นิ้ว (0.25 mm), และขณะขันสลักเกลียวหน้าแปลนเพลาปั๊มโก่งไม่เกิน 0.002 นิ้ว (0.05 mm) TIR

### ทำไมตั้งศูนย์ด้วย Laser แล้วยังต้องชดเชย Thermal Growth

เพราะการวัดทำที่สภาวะ Cold ทั้งที่เรือนปั๊มและมอเตอร์ขยายตัวไม่เท่ากันเมื่อร้อน วิธี Rules of thumb จากอัตราส่วนความสูงให้ผลคลาดเคลื่อนสูงจากอิทธิพลของท่อ ลมแวดล้อม และฐานราก จึงต้องวัดเวกเตอร์ 3 มิติขณะเดินเครื่องเพื่อตั้ง Cold offset

### ปั๊มรอบสูงควรใช้ Tolerance ของ Alignment เท่าใด

ไม่มีค่าคงที่ ขึ้นกับชนิด Coupling, ความเร็วรอบ และระยะห่างระหว่างจุดยืดหยุ่น L · สำหรับปั๊มเกิน 4,000 RPM ให้ใช้ Running TIR ตามฟังก์ชันของ L, P และ RPM แทนการอ้างค่า TIR คงที่

## แหล่งอ้างอิง

- คู่มือแนวทางปฏิบัติทางวิศวกรรม: การติดตั้ง Centrifugal Pump ระบบท่อ ฐานรองรับ และการตั้งศูนย์เพลาเพื่อยืดอายุการใช้งานและเพิ่มค่า MTBF (ชุดเดียวกับภาพอธิบาย 12 หน้าในบทความนี้)
- ANSI/API 610 / ISO 13709 — ข้อกำหนด Nozzle Load, Baseplate และ Alignment สำหรับ Centrifugal Pump
- ตารางเทียบ Cementitious Grout กับ Epoxy Grout และขั้นตอน Pre-grouted Baseplate (Stay-Tru)
- ข้อมูลสถิติ MTBF โรงงานทั่วไป 1.1 ถึง 3.9 ปี เทียบ Best-in-Class 8.6 ปี
