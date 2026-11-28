# Knowledge Index — ElProof

Routing for the project knowledge base. Read the file relevant to your task before editing code.

- [PROJECT_BRIEF.md](PROJECT_BRIEF.md) — what this project is and why it exists
- [PRODUCT_REQUIREMENTS.md](PRODUCT_REQUIREMENTS.md) — features, scope, user stories
- [ARCHITECTURE_OVERVIEW.md](ARCHITECTURE_OVERVIEW.md) — apps, modules, data flow
- [MODULE_MAP.md](MODULE_MAP.md) — each module's responsibility + public contract
- [MODULE_PAYMENT.md](MODULE_PAYMENT.md) — the `payment` module: one merchant wallet, many consumers (internal + external Apps)
- [MODULE_PLATFORM.md](MODULE_PLATFORM.md) — the `platform` module: tenant lifecycle, branding (name + logo), ElProof's own admins and back office (metrics, tenant 360°, support sessions)
- [DOMAIN_GLOSSARY.md](DOMAIN_GLOSSARY.md) — shared terminology
- [API_GUIDE.md](API_GUIDE.md) — API conventions for this project
- [DATABASE_GUIDE.md](DATABASE_GUIDE.md) — table ownership, relations as IDs
- [FRONTEND_GUIDE.md](FRONTEND_GUIDE.md) — frontend conventions
- [BACKEND_GUIDE.md](BACKEND_GUIDE.md) — backend conventions
- [decisions/](decisions/) — Architecture Decision Records (UI revamp: ADR-0037 for the front end and its gates; ADR-0038 for the public site; ADR-0039 for the one palette and the removed per-WO colour; ADR-0040 for plans owned by one App; ADR-0041 for subscription vouchers; ADR-0042 for a Timeline that follows the event date and a schedule that can follow the contract value; ADR-0043 for the prerendered public pages, sitemap and real 404; ADR-0044 for the refresh-token cookie, CSRF guard and security headers; ADR-0045 for the navy + seal gold palette from the logo and the public site redesign; ADR-0046 for the WO Console menu, Indonesian URLs, one banner slot and visual rules; ADR-0047 for the Client Portal's two write paths (a transfer proof, a finished task) and the cover photo; ADR-0048 for events, suppliers and line items as the foundation of packages, quotations and projects; ADR-0049 for the offers module, its ports and the web `rincian` public entry; ADR-0050 for quotations: numbering, revisions by content hash, the status machine and the PDF library; ADR-0051 for precompressed, cached delivery of the build, API gzip and the prerendered pages' preloads; ADR-0052 for the "Surat undangan" public site (paper surface, Lora headings, licensed photos) and the one public number, the floored WO count from `/api/v1/public/stats`; ADR-0032…0036 for the API half)
- [DESIGN-PUBLIC.md](DESIGN-PUBLIC.md) — situs publik (12 halaman sebelum masuk): arah "Surat undangan" (kertas, Lora, foto berlisensi, slip bukti, satu angka "20+" dari API; ADR-0052), token terlingkup, harga dari data, gerak CSS (ADR-0038), prarender + sitemap + 404 (ADR-0043), palet navy + emas (ADR-0045)
- [DESIGN.md](DESIGN.md) — brief desain untuk revamp UI/UX (temuan riset → keputusan, token, rupa, bahasa & glosarium UI, onboarding, sumber); rencana dan daftar perubahan endpoint (E1–E14) di `docs/plan/revamp-ui-shadcn/PLAN.md`
