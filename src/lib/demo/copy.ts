import type { Locale } from "../travel/types";
import type { DemoIssue, DemoStatus } from "./repository";
export const choose = (locale: Locale, vi: string, en: string) =>
  locale === "vi" ? vi : en;
export function statusLabel(status: DemoStatus, locale: Locale) {
  const labels: Record<DemoStatus, [string, string]> = {
    submitted: ["Yêu cầu mới", "New request"],
    reviewing: ["Đang xem xét", "Under review"],
    accepted: ["Đã chấp nhận", "Accepted"],
    declined: ["Đã từ chối", "Declined"],
    cancelled: ["Đã hủy", "Cancelled"],
  };
  return labels[status][locale === "vi" ? 0 : 1];
}
export function issueLabel(issue: DemoIssue | "unknown", locale: Locale) {
  const messages: Record<DemoIssue | "unknown", [string, string]> = {
    "invalid-product": [
      "Dịch vụ không còn tồn tại. Hãy chọn lại.",
      "This product is unavailable. Choose another.",
    ],
    "invalid-option": [
      "Hãy chọn một loại phòng, xe hoặc gói hợp lệ.",
      "Choose a valid room, vehicle or package option.",
    ],
    "invalid-date": [
      "Hãy chọn ngày bắt đầu hợp lệ từ hôm nay trở đi.",
      "Choose a valid start date from today onwards.",
    ],
    "end-date": [
      "Ngày kết thúc/ngày về phải sau ngày bắt đầu và trong vòng 30 ngày.",
      "End/return date must be after the start date and within 30 days.",
    ],
    capacity: [
      "Số lượng phải từ 1 đến 12 và không vượt sức chứa của lựa chọn.",
      "Quantity must be 1–12 and within the selected option's capacity.",
    ],
    "invalid-preset": [
      "Hãy chọn các mục thông tin trong danh sách.",
      "Choose one of the available presets.",
    ],
    "invalid-items": [
      "Yêu cầu chưa hợp lệ. Hãy kiểm tra các dịch vụ.",
      "The request is invalid. Check its selected services.",
    ],
    "storage-unavailable": [
      "Trình duyệt không cho phép lưu. Chưa lưu yêu cầu; hãy bật bộ nhớ cục bộ rồi thử lại. Không có dữ liệu nào được gửi đi.",
      "Browser storage is unavailable. Nothing was saved or sent. Enable local storage and retry.",
    ],
    "invalid-transition": [
      "Trạng thái đã thay đổi hoặc không thể chuyển như vậy. Hãy tải lại danh sách.",
      "This status cannot make that transition. Refresh the list.",
    ],
    "not-found": [
      "Không tìm thấy mã trong trình duyệt này.",
      "No matching reference exists in this browser.",
    ],
    unknown: [
      "Không thể lưu thao tác. Hãy thử lại.",
      "Could not save this action. Please retry.",
    ],
  };
  return messages[issue][locale === "vi" ? 0 : 1];
}
export function pickupLabel(id: string, locale: Locale) {
  const labels: Record<string, [string, string]> = {
    "ha-giang-center": [
      "Điểm · trung tâm Hà Giang",
      "stop · Ha Giang centre",
    ],
    "hanoi-demo-stop": ["Điểm · Hà Nội", "stop · Hanoi"],
    "noi-bai-demo-stop": ["Điểm · Nội Bài", "stop · Noi Bai"],
    "dong-van-center": ["Điểm · Đồng Văn", "stop · Dong Van"],
    "du-gia-center": ["Điểm · Du Già", "stop · Du Gia"],
  };
  return labels[id]?.[locale === "vi" ? 0 : 1] ?? id;
}
