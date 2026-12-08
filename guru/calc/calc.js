/* FlowCore Pump Guru — online calculators
   ตัวเลขทุกสูตรซิงก์กับสมการในบทความ (ดู guru/src/*.md) — ไม่มี backend ทั้งหมดคำนวณในเบราว์เซอร์ */
(function () {
  'use strict';

  var HP_LIST = [1, 1.5, 2, 3, 5, 7.5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 100, 125, 150, 200, 250, 300, 350, 400, 500];
  var KW_LIST = [0.75, 1.1, 1.5, 2.2, 3, 4, 5.5, 7.5, 11, 15, 18.5, 22, 30, 37, 45, 55, 75, 90, 110, 132, 160, 200, 250, 315, 355, 400, 450, 500];

  function n(x, d) {
    if (x === null || x === undefined || !isFinite(x)) return '—';
    d = (d === undefined) ? 2 : d;
    return x.toLocaleString('th-TH', { minimumFractionDigits: 0, maximumFractionDigits: d });
  }
  function nextIn(list, v) {
    for (var i = 0; i < list.length; i++) if (list[i] >= v) return list[i];
    return list[list.length - 1];
  }
  var DN_LIST = [15, 20, 25, 32, 40, 50, 65, 80, 100, 125, 150, 200, 250, 300, 350, 400, 500];
  function nearestDn(mm) {
    var best = DN_LIST[0], dmin = 1e9;
    DN_LIST.forEach(function (d) { var dd = Math.abs(d - mm); if (dd < dmin) { dmin = dd; best = d; } });
    return String(best);
  }
  function row(k, v, u, o) {
    return { k: k, v: v, u: u || '', strong: !!(o && o.strong), hint: (o && o.hint) || '' };
  }

  /* ---------------------------------------------------------------- registry */
  var CALCS = {

    /* 1) กฎ affinity — rpm-npshr-affinity */
    affinity: {
      title: 'เปลี่ยนความเร็วรอบแล้ว Q, H, กำลัง และ NPSHr เปลี่ยนเท่าไร',
      intro: 'ใส่จุดทำงานเดิมของปั๊มกับความเร็วรอบใหม่ — คำนวณตามกฎ affinity (Q ∝ N, H ∝ N², กำลัง ∝ N³, NPSHr ∝ N²) ใส่หน่วยอะไรก็ได้ ขอให้ Q เดิม–ใหม่หน่วยเดียวกัน',
      formula: 'Q₂ = Q₁(N₂/N₁) · H₂ = H₁(N₂/N₁)² · P₂ = P₁(N₂/N₁)³',
      fields: [
        { id: 'n1', label: 'ความเร็วรอบเดิม N₁', unit: 'rpm', value: 750, step: 10 },
        { id: 'n2', label: 'ความเร็วรอบใหม่ N₂', unit: 'rpm', value: 1050, step: 10 },
        { id: 'q1', label: 'อัตราการไหลเดิม Q₁', unit: 'm³/h', value: 227.1, step: 1 },
        { id: 'h1', label: 'เฮดเดิม H₁', unit: 'm', value: 24.4, step: 0.1 },
        { id: 'p1', label: 'กำลังเพลาเดิม P₁', unit: 'kW', value: 18.5, step: 0.1 },
        { id: 'npshr1', label: 'NPSHr เดิม', unit: 'm', value: 5.4, step: 0.1 }
      ],
      compute: function (v) {
        var r = v.n2 / v.n1;
        return {
          rows: [
            row('อัตราส่วนความเร็วรอบ N₂/N₁', n(r, 3), '×', { strong: true }),
            row('อัตราการไหลใหม่ Q₂', n(v.q1 * r, 1), 'หน่วยเดียวกับ Q₁'),
            row('เฮดใหม่ H₂', n(v.h1 * r * r, 2), 'หน่วยเดียวกับ H₁'),
            row('กำลังเพลาใหม่ P₂', n(v.p1 * r * r * r, 2), 'หน่วยเดียวกับ P₁', { strong: true }),
            row('NPSHr ใหม่', n(v.npshr1 * r * r, 2), 'm')
          ],
          verdict: r > 1
            ? { ok: false, text: 'เพิ่มรอบ: กำลังขึ้นตาม N³ แต่ NPSHr ก็ขึ้นตาม N² ด้วย — ต้องเช็ค NPSHa ที่รอบใหม่ก่อนเดินเครื่อง' }
            : { ok: true, text: 'ลดรอบ: กำลังลดลงมาก (N³) และ NPSHr ลดตาม แต่เช็คจุดทำงานต่ำสุดกับ minimum flow ของปั๊มด้วย' }
        };
      }
    },

    /* 2) ประเมิน shutoff head — shutoff-head-estimate */
    shutoff: {
      title: 'ประเมิน Shutoff Head จากขนาดใบพัดและความเร็วรอบ',
      intro: 'สูตรลัดจากคู่มือ: เฮดที่ใบพัดสร้างได้ ≈ (เส้นผ่านศูนย์กลางใบพัดนิ้ว)² ที่ 1,800 rpm — ความเร็วรอบเปลี่ยนเป็น 2 เท่า เฮดเปลี่ยน 4 เท่า',
      formula: 'H (ft) = D² × (N/1800)² × จำนวนสเตจ',
      fields: [
        { id: 'd', label: 'เส้นผ่านศูนย์กลางใบพัด D', unit: 'นิ้ว', value: 10, step: 0.25 },
        { id: 'rpm', label: 'ความเร็วรอบ N', unit: 'rpm', value: 3600, step: 50 },
        { id: 'st', label: 'จำนวนสเตจ', unit: 'สเตจ', value: 1, step: 1 }
      ],
      compute: function (v) {
        var per = v.d * v.d * Math.pow(v.rpm / 1800, 2);
        var total = per * v.st;
        return {
          rows: [
            row('เฮดต่อสเตจ', n(per, 0), 'ft'),
            row('เฮดต่อสเตจ', n(per * 0.3048, 1), 'm'),
            row('เฮดรวมทั้งปั๊ม', n(total, 0), 'ft', { strong: true }),
            row('เฮดรวมทั้งปั๊ม', n(total * 0.3048, 1), 'm', { strong: true })
          ],
          verdict: { ok: null, text: 'ค่าประมาณสำหรับปั๊มหอยโข่งทั่วไป (±10–15%) — ใช้ตั้งต้นก่อนเปิดเส้นโค้งจริง และอย่าลืมว่าแรงดันที่ปิดวาล์วนี้คือแรงดันที่ซีลกับท่อต้องรับไหว' }
        };
      }
    },

    /* 3) อุณหภูมิน้ำขึ้น + minimum flow เชิงความร้อน — minimum-flow-5-elements */
    thermal: {
      title: 'อุณหภูมิน้ำขึ้นในปั๊ม และอัตราการไหลต่ำสุดเชิงความร้อน',
      intro: 'ปั๊มที่เดินไหลน้อยจะเปลี่ยนกำลังที่เสียเป็นความร้อน ทำให้น้ำร้อนขึ้น — คิด ΔT จากเฮดกับประสิทธิภาพ แล้วหาอัตราการไหลต่ำสุดที่ยอมให้ ΔT ไม่เกินค่าที่ตั้งไว้ (น้ำ, Cp = 1.0)',
      formula: 'ΔT = H/778 × (1/η − 1) · Q_min = 2545 × BHP × (1−η) / (500 × ΔT_allow)',
      fields: [
        { id: 'h', label: 'เฮดรวม H', unit: 'ft', value: 175, step: 5 },
        { id: 'eta', label: 'ประสิทธิภาพปั๊ม η', unit: '%', value: 72, step: 1 },
        { id: 'bhp', label: 'กำลังเพลาที่จุดนี้ BHP', unit: 'hp', value: 50, step: 1 },
        { id: 'dt', label: 'ΔT ที่ยอมให้', unit: '°F', value: 15, step: 1 }
      ],
      compute: function (v) {
        var e = v.eta / 100;
        var dT = (v.h / 778) * (1 / e - 1);
        var qmin = 2545 * v.bhp * (1 - e) / (500 * v.dt);
        return {
          rows: [
            row('ΔT ที่สภาวะนี้', n(dT, 2), '°F', { strong: true }),
            row('ΔT ที่สภาวะนี้', n(dT * 0.556, 2), '°C'),
            row('ความร้อนที่ต้องระบาย', n(v.bhp * 2545 * (1 - e), 0), 'Btu/h'),
            row('อัตราการไหลต่ำสุดเชิงความร้อน', n(qmin, 1), 'gpm', { strong: true }),
            row('เทียบเป็น', n(qmin * 0.2271, 2), 'm³/h')
          ],
          verdict: dT > v.dt
            ? { ok: false, text: 'ΔT ที่คำนวณได้เกินเพดาน ' + n(v.dt, 0) + '°F — ต้องมี minimum flow bypass หรือเพิ่มอัตราการไหลต่ำสุด' }
            : { ok: true, text: 'ΔT ยังต่ำกว่าเพดาน แต่ยังต้องเทียบกับ vapor pressure ที่อุณหภูมินั้น (ข้อ 1 ของ 5 องค์ประกอบ)' }
        };
      }
    },

    /* 4) ขนาดมอเตอร์ — motor-size-selection */
    motor: {
      title: 'คำนวณ BHP แล้วเลือกขนาดมอเตอร์ (พร้อมเผื่อซีล)',
      intro: 'คำนวณกำลังเพลาจากจุดทำงาน แล้วดูว่าขนาดมอเตอร์มาตรฐานถัดไปรับไหวแค่ไหนเมื่อบวกกำลังซีลและค่าเผื่อ TDH 8%',
      formula: 'BHP = TDH × Q × SG / (3960 × η) · P(kW) = 9.81 × Q(m³/s) × H(m) × SG / η',
      unitSwitch: { q: 0.2271, h: 0.3048, seal: 0.7457 },   // US → SI (คูณ), กลับกันคือหาร
      fields: [
        { id: 'units', label: 'ระบบหน่วย', type: 'select', options: [['us', 'อังกฤษ: gpm/ft/hp'], ['si', 'เมตริก: m³/h/m/kW']], value: 'us' },
        { id: 'q', label: 'อัตราการไหล', unit: 'gpm', unitUs: 'gpm', unitSi: 'm³/h', value: 300, step: 10 },
        { id: 'h', label: 'เฮดรวม TDH', unit: 'ft', unitUs: 'ft', unitSi: 'm', value: 150, step: 5 },
        { id: 'sg', label: 'ความถ่วงจำเพาะ SG', unit: '—', value: 1.0, step: 0.01 },
        { id: 'eta', label: 'ประสิทธิภาพปั๊ม η', unit: '%', value: 70, step: 1 },
        { id: 'seal', label: 'กำลังซีล (seal drag)', unit: 'hp', unitUs: 'hp', unitSi: 'kW', value: 1.5, step: 0.5 }
      ],
      compute: function (v) {
        var e = v.eta / 100, us = v.units !== 'si';
        var q = v.q, h = v.h;
        var sealHp = us ? v.seal : v.seal / 0.7457;
        if (!us) { q = v.q / 0.2271; h = v.h / 0.3048; }            // แปลงเข้าเป็น gpm/ft เพื่อใช้สมการเดียว
        var bhp = q * h * v.sg / (3960 * e);
        var withSeal = bhp + sealHp;
        var withTol = bhp * 1.08 + sealHp;
        var worst = bhp * 1.20 + sealHp;
        var need = us ? withSeal : withSeal * 0.7457;
        var pick = us ? nextIn(HP_LIST, need) : nextIn(KW_LIST, need);
        var util = need / pick * 100;
        return {
          rows: [
            row('กำลังไฮดรอลิก (whp)', us ? n(bhp, 2) + ' hp' : n(bhp * 0.7457, 2) + ' kW', ''),
            row('BHP ตามเส้นโค้ง', us ? n(bhp, 2) + ' hp' : n(bhp * 0.7457, 2) + ' kW', ''),
            row('BHP + กำลังซีล', us ? n(withSeal, 2) + ' hp' : n(withSeal * 0.7457, 2) + ' kW', '', { strong: true }),
            row('ถ้า TDH ทดสอบเกิน 8%', us ? n(withTol, 2) + ' hp' : n(withTol * 0.7457, 2) + ' kW', '', { hint: 'HI ยอมให้ TDH เกินจุดออกแบบได้ถึง 8%' }),
            row('ถ้าใบพัดเกิน 20%', us ? n(worst, 2) + ' hp' : n(worst * 0.7457, 2) + ' kW', '', { hint: 'กรณีใบพัดใหม่ทดสอบเกินข้อมูลที่พิมพ์' }),
            row('ขนาดมอเตอร์ที่แนะนำ', n(pick, 2) + (us ? ' hp' : ' kW'), '', { strong: true }),
            row('ภาระของมอเตอร์', n(util, 0) + '%', '', { hint: 'เทียบกับ BHP + ซีล' })
          ],
          verdict: util > 92
            ? { ok: false, text: 'ภาระ ' + n(util, 0) + '% — margin บางมาก ถ้า TDH หรือของเหลวตอนสตาร์ทเกินคาดจะ trip ให้ขยับมอเตอร์ขึ้นหนึ่งขั้นหรือถามผลทดสอบปั๊มก่อน' }
            : { ok: true, text: 'ภาระ ' + n(util, 0) + '% — พอใช้ได้ แต่ถ้าปลายทางมีของเหลวหนืด/ถ.พ.สูงตอนสตาร์ท ให้คิดจากเงื่อนไขนั้นด้วย' }
        };
      }
    },

    /* 5) เจียรใบพัด + เงินที่ประหยัดได้ — oversized-pump-trim */
    trim: {
      title: 'เจียรใบพัดเล็กลงแล้วได้อะไร — เฮด ไหล กำลัง และเงินที่ประหยัด',
      intro: 'กฎ affinity ด้านขนาดใบพัด (Q ∝ D, H ∝ D², P ∝ D³) ใช้ได้ดีเมื่อเจียรไม่เกิน ~10–15% — ใส่ขนาดเดิม/ใหม่กับข้อมูลจุดทำงานเดิม',
      formula: 'Q₂ = Q₁(D₂/D₁) · H₂ = H₁(D₂/D₁)² · P₂ = P₁(D₂/D₁)³',
      fields: [
        { id: 'd1', label: 'ใบพัดเดิม D₁', unit: 'นิ้ว', value: 14.75, step: 0.25 },
        { id: 'd2', label: 'ใบพัดใหม่ D₂', unit: 'นิ้ว', value: 13.5, step: 0.25 },
        { id: 'q1', label: 'อัตราการไหลเดิม Q₁', unit: 'gpm', value: 3000, step: 50 },
        { id: 'h1', label: 'เฮดเดิม H₁', unit: 'ft', value: 200, step: 5 },
        { id: 'p1', label: 'กำลังเพลาเดิม P₁', unit: 'hp', value: 120, step: 5 },
        { id: 'hrs', label: 'ชั่วโมงเดินเครื่อง/ปี', unit: 'ชม.', value: 6000, step: 100 },
        { id: 'rate', label: 'ค่าไฟ', unit: 'บาท/kWh', value: 4.2, step: 0.1 }
      ],
      compute: function (v) {
        var r = v.d2 / v.d1;
        var q2 = v.q1 * r, h2 = v.h1 * r * r, p2 = v.p1 * r * r * r;
        var save = v.p1 - p2;
        var kwh = save * 0.7457 * v.hrs;
        var pct = save / v.p1 * 100;
        return {
          rows: [
            row('อัตราส่วนขนาด D₂/D₁', n(r, 3), '×', { strong: true }),
            row('อัตราการไหลใหม่ Q₂', n(q2, 0), 'gpm'),
            row('เฮดใหม่ H₂', n(h2, 1), 'ft'),
            row('กำลังใหม่ P₂', n(p2, 1), 'hp', { strong: true }),
            row('กำลังที่ลดได้', n(save, 1), 'hp (' + n(pct, 1) + '%)'),
            row('ไฟที่ประหยัดได้/ปี', n(kwh, 0), 'kWh'),
            row('เงินที่ประหยัดได้/ปี', n(kwh * v.rate, 0), 'บาท', { strong: true })
          ],
          verdict: r < 0.9
            ? { ok: false, text: 'เจียรเกิน 10% — กฎ affinity เริ่มคลาด ต้องใช้เส้นโค้งทดสอบหลังเจียรจริง และระวังประสิทธิภาพใบพัดตก' }
            : { ok: true, text: 'อยู่ในช่วงที่กฎ affinity ใช้ได้ แต่ยืนยันเฮดที่ต้องการจริงด้วยเส้นโค้งระบบก่อนสั่งเจียร' }
        };
      }
    },

    /* 6) ประสิทธิภาพ BEP + ค่าไฟ — pump-efficiency-bep */
    efficiency: {
      title: 'ประสิทธิภาพปั๊ม, specific speed และค่าไฟต่อปี',
      intro: 'คำนวณกำลังน้ำ (whp) เทียบกำลังเพลา (bhp) เป็นประสิทธิภาพ ดู specific speed ณ จุดนั้น และคิดค่าไฟที่จ่ายจริงต่อปี',
      formula: 'η = whp/bhp · whp = Q·H·s/3960 · Ns = N·√Q/H^0.75',
      fields: [
        { id: 'q', label: 'อัตราการไหล Q', unit: 'gpm', value: 2250, step: 50 },
        { id: 'h', label: 'เฮด H', unit: 'ft', value: 135, step: 5 },
        { id: 'sg', label: 'ความถ่วงจำเพาะ s', unit: '—', value: 1.0, step: 0.01 },
        { id: 'bhp', label: 'กำลังเพลา bhp', unit: 'hp', value: 89, step: 1 },
        { id: 'rpm', label: 'ความเร็วรอบ', unit: 'rpm', value: 1780, step: 10 },
        { id: 'hrs', label: 'ชั่วโมงเดินเครื่อง/ปี', unit: 'ชม.', value: 6000, step: 100 },
        { id: 'rate', label: 'ค่าไฟ', unit: 'บาท/kWh', value: 4.2, step: 0.1 }
      ],
      compute: function (v) {
        var whp = v.q * v.h * v.sg / 3960;
        var eta = whp / v.bhp;
        var ns = v.rpm * Math.sqrt(v.q) / Math.pow(v.h, 0.75);
        var kw = v.bhp * 0.7457;
        var kwh = kw * v.hrs;
        var perM3 = kw / (v.q * 0.2271);
        return {
          rows: [
            row('กำลังน้ำ whp', n(whp, 1), 'hp'),
            row('กำลังเพลา bhp', n(v.bhp, 1), 'hp'),
            row('ประสิทธิภาพปั๊ม η', n(eta * 100, 1), '%', { strong: true }),
            row('Specific speed Ns', n(ns, 0), '(US)'),
            row('กำลังไฟฟ้าเข้า (โดยประมาณ)', n(kw, 1), 'kW'),
            row('พลังงานที่ใช้/ปี', n(kwh, 0), 'kWh'),
            row('ค่าไฟ/ปี', n(kwh * v.rate, 0), 'บาท', { strong: true }),
            row('พลังงานจำเพาะ', n(perM3, 3), 'kWh/m³')
          ],
          verdict: eta < 0.6
            ? { ok: false, text: 'η ต่ำกว่า 60% — จุดนี้อยู่ไกล BEP หรือปั๊ม oversized ควรเทียบกับเส้นโค้งที่ BEP ก่อนตัดสินใจ' }
            : { ok: true, text: 'เทียบ η นี้กับจุด BEP บนเส้นโค้ง — ถ้าต่างกันเกิน ~10% จุดทำงานกำลังกินไฟเกินจำเป็น' }
        };
      }
    },

    /* 7) เกณฑ์ถ่วงสมดุล — rotor-balancing-criteria */
    balance: {
      title: 'เกณฑ์ถ่วงสมดุล: RUB, eccentricity และเกรด ISO ที่เทียบเท่า',
      intro: 'เกณฑ์ API 610 7th Edition (RUB = 4W/N) ให้ค่าความไม่สมดุลตกค้างที่ยอมให้ต่อระนาบ แล้วแปลงเป็นระยะเยื้องศูนย์และเกรด ISO 1940 ที่เทียบเท่า',
      formula: 'RUB = 4W/N [in-oz] · e = RUB/(16W) · G = e·ω',
      fields: [
        { id: 'w', label: 'น้ำหนักโรเตอร์ต่อระนาบ W', unit: 'lb', value: 100, step: 5 },
        { id: 'rpm', label: 'ความเร็วรอบใช้งาน N', unit: 'rpm', value: 3600, step: 50 }
      ],
      compute: function (v) {
        var rub = 4 * v.w / v.rpm;              // in-oz
        var eIn = rub / (16 * v.w);             // นิ้ว
        var omega = 2 * Math.PI * v.rpm / 60;
        var g = eIn * 25.4 * omega;             // mm/s = เกรด G
        var g25 = 2.5 * 1000 / omega;           // µm ที่เกรด G2.5 ยอมให้
        var g63 = 6.3 * 1000 / omega;
        return {
          rows: [
            row('RUB ที่ยอมให้ (API 610 7th)', n(rub, 3), 'in-oz', { strong: true }),
            row('ระยะเยื้องศูนย์ e', n(eIn * 1e6, 0), 'µin'),
            row('ระยะเยื้องศูนย์ e', n(eIn * 25400, 1), 'µm'),
            row('เทียบเท่าเกรด ISO 1940', 'G-' + n(g, 2), '', { strong: true }),
            row('UBF (API 610 6th, 10% ของ W)', n(0.10 * v.w, 1), 'lbf'),
            row('เกรด G-2.5 ที่รอบนี้ ยอมให้ e', n(g25, 1), 'µm', { hint: 'ISO 1940 grade = e·ω คงที่' }),
            row('เกรด G-6.3 ที่รอบนี้ ยอมให้ e', n(g63, 1), 'µm')
          ],
          verdict: { ok: null, text: 'ค่า e ที่ได้คือเพดานต่อระนาบของโรเตอร์ — coupling และชิ้นส่วนต่อเพลามีเกณฑ์หลวมกว่ามาก (AGMA 515.02 Class 8 ≈ 2,000 µin) ดังนั้นต่อ coupling แล้วสมดุลรวมจะเปลี่ยนทันที' }
        };
      }
    },

    /* 8) NPSHa + margin — npsh-margin-cavitation */
    npsha: {
      title: 'NPSHa จากเงื่อนไขหน้างาน และเช็ค margin ตามมาตรฐาน',
      intro: 'คำนวณ NPSHa จากความดันบรรยากาศ แรงดันไอ ระดับขาเข้าดูด และ friction loss แล้วเทียบกับ NPSHr ตามเกณฑ์ HI 9.6.1 / API 610',
      formula: 'NPSHa = (p_atm − p_v)/(ρg) + z_s − h_f',
      fields: [
        { id: 'patm', label: 'ความดันบรรยากาศ p_atm', unit: 'kPa', value: 101.0, step: 0.5 },
        { id: 'pv', label: 'แรงดันไออิ่มตัว p_v', unit: 'kPa', value: 2.34, step: 0.01, hint: 'น้ำ 20°C ≈ 2.34 kPa' },
        { id: 'rho', label: 'ความหนาแน่นของเหลว ρ', unit: 'kg/m³', value: 998, step: 1 },
        { id: 'zs', label: 'ระดับของเหลวเหนือปากท่อดูด z_s', unit: 'm', value: 3.0, step: 0.1, hint: 'ดูดยกใส่ค่าลบ' },
        { id: 'hf', label: 'Friction loss ฝั่งดูด h_f', unit: 'm', value: 1.5, step: 0.1 },
        { id: 'npshr', label: 'NPSHr ที่อัตราการไหลสูงสุด', unit: 'm', value: 2.11, step: 0.01 }
      ],
      compute: function (v) {
        var npsha = (v.patm - v.pv) * 1000 / (v.rho * 9.81) + v.zs - v.hf;
        var margin = npsha - v.npshr;
        var ratio = npsha / v.npshr;
        var okPor = ratio >= 1.05 && margin >= 0.6;
        var okAor = ratio >= 1.10 && margin >= 1.0;
        return {
          rows: [
            row('NPSHa', n(npsha, 2), 'm', { strong: true }),
            row('margin ส่วนเกิน', n(margin, 2), 'm', { strong: true }),
            row('สัดส่วน NPSHa / NPSHr', n(ratio, 2), '×'),
            row('HI 9.6.1 — Preferred Operating Region', okPor ? 'ผ่าน' : 'ไม่ผ่าน', '(≥1.05× และ ≥ +0.6 m)'),
            row('HI 9.6.1 — Allowable Operating Region', okAor ? 'ผ่าน' : 'ไม่ผ่าน', '(≥1.10× และ ≥ +1.0 m)')
          ],
          verdict: okAor
            ? { ok: true, text: 'ผ่านเกณฑ์ AOR — แต่คำนวณที่อัตราการไหลสูงสุดที่ระบบเป็นไปได้ ไม่ใช่จุดออกแบบ (NPSHr ขึ้นตามการไหล)' }
            : { ok: false, text: 'margin ไม่พอ — ถ้าเป็นน้ำร้อนหรือใกล้จุดเดือดต้องเผื่อถึง 1.3–1.5 × NPSHr หรือแก้ฝั่งดูดก่อนเลือกปั๊ม' }
        };
      }
    },

    /* 9) ความเร็วในท่อ + ขนาดท่อที่ควรใช้ — suction-piping-5-rules */
    velocity: {
      title: 'ความเร็วน้ำในท่อดูด และขนาดท่อที่ควรใช้',
      intro: 'ความเร็วในท่อดูดสูงเกินทำให้เกิดการสูญเสียและคาวิเทชัน แต่ต่ำเกินก็ตะกอนตก — คำนวณจากอัตราการไหลกับขนาดท่อชั้นใน (ID)',
      formula: 'V = Q/A · A = πD²/4 · D = √(4Q/(πV))',
      fields: [
        { id: 'q', label: 'อัตราการไหล Q', unit: 'm³/h', value: 50, step: 1 },
        { id: 'd', label: 'ขนาดท่อชั้นใน ID', unit: 'mm', value: 125, step: 1 },
        { id: 'target', label: 'ความเร็วเป้าหมาย', unit: 'm/s', value: 1.2, step: 0.1 }
      ],
      compute: function (v) {
        var qm = v.q / 3600;
        var a = Math.PI * Math.pow(v.d / 1000, 2) / 4;
        var vel = qm / a;
        var dNeed = Math.sqrt(4 * qm / (Math.PI * v.target)) * 1000;
        return {
          rows: [
            row('พื้นที่หน้าตัดท่อ', n(a * 1e4, 1), 'cm²'),
            row('ความเร็วในท่อ', n(vel, 2), 'm/s', { strong: true }),
            row('ความเร็วในท่อ', n(vel * 3.281, 2), 'ft/s'),
            row('ขนาดท่อที่ให้ความเร็วเป้าหมาย', n(dNeed, 0), 'mm ID', { strong: true }),
            row('เทียบเป็นท่อมาตรฐาน', 'DN' + nearestDn(dNeed), '')
          ],
          verdict: vel > 1.5
            ? { ok: false, text: 'เร็วเกิน 1.5 m/s สำหรับท่อดูด — ขยายท่อหรือลดอัตราการไหล ไม่งั้น NPSHa หายเพิ่มและเสี่ยงคาวิเทชัน' }
            : (vel < 0.9
              ? { ok: false, text: 'ช้ากว่า 0.9 m/s — เสี่ยงตะกอนตกและลมค้างในท่อ ตรวจว่าท่อใหญ่เกินจำเป็นหรือไม่' }
              : { ok: true, text: 'อยู่ในช่วง 0.9–1.5 m/s ที่ใช้กันทั่วไปสำหรับท่อดูด — ยังต้องบวกความยาว ข้อต่อ และวาล์วเข้าไปใน NPSHa ด้วย' })
        };
      }
    },

    /* 10) เพดานความหนืดของปั๊มหอยโข่ง — viscosity-effects */
    visc: {
      title: 'ปั๊มหอยโข่งรับของเหลวหนืดได้ถึงเท่าไร (เกณฑ์ 300(D−1))',
      intro: 'เกณฑ์ปฏิบัติของปั๊มหอยโข่ง: ความหนืดสูงสุดที่ยังใช้ได้ (SSU) ≈ 300 × (ขนาดปากท่อจ่ายเป็นนิ้ว − 1)',
      formula: 'Viscosity_max = 300 × (D_outlet − 1) [SSU]',
      fields: [
        { id: 'd', label: 'ขนาดปากท่อจ่าย D', unit: 'นิ้ว', value: 4, step: 0.5 },
        { id: 'ssu', label: 'ความหนืดของเหลว', unit: 'SSU', value: 500, step: 10 }
      ],
      compute: function (v) {
        var vmax = 300 * (v.d - 1);
        return {
          rows: [
            row('เพดานความหนืด', n(vmax, 0), 'SSU', { strong: true }),
            row('ความหนืดที่ป้อน', n(v.ssu, 0), 'SSU'),
            row('สัดส่วนต่อเพดาน', n(v.ssu / vmax * 100, 0), '%')
          ],
          verdict: v.ssu > vmax
            ? { ok: false, text: 'เกินเพดาน — ต้องแก้เส้นโค้งตามความหนืด (ประสิทธิภาพและเฮดจะตก) หรือพิจารณาปั๊มประเภทอื่น เช่น positive displacement' }
            : { ok: true, text: 'อยู่ในเกณฑ์ แต่ยังต้องแก้เส้นโค้งด้วย viscosity correction factor ของ Hydraulic Institute ก่อนเลือกมอเตอร์' }
        };
      }
    },

    /* 11) บ่อสูบ / น้ำวน — sump-intake-vortex */
    sump: {
      title: 'เช็กระดับความจมและดรรชนีน้ำวนในบ่อสูบ',
      intro: 'ป้อนขนาดปากกระดิ่งกับอัตราการไหล ระบบจะเทียบระดับความจมขั้นต่ำตามงาน (1.25D งานระบายน้ำที่มีคานกันน้ำวน / 1.75D งานเดินต่อเนื่อง) และคำนวณดรรชนีไร้มิติ Q/√(g·S⁵) เทียบเกณฑ์ 0.40',
      formula: 'S ≥ 1.25D หรือ 1.75D · Fr = Q / √(g·S⁵) ≤ 0.40 · V = Q/A',
      fields: [
        { id: 'q', label: 'อัตราการไหล Q', unit: 'm³/h', value: 300, step: 1 },
        { id: 'd', label: 'เส้นผ่านศูนย์กลางปากกระดิ่ง D', unit: 'mm', value: 300, step: 5 },
        { id: 'svc', label: 'ลักษณะงาน', type: 'select', options: [['flood', 'ระบายน้ำ/ควบคุมน้ำท่วม (1.25D + คานกันน้ำวน)'], ['cont', 'เดินต่อเนื่อง (1.75D)']], value: 'flood' }
      ],
      compute: function (v) {
        var qs = v.q / 3600;
        var dm = v.d / 1000;
        var k = (v.svc === 'cont') ? 1.75 : 1.25;
        var s = k * dm;
        var a = Math.PI * dm * dm / 4;
        var vel = qs / a;
        var fr = qs / Math.sqrt(9.81 * Math.pow(s, 5));
        var okFr = fr <= 0.40;
        var okV = vel <= 1.5;
        return {
          rows: [
            row('ระดับความจมขั้นต่ำ S', n(s, 3), 'm', { strong: true }),
            row('S / D', n(s / dm, 2), '×'),
            row('ความเร็วที่ปากกระดิ่ง', n(vel, 2), 'm/s'),
            row('ดรรชนีการไหล Q/√(g·S⁵)', n(fr, 3), '', { strong: true }),
            row('เกณฑ์ดรรชนี', '≤ 0.40', ''),
            row('ปากกระดิ่ง', 'DN' + n(v.d, 0), 'mm')
          ],
          verdict: (!okFr || !okV)
            ? { ok: false, text: (okFr ? '' : 'ดรรชนี '+n(fr,2)+' เกิน 0.40 — เพิ่มระดับความจมหรือขยายปากกระดิ่งก่อน ') + (okV ? '' : 'ความเร็วปากกระดิ่ง '+n(vel,2)+' m/s สูงเกิน 1.5 m/s ทำให้เกิดน้ำวน ') + 'ถ้าจำเป็นต้องใช้ค่าเดิม ให้ติดตั้งคานกันน้ำวนและยืนยันด้วยแบบจำลอง/ผู้ผลิต' }
            : { ok: true, text: 'ผ่านทั้งสองเกณฑ์ที่ค่าเริ่มต้นนี้ — แต่ระยะจุ่มจริงต้องวัดจากระดับน้ำต่ำสุดที่ปั๊มต้องเดิน ไม่ใช่ระดับปกติ' }
        };
      }
    },

    /* 12) ปั๊มความเร็วรอบสูง — high-speed-pump */
    highspeed: {
      title: 'ปั๊มความเร็วรอบสูง: Nss และความเร็วไถลของซีล',
      intro: 'ปั๊มความเร็วรอบสูงได้เฮดสูงแต่ NPSHr แย่และซีลรับความเร็วไถลมาก — คำนวณ Nss แบบ English เทียบขีด API 11,000 (ทั่วไป) กับ ~24,000 (มี inducer) และความเร็วไถลที่หน้าซีล',
      formula: 'Nss = N·√Q(gpm) / NPSHr(ft)^0.75 · v = π·D·N/60',
      fields: [
        { id: 'n', label: 'ความเร็วรอบ N', unit: 'rpm', value: 15000, step: 100 },
        { id: 'q', label: 'อัตราการไหล Q', unit: 'm³/h', value: 20, step: 0.5 },
        { id: 'npshr', label: 'NPSHr ที่จุดทำงาน', unit: 'm', value: 4, step: 0.1 },
        { id: 'dseal', label: 'เส้นผ่านศูนย์กลางหน้าซีล', unit: 'mm', value: 32, step: 1 }
      ],
      compute: function (v) {
        var qgpm = v.q * 4.402867;
        var npshft = v.npshr * 3.28084;
        var nss = v.n * Math.sqrt(qgpm) / Math.pow(npshft, 0.75);
        var ssv = Math.PI * (v.dseal / 1000) * v.n / 60;
        var sealWarn = ssv > 25;
        var msg;
        if (nss > 24000) msg = 'Nss '+n(nss,0)+' เกิน ~24,000 แม้ใช้ inducer — ต้องเพิ่ม NPSHa หรือลดรอบ';
        else if (nss > 11000) msg = 'Nss '+n(nss,0)+' เกินขีด 11,000 ของปั๊มทั่วไป — ต้องใช้ inducer (รับได้ถึง ~24,000) และยืนยันกับผู้ผลิต';
        else msg = 'Nss '+n(nss,0)+' อยู่ในขีด 11,000 ที่ปั๊มใบพัดธรรมดารับได้';
        if (sealWarn) msg += ' · ความเร็วไถลซีล '+n(ssv,1)+' m/s สูงกว่า 25 m/s ต้องใช้ซีลที่ออกแบบสำหรับงานนี้';
        return {
          rows: [
            row('Nss (English)', n(nss, 0), '', { strong: true }),
            row('ขีดจำกัดปั๊มทั่วไป', '11,000', ''),
            row('ขีดจำกัดเมื่อมี inducer', '~24,000', ''),
            row('ความเร็วไถลหน้าซีล', n(ssv, 1), 'm/s', { strong: true }),
            row('ความเร็วไถลหน้าซีล', n(ssv * 3.28084, 1), 'ft/s'),
            row('Q ที่ใช้คำนวณ', n(qgpm, 1), 'gpm')
          ],
          verdict: (nss > 11000 || sealWarn) ? { ok: false, text: msg } : { ok: true, text: msg }
        };
      }
    }
  };


  /* ---------------------------------------------------------------- renderer */
  function fmtInput(f) {
    if (f.type === 'select') {
      var opt = f.options.map(function (o) {
        return '<option value="' + o[0] + '"' + (o[0] === f.value ? ' selected' : '') + '>' + o[1] + '</option>';
      }).join('');
      return '<label class="cf"><span class="cf-l">' + f.label + '</span><select data-f="' + f.id + '">' + opt + '</select></label>';
    }
    return '<label class="cf"><span class="cf-l">' + f.label +
      (f.hint ? '<em>' + f.hint + '</em>' : '') +
      '</span><span class="cf-in"><input type="number" inputmode="decimal" data-f="' + f.id +
      '" value="' + f.value + '" step="' + (f.step || 'any') + '" min="0"><b data-u="' + f.id + '">' +
      (f.unit || '') + '</b></span></label>';
  }

  function valuesOf(box, spec) {
    var out = {};
    spec.fields.forEach(function (f) {
      var el = box.querySelector('[data-f="' + f.id + '"]');
      var raw = el ? el.value : f.value;
      out[f.id] = (f.type === 'select') ? raw : parseFloat(raw);
    });
    return out;
  }

  function renderOne(box) {
    var key = box.getAttribute('data-calc');
    var spec = CALCS[key];
    if (!spec) return;
    box.innerHTML =
      '<div class="calc-head">' +
        '<span class="calc-badge">เครื่องมือคำนวณ</span>' +
        '<h3>' + spec.title + '</h3>' +
        '<p class="calc-intro">' + spec.intro + '</p>' +
      '</div>' +
      '<div class="calc-body">' +
        '<div class="calc-fields">' + spec.fields.map(fmtInput).join('') +
          '<button type="button" class="calc-reset">คืนค่าเริ่มต้น</button>' +
        '</div>' +
        '<div class="calc-out" aria-live="polite">' +
          '<div class="calc-verdict"></div>' +
          '<table class="calc-table"><tbody></tbody></table>' +
        '</div>' +
      '</div>' +
      '<p class="calc-src"><b>สูตร:</b> <code>' + spec.formula + '</code> · คำนวณในเบราว์เซอร์ของคุณ ไม่มีการส่งข้อมูลออก' +
        (/calculators\.html$/.test(location.pathname) ? '' :
          ' · <a href="calculators.html">เครื่องมือคำนวณอื่น →</a>') + '</p>';

    var tbody = box.querySelector('tbody');
    var verdict = box.querySelector('.calc-verdict');

    function run() {
      var res = spec.compute(valuesOf(box, spec));
      tbody.innerHTML = res.rows.map(function (r) {
        return '<tr' + (r.strong ? ' class="strong"' : '') + '><th>' + r.k +
          (r.hint ? '<em>' + r.hint + '</em>' : '') + '</th><td>' + r.v +
          (r.u ? ' <small>' + r.u + '</small>' : '') + '</td></tr>';
      }).join('');
      if (res.verdict) {
        verdict.className = 'calc-verdict' + (res.verdict.ok === true ? ' ok' : res.verdict.ok === false ? ' warn' : '');
        verdict.textContent = res.verdict.text;
      }
    }

    // สลับป้ายหน่วยตามระบบหน่วยที่เลือก (คำนวณภายในแปลงเป็น US อยู่แล้ว)
    var unitSel = box.querySelector('[data-f="units"]');
    if (unitSel) {
      var lastMode = unitSel.value;
      var syncUnits = function (convert) {
        var si = unitSel.value === 'si';
        spec.fields.forEach(function (f) {
          if (!f.unitUs) return;
          var b = box.querySelector('[data-u="' + f.id + '"]');
          if (b) b.textContent = si ? f.unitSi : f.unitUs;
          if (!convert || !spec.unitSwitch || !spec.unitSwitch[f.id]) return;
          var el = box.querySelector('[data-f="' + f.id + '"]');
          if (!el) return;
          var k = spec.unitSwitch[f.id];
          var val = parseFloat(el.value);
          if (!isFinite(val)) return;
          val = si ? val * k : val / k;
          el.value = Math.round(val * 100) / 100;
        });
      };
      unitSel.addEventListener('change', function () {
        syncUnits(unitSel.value !== lastMode);
        lastMode = unitSel.value;
        run();
      });
      syncUnits(false);
    }

    box.addEventListener('input', run);
    box.addEventListener('change', run);
    var reset = box.querySelector('.calc-reset');
    if (reset) reset.addEventListener('click', function (e) {
      e.preventDefault();
      spec.fields.forEach(function (f) {
        var el = box.querySelector('[data-f="' + f.id + '"]');
        if (el) el.value = f.value;
      });
      run();
    });
    run();
    box.setAttribute('data-ready', '1');
  }

  function init() {
    var boxes = document.querySelectorAll('.calc[data-calc]');
    for (var i = 0; i < boxes.length; i++) if (!boxes[i].getAttribute('data-ready')) renderOne(boxes[i]);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  window.FlowCoreCalc = { calcs: CALCS, init: init };
})();
