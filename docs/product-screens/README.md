# Product pictures

The files in `public/screens/` are photographs of the real ERP screens. The data in them is invented: no production data, no database connection. Plates use leading zeros, which no UAE plate has.

To retake them, in a copy of the ERP repository (`frontend/`):

1. Copy `shoot.mts.txt` and `site-data.mts.txt` there without the `.txt` ending, and run `npm ci`.
2. Start the screens with no backend: `ERP_API_BASE_URL=http://127.0.0.1:9 NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:9 BACKEND_INTERNAL_URL=http://127.0.0.1:9 npx next dev --webpack --port 3100`.
3. Run `node shoot.mts exec=dashboard/executive chart=transactions/front-office/booking-chart status=fleet/status tb=transactions/finance/trial-balance lesq=transactions/rental/les-corporate-quotation bays=transactions/workshop/bay-board`. The pictures are written to `../../shots`.
4. Save each one as WebP at 1920 and 960 pixels wide (names in `lib/screens.ts`).

The only thing removed from the screens is the floating voice button, which covers table rows.
