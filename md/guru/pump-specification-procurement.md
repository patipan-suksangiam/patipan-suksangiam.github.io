---
slug: pump-specification-procurement
title: จัดทำสเปกและจัดซื้อ Centrifugal Pump: เอกสารที่ต้องคุมและเกณฑ์ตรวจรับ
description: สเปกที่เขียนไม่ครบทำให้ MTBF อยู่ที่ 1.1 ถึง 3.9 ปี ไม่ใช่ 8.6 ปี บทความนี้ยกโครงสร้าง Specification Package ค่าที่ต้องระบุใน API 610 Data Sheet เช่น เสียงไม่เกิน 85 dBA และการสั่นสะเทือนไม่เกิน 0.15 in/sec รวมถึงเกณฑ์ตรวจหน้าแปลน .001 นิ้วต่อฟุต ก่อนออก PO
cluster: standard
cluster_label: มาตรฐาน วัสดุ & ซีล
primary_query: เขียนสเปกจัดซื้อ Centrifugal Pump อย่างไร
cover: img/pump-specification-procurement.jpg
tags: Specification, Procurement, Data Sheet, API 610, Bid Evaluation, Vendor
order: 57
date_published: 2026-12-15
date_modified: 2026-12-15
author: ปฏิภาณ สุขเสงี่ยม
role: Product Manager — EPS, Siamraj Public Company Limited
---
สเปกที่ตัดสิน MTBF ไม่ใช่ราคาซื้อ เริ่มจาก Specification Package ครบเจ็ดหัวข้อ กำหนด ANSI B73.1 หรือ API 610 ตามระดับความเสี่ยง เขียน Supplementary Specification ปิดช่องว่างที่ API 610 เป็นเพียงข้อกำหนดขั้นต่ำ เช่น เสียงไม่เกิน 85 dBA สั่นสะเทือนไม่เกิน 0.15 in/sec แล้วตรวจจุดอ่อนในแบบแปลนตัดข้างและเกณฑ์หน้าแปลนก่อนออก PO

## สเปกตัดสิน MTBF: 1.1 ปี ถึง 8.6 ปี

ในโรงกลั่นและปิโตรเคมี ต้นทุนตลอดอายุการใช้งาน (Life Cycle Cost: LCC) ของปั๊มหอยโข่ง (Centrifugal Pump) ถูกตัดสินจากค่าแรงงานซ่อมและเวลาหยุดเดินนอกแผน (Unscheduled Downtime) ซึ่งเกือบทั้งหมดมาจาก Mechanical Seal และตลับลูกปืน (Rolling Element Bearings) ไม่ใช่ราคาซื้อครั้งแรก

| ประเด็น | Repair-Focused Mindset (เน้นซ่อมเมื่อพัง) | Reliability-Focused Mindset (เน้นความน่าเชื่อถือ) |
|---|---|---|
| เกณฑ์ตัดสินราคา | ราคาซื้อแรกต่ำสุด | LCC ต่ำสุด |
| ระดับ MTBF ที่ได้ | 1.1 · 2.7 · 3.9 ปี | เป้าหมาย 8.6 ปี |
| ค่าซ่อมและอะไหล่ | สูงและซ้ำซาก | ลดลง กำจัด Unscheduled Downtime |
| รายละเอียดชิ้นส่วนภายในสเปก | ละเลย | กำหนดรัดกุมทุกจุด |

ค่า MTBF (Mean Time Between Failures) ระดับ 1.1 ถึง 3.9 ปี ไม่ได้เกิดจากตัวปั๊มเอง แต่เกิดจากสเปกที่ปล่อยให้ผู้ขายเลือกชิ้นส่วนภายในเอง การวิเคราะห์ตอนจัดทำสเปกต้องครอบคลุม 4 ปัจจัย: Hydraulic Selection (เลือกสภาวะให้ใกล้ Best Efficiency Point: BEP), Materials of Construction (วัสดุทนการกัดกร่อนและการสึกหรอ), Components Chosen (ชิ้นส่วนที่ออกแบบตรงภาระงานจริง) และ Ease of Access (เข้าถึงชิ้นส่วนเพื่อถอด เซอร์วิส และบำรุงรักษาหน้างาน)

## โครงสร้าง Specification Package: Scope ถึง Design Requirements

ข้อกำหนดการจัดซื้อ (Specification Package) ที่สมบูรณ์ประกอบด้วยสามหัวข้อหลัก และส่วนที่กำหนดค่าพิกัดตายตัวคือ 3.0 Design Requirements

| หัวข้อ | เนื้อหา | จุดที่ต้องระบุ |
|---|---|---|
| 1.0 Scope of Supply (ขอบเขตส่งมอบ) | ออกแบบ ผลิต ตรวจสอบ และทดสอบชุดปั๊มพร้อมมอเตอร์ไฟฟ้า | ขอบเขตขั้นต่ำที่รวมตัวปั๊ม มอเตอร์ ฐานรอง และอุปกรณ์ประกอบ |
| 2.0 General & Applicable Standards (มาตรฐานอ้างอิง) | อ้าง Engineering Standards (ES) และ Specific Requirements Sheets (SRS) สำหรับ Heavy Duty Centrifugal Pumps และ A-C Motors | ระบุรุ่นแผ่นข้อกำหนดและฉบับที่ใช้ |
| 3.0 Design Requirements (ข้อกำหนดด้านออกแบบ) | Flexible Couplings, Mechanical Seals, Bearings, Motor Driver | ค่าพิกัดที่ยอมรับได้มีค่าเดียวเท่านั้น |

รายละเอียดใน 3.0 ที่ทำให้ตรวจรับได้จริง:

| องค์ประกอบ | ข้อกำหนดที่ต้องเขียน | เหตุผลทางวิศวกรรม |
|---|---|---|
| Flexible Coupling | ชนิด Elastomeric แบบ Non-lubricated | ไม่ต้องจารบี ไม่คราบน้ำมันใต้ปั๊ม |
| Mechanical Seals | Tandem mechanical seal ระบบ Flush ที่สองเป็น API Plan 52 พร้อมอุปกรณ์ของเหลวจัดหาโดยผู้ขายปั๊ม (Mechanical Seal Specification Sheet Type H) | กันไอระเหยออกสู่บรรยากาศ |
| Angular Contact Bearing | FAG Series 7...B.TVP.UO หรือ TRW Pumppac PP8000 series พร้อม K5 Shaft Fit | K5 เป็น Interference Fit กัน Inner Ring หมุนลื่น (Fretting/Creeping) บนเพลา |
| Radial Ball Bearing | C3 Loose Internal Clearance พร้อม K5 Shaft Fit | รองรับการขยายตัวทางความร้อนตามแนวรัศมี กัน Mechanical Binding และ Thermal Preload |
| Motor Driver | ประสิทธิภาพสูงชนิด Mill and Chemical Type หล่อลื่นแบบ Dry Sump Oil Mist (Through-the-Bearings) Service Factor 1.15 | ลูกปืนได้น้ำมันตลอดเวลาเมื่อปั๊มเดิน |

## ANSI B73.1 หรือ API 610: ตัดสินด้วยความเสี่ยงไม่ใช่กฎหมาย

การเลือกระหว่างปั๊ม ANSI B73.1 กับ API 610 (ISO 13709) เป็นการตัดสินใจบริหารความเสี่ยงของผู้ใช้งานเอง ไม่มีข้อบังคับทางกฎหมาย เกณฑ์คือ LCC Modeling, Process Criticality, อุณหภูมิ ความดัน และความเป็นอันตรายของสารที่ปั๊มส่งจ่าย

| หัวข้อเปรียบเทียบ | ANSI Pump (ANSI B73.1) | API 610 Pump (Heavy-Duty Process) |
|---|---|---|
| Corrosion Allowance (เผื่อหน้ากัดกร่อน) | ตามมาตรฐานทั่วไปขั้นต่ำ | สูงกว่า |
| Permissible Nozzle Loads (แรงและโมเมนต์ที่ขาท่อ) | ต่ำ | สูงกว่ามาก |
| Stuffing Box Dimensions (ขนาดซองซีล) | เล็ก พื้นที่จำกัด | ใหญ่ รองรับ Mechanical Seal แบบซับซ้อน |
| Wear Rings (วงแหวนกันสึก) | ส่วนใหญ่ไม่มี หรือมีเฉพาะด้านใบพัด | เปลี่ยนได้ทั้งด้าน Impeller และ Casing |
| Mounting Type (วิธีติดตั้ง) | Foot Mount | Centerline Mount |
| Bearing Housing Seals | Lip Seal เป็นมาตรฐาน | Bearing Isolator หรือ Magnetic Seal |
| Bearing Style & Rating | เกรดมาตรฐาน ค่า L10 Life ต่ำกว่า | Heavy-duty ควบคุม Clearance, Preload, L10 Life สูง |

ผลของ Thermal Growth คือเหตุผลที่ต้องใช้ Centerline Mount: ปั๊ม Foot Mount ขยายตัวขึ้นด้านบนทางเดียวจากฐานยึดล่าง ทำให้แนวเพลาปั๊มเบี่ยงจากมอเตอร์ (Shaft Misalignment) ขณะที่ Centerline Mount ยึดเรือนปั๊มที่แนวศูนย์กลางเพลา การขยายตัวจึงกระจายสมมาตรทุกทิศทางและรักษาแนวศูนย์กลางได้

งานที่ไม่ต้องการงบเท่า API 610 ใช้ทางอัปเกรด Power End เป็น Upgraded Medium-Duty Power Ends หรือ ANSI Plus (เช่น เรือนตลับลูกปืนปิดซีลของ ITT/Goulds) ซึ่งเพิ่ม MTBF จาก 12 เดือนเป็น 18 เดือน และประหยัด Cost Avoidance ได้ USD 2,500 ต่อปีต่อเครื่อง การอัปเกรดมีสี่รายการ: Magnetic Shaft Seal แทน Lip Seal · Expansion Chamber แทน Breather แบบเปิด · Magnetic Oil Plug แทน Oil Plug ธรรมดา · Sight Window หรือ Oil Sight Glass ขนาดใหญ่แทน Constant Level Lubricator

ข้อห้ามที่ต้องระบุในสเปกทุกรุ่นที่อัปเกรด: ห้ามใช้ตลับลูกปืนรังบอลโพลีเอไมด์ (Polyamide/Nylon Cage, P Suffix) เด็ดขาด เพราะเสื่อมเร็วเมื่ออุณหภูมิเกิน 100 °C (212 °F) และไม่ส่งสัญญาณความสั่นสะเทือนให้ Handheld Vibration Analyzer เห็นก่อนชำรุด ให้ใช้ Machined Brass Cage (M Suffix) หรือ Stamped Steel Cage (J Suffix) เท่านั้น

## Supplementary Specification: ค่าที่ต้องเติมเหนือ API 610

API 610 เป็นเพียงข้อกำหนดขั้นต่ำ (Minimum Requirements) ผู้ใช้งานต้องออก Supplementary Specification หรือ User Addenda คู่กับ Data Sheet เพื่อปิดช่องว่างทางวิศวกรรม

| หัวข้อ | ค่าที่ต้องกำหนด | เหตุผล |
|---|---|---|
| Noise (เสียง) | ปั๊มและมอเตอร์รวมกันไม่เกิน 85 dBA ที่ระยะ 3 ฟุต ขณะทำงานที่ Design Conditions | ควบคุมความเสี่ยงจากเสียงในพื้นที่ทำงาน |
| Vibration (การสั่นสะเทือน) | ไม่เกิน 0.15 in/sec (Unfiltered) วัดที่ Bearing Housing ทั้งที่ Design Flow และ Minimum Flow | จับปัญหาที่เกิดทั้งปลายขวาและปลายซ้ายของโค้ง |
| Motor Nameplate Horsepower | ครอบคลุมถึง End of Pump Curve ห้ามคิดน้ำหนักจาก Overload Capability หรือ Service Factor 1.15 | SF 1.15 เป็น Margin ขั้นสุดท้าย ไม่ใช่กำลังที่ใช้ได้ถาวร |
| VFD | ลดกำลังพิกัดมอเตอร์ลง 10–15% (Power De-rating) พร้อม Shaft Grounding Brush หรือ Insulated Outer Ring Bearing | คลื่น non-sinusoidal ทำให้อุณหภูมิมอเตอร์สูงขึ้นได้ถึง 40% และเกิด Stray Rotor Shaft Currents ที่ทำให้รางรอกเป็นร่อง (Fluting) |
| Seal Pot | พิกัดความดันไม่น้อยกว่า 500 psig และไม่น้อยกว่าความดันยอมรับได้สูงสุดของเรือนปั๊ม, ทดสอบ Hydrostatic ที่ 1.5 เท่าของพิกัด, รอยเชื่อมตาม ASME Code Section IX | กันการรั่วเมื่อปั๊มทำงานที่ความดันสูงสุด |
| Threaded Fittings | พิกัดขั้นต่ำ 3,000 lbs | กันข้อต่อหลุดที่ค่าแรงดันสูง |
| Pipe Nipples | Schedule 160 ทั้งหมด | ความหนาผนังรับความดันได้ |
| Vent และ Drain Connection | Socket Welded หรือ Butt-welded, บังคับ Butt-weld เมื่อความดันออกแบบเกิน 1,000 psi (6,900 kPa) และ Socket Weld ที่ Extended Body Valve ต้องเป็น Complete Bridge Weld | ลดจุดรั่วเพิ่ม |

การบังคับ Nameplate HP ให้ครอบคลุม End of Pump Curve ป้องกันมอเตอร์ไหม้เมื่อปั๊มถูกดันไปเดินที่อัตราการไหลสูงทางขวาของโค้ง ซึ่งมอเตอร์จะกินกระแสเกินพิกัดต่อเนื่องจนฉนวนเสื่อม

## Vendor ต้องส่งอะไรมากับข้อเสนอ

ใบเสนอราคา (Bid Package) ที่ตรวจรับได้ต้องแนบเอกสารครบเจ็ดรายการ ข้อใดขาดให้ถือว่าข้อเสนอไม่สมบูรณ์

| เอกสารที่ Vendor ต้องส่ง | ข้อมูลที่ต้องมี | ใช้ตรวจอะไร |
|---|---|---|
| API Data Sheet | กรอกสมบูรณ์ทุกช่อง | เปรียบเทียบข้อเสนอแบบเทียบต่อเทียบ |
| Performance Curves | โค้งทุกย่านการทำงาน | ตรวจขนาดปั๊มและจุด BEP |
| Typical Cross-sectional Drawing | แบบแปลนตัดข้างพร้อมรายละเอียดสินค้า | ตรวจจุดอ่อนภายในโครงสร้าง |
| Compliance Statement / Deviation List | ระบุข้อเบี่ยงเบนและเหตุผลชัดเจน | ยอมรับหรือปฏิเสธเป็นรายข้อ |
| Warranty Statement และ Shipment Lead Time | คำรับรองการรับประกันและระยะจัดส่ง | คุมความเสี่ยงกำหนดส่งมอบ |
| Vendor Recommended Spare Parts | ราคาและระยะจัดส่ง แยกช่วง Start-up กับ Long-term Operation | งบอะไหล่ปีแรก |
| Minimum Allowable Flow และ NPSHr | ระบุ Minimum Allowable Flow สำหรับการเดินต่อเนื่องเกิน 1,000 ชั่วโมงต่อปี และเกณฑ์ว่าเป็น Thermal หรือ Recirculation-induced Mechanical | กัน Cavitation และ Recirculation |

## Drawing Review: จุดอ่อนที่ซ่อนในแบบแปลนตัดข้าง

Drawing Review ก่อนสั่งซื้อคือขั้นตอนที่ผลตอบแทนสูงสุด จุดอ่อนหลายข้อซ่อนอยู่ในรายละเอียดภายในและผู้ขายมักจะปัดความรับผิดชอบว่า "ผลิตตามสเปกพื้นฐานแล้ว" จึงต้องตรวจห้าหัวข้อนี้:

1. **Casing & Hydraulic Force** — ปั๊ม Two-stage Overhung ต้องตรวจแรงแกน (Thrust Load) ที่จะทำลายตลับลูกปืนรับแรงแกน และตรวจความหนาเรือนปั๊มให้ทนการเดินชนวาล์วทางส่งที่ปิด (Closed Discharge Block Valve)
2. **Bearing Housing & Lubrication** — ห้ามใช้ Oil Rings ในปั๊มกระบวนการวิกฤต เพราะไวต่อระดับเพลา ไม่เสถียรที่ความเร็วรอบสูง และจ่ายน้ำมันไม่น่าเชื่อถือเมื่อเพลาเอียง ให้ใช้ Dry Sump Oil Mist ตาม API 610
3. **Mechanical Seal Cavity** — ใช้ Telescoping Shaft Seal Sleeve เพื่อปรับตั้งซีลหลังประกอบ และรองรับ Single Inside Mechanical Seal กับ Stuffing Box แบบ Big Bore หรือ Taper Bore เพื่อระบายความร้อน
4. **Material Upgrade** — Wear Rings, Throat Bushings, Line Shaft Bearings และ Inter-stage Bushings เปลี่ยนเป็น DuPont Vespel CR-6100 (Carbon Fiber Composite – PFA) เพื่อกัน Seizure และลด Internal Running Clearance ได้ 50% หรือมากกว่า
5. **Baseplate Stiffness** — ตรวจความแข็งเกร็งกัน Resonant Vibration และกำหนด Pre-grouted Baseplate: พ่นทรายถึง White Metal, ลบมุมขอบที่สัมผัสอีพ็อกซี่เกราต์, ติด Vertical Jackscrew ทุกตำแหน่ง Anchor Bolt

น้ำมันที่ปนน้ำแม้เพียงน้อยย่อยสลาย Lubricant Film และเร่ง Fatigue ของตลับลูกปืน:

| ปริมาณน้ำปนเปื้อน | Fatigue Life ลดลง | อ้างอิง |
|---|---|---|
| 0.002% ใน Mineral Base Oil | 48% | Grunberg & Scott (1960) |
| 0.014% | 54% | Grunberg & Scott (1960) |
| 3.0% | 78% | Grunberg & Scott (1960) |
| 6.0% | 83% | Grunberg & Scott (1960) |
| 0.01% ใน Squalene | 32–43% | Schatzberg & Felsen |

ผู้ใช้งานต้องยืนยัน Right to Technical Documents ในสัญญา และไม่รับข้ออ้างว่าแบบแปลนตัดข้างเป็น Proprietary (สิทธิบัตรหรือความลับทางการค้า) เพราะหากไม่มีแบบแปลนที่ระบุระยะส่วมแม่นยำ งาน Failure Analysis และ Troubleshooting ภายหลังจะทำไม่ได้

## Bid Tabulation: เกณฑ์ตรวจรับหน้าแปลนและท่อ

ตัวเลขในตารางนี้เป็นเกณฑ์ติดตั้งที่ต้องผ่านก่อนยอมรับงาน ถ้า Pipe Strain สูง เรือนปั๊มจะบิดตัว วงแหวนในและนอกของตลับลูกปืนเสียแนวศูนย์กลาง แล้วซีลกับตลับลูกปืนพังเร็วไม่ว่า L10 Life จะสูงแค่ไหน

| รายการตรวจ | เกณฑ์ที่ต้องผ่าน | ผลกระทบถ้าไม่ผ่าน |
|---|---|---|
| Discharge Flange Level | ไม่เกิน .001 นิ้วต่อฟุต (ประมาณ 0.1 mm/m) | โครงสร้างปั๊มบิดจากแรงเค้นท่อ |
| Flange Parallelism | ไม่เกิน .010 นิ้ว (0.25 mm) เทียบหน้าแปลนปั๊ม | Casing Distortion |
| Flange Concentricity | น็อตทุกตัวสวมเข้าช่องได้ด้วยมือเปล่า | แรงดึงถ่ายเข้าเรือนปั๊ม |
| Shaft Deflection During Tightening | ไม่เกิน .002 นิ้ว TIR (Total Indicator Reading) | ตลับลูกปืนเสียศูนย์และซีลรั่ว |
| Shaft Deflection Limits | อยู่ในเกณฑ์มาตรฐานต่ำสุด | อายุ Mechanical Seal และตลับลูกปืนสั้นลง |
| Minimum Flow & NPSHr | ระบุ Minimum Allowable Flow และ NPSHr พร้อมเกณฑ์ | Cavitation และ Recirculation |
| Suction Drop-out Spool Piece | มี Spool Piece ที่หน้าแปลนทางดูด | ติดตั้ง Temporary Cone Strainer ช่วงสตาร์ทไม่ได้ หรือถอดยาก |

## ภาพอธิบาย 12 หน้า

![ภาพอธิบายหน้า 1: Repair-Focused กับ Reliability-Focused และเป้าหมาย MTBF 8.6 ปี](img/pump-specification-procurement/p01.jpg)

![ภาพอธิบายหน้า 2: โครงสร้าง Specification Package ตั้งแต่ Scope ถึง Design Requirements](img/pump-specification-procurement/p02.jpg)

![ภาพอธิบายหน้า 3: พิกัด K5 Shaft Fit กับ C3 Loose Clearance ในเรือนตลับลูกปืน](img/pump-specification-procurement/p03.jpg)

![ภาพอธิบายหน้า 4: ANSI Foot Mount กับ API 610 Centerline Mount และผลของ Thermal Growth](img/pump-specification-procurement/p04.jpg)

![ภาพอธิบายหน้า 5: การยกระดับ Power End แบบ ANSI Plus สี่รายการ](img/pump-specification-procurement/p05.jpg)

![ภาพอธิบายหน้า 6: Noise 85 dBA และ Vibration 0.15 in/sec ที่ต้องเขียนในสเปก](img/pump-specification-procurement/p06.jpg)

![ภาพอธิบายหน้า 7: Motor Nameplate HP ต้องครอบคลุม End of Pump Curve](img/pump-specification-procurement/p07.jpg)

![ภาพอธิบายหน้า 8: VFD De-rating 10–15% กับ Shaft Grounding Brush และ Fluting](img/pump-specification-procurement/p08.jpg)

![ภาพอธิบายหน้า 9: Seal Pot 500 psig กับการทดสอบ Hydrostatic 1.5 เท่า](img/pump-specification-procurement/p09.jpg)

![ภาพอธิบายหน้า 10: จุดอ่อนห้าข้อที่ตรวจพบได้ในแบบแปลนตัดข้าง](img/pump-specification-procurement/p10.jpg)

![ภาพอธิบายหน้า 11: เกณฑ์หน้าแปลน .001 นิ้วต่อฟุต, .010 นิ้ว และ .002 นิ้ว TIR](img/pump-specification-procurement/p11.jpg)

![ภาพอธิบายหน้า 12: Checklist ก่อนออก PO และรายการเอกสารที่ Vendor ต้องส่ง](img/pump-specification-procurement/p12.jpg)

## Checklist ก่อนออก PO

1. Specification Package ครบ 1.0 Scope, 2.0 General & Applicable Standards และ 3.0 Design Requirements โดยระบุ K5 Shaft Fit, C3 Loose Clearance, Elastomeric Coupling, Tandem Seal กับ API Plan 52 และ Dry Sump Oil Mist เรียบร้อย
2. เลือกระหว่าง ANSI B73.1 กับ API 610 พร้อมเหตุผลด้าน LCC และ Process Criticality และมีแผนอัปเกรด ANSI Plus ถ้าเลือก ANSI
3. ระบุห้ามใช้ Polyamide Cage (P Suffix) ที่เกิน 100 °C และกำหนด M หรือ J Suffix
4. Supplementary Specification มีค่า 85 dBA ที่ 3 ฟุต, 0.15 in/sec ที่ Design และ Minimum Flow, Motor HP ถึง End of Curve โดยไม่พึ่ง 1.15 SF, VFD De-rating 10–15%, Seal Pot 500 psig กับ Hydrostatic 1.5 เท่า
5. Bid Package มีครบทั้งเจ็ดรายการ รวม Minimum Allowable Flow สำหรับเดินเกิน 1,000 ชั่วโมงต่อปี และ NPSHr พร้อมเกณฑ์ Thermal หรือ Recirculation
6. Drawing Review ผ่านทั้งห้าข้อ และได้ Cross-sectional Drawing มาในสิทธิ์ Right to Technical Documents โดยไม่มีการอ้าง Proprietary
7. เกณฑ์ติดตั้งใน Bid Tabulation ถูกส่งต่อให้ผู้ติดตั้ง: .001 นิ้วต่อฟุต, .010 นิ้ว, .002 นิ้ว TIR และ Suction Drop-out Spool Piece

## คำถามที่พบบ่อย

### API 610 Data Sheet อย่างเดียวพอสำหรับสั่งซื้อหรือไม่

ไม่พอ เพราะ API 610 กำหนดเพียงข้อกำหนดขั้นต่ำ ต้องมี Supplementary Specification หรือ User Addenda ปิดช่องว่าง เช่น เสียง 85 dBA ที่ 3 ฟุต, Vibration 0.15 in/sec, VFD De-rating 10–15% และ Seal Pot ที่ต้องทน Hydrostatic 1.5 เท่าของพิกัด

### ทำไมต้องบังคับ Nameplate HP ถึง End of Pump Curve

เพราะ Service Factor 1.15 เป็นเพียง Margin ขั้นสุดท้าย ถ้าขนาดมอเตอร์คิดจาก SF แล้วปั๊มเดินไปทางขวาของโค้ง มอเตอร์จะกินกระแสเกินพิกัดต่อเนื่องจนฉนวนเสื่อมและไหม้

### เกณฑ์หน้าแปลนที่ต้องผ่านก่อนยอมรับงานมีค่าอะไรบ้าง

Discharge Flange Level ไม่เกิน .001 นิ้วต่อฟุต (ประมาณ 0.1 mm/m) · Flange Parallelism ไม่เกิน .010 นิ้ว (0.25 mm) · Shaft Deflection ขณะขันน็อตไม่เกิน .002 นิ้ว TIR และน็อตทุกตัวต้องสวมเข้าช่องได้ด้วยมือเปล่า

## แหล่งอ้างอิง

- API 610 / ISO 13709 — ข้อกำหนดขั้นต่ำของปั๊มหอยโข่งงานหนัก และ API 610 Data Sheet
- ANSI B73.1 — มาตรฐานปั๊ม Horizontal End Suction สำหรับงานทั่วไป
- Grunberg & Scott (1960) — ผลของน้ำปนเปื้อนในน้ำมันหล่อลื่นต่อ Fatigue Life; Schatzberg & Felsen — ข้อมูล Squalene
- คู่มือการจัดทำสเปก การคัดเลือก และการตรวจสอบเอกสารทางเทคนิคสำหรับ Centrifugal Pump ในงานอุตสาหกรรม (ชุดเดียวกับภาพอธิบาย 12 หน้าในบทความนี้)
