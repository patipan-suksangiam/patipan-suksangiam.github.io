---
slug: fire-pump-systems-design-and-specifications
title: ออกแบบ Fire Pump Systems ให้เดินจนพังได้อย่างไร: เช็ก 150% Flow และ 140% Shut-off Head
description: สรุปหลักออกแบบ Fire Pump Systems ตาม NFPA 20: ต้องจ่าย 65% ของ Rated Discharge Pressure ที่ 150% Flow, Shut-off Head ไม่เกิน 140% ของ Design Head และครอบคลุมพิกัด 25–5,000 gpm พร้อมแนวทางเลือก Pump, Driver, Controller ที่ Listed โดย UL/FM/CSA
cluster: standard
cluster_label: มาตรฐาน วัสดุ & ซีล
primary_query: ออกแบบ Fire Pump Systems ให้ทำงานจนพังได้อย่างไร
cover: img/fire-pump-systems-design-and-specifications.jpg
tags: Fire Pump Systems, NFPA 20, Shut-off Head, 150% Flow, Diesel Engine, Controller, UL/FM
order: 75
date_published: 2026-12-19
date_modified: 2026-12-19
author: ปฏิภาณ สุขเสงี่ยม
role: Product Manager — EPS, Siamraj Public Company Limited
---
> **แหล่งอ้างอิง:** สรุปจากบทความ *Fire Pump Systems - Design and Specifications* ในเอกสาร **CENTRIFUGAL PUMPS HANDBOOK.pdf** (หน้า 251–255)

> **ข้อแนะนำการใช้งานคำศัพท์เฉพาะ:** เอกสารฉบับนี้ใช้คำศัพท์เฉพาะทางวิศวกรรมและชื่ออุปกรณ์เป็นภาษาอังกฤษแบบทับศัพท์ (เช่น *Listed*, *Shut-off Head*, *Diesel Engine*, *Right Angle Gear*, *Controller*, *Z-Purge*, *NEMA 7*, *Hydrotest*, *MAWP*) เพื่อความถูกต้องในการสื่อสารและจัดทำ **Specifications** ตามมาตรฐานสากล

---

## 1. ภาพรวมและปรัชญาการออกแบบ Fire Pump Systems

การออกแบบและจัดทำ **Specifications** สำหรับ **Fire Pump Systems** มีปรัชญาที่แตกต่างจาก **Process Pumps** ในโรงงานอุตสาหกรรมอย่างสิ้นเชิง:

- **Process Units:** ออกแบบให้ระบบปกป้องตัวเองเป็นหลัก โดยติดตั้ง **Shutdowns** และ **Monitors** ต่างๆ เพื่อหยุดเครื่องทันทีเมื่อมีความผิดปกติ (เช่น อุณหภูมิสูง, การสั่นสะเทือนเกินค่า)
- **Fire Pump Systems:** ออกแบบเพื่อ **ปกป้องชีวิตและทรัพย์สิน (Protect Life and Property)** โดยต้องทำงานได้อย่างเชื่อถือได้ภายใต้สภาวะวิกฤตที่สุดเป็นเวลาต่อเนื่องหลายชั่วโมง **แม้จะต้องเดินเครื่องจนพัง (Operate to Destruction)** ก็ตาม — เช่น หากเกิดเพลิงไหม้ไปแล้ว 3 ชั่วโมง ระดับ **Vibration** ของ **Diesel Engine** จะไม่สำคัญอีกต่อไป ตราบใดที่ **Pump** ยังคงส่งน้ำดับเพลิงได้อย่างเพียงพอ
- **Simpler is Usually Better:** ความเรียบง่ายและตรงไปตรงมาคือหัวใจสำคัญของการออกแบบระบบ **Fire Water** เพื่อให้มั่นใจว่าระบบจะทำงานได้จริงเมื่อเกิดเหตุฉุกเฉิน

---

## 2. Pumps (ข้อกำหนดและสมรรถนะของปั๊มดับเพลิง)

ระบบ **Fire Pump** พื้นฐานประกอบด้วย **Pump**, **Driver** และ **Controller** ที่ได้รับการรับรอง (**Listed**) จากสถาบันอิสระ เช่น **UL (Underwriters Laboratories)**, **FM (Factory Mutual)** หรือ **CSA (Canadian Standards Association)**

### 2.1 พิกัดและสมรรถนะทางชลศาสตร์ (NFPA 20 Acceptance)
- **Rated Capacity:** ปั๊มดับเพลิงมีพิกัดเป็นขั้นๆ ตั้งแต่ **25 gpm ถึง 5,000 gpm** (ปั๊ม 1 ตัวสามารถรับรองได้มากกว่า 1 Operating Point แต่ต้องผ่านเกณฑ์ทั้งหมดทุกจุด)
- **Overload Point (150% Flow):** ต้องส่งแรงดันจ่าย (**Rated Discharge Pressure**) ได้ **ไม่น้อยกว่า 65%** ที่อัตราไหล **150% ของ Rated Flow**
  - *ตัวอย่าง:* ปั๊มขนาด 1,500 gpm ที่ 150 psig ต้องจ่ายน้ำได้ที่ 2,250 gpm ด้วยแรงดันไม่ต่ำกว่า 97.5 psig
- **Shut-off Head:** แรงดันที่จุดปิดวาล์ว (**Shut-off Head**) ต้อง **ไม่เกิน 140% ของ Design Head** เพื่อใช้กำหนดพิกัดแรงดันของระบบท่อ (**Piping System**) และอุปกรณ์ดับเพลิง

### 2.2 ประเภทปั๊มและมาตรฐานการผลิต
- **รูปแบบที่ได้รับการรับรอง:** มีทั้งแบบ **Horizontal Centrifugal** (End-Suction, Split-Case), **Vertical In-Line** และ **Vertical Shaft Turbine Pumps** (มักใช้ร่วมกับ **Right Angle Gear** เมื่อขับด้วยเครื่องยนต์ดีเซล)
- **ข้อสังเกตสำคัญ:** **Listed Fire Pumps** **ไม่ได้ออกแบบและผลิตตามมาตรฐาน API 610** แต่ผลิตตามข้อกำหนดเฉพาะของ **NFPA 20** และ **UL/FM**

### 2.3 Materials of Construction
การเลือกวัสดุขึ้นอยู่กับชนิดของน้ำดับเพลิง (น้ำจืด, น้ำกร่อย, น้ำทะเล) และอายุการใช้งานที่คาดหวัง:
- **งานทั่วไปบนบก (Land-based Fresh Water):** นิยมใช้ **Cast Iron Case** คู่กับ **Bronze Impellers** และชิ้นส่วนสึกหรอที่เป็น Bronze (อย่างไรก็ตาม ต้องคำนึงถึงอัตราการกัดกร่อนของ Casing แม้ในน้ำจืด)
- **งานที่มีการกัดกร่อนสูง / น้ำทะเล / Offshore:**
  - **Vertical Pumps:** มีทางเลือกโลหะวิทยาหลากหลายกว่ามาก เช่น **Zinc-Free Bronze**, **Nickel-Aluminum Bronze** และ **Higher Alloys** (Carbon Steel พบน้อยมากในปั๊มแนวตั้ง)
  - **Horizontal Pumps:** เริ่มจาก Bronze Casing ขยับไปสู่ **Carbon Steel**, **Austenitic Steels (300 Series Stainless Steel)** และ **Alloy 20** สำหรับงานกัดกร่อนรุนแรงหรือโครงการที่ต้องการอายุการใช้งานยาวนานเป็นพิเศษ

### 2.4 การดัดแปลงอุปกรณ์และความสำคัญของ "Labeling"
- หากผู้ใช้ต้องการอัปเกรดวัสดุ ระบบควบคุม หรืออุปกรณ์เสริมเพิ่มเติมจนอาจทำให้หลุดจากการรับรอง (**Void the Label**) ในทางปฏิบัติมักเป็นเพียงประเด็นด้านการตีความหากอุปกรณ์ตั้งต้นเป็น **Listed Equipment** และการเปลี่ยนแปลงนั้นเป็นการยกระดับด้านวัสดุ การควบคุม หรือ **Reliability** ให้สูงขึ้น ทั้งนี้ความเข้มงวดของ **Labeling** ขึ้นอยู่กับพื้นที่ตั้ง หน่วยงานราชการ และบริษัทประกันภัย (**Insurance Carriers**)

---

## 3. Drivers (เครื่องยนต์และมอเตอร์ต้นกำลัง)

แม้ **Pump** จะเป็นหัวใจทางกล แต่ **Driver** มักเป็นส่วนที่ต้องใส่ใจในการกำหนด **Specifications** และออกแบบมากที่สุด

### 3.1 Diesel Engine Drives (นิยมใช้มากที่สุด)
- เหตุผลหลักที่นิยมใช้ **Diesel Engine** เพราะกำลังขับมักสูงเกินกว่าที่ระบบ **UPS (Uninterruptible Power Source)** จะรองรับได้ และต้องจัดทำสเปกอย่างละเอียดโดยวิศวกรผู้รับผิดชอบ
- **รูปแบบการใช้งาน:** เดินเครื่องทดสอบเพียง **สัปดาห์ละ 1 ครั้ง ครั้งละ 30 นาที** จนกว่าจะเกิดเหตุฉุกเฉินจริง ซึ่งระบบถังน้ำมันมาตรฐานออกแบบให้เดินเครื่องต่อเนื่องได้ **8 ชั่วโมง** (ในแบบ Vertical มักใช้ **Elevated Fuel Tank** พร้อม **Containment Reservoir**)
- **Starting Systems (ระบบสตาร์ท):**
  - ระบบพื้นฐานใช้ **Dual Sets of Batteries**
  - ระบบทางเลือกหรือระบบสำรอง: **Pneumatic System** (Compressed Air พร้อมขวด **Nitrogen Back-up**) และ **Hydraulic Starting System**
  - เครื่องยนต์ขนาดใหญ่กว่า **200 hp** มักมีช่องสตาร์ท 2 ช่อง เพื่อติดตั้งระบบสตาร์ท 2 รูปแบบคู่กัน
- **กฎ 3–5 วินาที:** ผู้ใช้งานที่มีประสบการณ์เห็นตรงกันว่า **หากเครื่องยนต์ไม่สามารถสตาร์ทติดภายใน 3–5 วินาทีแรก โอกาสที่จะสตาร์ทติดแทบจะเป็นศูนย์** ดังนั้นต้องตรวจสอบจังหวะสตาร์ทระหว่างการทดสอบรายสัปดาห์อย่างใกล้ชิด และแก้ไขความผิดปกติทันที

### 3.2 Electric Motor Drives
- พบได้น้อยกว่า **Diesel Engine** โดยมักใช้ในกรณีที่ **Firewater Pump** ถูกใช้งานร่วมกับการสูบน้ำทั่วไป (**Water Lift**) หรือ **Washdown Services**
- มีจำหน่ายในรุ่น **UL / FM / CSA Listed** ทั้งแบบ **Horizontal** และ **Vertical**
- ข้อกำหนด **NFPA 20 (ฉบับปรับปรุง มกราคม 1998)** กำหนดให้ **Fire Pump Motors ต้องเป็น UL Listed**

---

## 4. Controllers และ NEC Area Classification

**Controllers** เป็นอุปกรณ์หลักชิ้นสุดท้ายที่ได้รับการรับรองจากสถาบันมาตรฐาน และมาพร้อมตัวเลือกเสริม รวมถึง **Remote System Contacts** สำหรับเชื่อมโยงกับปั๊มและอุปกรณ์อื่นๆ

### ความท้าทายด้าน Hazardous Area Classification (NEC)
โดยปกติ **Standard Drivers และ Standard Controllers ไม่ได้ถูกออกแบบมาสำหรับพื้นที่อันตรายตามมาตรฐาน NEC (National Electrical Code)** และเซ็นเซอร์ควบคุมของ **Diesel Engine** รวมถึงระบบ **Battery Start** ก็ไม่ได้ออกแบบสำหรับพื้นที่อันตรายเช่นกัน

แนวทางออกแบบเมื่อต้องติดตั้งในพื้นที่ **Class 1, Division I หรือ II**:
1. **Z-Purge System:** เป็นวิธีที่คุ้มค่าที่สุดในการผ่านเกณฑ์ **Division I / II** โดยอาจเพิ่มต้นทุนของ Controller ขึ้นสูงสุดประมาณ **50%**
2. **Custom Electric Controllers:** ใช้ตู้ **Hermetically Sealed** หรือ **NEMA 7 Enclosures** สำหรับอุปกรณ์ที่อาจเกิดประกายไฟทั้งหมด (เช่น สวิตช์ **NEMA 7** ในตู้ **316SS** พร้อมระบบ Purge ที่ตู้ชาร์จและกล่องแบตเตอรี่) แต่วิธีนี้มีราคาสูงมาก
3. **Pneumatic Engine Controllers + Air Start:** ไม่มีอุปกรณ์ไฟฟ้า จึงถือว่ามีคุณสมบัติ **Explosion-Proof** โดยธรรมชาติ แม้จะไม่มีจำหน่ายในรูปแบบ **UL/FM Listed** เชิงพาณิชย์ก็ตาม
4. **PLC Logic Controllers:** มีจำหน่ายทั้งแบบมาตรฐานทั่วไป (ไม่เป็น UL/FM Listed) หรือแบบ **Pneumatic Controls** ที่สั่งทำพิเศษ
5. **Electric Motors:** ต้องระบุ **Area Classification** ให้ตรงตามพื้นที่ติดตั้งด้วย

---

## 5. Instrumentation (เครื่องมือวัดและระบบควบคุม)

- **Fire Pump Systems ไม่ใช่ Process Systems:** เครื่องมือวัดขั้นสูงอย่าง **Transmitters** หรือ **"Smart" Devices** ที่ใช้ในกระบวนการผลิต จึงไม่ค่อยพบในระบบดับเพลิง
- **เกณฑ์การพิจารณา:** หากมีการนำอุปกรณ์วัดอัจฉริยะมาใช้ ต้องทบทวนวัตถุประสงค์และหน้าที่อย่างรอบคอบว่าให้ข้อมูลที่เป็นประโยชน์จริงโดยไม่สร้างความซับซ้อนเกินจำเป็น
- **หลีกเลี่ยงความซับซ้อน:** เนื่องจากสภาวะที่เกิดขึ้นจริงในเหตุเพลิงไหม้นั้นคาดเดาได้ยากมาก ระบบควบคุมจึงต้อง **เรียบง่ายและตรงไปตรงมาที่สุด (Simple and Straightforward)** เพื่อไม่ให้ตกเป็นเหยื่อของผลลัพธ์ที่ไม่พึงประสงค์ (**Law of Unintended Consequences**)

---

## 6. มาตรฐานอุตสาหกรรม (Industry Standards)

มาตรฐานหลักสำหรับ **Fire Pump Systems** มาจาก 2 องค์กรใหญ่ที่มีบทบาทเสริมกัน ไม่ได้ขัดแย้งกัน:

### 6.1 National Fire Protection Association — NFPA 20
*Standard for the Installation of Centrifugal Fire Pumps*
- **บทบาท:** เป็นคู่มือปฏิบัติ (**"How-to" Manual**) ที่ครอบคลุมข้อกำหนดด้านการออกแบบและติดตั้งทั้งระดับอุปกรณ์และทั้งระบบ (ไม่ทำหน้าที่รับรองหรือตรวจประเมิน)
- **ขอบเขต:** ครอบคลุม **Vertical Shaft Turbine Pumps**, **Horizontal (End-Suction & Split-Case)**, **Vertical In-Line Pumps**, **Motors**, **Right Angle Gears**, **Diesel Engine Drives** รวมถึงอุปกรณ์ประกอบ เช่น **Fuel Supply**, **Exhaust System**, **Control System**, ตารางขนาดท่อขั้นต่ำ (**Minimum Pipe Sizing**), การทดสอบสมรรถนะ และการทดสอบตามวาระ (**Periodic Testing**)
- **ข้อควรระวังในการเขียน Spec เพิ่มเติม:** เนื่องจาก **NFPA 20** มีรายละเอียดครบถ้วนในตัวเองอยู่แล้ว การเขียนข้อกำหนดเสริมแบบ **Stand-alone** หรือ **Ancillary** ที่ขัดแย้งกับ **NFPA 20** มักส่งผลให้ **มาตรฐานของระบบลดต่ำลง**

### 6.2 Underwriters Laboratories — UL Standards
- **บทบาท:** ตรวจประเมินและรับรองจากบุคคลที่สาม (**Third-Party Evaluation**) โดยเน้นด้าน **Performance**, **Construction Design** และ **Materials of Construction** รวมถึงมีการสุ่มตรวจโรงงานผู้ผลิตแบบไม่แจ้งล่วงหน้า (**Unannounced Surveillance Visits**)
- **มาตรฐานหลัก 3 ฉบับ:**

| มาตรฐาน | อุปกรณ์ที่ครอบคลุม | เกณฑ์การทดสอบและรับรองที่สำคัญ |
| :--- | :--- | :--- |
| **UL 448** | **Centrifugal Fire Pumps** | ทดสอบ **TDH**, **Capacity**, **Efficiency/Power**, ความแข็งแรงและการทนกัดกร่อนของวัสดุ; ทำ **Hydrotest ที่ 2 เท่า (200%) ของ MAWP** (สูงกว่ามาตรฐานปั๊มทั่วไปที่ทำ 150%) และทดสอบสมรรถนะการไหล + Hydrostatic Integrity ในทุกเครื่องที่ติดเครื่องหมาย UL |
| **UL 1247** | **Diesel Engines** | ทดสอบต่อเนื่องบน **Dynamometer**, ตรวจสอบ **Speed Control** และ **Overspeed Shutdown**, ทดสอบการสตาร์ททั้งสภาวะร้อนและเย็น (**Hot & Cold Start**) รวมถึงทดสอบ Dynamometer ในทุกเครื่องก่อนส่งมอบ |
| **UL 218** | **Engine & Motor Controllers** | บริหารงานโดยฝ่าย **Industrial Controls** เน้นความปลอดภัยจากอัคคีภัย/ไฟฟ้าดูด ควบคู่กับความมั่นใจในการสตาร์ทเครื่องฉุกเฉิน |

### 6.3 แนวโน้มมาตรฐานสากล (IBC / NWIP)
มีการจัดทำร่างข้อกำหนดระดับสากลเพื่อผนวกรวมข้อกำหนดของ **NFPA 20** และ **UL 218** เข้าด้วยกัน ภายใต้ **IBC (International Building Code / New Work Item Proposal - NWIP)** เพื่อรองรับตลาดต่างประเทศสำหรับผู้ผลิต

---

## 7. สรุปแนวทางสำคัญสำหรับผู้ออกแบบและจัดทำ Specifications

1. **ยึด NFPA 20 เป็นแกนหลัก** และใช้ร่วมกับอุปกรณ์ที่ผ่านการรับรอง **UL 448 / UL 1247 / UL 218** (หรือ **FM / CSA Listed**) โดยหลีกเลี่ยงการเพิ่ม Spec อื่นที่อาจขัดแย้งกับ **NFPA 20**
2. **ตรวจสอบ Area Classification (NEC)** ล่วงหน้าเสมอ หากต้องติดตั้งในพื้นที่ **Division I / II** ต้องระบุ **Z-Purge**, **NEMA 7** หรือระบบ **Pneumatic / Air Start** ให้ชัดเจนตั้งแต่ขั้นตอนจัดซื้อ
3. **ออกแบบระบบสตาร์ทและเชื้อเพลิงของ Diesel Engine ให้พร้อมรบ** (ถังน้ำมันสำรอง **8 ชั่วโมง**, ระบบสตาร์ทสำรอง และตรวจสอบการติดเครื่องภายใน **3–5 วินาที** ทุกสัปดาห์)
4. **เลือกวัสดุให้เหมาะกับคุณภาพน้ำ** (เช่น ใช้ Bronze หรือ High Alloys เมื่อเป็นน้ำกร่อย/น้ำทะเล โดยเฉพาะใน **Vertical Pumps**)
5. **ตัดความซับซ้อนของระบบควบคุมและ Instrumentation** เพื่อไม่ให้เกิดการสั่งหยุดเครื่องโดยไม่จำเป็นขณะเกิดเหตุเพลิงไหม้จริง

## คำถามที่พบบ่อย

### ปั๊มดับเพลิงต้องผ่านเกณฑ์ 150% Flow อย่างไร

ปั๊มดับเพลิงต้องส่ง Rated Discharge Pressure ได้ไม่น้อยกว่า 65% ที่อัตราไหล 150% ของ Rated Flow ตัวอย่างเช่น ปั๊มขนาด 1,500 gpm ที่ 150 psig ต้องจ่ายน้ำได้ที่ 2,250 gpm ด้วยแรงดันไม่ต่ำกว่า 97.5 psig

### Shut-off Head ต้องไม่เกินเท่าไร และเพื่ออะไร

Shut-off Head ต้องไม่เกิน 140% ของ Design Head เกณฑ์นี้ใช้กำหนดพิกัดแรงดันของระบบท่อและอุปกรณ์ดับเพลิง และเป็นส่วนหนึ่งของ NFPA 20 Acceptance สำหรับปั๊มดับเพลิง

### Diesel Engine ต้องทดสอบเดินเครื่องและสตาร์ทอย่างไร

Diesel Engine ควรเดินเครื่องทดสอบสัปดาห์ละ 1 ครั้ง ครั้งละ 30 นาที จนกว่าจะเกิดเหตุฉุกเฉินจริง และถังน้ำมันมาตรฐานออกแบบให้เดินเครื่องต่อเนื่องได้ 8 ชั่วโมง หากเครื่องยนต์ไม่สามารถสตาร์ทติดภายใน 3–5 วินาทีแรก โอกาสที่จะสตาร์ทติดแทบเป็นศูนย์ จึงต้องตรวจสอบจังหวะสตาร์ทระหว่างการทดสอบรายสัปดาห์อย่างใกล้ชิด
