/**
 * 轉成有限的數字：數字與可轉成數字的字串都接受，其餘（null、空白、非數字）回傳 null。
 * 框架可能把範本裡的靜態屬性（`value="40"`）當成 property 以字串傳入，不經過 Lit 的屬性轉換。
 */
export function toFiniteNumber(input: unknown): number | null {
  if (typeof input === 'number') return Number.isFinite(input) ? input : null;
  if (typeof input !== 'string' || !input.trim()) return null;
  const parsed = Number(input);
  return Number.isFinite(parsed) ? parsed : null;
}

/**
 * 可省略的數字屬性：空白（`min=""`、範本輸出的空值）與不是數字的值視為沒有設定。
 * Lit 的 `type: Number` 會把空字串轉成 0，與原生屬性（空的 `min` 代表沒有限制）不同
 */
export const optionalNumberConverter = {
  fromAttribute: (value: string | null): number | undefined => toFiniteNumber(value) ?? undefined,
};

/** 同 optionalNumberConverter，但沒有設定時為 null（`<aui-progress>` 的 `value` 以 null 代表不確定狀態） */
export const nullableNumberConverter = {
  fromAttribute: (value: string | null): number | null => toFiniteNumber(value),
};
