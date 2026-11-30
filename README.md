# Remix / React Router Framework Mode Template

Template khởi tạo dự án Full-Stack Web Standards sử dụng **React Router Framework Mode** (thế hệ kế nhiệm chính thức của Remix), áp dụng kiến trúc **Thin Routes + Feature-Based Hybrid** cho quy mô Startup đến Enterprise.

## 1. Tech Stack

| Thành phần       | Công nghệ                                                                        | Phiên bản (`package.json`)         |
| ---------------- | -------------------------------------------------------------------------------- | ---------------------------------- |
| Framework        | `react-router`, `@react-router/dev`, `@react-router/node`, `@react-router/serve` | `^8.5.3`                           |
| UI Runtime       | `react`, `react-dom`                                                             | `^19.3.1`                          |
| Bundler          | `vite`                                                                           | `^8.0.3`                           |
| Ngôn ngữ         | `typescript` (Strict Mode)                                                       | `^5.9.3`                           |
| Styling          | `tailwindcss`, `@tailwindcss/vite`, `clsx`, `tailwind-merge`                     | `^4.2.2` / `^2.1.1` / `^3.7.1`     |
| Validation       | `zod`                                                                            | `^4.6.7`                           |
| Icons            | `lucide-react`                                                                   | `^1.84.0`                          |
| Linting & Format | `eslint`, `typescript-eslint`, `prettier`, `prettier-plugin-tailwindcss`         | `^10.16.0` / `^8.74.0` / `^3.10.1` |
| Git Hooks        | `husky`, `lint-staged`, `@commitlint/cli`                                        | `^9.1.7` / `^17.6.3` / `^21.3.0`   |

## 2. Yêu cầu hệ thống

- **Node.js**: `>= 22.x` (khuyến nghị dùng đúng phiên bản trong `.nvmrc`: `22`).
- **npm**: `>= 10.x`.
- **Git**: Đã cài đặt để kích hoạt Husky hooks.

## 3. Hướng dẫn khởi chạy nhanh (Quick Start)

```bash
# 1. Cài đặt dependencies
npm install

# 2. Tạo file .env từ mẫu (nếu chưa có)
cp .env.example .env

# 3. Khởi chạy môi trường dev (mặc định http://localhost:5000)
npm run dev
```

## 4. Biến môi trường (`.env`)

| Biến                | Bắt buộc | Giá trị mặc định            | Mô tả                                                                                 |
| ------------------- | -------- | --------------------------- | ------------------------------------------------------------------------------------- |
| `PORT`              | Không    | `5000`                      | Cổng chạy server `dev` và `preview` (đọc bởi `vite.config.ts` & `react-router-serve`) |
| `VITE_APP_URL`      | Có       | `http://localhost:5000`     | URL gốc của ứng dụng web                                                              |
| `VITE_API_BASE_URL` | Có       | `http://localhost:8000/api` | URL gốc của Backend API                                                               |

## 5. Cấu trúc thư mục & Quy tắc team

```text
app/
├── components/ui/       # UI primitives tái sử dụng (Button, Card, ...)
├── config/env.ts        # Validate biến môi trường fail-fast bằng Zod
├── features/example/    # Feature module mẫu (api, components, schemas, services, types)
├── layouts/             # Layout dùng chung cho các route
├── lib/                 # HTTP client & tiện ích tích hợp hạ tầng
├── routes/              # Thin routes (chỉ meta, loader, action & render feature)
├── types/               # TypeScript types dùng chung toàn dự án
├── utils/cn.ts          # Helper gộp class Tailwind (clsx + tailwind-merge)
├── app.css              # Entry CSS với @import "tailwindcss";
├── root.tsx             # Root layout & ErrorBoundary
└── routes.ts            # Khai báo bảng định tuyến React Router
```

**Quy tắc bắt buộc:**

- Dùng `react-router`, **không** dùng `@remix-run/*` hay `react-router-dom`.
- Giữ `app/routes/` mỏng; mọi logic nghiệp vụ đặt trong `app/features/<feature>/`.
- Không hardcode `--port` trong `package.json`; cấu hình port qua `.env`.

## 6. NPM Scripts & Conventional Commits

| Lệnh                 | Mục đích                                                |
| -------------------- | ------------------------------------------------------- |
| `npm run dev`        | Chạy dev server với HMR trên `PORT` từ `.env`           |
| `npm run build`      | Build production (client + SSR server)                  |
| `npm run preview`    | Chạy production server từ `./build/server/index.js`     |
| `npm run type-check` | Sinh `+types/*` và kiểm tra TypeScript (`tsc --noEmit`) |
| `npm run lint`       | Kiểm tra ESLint toàn bộ mã nguồn                        |
| `npm run format`     | Format toàn bộ file bằng Prettier + Tailwind plugin     |

**Conventional Commits:**
Mọi commit phải tuân theo định dạng `<type>: <mô tả>` (ví dụ: `feat: add auth login flow`, `fix: validate empty title in example action`).
Các type hợp lệ: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
