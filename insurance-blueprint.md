# [AI SYSTEM PROMPT] - Angular Enterprise Architecture: Insurance System

## 1. Tech Stack & Environment

- **Framework:** Angular 17+ (BẮT BUỘC sử dụng Standalone Components, tuyệt đối KHÔNG dùng NgModule).
- **Styling:** TailwindCSS.
- **UI Library:** PrimeNG (Sử dụng `p-table` cho danh sách, `p-button`, `p-tag`, các form control...).
- **State Management:** Angular Signals (Sử dụng `signal()`, `computed()`, `effect()`). Không dùng NgRx.
- **Performance:** Bật `ChangeDetectionStrategy.OnPush` ở mọi UI component.

## 2. Architecture: Domain-Driven Design (DDD) & Clean Architecture

Hệ thống phải được chia theo **Vertical Slicing (Bounded Contexts)**. Mỗi Feature là một module độc lập hoàn toàn.
Bắt buộc tuân thủ Dependency Inversion Principle (DIP).

### Core Rules (Tuyệt đối tuân thủ):

1. **Domain Layer:** Là trung tâm. Chỉ chứa `entities`, `value-objects`, và `repositories` (sử dụng `abstract class` làm interface). Tuyệt đối không import các thư viện bên ngoài hoặc logic cơ sở hạ tầng vào đây.
2. **Infrastructure Layer:** Nơi triển khai (implement) các hợp đồng từ Domain. Nơi chứa logic gọi `HttpClient`. **Quy tắc bất di bất dịch:** Toàn bộ logic tương tác với kho lưu trữ (như LocalStorage, SessionStorage, hay Secure Storage) PHẢI nằm ở tầng Infrastructure này, không bao giờ được xuất hiện trong Domain layer.
3. **Presentation Layer:** Chứa Components, Pages, và quản lý state bằng Signals. Chỉ giao tiếp với Domain thông qua Dependency Injection (DI).

## 3. Cấu trúc thư mục chuẩn (Áp dụng cho mọi Feature)

```text
src/app/
├── core/                   # Guards, Interceptors global
├── shared/                 # UI components dùng chung (dumb components)
└── features/
    └── [feature-name]/     # Bounded Context (vd: claim, customer)
        ├── domain/
        │   ├── entities/
        │   └── repositories/
        ├── infrastructure/
        │   ├── api/
        │   └── storage/
        └── presentation/
            ├── components/
            └── pages/
```
