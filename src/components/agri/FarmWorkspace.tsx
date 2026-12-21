import { useState, type FormEvent } from "react";
import { useSuspenseQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Save, Pencil, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useT } from "@/lib/i18n";
import { text } from "@/lib/agri-content";
import { farmQuery } from "@/lib/farm.queries";
import { saveFarm } from "@/lib/farm.functions";
import {
  farmSchema,
  billTotal,
  billDue,
  toKg,
  vaccineStatus,
  chartData,
  type FarmData,
} from "@/lib/farm";
import { FARM_OFFER } from "@/lib/site";
import { Link } from "@tanstack/react-router";

const modules = [
  ["batches", text("बॅच व लसीकरण", "बैच और टीकाकरण", "Batches & vaccination")],
  ["eggs", text("रोजची अंडी", "रोज के अंडे", "Daily eggs")],
  ["incubators", text("इनक्युबेटर", "इनक्यूबेटर", "Incubator")],
  ["feeds", text("खाद्य साठा", "फ़ीड स्टॉक", "Feed stock")],
  ["bills", text("विक्री व उधारी", "बिक्री और बकाया", "Sales & dues")],
  ["expenses", text("खर्च", "खर्च", "Expenses")],
  ["leads", text("अर्ली अ‍ॅक्सेस नोंदणी", "अर्ली एक्सेस पंजीकरण", "Early access registration")],
] as const;
type Module = (typeof modules)[number][0];
type FieldProps = {
  name: string;
  label: string;
  value?: string | number;
  type?: string;
  min?: number;
  max?: number;
  required?: boolean;
};
function Field({ name, label, value = "", type = "text", min, max, required = true }: FieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={`farm-${name}`}>{label}</Label>
      <Input
        id={`farm-${name}`}
        name={name}
        type={type}
        defaultValue={value}
        required={required}
        min={min}
        max={max}
        step={type === "number" ? "any" : undefined}
        maxLength={type === "text" ? 100 : undefined}
      />
    </div>
  );
}

export function FarmWorkspace() {
  const t = useT();
  const qc = useQueryClient();
  const { data: saved } = useSuspenseQuery(farmQuery());
  const save = useServerFn(saveFarm);
  const data = saved.data;
  const [module, setModule] = useState<Module>("batches");
  const [edit, setEdit] = useState<string | null>(null);
  const [formKey, setFormKey] = useState(0);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [days, setDays] = useState<7 | 30>(7);
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
  const batch = data.batches.find((r) => r.id === edit);
  const egg = data.eggs.find((r) => r.date === edit);
  const inc = data.incubators.find((r) => r.id === edit);
  const bill = data.bills.find((r) => r.id === edit);
  const expense = data.expenses.find((r) => r.id === edit);
  const feed = data.feeds.find((r) => r.id === edit);
  const lead = data.leads[0];
  const reset = () => {
    setEdit(null);
    setFormKey((k) => k + 1);
  };
  const commit = async (next: FarmData) => {
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const valid = farmSchema.parse(next);
      const result = await save({ data: { data: valid, version: saved.version } });
      qc.setQueryData(farmQuery().queryKey, result);
      reset();
      setMessage(
        t(text("नोंदी सुरक्षित जतन झाल्या.", "रिकॉर्ड सुरक्षित सहेजे गए।", "Records saved securely.")),
      );
    } catch {
      setError(
        t(
          text(
            "जतन झाले नाही. संख्या तपासा किंवा ताज्या नोंदी आणून पुन्हा प्रयत्न करा.",
            "सेव नहीं हुआ। संख्या जांचें या रिकॉर्ड दोबारा लोड करें।",
            "Not saved. Check your entries, or reload the latest records and try again.",
          ),
        ),
      );
    } finally {
      setBusy(false);
    }
  };
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const str = (key: string) => String(f.get(key) ?? "").trim();
    const num = (key: string) => Number(str(key));
    const id = edit ?? crypto.randomUUID();
    const next: FarmData = structuredClone(data);
    const replace = <R,>(rows: R[], row: R, matches: (r: R) => boolean) => [
      ...rows.filter((r) => !matches(r)),
      row,
    ];
    switch (module) {
      case "batches": {
        const row = {
          id: str("id"),
          birds: num("birds"),
          startDate: str("startDate"),
          vaccine: str("vaccine"),
          dueDate: str("dueDate"),
          done: batch?.done ?? false,
        };
        next.batches = replace(next.batches, row, (r) => r.id === (edit ?? row.id));
        break;
      }
      case "eggs": {
        const row = { date: str("date"), eggs: num("eggs"), broken: num("broken") };
        next.eggs = replace(next.eggs, row, (r) => r.date === (edit ?? row.date));
        break;
      }
      case "incubators": {
        const row = {
          id: str("id"),
          date: str("date"),
          eggs: num("eggs"),
          hatched: num("hatched"),
        };
        next.incubators = replace(next.incubators, row, (r) => r.id === (edit ?? row.id));
        break;
      }
      case "bills": {
        const row = {
          id,
          date: str("date"),
          customer: str("customer"),
          place: str("place"),
          productId: str("productId"),
          quantity: num("quantity"),
          unit: str("unit") as "pcs" | "kg" | "g",
          rate: num("rate"),
          paid: num("paid"),
        };
        next.bills = replace(next.bills, row, (r) => r.id === id);
        break;
      }
      case "expenses": {
        const row = {
          id,
          date: str("date"),
          description: str("description"),
          amount: num("amount"),
        };
        next.expenses = replace(next.expenses, row, (r) => r.id === id);
        break;
      }
      case "feeds": {
        const feedId = str("feedId");
        const current = next.feeds.find((r) => r.id === feedId);
        if (!current) return;
        const kg = toKg(num("quantity"), str("unit") === "g" ? "g" : "kg");
        const action = str("action");
        current.kg = action === "set" ? kg : current.kg + (action === "usage" ? -kg : kg);
        current.capacity = num("capacity");
        if (action !== "set")
          next.feedLogs.push({
            id: crypto.randomUUID(),
            date: str("date"),
            feedId: current.id,
            kg,
            type: action === "usage" ? "usage" : "purchase",
          });
        break;
      }
      case "leads":
        next.leads = [
          {
            id: lead?.id ?? id,
            name: str("name"),
            email: str("email"),
            phone: str("phone"),
            plan: str("plan") === "yearly" ? "yearly" : "monthly",
            consent: (f.get("consent") === "on") as true,
          },
        ];
        break;
    }
    void commit(next);
  };
  const select = (key: string) => {
    setEdit(key);
    setFormKey((k) => k + 1);
    setMessage("");
  };
  const selectClass = "h-10 w-full rounded-md border border-input bg-background px-3";
  const numberField = (name: string, label: string, value: number = 0) => (
    <Field name={name} label={label} type="number" min={0} value={value} />
  );
  const dateField = (
    value: string = today,
    name = "date",
    label = t(text("तारीख", "तारीख", "Date")),
  ) => <Field name={name} label={label} type="date" value={value} />;
  const rows: { key: string; description: string; status?: string }[] =
    module === "batches"
      ? data.batches.map((r) => ({
          key: r.id,
          description: `${r.id} · ${r.birds} · ${r.vaccine} · ${r.dueDate}`,
          status: r.done
            ? t(text("पूर्ण", "पूर्ण", "Completed"))
            : r.dueDate < today
              ? t(text("मुदत उलटली", "देरी", "Overdue"))
              : r.dueDate === today
                ? t(text("आज", "आज", "Due today"))
                : t(text("नियोजित", "निर्धारित", "Scheduled")),
        }))
      : module === "eggs"
        ? data.eggs.map((r) => ({
            key: r.date,
            description: `${r.date} · ${r.eggs} ${t(text("अंडी", "अंडे", "eggs"))} · ${r.broken} ${t(text("फुटलेली", "टूटे", "broken"))}`,
          }))
        : module === "incubators"
          ? data.incubators.map((r) => ({
              key: r.id,
              description: `${r.id} · ${r.date} · ${r.eggs} / ${r.hatched}`,
            }))
          : module === "bills"
            ? data.bills.map((r) => ({
                key: r.id,
                description: `${r.customer} · ${r.quantity} ${r.unit} · ₹${billTotal(r)} · ${t(text("बाकी", "बकाया", "Due"))} ₹${billDue(r)}`,
              }))
            : module === "expenses"
              ? data.expenses.map((r) => ({
                  key: r.id,
                  description: `${r.date} · ${r.description} · ₹${r.amount}`,
                }))
              : module === "leads"
                ? data.leads.map((r) => ({
                    key: r.id,
                    description: `${r.name} · ${r.email} · ${r.plan === "monthly" ? "₹99/month" : "₹799/year"}`,
                  }))
                : data.feeds.map((r) => ({
                    key: r.id,
                    description: `${r.id} · ${r.kg} / ${r.capacity} kg`,
                  }));
  const totalSales = data.bills.reduce((s, r) => s + billTotal(r), 0);
  const totalExpenses = data.expenses.reduce((s, r) => s + r.amount, 0);
  const chart = chartData(data.eggs, days, today);
  const maximum = Math.max(1, ...chart.map((r) => r.eggs));
  return (
    <div className="space-y-8">
      <div className="grid gap-4 border-y border-border py-5 sm:grid-cols-3">
        <div>
          <p className="text-muted-foreground">{t(text("पक्षी", "पक्षी", "Birds"))}</p>
          <p className="text-2xl font-bold text-primary">
            {data.batches.reduce((sum, r) => sum + r.birds, 0)}
          </p>
        </div>
        <div>
          <p className="text-muted-foreground">
            {t(text("विक्री − खर्च", "बिक्री − खर्च", "Sales − expenses"))}
          </p>
          <p className="text-2xl font-bold text-primary">
            ₹{Math.round((totalSales - totalExpenses) * 100) / 100}
          </p>
        </div>
        <div>
          <p className="text-muted-foreground">
            {t(text("ग्राहक उधारी", "ग्राहक बकाया", "Customer dues"))}
          </p>
          <p className="text-2xl font-bold text-primary">
            ₹{data.bills.reduce((sum, r) => sum + billDue(r), 0)}
          </p>
        </div>
      </div>
      {data.batches.some((r) => ["today", "overdue", "soon"].includes(vaccineStatus(r, today))) && (
        <div role="status" className="border-l-4 border-gold bg-secondary p-4">
          {t(text("लसीकरण आठवणी", "टीकाकरण अनुस्मारक", "Vaccination reminders"))}:{" "}
          {data.batches
            .filter((r) => ["today", "overdue", "soon"].includes(vaccineStatus(r, today)))
            .map((r) => `${r.id} — ${r.vaccine} (${r.dueDate})`)
            .join("; ")}
        </div>
      )}
      <div className="max-w-sm space-y-2">
        <Label htmlFor="farm-module">{t(text("फार्म नोंदी", "फार्म रिकॉर्ड", "Farm records"))}</Label>
        <select
          id="farm-module"
          className={selectClass}
          value={module}
          onChange={(e) => {
            const value = modules.find(([key]) => key === e.target.value)?.[0];
            if (value) {
              setModule(value);
              reset();
              setMessage("");
              setError("");
            }
          }}
        >
          {modules.map(([key, label]) => (
            <option key={key} value={key}>
              {t(label)}
            </option>
          ))}
        </select>
      </div>
      <form
        key={`${module}-${formKey}`}
        onSubmit={submit}
        className="space-y-5 border-y border-border py-6"
      >
        <h2 className="text-2xl text-primary">
          {t(modules.find(([key]) => key === module)?.[1] ?? text("नोंदी", "रिकॉर्ड", "Records"))}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {module === "batches" && (
            <>
              <Field
                name="id"
                label={t(text("बॅच क्रमांक", "बैच नंबर", "Batch ID"))}
                value={batch?.id ?? ""}
              />
              {numberField("birds", t(text("पक्षी संख्या", "पक्षी संख्या", "Bird count")), batch?.birds)}
              {dateField(
                batch?.startDate ?? today,
                "startDate",
                t(text("सुरुवात तारीख", "शुरुआत तारीख", "Start date")),
              )}
              <Field
                name="vaccine"
                label={t(text("लसीचे नाव", "टीके का नाम", "Vaccine"))}
                value={batch?.vaccine ?? ""}
              />
              {dateField(
                batch?.dueDate ?? today,
                "dueDate",
                t(text("लसीकरण तारीख", "टीकाकरण तारीख", "Vaccination date")),
              )}
            </>
          )}
          {module === "eggs" && (
            <>
              {dateField(egg?.date)}
              {numberField("eggs", t(text("एकूण अंडी", "कुल अंडे", "Total eggs")), egg?.eggs)}
              {numberField("broken", t(text("फुटलेली अंडी", "टूटे अंडे", "Broken eggs")), egg?.broken)}
            </>
          )}
          {module === "incubators" && (
            <>
              <Field
                name="id"
                label={t(text("इनक्युबेटर बॅच", "इनक्यूबेटर बैच", "Incubator batch ID"))}
                value={inc?.id ?? ""}
              />
              {dateField(inc?.date)}
              {numberField("eggs", t(text("सेट केलेली अंडी", "सेट अंडे", "Eggs set")), inc?.eggs)}
              {numberField(
                "hatched",
                t(text("उबलेली पिल्ले", "निकले चूज़े", "Hatched chicks")),
                inc?.hatched,
              )}
            </>
          )}
          {module === "feeds" && (
            <>
              <div className="space-y-2">
                <Label htmlFor="feedId">{t(text("खाद्य", "फ़ीड", "Feed"))}</Label>
                <select
                  id="feedId"
                  name="feedId"
                  defaultValue={feed?.id ?? "starter"}
                  className={selectClass}
                >
                  <option value="starter">Starter</option>
                  <option value="finisher">Finisher</option>
                  <option value="maize">Maize</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="feed-action">{t(text("प्रकार", "प्रकार", "Action"))}</Label>
                <select
                  id="feed-action"
                  name="action"
                  defaultValue={feed ? "set" : "purchase"}
                  className={selectClass}
                >
                  <option value="purchase">{t(text("आवक", "आवक", "Purchase"))}</option>
                  <option value="usage">{t(text("वापर", "खपत", "Usage"))}</option>
                  <option value="set">
                    {t(text("शिल्लक दुरुस्ती", "स्टॉक सुधार", "Set stock balance"))}
                  </option>
                </select>
              </div>
              {numberField("quantity", t(text("प्रमाण", "मात्रा", "Quantity")), feed?.kg)}
              <div className="space-y-2">
                <Label htmlFor="feed-unit">{t(text("एकक", "इकाई", "Unit"))}</Label>
                <select id="feed-unit" name="unit" className={selectClass}>
                  <option>kg</option>
                  <option>g</option>
                </select>
              </div>
              {numberField(
                "capacity",
                t(text("क्षमता (kg)", "क्षमता (kg)", "Capacity (kg)")),
                feed?.capacity ?? 500,
              )}
              {dateField()}
            </>
          )}
          {module === "bills" && (
            <>
              {dateField(bill?.date)}
              <Field
                name="customer"
                label={t(text("ग्राहक नाव", "ग्राहक नाम", "Customer"))}
                value={bill?.customer ?? ""}
              />
              <Field
                name="place"
                label={t(text("गाव / शहर", "गांव / शहर", "Village / city"))}
                value={bill?.place ?? ""}
                required={false}
              />
              <Field
                name="productId"
                label={t(text("उत्पादन", "उत्पाद", "Product"))}
                value={bill?.productId ?? ""}
              />
              {numberField("quantity", t(text("प्रमाण", "मात्रा", "Quantity")), bill?.quantity ?? 1)}
              <div className="space-y-2">
                <Label htmlFor="sale-unit">{t(text("एकक", "इकाई", "Unit"))}</Label>
                <select
                  id="sale-unit"
                  name="unit"
                  defaultValue={bill?.unit ?? "pcs"}
                  className={selectClass}
                >
                  <option>pcs</option>
                  <option>kg</option>
                  <option>g</option>
                </select>
              </div>
              {numberField(
                "rate",
                t(text("प्रति एकक दर ₹", "प्रति इकाई दर ₹", "Rate per unit ₹")),
                bill?.rate,
              )}
              {numberField("paid", t(text("मिळालेले ₹", "प्राप्त ₹", "Paid ₹")), bill?.paid)}
            </>
          )}
          {module === "expenses" && (
            <>
              {dateField(expense?.date)}
              <Field
                name="description"
                label={t(text("खर्चाचे कारण", "खर्च का कारण", "Description"))}
                value={expense?.description ?? ""}
              />
              {numberField("amount", t(text("रक्कम ₹", "राशि ₹", "Amount ₹")), expense?.amount)}
            </>
          )}
          {module === "leads" && (
            <>
              <Field name="name" label={t(text("नाव", "नाम", "Name"))} value={lead?.name ?? ""} />
              <Field
                name="email"
                label={t(text("ईमेल", "ईमेल", "Email"))}
                type="email"
                value={lead?.email ?? ""}
              />
              <Field
                name="phone"
                label={t(text("फोन", "फ़ोन", "Phone"))}
                type="tel"
                value={lead?.phone ?? ""}
              />
              <div className="space-y-2">
                <Label htmlFor="plan">{t(text("प्लॅन", "प्लान", "Plan"))}</Label>
                <select
                  id="plan"
                  name="plan"
                  defaultValue={lead?.plan ?? "monthly"}
                  className={selectClass}
                >
                  <option value="monthly">
                    ₹{FARM_OFFER.monthly}/{t(text("महिना", "महीना", "month"))}
                  </option>
                  <option value="yearly">
                    ₹{FARM_OFFER.yearly}/{t(text("वर्ष", "वर्ष", "year"))}
                  </option>
                </select>
              </div>
              <label className="flex items-start gap-2 text-sm">
                <input name="consent" type="checkbox" required defaultChecked={lead?.consent} />
                {t(
                  text(
                    "PRO प्लॅन व नवीन सुविधांविषयी संपर्कासाठी संमती देतो/देते.",
                    "PRO प्लान और नई सुविधाओं के बारे में संपर्क की अनुमति देता/देती हूं।",
                    "I agree to be contacted about PRO plans and updates.",
                  ),
                )}
              </label>
            </>
          )}
        </div>
        {module === "leads" && (
          <p className="text-sm text-muted-foreground">
            {t(
              text(
                "मोफत बेसिक प्लॅन कायमस्वरूपी उपलब्ध · ही नोंदणी आहे, पेमेंट नाही.",
                "मुफ़्त बेसिक प्लान हमेशा उपलब्ध · पंजीकरण, भुगतान नहीं।",
                "Free basic plan available forever · Registration only, no payment.",
              ),
            )}{" "}
            <Link to="/privacy" className="underline">
              {t(text("गोपनीयता धोरण", "गोपनीयता नीति", "Privacy policy"))}
            </Link>
          </p>
        )}
        <div className="flex flex-wrap gap-3">
          <Button type="submit" disabled={busy}>
            <Save />
            {busy
              ? t(text("जतन होत आहे…", "सहेज रहे हैं…", "Saving…"))
              : t(text("जतन करा", "सेव करें", "Save"))}
          </Button>
          {edit && (
            <Button type="button" variant="outline" onClick={reset}>
              {t(text("रद्द करा", "रद्द करें", "Cancel"))}
            </Button>
          )}
        </div>
      </form>
      {message && (
        <p role="status" className="text-primary">
          {message}
        </p>
      )}
      {error && (
        <div role="alert" className="space-y-3 text-destructive">
          <p>{error}</p>
          <Button
            variant="outline"
            onClick={() => void qc.invalidateQueries({ queryKey: farmQuery().queryKey })}
          >
            {t(text("ताज्या नोंदी आणा", "रिकॉर्ड फिर लोड करें", "Reload records"))}
          </Button>
        </div>
      )}
      <ul className="divide-y divide-border">
        {rows.length === 0 && (
          <li className="py-4 text-muted-foreground">
            {t(text("अजून नोंदी नाहीत.", "अभी रिकॉर्ड नहीं हैं।", "No records yet."))}
          </li>
        )}
        {rows.map((row) => (
          <li key={row.key} className="flex flex-wrap items-center justify-between gap-3 py-4">
            <div className="min-w-0 break-words">
              <p>{row.description}</p>
              {"status" in row && <p className="text-sm text-gold">{row.status}</p>}
              {module === "feeds" && (
                <progress
                  aria-label={`${row.key} stock`}
                  value={data.feeds.find((r) => r.id === row.key)?.kg ?? 0}
                  max={data.feeds.find((r) => r.id === row.key)?.capacity ?? 1}
                  className="mt-2 h-3 w-48 accent-primary"
                />
              )}
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled={busy} onClick={() => select(row.key)}>
                <Pencil />
                {t(text("बदला", "बदलें", "Edit"))}
              </Button>
              {module === "batches" && (
                <Button
                  variant="outline"
                  size="sm"
                  disabled={busy}
                  onClick={() =>
                    void commit({
                      ...data,
                      batches: data.batches.map((r) =>
                        r.id === row.key ? { ...r, done: !r.done } : r,
                      ),
                    })
                  }
                >
                  <Check />
                  {t(text("लसीकरण स्थिती बदला", "टीकाकरण स्थिति बदलें", "Toggle completed"))}
                </Button>
              )}
            </div>
          </li>
        ))}
      </ul>
      {module === "feeds" && (
        <div className="space-y-2 text-sm text-muted-foreground">
          {data.feedLogs
            .slice(-20)
            .reverse()
            .map((r) => (
              <p key={r.id}>
                {r.date} · {r.feedId} ·{" "}
                {r.type === "usage"
                  ? t(text("वापर", "खपत", "Usage"))
                  : t(text("आवक", "आवक", "Purchase"))}{" "}
                · {r.kg} kg
              </p>
            ))}
        </div>
      )}
      {module === "eggs" && (
        <div className="border-t border-border pt-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-xl text-primary">
              {t(text("अंडी उत्पादन", "अंडा उत्पादन", "Egg production"))}
            </h3>
            <select
              aria-label="Chart period"
              className="rounded border border-input bg-background p-2"
              value={days}
              onChange={(e) => setDays(e.target.value === "30" ? 30 : 7)}
            >
              <option value="7">7 {t(text("दिवस", "दिन", "days"))}</option>
              <option value="30">30 {t(text("दिवस", "दिन", "days"))}</option>
            </select>
          </div>
          <div className="space-y-2">
            {chart.map((r) => (
              <div
                key={r.date}
                className="grid grid-cols-[90px_1fr_40px] items-center gap-3 text-xs"
              >
                <span>{r.date}</span>
                <progress className="h-3 w-full accent-primary" max={maximum} value={r.eggs} />
                <span>{r.eggs}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
