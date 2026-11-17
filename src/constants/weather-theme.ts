// Gradient nền của màn hình thời tiết (giữ đúng màu cũ), dùng chung cho màn
// hình chính và lớp tìm kiếm để hai màn hình trông liền mạch.
export const WEATHER_GRADIENT = ['#2B2560', '#4A3B8C', '#6B5AB8'] as const;
export const WEATHER_GRADIENT_START = { x: 0.1, y: 0 };
export const WEATHER_GRADIENT_END = { x: 0.9, y: 1 };