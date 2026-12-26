# puishino.dev

Brewing Web Apps & Ideas — เว็บ portfolio ของ puishino

## โครงสร้าง

```
index.html            หน้าเว็บ (แก้เนื้อหา/ผลงานที่นี่ — รายการผลงานอยู่ใน const projects)
src/styles.css        Tailwind + CSS ของแบรนด์ (ต้นฉบับ)
assets/css/styles.css CSS ที่ build แล้ว — commit ไว้ให้ดับเบิลคลิก index.html เปิดได้ทันที
                      แก้ class ใน index.html แล้วต้อง npm run build ใหม่ไฟล์นี้จึงจะอัปเดต
tailwind.config.js    สีแบรนด์ ฟอนต์ เงา
assets/brand/         โลโก้ favicon og-cover (ไฟล์อ้างอิงแบรนด์บางไฟล์ไม่ถูก deploy)
scripts/build.mjs     คัดลอกไฟล์ไป dist/
vercel.json           ตั้งค่า build, redirect www → ราก, headers
```

## คำสั่ง

```bash
npm ci            # ติดตั้ง (ครั้งแรก)
npm run build     # สร้าง assets/css/styles.css แล้วคัดลอกทั้งหมดไป dist/ สำหรับ deploy
npm run dev       # watch CSS ระหว่างแก้
npm run preview   # เปิดเว็บที่ http://127.0.0.1:5173
```

> โฟลเดอร์นี้อยู่ใน Google Drive ซึ่ง `npm install` เขียน `node_modules` ไม่ได้ (EBADF)
> ถ้าจะ build ในเครื่อง ให้ clone repo ไปไว้นอก Google Drive ก่อน — Vercel build บนเซิร์ฟเวอร์ของตัวเองจึงไม่มีปัญหานี้

## Deploy (Vercel + โดเมน Porkbun)

1. สร้าง repo ว่างบน GitHub แล้ว push โค้ดนี้ขึ้นไป
2. Vercel → Add New → Project → Import repo นี้ (ค่า build อ่านจาก `vercel.json` อัตโนมัติ)
3. Project → Settings → Domains → เพิ่ม `puishino.dev` และ `www.puishino.dev`
4. Porkbun → Domain Management → DNS:
   - ลบ record เดิมที่ชี้ `pixie.porkbun.com` (ALIAS และ CNAME `*`)
   - เพิ่ม A record `@` และ CNAME `www` ตามค่าที่ Vercel แสดงในหน้า Domains
5. รอจน Vercel ขึ้นเครื่องหมายถูก SSL จะออกให้อัตโนมัติ (`.dev` บังคับ HTTPS)

Subdomain ของแอป (เช่น `water.puishino.dev`) ให้เพิ่มในหน้า Domains ของโปรเจกต์แอปนั้นบน Vercel
แล้วเพิ่ม CNAME ชื่อนั้นใน Porkbun ตามค่าที่ Vercel ให้
