import assert from "node:assert/strict";
import fs from "node:fs/promises";
import ts from "typescript";
const source = await fs.readFile(
  new URL("../src/lib/demo/repository.ts", import.meta.url),
  "utf8",
);
const { outputText } = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2022,
  },
});
const domain = await import(
  `data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`
);
const {
  createDemoRepository,
  readDemo,
  normalizeInput,
  DEMO_STORAGE_KEY,
  DemoError,
  today,
} = domain;
const products = [
  {
    id: "tour",
    service: "tours",
    price: 100,
    capacity: 4,
    options: [{ id: "shared", price: 150, capacity: 3 }],
    schedules: [],
  },
  {
    id: "stay",
    service: "homestays",
    price: 200,
    capacity: 2,
    options: [],
    schedules: [],
  },
  {
    id: "bus",
    service: "bus-tickets",
    price: 50,
    capacity: 10,
    options: [],
    schedules: [{ id: "night" }],
  },
];
class MemoryStorage {
  data = new Map();
  getItem(key) {
    return this.data.get(key) ?? null;
  }
  setItem(key, value) {
    this.data.set(key, value);
  }
  removeItem(key) {
    this.data.delete(key);
  }
}
const storage = new MemoryStorage();
let serial = 0;
const repo = createDemoRepository(storage, products, () =>
  String(++serial).padStart(12, "0"),
);
const item = {
  productId: "tour",
  optionId: "shared",
  quantity: 2,
  startDate: today(2),
  endDate: "",
  tripType: "one-way",
  routeId: "",
  pickupMode: "office",
  pickupId: "ha-giang-center",
  dropoffId: "dong-van-center",
};
const input = { locale: "en", traveler: "solo", items: [item] };
const expectCode = (fn, code) =>
  assert.throws(fn, (e) => e instanceof DemoError && e.code === code);
const first = repo.create(input);
assert.equal(first.total, 300);
assert.match(first.reference, /^DEMO-[A-F0-9]{12}$/);
assert.equal(
  repo.find(first.reference.toLowerCase()).reference,
  first.reference,
);
assert.equal(
  createDemoRepository(storage, products).list().length,
  1,
  "Persists through repository instances",
);
repo.transition(first.reference, "reviewing");
repo.transition(first.reference, "accepted");
expectCode(
  () => repo.transition(first.reference, "declined"),
  "invalid-transition",
);
repo.transition(first.reference, "cancelled");
expectCode(
  () => repo.transition(first.reference, "reviewing"),
  "invalid-transition",
);
expectCode(
  () =>
    repo.create({ ...input, items: [{ ...item, startDate: "2026-02-30" }] }),
  "invalid-date",
);
expectCode(
  () => repo.create({ ...input, items: [{ ...item, startDate: today(-1) }] }),
  "invalid-date",
);
expectCode(
  () => repo.create({ ...input, items: [{ ...item, quantity: 5 }] }),
  "capacity",
);
expectCode(
  () => repo.create({ ...input, items: [{ ...item, productId: "unknown" }] }),
  "invalid-product",
);
expectCode(
  () => normalizeInput({ ...input, items: [item, item] }, products),
  "invalid-items",
);
expectCode(
  () =>
    repo.create({
      ...input,
      items: [{ ...item, pickupId: "private-address" }],
    }),
  "invalid-preset",
);
expectCode(
  () =>
    repo.create({
      ...input,
      items: [{ ...item, productId: "stay", optionId: "", endDate: today(2) }],
    }),
  "end-date",
);
const stay = repo.create({
  ...input,
  items: [
    {
      ...item,
      productId: "stay",
      optionId: "",
      quantity: 2,
      endDate: today(5),
    },
  ],
});
assert.equal(stay.total, 1200, "Room quantity × nights × price");
const bus = repo.create({
  ...input,
  items: [
    {
      ...item,
      productId: "bus",
      optionId: "",
      quantity: 2,
      routeId: "night",
      tripType: "round-trip",
      endDate: today(4),
    },
  ],
});
assert.equal(bus.total, 200, "Round trip sample fare doubles");
expectCode(
  () =>
    repo.create({
      ...input,
      items: [
        { ...item, productId: "bus", optionId: "", routeId: "nonexistent" },
      ],
    }),
  "invalid-preset",
);
const raw = JSON.parse(storage.getItem(DEMO_STORAGE_KEY));
raw[0].email = "synthetic-tamper@example.invalid";
raw[0].total = -99;
raw.push({ version: 1, reference: "garbage" });
storage.setItem(DEMO_STORAGE_KEY, JSON.stringify(raw));
const sanitized = readDemo(storage, products);
assert.equal(sanitized.warning, "corrupt");
assert.equal(sanitized.bookings.length, 3);
assert.equal(sanitized.bookings[0].total, 300);
assert.equal(
  "email" in sanitized.bookings[0],
  false,
  "Unknown fields not returned",
);
repo.create(input);
assert.equal(
  storage.getItem(DEMO_STORAGE_KEY).includes("email"),
  false,
  "Writes persist only whitelisted fields",
);
storage.setItem(DEMO_STORAGE_KEY, "{broken");
assert.deepEqual(readDemo(storage, products), {
  bookings: [],
  warning: "corrupt",
});
repo.clear();
assert.equal(repo.list().length, 0);
const blocked = {
  getItem() {
    throw Error("denied");
  },
  setItem() {
    throw Error("quota");
  },
  removeItem() {
    throw Error("denied");
  },
};
assert.equal(readDemo(blocked, products).warning, "storage-unavailable");
expectCode(
  () => createDemoRepository(blocked, products).create(input),
  "storage-unavailable",
);
const quota = {
  getItem() {
    return null;
  },
  setItem() {
    throw Error("quota");
  },
  removeItem() {},
};
expectCode(
  () => createDemoRepository(quota, products).create(input),
  "storage-unavailable",
);
console.log(
  "PASS: demo domain pricing, validation, persistence, status transitions, sanitization, malformed storage and denied/quota recovery.",
);
const catalogSource = await fs.readFile(
  new URL("../src/lib/travel/catalog.ts", import.meta.url),
  "utf8",
);
const catalogCode = ts.transpileModule(catalogSource, {
  compilerOptions: {
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2022,
  },
}).outputText;
const { catalog } = await import(
  `data:text/javascript;base64,${Buffer.from(catalogCode).toString("base64")}`
);
const realStorage = new MemoryStorage();
const realRepo = createDemoRepository(realStorage, catalog);
for (const product of catalog) {
  const request = realRepo.create({
    locale: "vi",
    traveler: "solo",
    items: [
      {
        ...item,
        productId: product.id,
        optionId: product.options[0]?.id ?? "",
        quantity: 1,
        endDate: domain.requiresEnd(product) ? today(4) : "",
        routeId: product.schedules[0]?.id ?? "",
      },
    ],
  });
  assert.ok(request.total > 0, `Valid sample estimate for ${product.slug}`);
}
assert.equal(realRepo.list().length, catalog.length);
assert.equal(new Set(catalog.map((p) => p.service)).size, 7);
console.log(
  `PASS: all ${catalog.length} actual catalog products across seven service categories create and reload valid demo requests.`,
);
