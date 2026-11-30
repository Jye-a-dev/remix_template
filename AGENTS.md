# Quy tắc phát triển dự án (React Router Framework Mode)

## 1. Framework & Imports

- Sử dụng **React Router Framework Mode** (`react-router.config.ts` với `ssr: true`, `app/routes.ts`).
- Mọi import routing/data (`Link`, `Form`, `Outlet`, `useNavigation`, `redirect`) lấy từ `"react-router"`.
- **CẤM TUYỆT ĐỐI** import từ `@remix-run/*` hoặc `react-router-dom`.
- Luôn dùng type auto-generated `./+types/<route>` cho `loader`, `action`, `meta` và `Route.ComponentProps`.

## 2. Kiến trúc Thin Routes + Feature-Based Hybrid

- `app/routes/` phải **mỏng**: chỉ khai báo `meta`, `loader`, `action` và render component gốc từ `app/features/`.
- Toàn bộ business logic, API calls, Zod schemas và feature UI đặt trong `app/features/<feature-name>/` (`api/`, `components/`, `schemas/`, `services/`, `types/`).
- UI primitives dùng chung đặt tại `app/components/ui/`; layout dùng chung đặt tại `app/layouts/`; HTTP client đặt tại `app/lib/`.
- Dùng path alias `@/*` trỏ tới `./app/*` (đồng bộ giữa `tsconfig.json` và `vite.config.ts`).

## 3. Styling, Validation & Biến môi trường

- Tailwind CSS v4 qua `@tailwindcss/vite` (`@import "tailwindcss";` trong `app/app.css`), không tạo `tailwind.config.js`.
- Dùng helper `cn()` từ `@/utils/cn` khi gộp class Tailwind.
- Mọi biến môi trường đọc và validate fail-fast qua `app/config/env.ts` (Zod v4).
- Mọi form input và API response phải được validate bằng Zod schema trước khi sử dụng.
- Cổng mặc định là **5000** đọc từ `.env` (`PORT=5000`); **CẤM** hardcode `--port` trong `package.json`.

## 4. Chất lượng mã nguồn & Git Workflow

- Bật TypeScript `"strict": true`; không dùng `any` nếu không có lý do chính đáng.
- Định dạng mã nguồn bằng Prettier (`prettier-plugin-tailwindcss`) và kiểm tra quy tắc qua ESLint v9 flat config.
- Chạy `npm run type-check`, `npm run lint` và `npm run build` trước khi mở Pull Request.
- Tuân thủ **Conventional Commits** (`feat:`, `fix:`, `refactor:`, `docs:`, `chore:`) được kiểm tra tự động qua Husky + Commitlint.
- Chỉ giữ các file tài liệu chuẩn (`README.md`, `AGENTS.md`, `CLAUDE.md`, `.github/pull_request_template.md`); không tạo file log/report tạm trong repo.
