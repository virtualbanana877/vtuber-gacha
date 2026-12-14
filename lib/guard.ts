// 荒らし・総当たり対策の小さな道具。
// 失敗回数はサーバーのメモリに数える(入口が複数に分かれると効きが甘くなるが、
// 失敗ごとの待ち時間と合わせて総当たりの速度を落とすのが狙い)。

type Attempt = { fails: number; lockedUntil: number; lastAt: number };
const attempts = new Map<string, Attempt>();
const MAX_FAILS = 10;
const LOCK_MS = 60 * 60 * 1000;

export function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd?.split(",")[0] ?? "").trim() || "unknown";
}

export function passwordLocked(ip: string): boolean {
  const a = attempts.get(ip);
  return !!a && a.lockedUntil > Date.now();
}

// 失敗を記録し、返事を遅らせるべきミリ秒を返す(1秒→2秒→4秒…上限8秒)
export function recordPasswordFail(ip: string): number {
  const now = Date.now();
  const a = attempts.get(ip) ?? { fails: 0, lockedUntil: 0, lastAt: 0 };
  if (now - a.lastAt > LOCK_MS) a.fails = 0; // 1時間空いたら数え直し
  a.fails += 1;
  a.lastAt = now;
  if (a.fails >= MAX_FAILS) a.lockedUntil = now + LOCK_MS;
  attempts.set(ip, a);
  if (attempts.size > 1000) attempts.clear(); // メモリの肥大防止
  return Math.min(1000 * 2 ** (a.fails - 1), 8000);
}

export function recordPasswordSuccess(ip: string): void {
  attempts.delete(ip);
}

export const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

// フォームの罠: 人には見えない入力欄(website)に何か入っている、
// または画面を開いて2秒未満の送信は、自動送信とみなす。
// 古い画面からの送信(項目が無い)は通す。
export function isBotTrap(body: { website?: unknown; openedAt?: unknown }): boolean {
  if (typeof body.website === "string" && body.website.trim() !== "") return true;
  if (typeof body.openedAt === "number" && Date.now() - body.openedAt < 2000) return true;
  return false;
}
