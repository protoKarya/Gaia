/**
 * proto-rustscript-index — MEITOU RNA absorb · petal
 * Protein: emitted/proto-rustscript-index.js · run-it-back execute 027 · 2026-12-11
 * Golgi: cellMembrane/ ≡ golgiBody
 */
// @ts-nocheck
import { register } from "../amalgam-bus";

/** @protokarya/rustscript — constraint algebra. Zero deps. */

export function Ok(value) {
  return { ok: true, value };
}
export function Err(error) {
  return { ok: false, error };
}
export function isOk(r) {
  return r.ok === true;
}
export function isErr(r) {
  return r.ok === false;
}
export function unwrap(r) {
  if (!r.ok) throw r.error;
  return r.value;
}
export function unwrapOr(r, d) {
  return r.ok ? r.value : d;
}
export function unwrapOrElse(r, fn) {
  return r.ok ? r.value : fn(r.error);
}

const NONE = Object.freeze({ some: false });
export function Some(value) {
  return { some: true, value };
}
export function None() {
  return NONE;
}
export function isSome(o) {
  return o != null && o.some === true;
}
export function isNone(o) {
  return o == null || o.some === false;
}

export function exhaustive(x) {
  throw new Error("non-exhaustive: " + JSON.stringify(x));
}

export class BorrowError extends Error {
  constructor(msg) {
    super(msg);
    this.name = "BorrowError";
  }
}
export class UseAfterMoveError extends Error {
  constructor(msg = "use after move") {
    super(msg);
    this.name = "UseAfterMoveError";
  }
}
export class SendError extends Error {
  constructor(msg = "send failed") {
    super(msg);
    this.name = "SendError";
  }
}

export class Ref {
  constructor(value, release) {
    this._v = value;
    this._release = release;
    this._alive = true;
  }
  get value() {
    return this._v;
  }
  [Symbol.dispose]() {
    if (!this._alive) return;
    this._alive = false;
    if (this._release) this._release();
  }
}

export class RefMut {
  constructor(value, release) {
    this._v = value;
    this._release = release;
    this._alive = true;
  }
  get value() {
    return this._v;
  }
  [Symbol.dispose]() {
    if (!this._alive) return;
    this._alive = false;
    if (this._release) this._release();
  }
}

export class Owned {
  constructor(value) {
    this._v = value;
    this._alive = true;
  }
  static of(value) {
    return new Owned(value);
  }
  get isAlive() {
    return this._alive;
  }
  get value() {
    if (!this._alive) throw new UseAfterMoveError();
    return this._v;
  }
  [Symbol.dispose]() {
    this._alive = false;
    this._v = undefined;
  }
}

export function take(owned) {
  const v = owned.value;
  owned[Symbol.dispose]();
  return v;
}
export function transfer(owned) {
  return Owned.of(take(owned));
}

export class Cow {
  constructor(value, borrowed) {
    this._v = value;
    this._borrowed = borrowed;
  }
  static borrowed(ref) {
    return new Cow(ref, true);
  }
  static of(value) {
    return new Cow(value, false);
  }
  get value() {
    return this._v;
  }
  isBorrowed() {
    return this._borrowed;
  }
  isOwned() {
    return !this._borrowed;
  }
  toOwned() {
    if (this._borrowed) {
      this._v = structuredClone(this._v);
      this._borrowed = false;
    }
    return this;
  }
  intoOwned() {
    return this._borrowed ? structuredClone(this._v) : this._v;
  }
}

export class Iter {
  constructor(items) {
    this._items = items;
    this._i = 0;
  }
  static empty() {
    return new Iter([]);
  }
  static fromArray(arr) {
    return new Iter([...arr]);
  }
  static once(value) {
    return new Iter([value]);
  }
  next() {
    if (this._i >= this._items.length) return None();
    return Some(this._items[this._i++]);
  }
  map(fn) {
    return new Iter(this._items.map(fn));
  }
  filter(fn) {
    return new Iter(this._items.filter(fn));
  }
  enumerate() {
    return new Iter(this._items.map((v, i) => [i, v]));
  }
  find(pred) {
    const v = this._items.find(pred);
    return v === undefined ? None() : Some(v);
  }
  collect() {
    return [...this._items];
  }
  [Symbol.iterator]() {
    return this._items[Symbol.iterator]();
  }
}

export class RustVec {
  constructor(items = []) {
    this._a = [...items];
  }
  static empty() {
    return new RustVec();
  }
  static of(...items) {
    return new RustVec(items);
  }
  static from(arr) {
    return new RustVec(arr);
  }
  push(v) {
    this._a.push(v);
  }
  pop() {
    return this._a.length ? Some(this._a.pop()) : None();
  }
  removeAt(i) {
    if (i < 0 || i >= this._a.length) return None();
    return Some(this._a.splice(i, 1)[0]);
  }
  len() {
    return this._a.length;
  }
  isEmpty() {
    return this._a.length === 0;
  }
  get(i) {
    if (i < 0 || i >= this._a.length) return None();
    return Some(this._a[i]);
  }
  iter() {
    return Iter.fromArray(this._a);
  }
  toArray() {
    return Object.freeze([...this._a]);
  }
  [Symbol.iterator]() {
    return this._a[Symbol.iterator]();
  }
}

export function boundedChannel(cap) {
  const buf = [];
  let open = true;
  const tx = {
    send(owned) {
      if (!open || buf.length >= cap) return Err(new SendError("channel full"));
      buf.push(owned);
      return Ok(undefined);
    },
    get isOpen() {
      return open;
    },
    close() {
      open = false;
    },
    [Symbol.dispose]() {
      open = false;
    },
  };
  const rx = {
    recv() {
      return buf.length ? Some(buf.shift()) : None();
    },
    tryRecv() {
      return buf.length ? Some(buf.shift()) : None();
    },
    *[Symbol.iterator]() {
      while (buf.length) yield buf.shift();
    },
    [Symbol.dispose]() {},
  };
  return [tx, rx];
}

export function channel() {
  return boundedChannel(Number.MAX_SAFE_INTEGER);
}

/** rustScript is the interim suction: eat JS·PY·PI·HTML·CSS into footPrint, then HUD buttons. */
export const SUCTION = Object.freeze(["js", "py", "pi", "html", "css"]);
export function eat(lang, body) {
  return Ok({ lang: String(lang || "").toLowerCase(), into: "footPrint", amalgam: "hud-buttons", body: body });
}


try { register("proto-rustscript-index", { rna: true, v: 1, kind: "petal" }); } catch (e) { /* */ }