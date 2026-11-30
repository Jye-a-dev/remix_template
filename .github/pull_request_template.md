## Mô tả thay đổi

<!-- Tóm tắt ngắn gọn các thay đổi trong PR này -->

## Loại thay đổi

- [ ] `feat`: Tính năng mới
- [ ] `fix`: Sửa lỗi
- [ ] `refactor`: Tái cấu trúc mã nguồn (không thay đổi hành vi)
- [ ] `docs`: Cập nhật tài liệu
- [ ] `chore`: Bảo trì, cấu hình, dependencies

## Checklist kiểm tra

- [ ] `npm run type-check` pass không lỗi
- [ ] `npm run lint` pass không lỗi/warning
- [ ] `npm run build` thành công
- [ ] Tuân thủ kiến trúc Thin Routes + Feature-Based Hybrid (`app/routes/` chỉ điều phối, logic nằm trong `app/features/`)
- [ ] Không import `@remix-run/*` hoặc `react-router-dom`
