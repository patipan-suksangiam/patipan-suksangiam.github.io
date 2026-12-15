---
slug: pump-types-materials-reliability
title: ชนิดปั๊มและวัสดุตามงานเฉพาะทาง: API 610 vs ANSI B73.1 และ LCC ที่ CapEx ไม่ใช่ตัวตัดสิน
description: CapEx เป็นแค่ 10–15% ของ LCC แต่ OpEx กิน 40–50% และค่าซ่อมกับ Downtime กินอีก 30–40% บทความนี้เทียบ API 610 กับ ANSI B73.1 ใน 7 ประเด็น ตารางปั๊มเฉพาะทาง Mag Drive Canned Slurry VTP พร้อมค่า Critical Speed 15–25% และภาพอธิบาย 12 หน้า
cluster: standard
cluster_label: มาตรฐาน วัสดุ & ซีล
primary_query: ปั๊ม API 610 กับ ANSI B73.1 ต่างกันอย่างไร
cover: img/pump-types-materials-reliability.jpg
tags: API 610, ANSI B73.1, ANSI Plus, Pump Types, Vespel CR-6100, Vertical Turbine, Slurry
order: 49
date_published: 2026-12-15
date_modified: 2026-12-15
author: ปฏิภาณ สุขเสงี่ยม
role: Product Manager — EPS, Siamraj Public Company Limited
---
เลือกชนิดปั๊มจากราคาซื้อเป็นกับดักทางเศรษฐศาสตร์ เพราะ CapEx คิดเป็นเพียง **10–15%** ของ LCC ขณะที่ค่าไฟ (OpEx) กิน **40–50%** และค่าซ่อมกับ Downtime กินอีก **30–40%** การเทียบมาตรฐาน API 610 กับ ANSI B73.1 ใน 7 ประเด็นจึงเป็นจุดเริ่มของการเลือกปั๊มให้ MTBF ไปถึง 8.6 ปี

## LCC และต้นทุนที่มองไม่เห็น

| องค์ประกอบ LCC | สัดส่วน |
|---|---|
| CapEx (จัดซื้อ + ติดตั้ง) | 10–15% |
| OpEx (พลังงาน) | 40–50% |
| Maintenance + Unplanned Downtime | 30–40% |

- Mechanical Seal เป็นต้นเหตุ **70%** ของเหตุการณ์ปั๊มเสีย และกินงบซ่อมเครื่องจักรหมุน **50 เซนต์ของทุก 1 ดอลลาร์** · ค่าซ่อมต่อครั้ง **$5,600** (ปั๊ม 29 hp / 400 เครื่อง) ถึง **$10,287** (ปั๊ม 73 hp / 2,754 เครื่อง)
- สาเหตุอันดับสองคือ Bearing Distress จากน้ำใน Lubricant
- ยืด MTBF 12 → 18 เดือน ให้ผลประหยัด **$2,500/ปี/เครื่อง** ซึ่งมากกว่าส่วนต่างราคาที่ต้องจ่ายเพื่ออัปเกรดจากปั๊ม ANSI ธรรมดาเป็น Medium-Duty (ANSI Plus)

## API 610 vs ANSI B73.1: 7 ประเด็น

| หัวข้อ | API 610 (Refinery / Heavy Duty) | ANSI B73.1 (Chemical Process) |
|---|---|---|
| Corrosion Allowance | หนาเปลือกขั้นต่ำ **3 mm (0.12")** | ค่าเผื่อมาตรฐานต่ำกว่า |
| Permissible Nozzle Loads | สูงกว่า ANSI หลายเท่า | ต่ำกว่า เสี่ยง Casing Distortion / Misalignment |
| Stuffing Box | Big Bore รองรับ Cartridge Seal ตาม API 682 และ Flush ประสิทธิภาพสูง | ห้องแคบ จำกัดชนิดและขนาด Seal |
| Wear Rings | มี Replaceable Wear Rings ทั้งฝั่ง Impeller และ Casing | มักไม่มีเป็นมาตรฐาน (ต้องเปลี่ยน Impeller/Casing เมื่อสึก) |
| Mounting | **Centerline Mount** | **Foot Mount** |
| Bearing Housing Seal | Non-contacting Labyrinth หรือ Magnetic Seal | Elastomeric Lip Seal |
| Bearing Style | Heavy-duty Duplex Angular Contact 40° · L10h > **25,000 ชั่วโมง** | Medium/Light-duty ค่า L10h ต่ำกว่า |

**ทำไม Centerline Mount สำคัญกับงานร้อน:** ขายึดอยู่บนแนวศูนย์เพลา การขยายตัวทางความร้อนจึงขึ้น-ลงสมดุลรอบแนวเพลา ไม่ทำให้ศูนย์เพลาเอียง ส่วน Foot Mount ขยายตัวจากฐานด้านล่างดันเพลาขึ้นทางเดียว เกิด Angular + Parallel Misalignment จน Bearing และ Seal รับ Bending Moment เกิน

## ANSI Plus: อัปเกรดปั๊ม ANSI ให้ใกล้เคียง API

1. **Magnetic Shaft Seal แทน Lip Seal** — Lip Seal มีอายุเฉลี่ยเพียง **645–1,844 ชั่วโมง** และขีดข่วนเพลา
2. **Expansion Chamber แทน Breather** — กันอากาศชื้นถูกดูดเข้า Bearing Housing ขณะ Thermal Cycling
3. **Magnetic Oil Plug** — ดักเศษโลหะแม่เหล็กก่อนไปทำร้าย Raceway
4. **Sight Window แทน Constant Level Lubricator** — เห็นระดับและความสะอาดของน้ำมันจริง

เหตุผลที่ต้องปิด Bearing Housing ให้แน่น: น้ำในน้ำมันเพียง **20 ppm (0.002%)** ลด Fatigue Life **48%** · 140 ppm → **54%** · 3.0% → **78%** · 6.0% → **83%**

## ปั๊มเฉพาะทาง: จุดที่ต้องระวังในแต่ละชนิด

| ชนิด / มาตรฐาน | จุดเด่น | จุดที่ต้องระวัง |
|---|---|---|
| **Axially Split (BB1/BB2)** Double Suction | Net Axial Thrust ~0 · NPSHr ต่ำ · ถอดฝาบนตรวจ Rotor ได้โดยไม่ถอดท่อ | ต้องวางแนวท่อให้รับ Nozzle Load ได้ตามที่ออกแบบ |
| **Radially Split (OH2, BB8)** | งานอุณหภูมิและความดันสูง · ใช้ Confined Gasket ที่รอยต่อ | Gland/Seal ต้องออกแบบให้รองรับ Thermal Growth |
| **Barrel / Double Case (BB5, VS6)** | API 610 ข้อ 2.2.4: Suction Casing ต้องรับแรงดันได้เท่า Discharge Casing | ตรวจ Bore/Barrel clearance ตอน overhaul |
| **Mag Drive / Canned Motor** | ไม่มี Seal รั่ว · เหมาะสารพิษ/ระเหยง่าย | **ไม่ทน Pipe Strain เลย** — Outer Magnet Carrier ขาด Concentricity แล้วขูด Containment Shell · Sleeve Bearing ใช้ SiC + ต้องมี Thermocouple, Dry-run Switch, Vibration, Axial Displacement Sensor · งานร้อนใช้ Jacket |
| **Slurry / Solids** | Elastomer-lined หรือ High-Chromium Iron · ช่องทางไหลใหญ่ | มี Efficiency Penalty · Vibration Limit ยอมได้ **2 เท่า** ของปั๊มน้ำสะอาด Horizontal |
| **Vertical Turbine (VTP)** | ใช้พื้นที่น้อย · VS1/VS2/VS6 | Column & Bowl ต้องเป็น **Bolted Design** (API 610 ข้อ 2.2.14 ห้าม Screwed Bowl) · Speed Separation Margin **15–25%** จาก Critical Speed · ระวัง Net Down-thrust · ต้องมี **Degassing Hole** ที่จุดสูงสุดของ Seal Housing |

## Critical Speed ของเพลายาวใน Vertical Pump

`Nc = (n²π / 2L²) · √(E·I·g / w) · √(1 + T·L² / (n²π²·E·I))`

- `n` = ลำดับโหมด (n=1 คือ 1st Critical Speed) · `L` = Bearing Span (นิ้ว) · `g` = 386 in/s² · `E` = 30×10⁶ lb/in² สำหรับเหล็กกล้า · `I` = โมเมนต์ความเฉื่อย (in⁴) · `T` = แรงดึงตามแนวแกน (lb) · `w` = น้ำหนักต่อหน่วยความยาว (lb/in)
- ออกแบบให้รอบทำงานต่ำกว่า **1st Free-Free Critical Speed อย่างน้อย 15%** และไม่ทำงานค้างระหว่าง 1st กับ 2nd Critical Speed

## วัสดุ: Vespel CR-6100 และ Lomakin Effect

**DuPont Vespel CR-6100** (PFA เสริมใยคาร์บอนแบบถักทิศทางเดียว) ใช้ทำ Wear Ring, Throat Bushing, Inter-stage Bushing, Line Shaft Bearing — สัมประสิทธิ์ความเสียดทานต่ำ ขจัด Pump Seizure ได้ และ **ลด Internal Running Clearance ลงได้ 50% หรือมากกว่า** จากค่ามาตรฐาน API-610

ผลทางฟิสิกส์คือ **Lomakin Effect**: ช่องว่างที่แคบลงทำให้แรงดันต่างสร้าง hydrodynamic stiffness (Kx) และ damping (Cx) ในแนวรัศมี Wear Ring กลายเป็น Liquid Bearing ช่วยประคองเพลา ลดการแกว่งและ Vibration ทั้งปั๊ม Horizontal และแนวตั้ง

**Wear Ring โลหะ:** ต่างชนิดกันและต่างความแข็ง **≥ 150 BHN** · ทำร่อง Spiral ขวา กว้าง **3/32" (2.2 mm)** ลึก **1/32" (0.7 mm)** ระยะ **3 ร่อง/นิ้ว** (pitch 8 mm) บนตัวที่อ่อนกว่า · **Vane Tip Clearance ≥ 4%** (Diffuser) / **≥ 6%** (Volute) ของรัศมี Impeller สำหรับ High Energy Pump (Head > 900 ft, Ns < 1,300)

## Lubrication, Seal และการติดตั้ง

- **Lubricant:** Rolling Element ใช้ **ISO VG 68 Mineral** (ห้าม ISO VG 32 เพราะฟิล์มบางเกิน) · Sleeve Bearing ใช้ **ISO VG 32** · Housing ที่มีทั้งสองแบบใช้ **PAO/Diester ISO VG 32 หรือ 46**
- **Oil Mist (Dry-Sump / Closed-Loop ตาม API 610):** ลดอัตรา Bearing เสียได้ถึง **75%**
- **Cage Polyamide (P-suffix):** ห้ามใช้ (อ่างน้ำมัน **≤ 100 °C / 212 °F** และ Vibration Analyzer จับไม่ได้) → ใช้ **Machined Brass (M)** หรือ **Stamped Steel (J)**
- **ห้ามฉีดน้ำเย็นรด Bearing Housing ที่ร้อน** — Outer Ring หดเร็ว Inner Ring ยังขยาย → Excessive Internal Preload → Catastrophic Failure
- **Seal Face material:** Carbon 1,280 N/mm² (Hardness) / 310 Compressive / 14 W/mK / 4.5×10⁻⁶ · SiC 25,000 / 3,500 / 84 / 4.3 · WC 15,000 / 5,000 / 70–82 / 5.2 · SiC-C 3,100 / 800 / 70 / 4.5
- **O-ring** แบบไดนามิกต้องบีบแนวรัศมี **10–15%** · อุณหภูมิเกินขีด Elastomer เปลี่ยนเป็น **PTFE Wedge / V-ring**
- **Plan 23 vs Plan 32:** Plan 23 ใช้ Pumping Ring/Screw หมุนของเหลวใน Seal Chamber ผ่าน Heat Exchanger (ประหยัดพลังงานมาก) · Plan 32 ฉีดของเหลวสะอาดภายนอก แรงดันต้องสูงกว่า Seal Chamber **5–15 psi**
- **ท่อ:** Field-fit **10–15 ฟุตสุดท้าย** หลัง Grout · Parallelism ≤ **0.010" (0.25 mm)** · โบลต์สอดด้วยมือ · **Shaft Deflection ≤ 0.002" (0.05 mm) TIR** ขณะขัน · Temporary Cone Strainer + Spool piece
- **Alignment:** Laser-Optic ยอมคลาดเคลื่อน **0.04 mils (0.001 mm)** · Permalign ตรวจ On-stream Alignment ชดเชย Thermal Growth
- **Epoxy Grout:** Sandblast ถึง White Metal · ขอบ Baseplate ลบมุมลด Stress Concentration · Grout Zero Voids ลดต้นทุนติดตั้งหน้างาน **40–50%**

## ภาพอธิบาย 12 หน้า

![ภาพอธิบายหน้า 1: การเลือกชนิดปั๊มตามสภาวะงานและความน่าเชื่อถือ](img/pump-types-materials-reliability/p01.jpg)

![ภาพอธิบายหน้า 2: องค์ประกอบ LCC ที่ CapEx เป็นเพียงส่วนน้อย](img/pump-types-materials-reliability/p02.jpg)

![ภาพอธิบายหน้า 3: ความแตกต่างระหว่าง API 610 กับ ANSI B73.1](img/pump-types-materials-reliability/p03.jpg)

![ภาพอธิบายหน้า 4: Centerline Mount กับการขยายตัวทางความร้อนของปั๊มร้อน](img/pump-types-materials-reliability/p04.jpg)

![ภาพอธิบายหน้า 5: การอัปเกรด ANSI Plus Power End](img/pump-types-materials-reliability/p05.jpg)

![ภาพอธิบายหน้า 6: ปั๊ม Axially Split และ Radially Split ในงานโรงกลั่น](img/pump-types-materials-reliability/p06.jpg)

![ภาพอธิบายหน้า 7: Magnetic Drive และ Canned Motor Pump กับข้อจำกัด Pipe Strain](img/pump-types-materials-reliability/p07.jpg)

![ภาพอธิบายหน้า 8: Slurry Pump และวัสดุทนการขัดสี](img/pump-types-materials-reliability/p08.jpg)

![ภาพอธิบายหน้า 9: Vertical Turbine Pump กับ Critical Speed และ Down-thrust](img/pump-types-materials-reliability/p09.jpg)

![ภาพอธิบายหน้า 10: Wear Ring แบบ Vespel CR-6100 กับ Lomakin Effect](img/pump-types-materials-reliability/p10.jpg)

![ภาพอธิบายหน้า 11: ระบบหล่อลื่น Bearing และ Seal Flush Plan](img/pump-types-materials-reliability/p11.jpg)

![ภาพอธิบายหน้า 12: การติดตั้ง ตั้งศูนย์ และ Epoxy Grout ให้ปั๊มอยู่ตัว](img/pump-types-materials-reliability/p12.jpg)

## คำถามที่พบบ่อย

### ปั๊ม ANSI ใช้แทน API 610 ได้ไหม

ได้ในงานภาระเบาถึงกลาง แต่จะเสียเปรียบเรื่อง Corrosion Allowance, Nozzle Load, ห้อง Seal และ Wear Ring ถ้าต้องการความน่าเชื่อถือใกล้เคียง ให้เลือกแบบ ANSI Plus ที่มี Magnetic Shaft Seal, Expansion Chamber, Magnetic Oil Plug และ Sight Window

### ทำไม Centerline Mount จึงเหมาะกับปั๊มอุณหภูมิสูง

เพราะขายึดอยู่บนแนวศูนย์เพลา ความร้อนจึงขยายขึ้น-ลงสมดุลรอบศูนย์เพลา ไม่ดันให้เพลาเอียงแบบ Foot Mount ที่ฐานด้านล่างขยายตัวทางเดียว

### Critical Speed ของ Vertical Turbine Pump ต้องเผื่อเท่าไร

กำหนด Speed Separation Margin **15–25%** จาก Critical Speed และให้รอบทำงานต่ำกว่า 1st Free-Free Critical Speed อย่างน้อย 15% พร้อมหลีกเลี่ยงการค้างระหว่าง 1st และ 2nd Critical Speed

## แหล่งอ้างอิง

- API 610 / ISO 13709 — ข้อ 2.2.4 Double Case, ข้อ 2.2.14 Column & Bowl, Bearing และ Lubrication
- ANSI/ASME B73.1 — Chemical Process Pumps
- คู่มือเชิงลึก: ชนิดของปั๊ม วัสดุโครงสร้าง และการประเมินความน่าเชื่อถือ (ชุดเดียวกับภาพอธิบาย 12 หน้าในบทความนี้)
