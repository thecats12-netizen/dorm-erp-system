// null/undefined/비문자열(숫자 등)도 안전하게 처리 — DB nullable 컬럼·localStorage 캐시의 null 유입 시
// 렌더링 중 TypeError(null.trim) 로 전체 화면이 중단되지 않도록. 문자열 입력 결과는 기존과 동일.
export const stripDongHoSuffix = (value: unknown): string =>
  (value == null ? "" : String(value)).trim().replace(/\s+/g, "").replace(/(동|호)$/, "");

export const formatDong = (value?: string): string => {
  const stripped = stripDongHoSuffix(value || "");
  return stripped ? `${stripped}동` : "";
};

export const formatRoomHo = (value?: string): string => {
  const stripped = stripDongHoSuffix(value || "");
  return stripped ? `${stripped}호` : "";
};