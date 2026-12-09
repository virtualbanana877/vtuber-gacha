// 申請・削除依頼の「受信箱」リポジトリ(本体とは別のGitHubリポジトリ)への読み書き。
// 本体リポジトリ(main)へのコミットは、そのたびにVercelのデプロイを誘発して枠を食う。
// 受信箱はVercelと無関係なので、申請が何件来てもデプロイは一切走らない。
// 定期実行(update-data)が受信箱を読み、本体側へまとめて取り込む。
// 受信箱がまだ無い/トークンが届かない場合は false を返し、呼び出し側が従来の本体書き込みにフォールバックする。

export const inboxRepoOf = (repo: string) => `${repo.split("/")[0]}/vtuber-gacha-inbox`;

const ghHeaders = (token: string) => ({
  Authorization: `Bearer ${token}`,
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  "Content-Type": "application/json",
});

// ファイル名に使える文字だけに寄せる(tw:<login> の「:」などを潰す)
export const safeName = (s: string) => s.replace(/^@/, "").replace(/[^\w.-]+/g, "_");

// 受信箱にファイルを新規作成する。成功で true。
// すでに同じファイルがある場合(422)も「ある」という事実が分かるよう exists として返す。
export async function inboxCreateFile(
  token: string,
  inboxRepo: string,
  path: string,
  content: unknown,
  message: string
): Promise<"created" | "exists" | "failed"> {
  try {
    const r = await fetch(`https://api.github.com/repos/${inboxRepo}/contents/${path}`, {
      method: "PUT",
      headers: ghHeaders(token),
      body: JSON.stringify({
        message,
        content: Buffer.from(JSON.stringify(content, null, 1), "utf-8").toString("base64"),
      }),
    });
    if (r.ok) return "created";
    if (r.status === 422) return "exists"; // 同名ファイルが既にある=同じ申請が届いている
    return "failed";
  } catch {
    return "failed";
  }
}

// 受信箱にファイルがあるか
export async function inboxFileExists(token: string, inboxRepo: string, path: string): Promise<boolean> {
  try {
    const r = await fetch(`https://api.github.com/repos/${inboxRepo}/contents/${path}`, { headers: ghHeaders(token) });
    return r.ok;
  } catch {
    return false;
  }
}

// 受信箱のディレクトリ内のファイル名一覧。取れなければ空配列
export async function inboxListDir(token: string, inboxRepo: string, dir: string): Promise<string[]> {
  try {
    const r = await fetch(`https://api.github.com/repos/${inboxRepo}/contents/${dir}`, { headers: ghHeaders(token) });
    if (!r.ok) return [];
    const j = await r.json();
    return Array.isArray(j) ? j.filter((x) => x?.type === "file").map((x) => String(x.name)) : [];
  } catch {
    return [];
  }
}

// 受信箱のファイル1件をJSONとして読む。取れなければ null
export async function inboxReadJson<T = Record<string, unknown>>(token: string, inboxRepo: string, path: string): Promise<T | null> {
  try {
    const r = await fetch(`https://api.github.com/repos/${inboxRepo}/contents/${path}`, { headers: ghHeaders(token), cache: "no-store" });
    if (!r.ok) return null;
    const j = await r.json();
    const text = Buffer.from(String(j.content ?? ""), "base64").toString("utf-8");
    return text.trim() ? (JSON.parse(text) as T) : null;
  } catch {
    return null;
  }
}
