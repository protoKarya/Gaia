/* MEITOU protein · emitted from RNA petals/proto-rustscript-index.ts · do not hand-edit */
"use strict";
(() => {
  // shim:amalgam-shim
  function register(id, api) {
    const w = window;
    if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api.rna = true;
    api.emit = true;
    return w.GaiaAmalgam.register(id, api);
  }

  // src/petals/proto-rustscript-index.ts
  function Ok(value) {
    return { ok: true, value };
  }
  function Err(error) {
    return { ok: false, error };
  }
  function isOk(r) {
    return r.ok === true;
  }
  function isErr(r) {
    return r.ok === false;
  }
  function unwrap(r) {
    if (!r.ok) throw r.error;
    return r.value;
  }
  function unwrapOr(r, d) {
    return r.ok ? r.value : d;
  }
  function unwrapOrElse(r, fn) {
    return r.ok ? r.value : fn(r.error);
  }
  var NONE = Object.freeze({ some: false });
  function Some(value) {
    return { some: true, value };
  }
  function None() {
    return NONE;
  }
  function isSome(o) {
    return o != null && o.some === true;
  }
  function isNone(o) {
    return o == null || o.some === false;
  }
  function exhaustive(x) {
    throw new Error("non-exhaustive: " + JSON.stringify(x));
  }
  var BorrowError = class extends Error {
    constructor(msg) {
      super(msg);
      this.name = "BorrowError";
    }
  };
  var UseAfterMoveError = class extends Error {
    constructor(msg = "use after move") {
      super(msg);
      this.name = "UseAfterMoveError";
    }
  };
  var SendError = class extends Error {
    constructor(msg = "send failed") {
      super(msg);
      this.name = "SendError";
    }
  };
  var Ref = class {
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
  };
  var RefMut = class {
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
  };
  var Owned = class _Owned {
    constructor(value) {
      this._v = value;
      this._alive = true;
    }
    static of(value) {
      return new _Owned(value);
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
      this._v = void 0;
    }
  };
  function take(owned) {
    const v = owned.value;
    owned[Symbol.dispose]();
    return v;
  }
  function transfer(owned) {
    return Owned.of(take(owned));
  }
  var Cow = class _Cow {
    constructor(value, borrowed) {
      this._v = value;
      this._borrowed = borrowed;
    }
    static borrowed(ref) {
      return new _Cow(ref, true);
    }
    static of(value) {
      return new _Cow(value, false);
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
  };
  var Iter = class _Iter {
    constructor(items) {
      this._items = items;
      this._i = 0;
    }
    static empty() {
      return new _Iter([]);
    }
    static fromArray(arr) {
      return new _Iter([...arr]);
    }
    static once(value) {
      return new _Iter([value]);
    }
    next() {
      if (this._i >= this._items.length) return None();
      return Some(this._items[this._i++]);
    }
    map(fn) {
      return new _Iter(this._items.map(fn));
    }
    filter(fn) {
      return new _Iter(this._items.filter(fn));
    }
    enumerate() {
      return new _Iter(this._items.map((v, i) => [i, v]));
    }
    find(pred) {
      const v = this._items.find(pred);
      return v === void 0 ? None() : Some(v);
    }
    collect() {
      return [...this._items];
    }
    [Symbol.iterator]() {
      return this._items[Symbol.iterator]();
    }
  };
  var RustVec = class _RustVec {
    constructor(items = []) {
      this._a = [...items];
    }
    static empty() {
      return new _RustVec();
    }
    static of(...items) {
      return new _RustVec(items);
    }
    static from(arr) {
      return new _RustVec(arr);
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
  };
  function boundedChannel(cap) {
    const buf = [];
    let open = true;
    const tx = {
      send(owned) {
        if (!open || buf.length >= cap) return Err(new SendError("channel full"));
        buf.push(owned);
        return Ok(void 0);
      },
      get isOpen() {
        return open;
      },
      close() {
        open = false;
      },
      [Symbol.dispose]() {
        open = false;
      }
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
      [Symbol.dispose]() {
      }
    };
    return [tx, rx];
  }
  function channel() {
    return boundedChannel(Number.MAX_SAFE_INTEGER);
  }
  var SUCTION = Object.freeze(["js", "py", "pi", "html", "css"]);
  function eat(lang, body) {
    return Ok({ lang: String(lang || "").toLowerCase(), into: "footPrint", amalgam: "hud-buttons", body });
  }
  try {
    register("proto-rustscript-index", { rna: true, v: 1, kind: "petal" });
  } catch (e) {
  }
})();
