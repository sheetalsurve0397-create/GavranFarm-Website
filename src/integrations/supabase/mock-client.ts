import type { createClient } from "@supabase/supabase-js";
import type { Database, Json } from "./types";

type SupabaseClientType = ReturnType<typeof createClient<Database>>;

type AuthChangeEvent = "SIGNED_IN" | "SIGNED_OUT" | "USER_UPDATED" | "INITIAL_SESSION";
type AuthUser = { id: string; email: string };
type AuthSession = { access_token: string; refresh_token: string; user: AuthUser };
type AuthListener = (event: AuthChangeEvent, session: AuthSession | null) => void;

type ReviewRecord = Database["public"]["Tables"]["reviews"]["Row"];
type FarmRecord = Database["public"]["Tables"]["farm_records"]["Row"];

const SESSION_STORAGE_KEY = "gavranfarm-mock-session";
const REVIEWS_STORAGE_KEY = "gavranfarm-mock-reviews";
const VISITS_STORAGE_KEY = "gavranfarm-mock-visits";

const memoryReviews: ReviewRecord[] = [];
const memoryFarmRecords = new Map<string, FarmRecord>();
let memoryVisitCount = 1;
let memorySession: AuthSession | null = null;
const authListeners = new Set<AuthListener>();

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function readStorage<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key: string, value: unknown): void {
  if (!isBrowser()) return;
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage errors when browser storage is restricted.
  }
}

function makeMockToken(userId: string): string {
  const header = "eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0";
  const payload =
    typeof btoa === "function"
      ? btoa(JSON.stringify({ sub: userId })).replace(/=+$/g, "")
      : Buffer.from(JSON.stringify({ sub: userId })).toString("base64url");
  return `${header}.${payload}.mock`;
}

export function extractMockUserId(token: string): string | null {
  const parts = token.split(".");
  if (parts.length !== 3 || parts[2] !== "mock") return null;
  try {
    const raw = parts[1] ?? "";
    const json =
      typeof atob === "function"
        ? atob(raw.replace(/-/g, "+").replace(/_/g, "/"))
        : Buffer.from(raw, "base64url").toString("utf-8");
    const parsed = JSON.parse(json) as { sub?: unknown };
    return typeof parsed.sub === "string" && parsed.sub.length > 0 ? parsed.sub : null;
  } catch {
    return null;
  }
}

function getSessionSync(): AuthSession | null {
  if (memorySession) return memorySession;
  const stored = readStorage<AuthSession | null>(SESSION_STORAGE_KEY, null);
  if (stored) memorySession = stored;
  return memorySession;
}

function setSessionSync(session: AuthSession | null, event: AuthChangeEvent): void {
  memorySession = session;
  writeStorage(SESSION_STORAGE_KEY, session);
  for (const listener of authListeners) {
    listener(event, session);
  }
}

function getReviews(): ReviewRecord[] {
  if (isBrowser()) {
    return readStorage<ReviewRecord[]>(REVIEWS_STORAGE_KEY, memoryReviews);
  }
  return memoryReviews;
}

function saveReviews(rows: ReviewRecord[]): void {
  memoryReviews.splice(0, memoryReviews.length, ...rows);
  writeStorage(REVIEWS_STORAGE_KEY, rows);
}

class MockQueryBuilder {
  private readonly table: string;
  private operation: "select" | "insert" | "update" | "delete" = "select";
  private payload: Record<string, unknown> | null = null;
  private filters: Array<{ col: string; val: unknown }> = [];
  private orderBy: { col: string; ascending: boolean } | null = null;
  private limitCount: number | null = null;
  private singleMode = false;

  constructor(table: string) {
    this.table = table;
  }

  select(_columns?: string) {
    if (this.operation === "select") this.operation = "select";
    return this;
  }

  insert(row: Record<string, unknown>) {
    this.operation = "insert";
    this.payload = row;
    return this;
  }

  update(patch: Record<string, unknown>) {
    this.operation = "update";
    this.payload = patch;
    return this;
  }

  delete() {
    this.operation = "delete";
    return this;
  }

  eq(col: string, val: unknown) {
    this.filters.push({ col, val });
    return this;
  }

  order(col: string, opts?: { ascending?: boolean }) {
    this.orderBy = { col, ascending: opts?.ascending ?? true };
    return this;
  }

  limit(n: number) {
    this.limitCount = n;
    return this;
  }

  maybeSingle() {
    this.singleMode = true;
    return this;
  }

  private async execute(): Promise<{ data: unknown; error: null | { message: string } }> {
    if (this.table === "reviews") {
      const rows = [...getReviews()];
      if (this.operation === "insert" && this.payload) {
        const created: ReviewRecord = {
          id:
            typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
              ? crypto.randomUUID()
              : String(Date.now()),
          name: String(this.payload["name"] ?? ""),
          place: String(this.payload["place"] ?? ""),
          rating: Number(this.payload["rating"] ?? 5),
          comment: String(this.payload["comment"] ?? ""),
          status: String(this.payload["status"] ?? "pending"),
          approved_at: null,
          created_at: new Date().toISOString(),
        };
        rows.unshift(created);
        saveReviews(rows);
        return { data: [created], error: null };
      }

      const matches = (row: ReviewRecord) =>
        this.filters.every((f) => (row as Record<string, unknown>)[f.col] === f.val);

      if (this.operation === "update" && this.payload) {
        const updated: ReviewRecord[] = [];
        const next = rows.map((row) => {
          if (!matches(row)) return row;
          const merged = { ...row, ...this.payload } as ReviewRecord;
          updated.push(merged);
          return merged;
        });
        saveReviews(next);
        return { data: updated, error: null };
      }

      if (this.operation === "delete") {
        const deleted = rows.filter(matches);
        saveReviews(rows.filter((row) => !matches(row)));
        return { data: deleted, error: null };
      }

      let filtered = rows.filter(matches);
      if (this.orderBy) {
        const { col, ascending } = this.orderBy;
        filtered.sort((a, b) => {
          const av = String((a as Record<string, unknown>)[col] ?? "");
          const bv = String((b as Record<string, unknown>)[col] ?? "");
          return ascending ? av.localeCompare(bv) : bv.localeCompare(av);
        });
      }
      if (this.limitCount !== null) filtered = filtered.slice(0, this.limitCount);
      return { data: this.singleMode ? (filtered[0] ?? null) : filtered, error: null };
    }

    if (this.table === "farm_records") {
      const userFilter = this.filters.find((f) => f.col === "user_id");
      const userId = typeof userFilter?.val === "string" ? userFilter.val : "mock-user-1";
      const record = memoryFarmRecords.get(userId) ?? null;
      return { data: this.singleMode ? record : record ? [record] : [], error: null };
    }

    return { data: this.singleMode ? null : [], error: null };
  }

  then<
    TResult1 = {
      data: unknown;
      error: null | { message: string };
    },
    TResult2 = never,
  >(
    onfulfilled?:
      | ((value: {
          data: unknown;
          error: null | { message: string };
        }) => TResult1 | PromiseLike<TResult1>)
      | null,
    onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null,
  ): Promise<TResult1 | TResult2> {
    return this.execute().then(onfulfilled, onrejected);
  }
}

export function createMockSupabaseClient(activeUserId = "mock-user-1"): SupabaseClientType {
  const client = {
    auth: {
      async getSession() {
        return { data: { session: getSessionSync() }, error: null };
      },
      async getUser() {
        const session = getSessionSync();
        return { data: { user: session?.user ?? null }, error: null };
      },
      onAuthStateChange(callback: AuthListener) {
        authListeners.add(callback);
        return {
          data: {
            subscription: {
              unsubscribe: () => {
                authListeners.delete(callback);
              },
            },
          },
        };
      },
      async signInWithPassword({ email }: { email: string; password: string }) {
        const id = `mock-${email.toLowerCase().replace(/[^a-z0-9]/g, "-")}`;
        const session: AuthSession = {
          access_token: makeMockToken(id),
          refresh_token: "mock-refresh",
          user: { id, email },
        };
        setSessionSync(session, "SIGNED_IN");
        return { data: { user: session.user, session }, error: null };
      },
      async signUp({ email }: { email: string; password: string }) {
        const id = `mock-${email.toLowerCase().replace(/[^a-z0-9]/g, "-")}`;
        const session: AuthSession = {
          access_token: makeMockToken(id),
          refresh_token: "mock-refresh",
          user: { id, email },
        };
        setSessionSync(session, "SIGNED_IN");
        return { data: { user: session.user, session }, error: null };
      },
      async signOut() {
        setSessionSync(null, "SIGNED_OUT");
        return { error: null };
      },
      async setSession(tokens: { access_token: string; refresh_token: string }) {
        const userId = extractMockUserId(tokens.access_token) ?? activeUserId;
        const session: AuthSession = {
          access_token: tokens.access_token,
          refresh_token: tokens.refresh_token,
          user: { id: userId, email: "farmer@gavranfarm.local" },
        };
        setSessionSync(session, "SIGNED_IN");
        return { data: { user: session.user, session }, error: null };
      },
      async getClaims(token: string) {
        const sub = extractMockUserId(token) ?? activeUserId;
        const now = Math.floor(Date.now() / 1000);
        return {
          data: {
            claims: {
              iss: "mock",
              sub,
              aud: "authenticated",
              exp: now + 3600,
              iat: now,
              role: "authenticated",
              aal: "aal1" as const,
              session_id: "mock-session",
            },
          },
          error: null,
        };
      },
    },
    from(table: string) {
      return new MockQueryBuilder(table);
    },
    async rpc(fn: string, args?: Record<string, unknown>) {
      if (fn === "get_visit_count") {
        const current = isBrowser()
          ? readStorage<number>(VISITS_STORAGE_KEY, memoryVisitCount)
          : memoryVisitCount;
        return { data: current, error: null };
      }
      if (fn === "record_visit_details" || fn === "record_visit") {
        const current = isBrowser()
          ? readStorage<number>(VISITS_STORAGE_KEY, memoryVisitCount)
          : memoryVisitCount;
        const next = current + 1;
        memoryVisitCount = next;
        writeStorage(VISITS_STORAGE_KEY, next);
        return { data: next, error: null };
      }
      if (fn === "has_role") {
        return { data: true, error: null };
      }
      if (fn === "save_farm_records") {
        const pData = args?.["p_data"] as NonNullable<Json> | undefined;
        const pVersion = Number(args?.["p_version"] ?? 0);
        const existing = memoryFarmRecords.get(activeUserId);
        const currentVersion = existing?.version ?? 0;
        if (currentVersion !== pVersion || pData === undefined) {
          return { data: false, error: null };
        }
        memoryFarmRecords.set(activeUserId, {
          user_id: activeUserId,
          data: pData,
          version: pVersion + 1,
          updated_at: new Date().toISOString(),
        });
        return { data: true, error: null };
      }
      return { data: null, error: null };
    },
  };

  return client as unknown as SupabaseClientType;
}
