# Deploy Vercel - Metro Tower An Khanh

Tai lieu nay dung de dua landing page len mot link public cho khach hang xem va su dung.

## Cach deploy khuyen nghi

1. Day project nay len mot GitHub repository.
2. Vao Vercel va chon **Add New Project**.
3. Import GitHub repository cua project.
4. Giu cau hinh build mac dinh cua Vercel cho Next.js:
   - Framework Preset: `Next.js`
   - Install Command: `npm install`
   - Build Command: `npm run build`
   - Output Directory: de trong mac dinh
5. Them bien moi truong trong Vercel truoc khi deploy production.
6. Bam **Deploy**. Vercel se cap link dang `https://ten-du-an.vercel.app`.

## Bien moi truong

Bat buoc cho production metadata:

```env
NEXT_PUBLIC_SITE_URL=https://ten-du-an.vercel.app
```

Khi da gan domain rieng, doi gia tri thanh domain that:

```env
NEXT_PUBLIC_SITE_URL=https://chungcumetrotowerankhanh.com
```

Bat buoc neu gui link cho khach that va can luu lead ra Google Sheets webhook:

```env
GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/.../exec
LEAD_API_SECRET=
```

`LEAD_API_SECRET` chi can dung neu Google Apps Script/webhook cua ban yeu cau Bearer token.

## Luu y ve form dang ky

Form tren landing page gui du lieu ve endpoint:

```text
POST /api/leads
```

Neu khong cau hinh `GOOGLE_SHEETS_WEBHOOK_URL`, endpoint van validate va tra ve thanh cong cho payload hop le, nhung lead khong duoc luu ra Google Sheet/CRM ben ngoai. Cach nay chi phu hop demo giao dien, khong phu hop khi gui link cho khach that.

Neu cau hinh `GOOGLE_SHEETS_WEBHOOK_URL`, server se forward lead sang webhook voi JSON body gom thong tin khach, `source: "landing-page"` va `createdAt`.

Neu webhook tra ve loi non-2xx, `/api/leads` se tra ve `502` de bao khong gui duoc du lieu dang ky.

## Kiem tra truoc khi gui link cho khach

Chay mot lenh:

```bash
npm run deploy:check
```

Lenh nay gom:

- `npm run typecheck`
- `npm run test:mvp`
- cac guardrail test story hien co
- `npm run build`

Tat ca phai pass truoc khi gui link public cho khach.

## Gan domain rieng

1. Trong Vercel, vao project landing page.
2. Vao **Settings > Domains**.
3. Them domain muon dung.
4. Lam theo DNS record Vercel hien thi.
5. Sau khi domain hoat dong, cap nhat `NEXT_PUBLIC_SITE_URL` trong Vercel thanh domain do.
6. Redeploy production.

## Khong lam trong buoc MVP nay

- Khong them CRM/CMS moi.
- Khong them tracking/analytics.
- Khong hard-code webhook hoac secret vao source code.
- Khong dua thong tin gia, phap ly, uu dai, vay von, hoac thoi gian di chuyen chua xac minh vao landing page.
