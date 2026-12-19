---
slug: pump-downhill-and-venting
title: Pumping Downhill: 2 กับดัก Siphon Effect และ Air Pocket ที่ต้องระวังก่อนเดินปั๊ม
description: สรุปจากคู่มือหน้า 50–51 และ 44–45 ว่าการสูบน้ำลงเนินทำให้ Static Head กลายเป็น Negative Static Head หลังเริ่มเดินปั๊ม ต้องจัดการ Siphon Effect, Backflow และ Air Pocket ด้วย ARV/VARV และเลือก Isolation Valve แทน Check Valve ทั่วไปอย่างไร พร้อมแนวป้องกัน Water Hammer และท่อยุบตัว
cluster: install
cluster_label: การติดตั้ง & ระบบท่อ
primary_query: สูบน้ำลงเนินแล้วเกิด Siphon Effect ต้องไล่อากาศและเลือกวาล์วกันไหลย้อนอย่างไร
cover: img/pump-downhill-and-venting.jpg
tags: Pumping Downhill, Air Release Valve, Siphon Effect, Negative Static Head, Water Hammer, Check Valve, Venting
order: 76
date_published: 2026-12-19
date_modified: 2026-12-19
author: ปฏิภาณ สุขเสงี่ยม
role: Product Manager — EPS, Siamraj Public Company Limited
---
> **ข้อแนะนำการใช้งานและคำศัพท์เฉพาะ:** เอกสารฉบับนี้คงคำศัพท์เฉพาะทางวิศวกรรม ชื่ออุปกรณ์ และศัพท์เทคนิคมาตรฐานเป็นภาษาอังกฤษแบบทับศัพท์ (เช่น *Negative Static Head*, *Siphon Effect*, *Air Release Valve (ARV)*, *VARV*, *Water Hammer*, *Gas Pocket*, *Mechanical Seal*, *Suction Line*) เพื่อให้ตรงกับคู่มืออ้างอิงต้นฉบับและใช้สื่อสารหน้างานได้อย่างแม่นยำ

สรุปเนื้อหาจากชุดคู่มือ **Pump Handbook Series** ในหัวข้อ *Pumping Downhill* (*Pump & System Troubleshooting.pdf* หน้า 50–51) และ *Venting Pump Systems* (*CENTRIFUGAL PUMPS HANDBOOK.pdf* หน้า 44–45 รวมถึงแนวปฏิบัติเพิ่มเติมจาก *Pump Maintenance and Reliability.pdf*)

---

## ส่วนที่ 1: Pumping Downhill (การสูบจ่ายลงสู่ระดับที่ต่ำกว่า)

### 1. ลักษณะงานและการประยุกต์ใช้ (Applications)
**Downhill Pumping** พบได้ในหลายรูปแบบของงานวิศวกรรมระบบท่อ ได้แก่:
- **Ocean Outfalls:** การสูบน้ำเสียที่บำบัดแล้ว (Effluent) ลงทะเลผ่านท่อส่งที่มีความยาวหลายไมล์ ซึ่ง Pump ต้องสร้างแรงดันเพื่อเอาชนะ **Pipe Friction Loss** ที่อัตราการไหลที่ต้องการ
- **Commercial Building HVAC:** ระบบ Heating และ Cooling แบบ **Closed-Circulating System** ซึ่งขนาด Pump ถูกออกแบบมาเพื่อชดเชย **Friction Loss** ในระบบ
- **Raw Water & Wastewater Pump Stations:** ระบบที่ซับซ้อนกว่า โดยต้องสูบจากแหล่งน้ำข้ามจุดที่สูงกว่า (เช่น คันกั้นน้ำหรือ **River Levee**) แล้วจ่ายลงสู่ปลายทางที่ระดับต่ำกว่า ทำให้เกิดความแตกต่างระหว่าง **Initial Priming Head** (ช่วงเริ่มเดินเครื่อง) และ **Operating Head** (ช่วงเดินเครื่องปกติ)

---

### 2. พฤติกรรมทางชลศาสตร์และปัญหาเมื่อหยุดเครื่อง
ในระบบภูมิประเทศที่มีเนินสูงและหุบเขา (Undulating Terrain) โดยมีจุดสูงสุดอยู่ที่ **Point A** และปลายทางที่ต่ำกว่าอยู่ที่ **Point D**:
- **Start-up / Priming Head:** ช่วงเริ่มเดินเครื่อง Pump ต้องเอาชนะ **Static Head** ณ จุดสูงสุด (Point A) ให้ได้ก่อน
- **Operating Condition & Siphon Effect:** เมื่อน้ำเต็มท่อแล้ว **Static Head** จะกลายเป็น **ค่าลบ (Negative Static Head)** ตามทฤษฎี **Siphon Effect** จะช่วยดึงให้น้ำไหลได้เองจนถึงอัตราการไหลค่าหนึ่ง (\\(Q\\))
- **ปัญหา Backflow / Gravity Flow หลังหยุด Pump:** เนื่องจากปลายทาง (Point D) ต่ำกว่าแหล่งน้ำด้านดูด น้ำอาจไหลผ่าน Pump ที่หยุดทำงานแล้วต่อไปยังท่อด้านส่งได้ หากใช้ **Swing Check Valve** หรือ **Ball Check Valve** ทั่วไป (เป็นสภาวะที่ต้องหลีกเลี่ยง)
  - **แนวทางแก้ไข:** ใช้ **Actuator-Controlled Plug Valve** หรือ **Ball Valve** แทน Check Valve เพื่อให้ทำหน้าที่เป็น **Isolation Valve** ปิดกั้นการไหลทันทีที่หยุด Pump หรือใช้ **Controlled Closing Check Valve** ร่วมกับ **Surge Relief Valve**

---

### 3. การไล่อากาศและการป้องกันท่อยุบตัว (ARVs & VARVs)

| อุปกรณ์ | ตำแหน่งติดตั้ง | หน้าที่และหลักการออกแบบ |
| :--- | :--- | :--- |
| **Air Release Valves (ARVs)** | จุดสูงของแนวท่อ (**Points A, B, C**) | • ระบายอากาศออกจากท่อระหว่าง **Initial Filling** และการเติมน้ำใหม่หลังระบายทิ้ง<br>• ระบาย **Entrained Air** ที่แยกตัวออกจากน้ำดิบหรือน้ำเสียระหว่างเดินเครื่องและลอยไปสะสมที่จุดสูง<br>• ต้องควบคุม **Filling Flow Rate** (ด้วย **Discharge Throttling** หรือ **Variable Speed**) ให้สอดคล้องกับขนาดท่อและความชัน เพื่อให้อากาศหนีออกได้ทัน |
| **Combination Vacuum & Air Release Valves (VARVs)** | จุดสูงของแนวท่อ (**Points A, B, C**) | • เมื่อ Pump หยุดทำงานและวาล์วด้านส่งปิดขณะที่ปลายทาง Point D เปิดอยู่ น้ำจะไหลลงตามแรงโน้มถ่วง ทำให้เกิด **Vacuum** หรือ **Vapor Cavity** ในท่อ จนอาจเกิดความต่างของความดันที่เกินกว่า **Collapse Threshold** ของท่อ<br>• **VARVs** จะเปิดรับอากาศจากบรรยากาศเข้าสู่ท่อเพื่อลด Vacuum (ทำให้น้ำบางส่วนระบายออกที่ Point D) และระบายอากาศออกอีกครั้งเมื่อเริ่มเดินเครื่องใหม่<br>• **ทางเลือกอื่น:** ติดตั้งวาล์วควบคุมระยะไกล (**Remotely Controlled Valve**) ที่ Point D เพื่อปิดพร้อมกับการหยุด Pump |

---

### 4. Surge Pressure และเกณฑ์การเลือก Pump
- **Water Hammer & Surge Analysis:** การหยุดการไหลในระบบ Downhill Pumping อาจก่อให้เกิด **Pressure Surges** หรือ **Water Hammer** ที่รุนแรง จึงต้องออกแบบระบบลดแรงกระแทกทั้งกรณี **Normal Shutdown** และ **Power Failure Shutdown** (แนะนำให้ผู้เชี่ยวชาญเฉพาะทางทำการวิเคราะห์ระบบ)
- **เกณฑ์การเลือก Constant Speed Pump:** ต้องพิจารณา **System Head Curves** ทั้งเส้น **Start-up/Priming Head** และเส้น **Operating Conditions** โดย Pump ความเร็วรอบคงที่จะใช้ได้ก็ต่อเมื่อผ่านเงื่อนไขทั้ง 2 ข้อนี้:
  1. สามารถจ่ายอัตราไหลสำหรับการเติมท่อเริ่มต้นที่ **Stationary Priming Head** ได้
  2. สามารถรักษา **Design Flow** ที่ **Operating Head** ได้
  - *หากไม่ผ่านเกณฑ์ทั้งสองข้อ ต้องเลือกใช้ **Variable Speed Pump***

---

## ส่วนที่ 2: ระบบ Venting ใน Pump Systems

### 1. ทำไมระบบ Venting จึงมักถูกมองข้ามและเกิดความเสียหายแฝง?
เมื่อติดตั้ง **Horizontal End-Suction Pump** (หรือติดตั้งกลับหลังการซ่อมบำรุง) หากเปิด **Suction Valve** ในขณะที่ **Discharge Valve** ยังปิดอยู่หรือมีแรงดันต้านด้านส่ง น้ำจะไหลเข้าเติม Pump ได้เพียงแค่ระดับขอบบนของ **Suction Pipe** เท่านั้น เนื่องจากอากาศไม่มีทางออก จึงถูกอัดตัวเล็กน้อยตามแรงดันด้านดูดและหลงเหลือเป็น **Gas Pocket** ขนาดใหญ่ภายใน **Casing** (แม้ภายนอกจะดูเหมือนว่า Pump "Primed" แล้วก็ตาม)

- **ผลกระทบต่อ Mechanical Seal:** **Gas Pocket** ไม่ได้ทำให้พังทันทีในครั้งแรก แต่จะทำให้ **Seal Face** เกิดความเสียหายสะสมทุกครั้งที่ Start Pump ในสภาพที่น้ำไม่เต็มห้องซีล (เช่น หาก Mechanical Seal เสียทุกๆ 1 ปี ผู้ใช้งานมักเข้าใจว่ามีอายุการใช้งาน 1 ปี ทั้งที่ความจริงอาจพังทุกครั้งที่ Start หลังมีการระบายน้ำออกจากระบบ)
- **ผลกระทบต่อ Sealless Pump:** การเดินเครื่องเพียงช่วงสั้นๆ โดย Vent ไม่สมบูรณ์จะทำให้ **Bearing** ทำงานแบบแห้ง (**Run Dry**):
  - **Carbon Graphite Bearings:** เกิดการสึกหรออย่างรวดเร็ว
  - **SiC (Silicon Carbide) Bearings:** อุณหภูมิจะพุ่งสูงขึ้นอย่างรวดเร็ว และเมื่อ Vent จนน้ำไหลเข้าเต็มในภายหลัง จะเกิด **Thermal Shock** ทำให้วัสดุแข็งแต่เปราะอย่าง SiC แตกหัก และเศษคมของ Bearing จะสร้างความเสียหายต่อเนื่องต่อชิ้นส่วนภายใน Pump

---

### 2. แนวทางการออกแบบเพื่อป้องกัน Gas Pocket
1. **ระบบต้องสามารถ Vent ได้สมบูรณ์:** จัดให้มี **Vent Valve** ในจุดที่สามารถปล่อยของเหลวหรือก๊าซออกสู่บรรยากาศได้อย่างปลอดภัย
2. **ห้ามมี High Points ใน Suction Line:** แนวท่อด้านดูดต้องลาดเอียงขึ้นต่อเนื่องจากแหล่งจ่ายเข้าหา Pump หรือวางในแนวราบอย่างสมบูรณ์ และต้องใช้ **Eccentric Reducer** แบบ **Flat Side Up**
   - *หมายเหตุ:* ท่อดูดแนวยาวที่ออกแบบให้ราบอาจเกิด **Local High Spots** สูงกว่าปลายท่อหลายเท่าของขนาดท่อได้ จากความผิดพลาดขณะติดตั้งหรือการทรุดตัว/เลื่อนของ **Pipe Supports** ในภายหลัง หากหลีกเลี่ยง High Spot ไม่ได้ ต้องต่อท่อ Vent จากจุดนั้นกลับไปยัง **Vapor Space** ของ **Supply Vessel**
3. **ข้อควรระวังในการเจาะรู Check Valve Flapper:** ในระบบที่มีแรงดันค้างด้านส่งตลอดเวลา (**Pressurized Discharge System**) แม้ขณะ Pump หยุดทำงาน ผู้ใช้งานบางรายเลือกเจาะรูเล็กๆ ที่ **Check Valve Flapper** เพื่อช่วย Vent แต่เทคนิคนี้ **ไม่เหมาะกับกลยุทธ์การทำงานทั่วไปส่วนใหญ่**
4. **ข้อควรระวังกรณี Air Pocket ในท่อดูดและขณะ Pump กำลังหมุน:**
   - Air Pocket ที่ค้างในท่อดูดภายใต้สภาวะ **Partial Vacuum** จะขยายตัวและลดพื้นที่หน้าตัดการไหล ทำให้ Pump ขาดน้ำ (**Starving**) หรือสูญเสีย Prime
   - **ห้ามเปิด Vent Valve บน Volute ขณะ Pump กำลังเดินเครื่อง** เพราะน้ำที่หนักกว่าจะถูกเหวี่ยงออกไปที่ขอบนอก ส่วนอากาศจะถูกกักอยู่บริเวณศูนย์กลางของ **Impeller** หากสงสัยว่ามีอากาศค้างให้ **หยุด Pump -> เปิดและปิด Vent Valve -> Start Pump ใหม่ทันที**

---

### 3. ขั้นตอนการ Vent สำหรับระบบที่ไล่อากาศยาก (Hard-to-Vent Systems)
*(อ้างอิงขั้นตอนโดย Michael D. Smith, พฤศจิกายน 1993 — ใช้ในกรณีที่ Pump ว่างเปล่า และทั้ง Suction Valve และ Discharge Valve ปิดอยู่)*

1. **Open Suction Valve:** เปิดวาล์วด้านดูด (น้ำจะไหลเข้าเติมใน Pump บางส่วน)
2. **Close Suction Valve:** ปิดวาล์วด้านดูด
3. **Open Discharge Valve:** เปิดวาล์วด้านส่ง (เมื่อความดันปรับสมดุลเท่ากัน อากาศที่ค้างอยู่จะลอยตัวขึ้นไปใน **Discharge Piping**)
4. **Open Suction Valve:** เปิดวาล์วด้านดูดอีกครั้ง (เพื่อให้น้ำเข้าแทนที่จนเต็มสมบูรณ์)
5. **Start Pump:** เริ่มเดินเครื่อง

## คำถามที่พบบ่อย

### ทำไมการสูบจ่ายลงสู่ระดับต่ำกว่าจึงมีปัญหา Siphon Effect หลังหยุดปั๊ม และควรแก้อย่างไร

บทความระบุว่า Siphon Effect เป็น 1 ใน 2 กับดักที่ต้องระวัง เมื่อน้ำเต็มท่อ Static Head จะกลายเป็นค่าลบตามทฤษฎี Siphon Effect จึงช่วยดึงให้น้ำไหลได้เองจนถึงอัตราการไหลค่าหนึ่ง และหลังหยุดปั๊มน้ำอาจไหลผ่านปั๊มต่อไปยังท่อด้านส่งหากใช้ Swing Check Valve หรือ Ball Check Valve ทั่วไป ซึ่งเป็นสภาวะที่ต้องหลีกเลี่ยง แนวทางแก้ไขคือใช้ Actuator-Controlled Plug Valve หรือ Ball Valve แทน Check Valve เพื่อทำหน้าที่เป็น Isolation Valve ปิดกั้นการไหลทันทีที่หยุดปั๊ม หรือใช้ Controlled Closing Check Valve ร่วมกับ Surge Relief Valve

### ระบบ Venting ที่ไม่สมบูรณ์ส่งผลต่อ Mechanical Seal และ Sealless Pump อย่างไร

Gas Pocket ที่หลงเหลือใน Casing ไม่ได้ทำให้ Mechanical Seal พังทันทีในครั้งแรก แต่ทำให้ Seal Face เสียหายสะสมทุกครั้งที่ Start ในสภาพน้ำไม่เต็มห้องซีล และบทความยกตัวอย่างว่าหาก Mechanical Seal เสียทุกๆ 1 ปี ผู้ใช้อาจเข้าใจผิดว่ามีอายุการใช้งาน 1 ปี สำหรับ Sealless Pump การเดินเครื่องช่วงสั้นๆ โดย Vent ไม่สมบูรณ์ทำให้ Bearing ทำงานแบบ Run Dry โดย Carbon Graphite Bearings สึกหรออย่างรวดเร็ว และ SiC Bearings มีอุณหภูมิพุ่งสูงขึ้นจนเกิด Thermal Shock แตกหักเมื่อน้ำไหลเข้าเต็มภายหลัง

### เกณฑ์เลือก Constant Speed Pump สำหรับระบบ Pumping Downhill มี 2 ข้ออะไรบ้าง

ต้องพิจารณา System Head Curves ทั้งเส้น Start-up/Priming Head และเส้น Operating Conditions โดย Pump ความเร็วรอบคงจะใช้ได้ก็ต่อเมื่อผ่านเงื่อนไข 2 ข้อ คือสามารถจ่ายอัตราไหลสำหรับการเติมท่อเริ่มต้นที่ Stationary Priming Head ได้ และสามารถรักษา Design Flow ที่ Operating Head ได้ หากไม่ผ่านเกณฑ์ทั้ง 2 ข้อ ต้องเลือกใช้ Variable Speed Pump
