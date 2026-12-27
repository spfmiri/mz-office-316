var LitDoc = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __require = /* @__PURE__ */ ((x2) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x2, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x2)(function(x2) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x2 + '" is not supported');
  });
  var __esm = (fn, res, err2) => function __init() {
    if (err2) throw err2[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err2 = [e], e;
    }
  };
  var __commonJS = (cb, mod) => function __require2() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // node_modules/@quirekit/lit-doc/dist/limits-CKhYcXrZ.mjs
  function requireDoc(condition, code, message) {
    if (!condition) throw new DocReadError(code, message);
  }
  function resolveLimits(options) {
    requireDoc(options.includeTextboxes === void 0 || typeof options.includeTextboxes === "boolean", "invalid-input", "includeTextboxes must be a boolean");
    requireDoc(options.includeDrawings === void 0 || typeof options.includeDrawings === "boolean", "invalid-input", "includeDrawings must be a boolean");
    requireDoc(options.includeRevisions === void 0 || typeof options.includeRevisions === "boolean", "invalid-input", "includeRevisions must be a boolean");
    requireDoc(options.includeRevisionAuthors === void 0 || typeof options.includeRevisionAuthors === "boolean", "invalid-input", "includeRevisionAuthors must be a boolean");
    requireDoc(options.includeComments === void 0 || typeof options.includeComments === "boolean", "invalid-input", "includeComments must be a boolean");
    requireDoc(options.includeBookmarks === void 0 || typeof options.includeBookmarks === "boolean", "invalid-input", "includeBookmarks must be a boolean");
    requireDoc(options.includeFields === void 0 || typeof options.includeFields === "boolean", "invalid-input", "includeFields must be a boolean");
    requireDoc(options.includeNoteSettings === void 0 || typeof options.includeNoteSettings === "boolean", "invalid-input", "includeNoteSettings must be a boolean");
    requireDoc(options.includeNotes === void 0 || typeof options.includeNotes === "boolean", "invalid-input", "includeNotes must be a boolean");
    requireDoc(options.includeHeaderFooters === void 0 || typeof options.includeHeaderFooters === "boolean", "invalid-input", "includeHeaderFooters must be a boolean");
    requireDoc(options.includeParagraphs === void 0 || typeof options.includeParagraphs === "boolean", "invalid-input", "includeParagraphs must be a boolean");
    requireDoc(options.includeParagraphFormatting === void 0 || typeof options.includeParagraphFormatting === "boolean", "invalid-input", "includeParagraphFormatting must be a boolean");
    requireDoc(options.includeCharacterFormatting === void 0 || typeof options.includeCharacterFormatting === "boolean", "invalid-input", "includeCharacterFormatting must be a boolean");
    requireDoc(options.includeTables === void 0 || typeof options.includeTables === "boolean", "invalid-input", "includeTables must be a boolean");
    requireDoc(options.includeNumbering === void 0 || typeof options.includeNumbering === "boolean", "invalid-input", "includeNumbering must be a boolean");
    const limits = { ...defaults };
    for (const key of Object.keys(options.limits ?? {})) {
      requireDoc(Object.hasOwn(defaults, key), "invalid-input", `Unknown resource limit: ${key}`);
      const name = key;
      const value = options.limits?.[name];
      requireDoc(typeof value === "number" && Number.isSafeInteger(value) && value > 0 && value <= hardLimits[name], "invalid-input", `Invalid resource limit: ${name}`);
      limits[name] = value;
    }
    return limits;
  }
  var DocReadError, defaults, hardLimits;
  var init_limits_CKhYcXrZ = __esm({
    "node_modules/@quirekit/lit-doc/dist/limits-CKhYcXrZ.mjs"() {
      DocReadError = class extends Error {
        /** Stable machine-readable failure category. */
        code;
        /**
        * Creates a document-reading failure without retaining the original file.
        * @param code - Stable category.
        * @param message - Description of the violated condition.
        */
        constructor(code, message) {
          super(message);
          this.name = "DocReadError";
          this.code = code;
        }
      };
      defaults = {
        maxTextboxEntries: 1e4,
        maxDrawings: 1e4,
        maxDrawingDepth: 64,
        maxDrawingPropertyBytes: 8 * 1024 * 1024,
        maxRevisionAuthors: 1e4,
        maxRevisionAuthorCodeUnits: 1024 * 1024,
        maxComments: 1e4,
        maxCommentAuthors: 1e4,
        maxCommentDepth: 64,
        maxBookmarks: 1e4,
        maxFields: 1e4,
        maxFieldDepth: 64,
        maxNotes: 1e4,
        maxHeaderFooterStories: 1e4,
        maxPictures: 1e4,
        maxPictureBytes: 16 * 1024 * 1024,
        maxTotalPictureBytes: 64 * 1024 * 1024,
        maxInputBytes: 64 * 1024 * 1024,
        maxDirectoryEntries: 65536,
        maxTextCodeUnits: 8 * 1024 * 1024,
        maxPieces: 2e5,
        maxParagraphs: 2e5,
        maxFormattingPages: 16384,
        maxPropertyOperations: 1e6,
        maxFormattingDepth: 64,
        maxCharacterRuns: 2e5,
        maxTableDepth: 32,
        maxTables: 1e4,
        maxNumberingDefinitions: 4096,
        maxNumberingInstances: 4096,
        maxNumberingLevels: 65536,
        maxNumberingTextCodeUnits: 1024 * 1024
      };
      hardLimits = {
        maxTextboxEntries: 1e5,
        maxDrawings: 1e5,
        maxDrawingDepth: 256,
        maxDrawingPropertyBytes: 64 * 1024 * 1024,
        maxRevisionAuthors: 65534,
        maxRevisionAuthorCodeUnits: 8 * 1024 * 1024,
        maxComments: 1e5,
        maxCommentAuthors: 32767,
        maxCommentDepth: 256,
        maxBookmarks: 16380,
        maxFields: 1e5,
        maxFieldDepth: 256,
        maxNotes: 1e5,
        maxHeaderFooterStories: 1e5,
        maxPictures: 1e5,
        maxPictureBytes: 64 * 1024 * 1024,
        maxTotalPictureBytes: 256 * 1024 * 1024,
        maxInputBytes: 256 * 1024 * 1024,
        maxDirectoryEntries: 262144,
        maxTextCodeUnits: 32 * 1024 * 1024,
        maxPieces: 1e6,
        maxParagraphs: 1e6,
        maxFormattingPages: 65536,
        maxPropertyOperations: 4e6,
        maxFormattingDepth: 256,
        maxCharacterRuns: 1e6,
        maxTableDepth: 64,
        maxTables: 1e5,
        maxNumberingDefinitions: 32767,
        maxNumberingInstances: 65536,
        maxNumberingLevels: 262144,
        maxNumberingTextCodeUnits: 8 * 1024 * 1024
      };
    }
  });

  // node_modules/@quirekit/lit-doc/dist/bytes-CjQpAsCZ.mjs
  var ByteView;
  var init_bytes_CjQpAsCZ = __esm({
    "node_modules/@quirekit/lit-doc/dist/bytes-CjQpAsCZ.mjs"() {
      init_limits_CKhYcXrZ();
      ByteView = class {
        /** Bytes belonging to this stream only. */
        bytes;
        view;
        code;
        /**
        * Creates a stream-relative reader.
        * @param bytes - Stream bytes, possibly a nonzero-offset slice.
        * @param code - Failure category for malformed offsets.
        */
        constructor(bytes, code) {
          this.bytes = bytes;
          this.view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
          this.code = code;
        }
        /**
        * Checks a span without overflowing its endpoint.
        * @param offset - Stream-relative byte position.
        * @param length - Required byte count.
        */
        check(offset, length) {
          requireDoc(Number.isSafeInteger(offset) && Number.isSafeInteger(length) && offset >= 0 && length >= 0 && offset <= this.bytes.length && length <= this.bytes.length - offset, this.code, `Byte range ${offset}+${length} exceeds stream length ${this.bytes.length}`);
        }
        /**
        * Reads one byte.
        * @param offset - Stream-relative position.
        * @returns Unsigned byte value.
        */
        u8(offset) {
          this.check(offset, 1);
          return this.view.getUint8(offset);
        }
        /**
        * Reads one little-endian word.
        * @param offset - Stream-relative position.
        * @returns Unsigned 16-bit value.
        */
        u16(offset) {
          this.check(offset, 2);
          return this.view.getUint16(offset, true);
        }
        /**
        * Reads one little-endian double word.
        * @param offset - Stream-relative position.
        * @returns Unsigned 32-bit value.
        */
        u32(offset) {
          this.check(offset, 4);
          return this.view.getUint32(offset, true);
        }
        /**
        * Creates a bounded view without normalizing any bytes.
        * @param offset - Stream-relative start.
        * @param length - Span length.
        * @returns Borrowed byte slice.
        */
        slice(offset, length) {
          this.check(offset, length);
          return this.bytes.subarray(offset, offset + length);
        }
      };
    }
  });

  // node_modules/@quirekit/lit-doc/dist/reader-CEfHe7xH.mjs
  function readAllocation(input, header, recover = false) {
    const diagnostics = [];
    const claimed = new Uint8Array(header.sectorCount);
    const fatIds = [];
    const fatPages = /* @__PURE__ */ new Map();
    const difatIds = [];
    let unusedPointers = 0, positionCount = 0, capacity = 0;
    function append(id) {
      const position2 = positionCount++;
      if (id === 4294967295) return;
      if (recover && (id >= claimed.length || claimed[id] || (id + 2) * header.sectorSize > input.bytes.length)) {
        diagnostics.push({
          code: "cfb-allocation-count-recovered",
          message: "An unusable declared FAT position is omitted; only distinct complete physical FAT sectors are interpreted."
        });
        return;
      }
      requireDoc(fatIds.length < header.fatCount, "invalid-cfb", "DIFAT exceeds declared FAT count");
      claimSector(claimed, id);
      fatPages.set(position2, id);
      capacity = (position2 + 1) * header.sectorSize / 4;
      fatIds.push(id);
    }
    function readPositions(offset, slots, used) {
      for (let index = 0; index < slots; index++) {
        const id = input.u32(offset + index * 4);
        if (index < used) append(id);
        else if (id !== 4294967295) unusedPointers++;
      }
    }
    const initial = Math.min(header.fatCount, 109);
    readPositions(76, 109, initial);
    let remaining = header.fatCount - initial;
    let next = header.difatStart;
    for (let count = 0; count < header.difatCount; count++) {
      if (recover && (next >= claimed.length || claimed[next] || (next + 2) * header.sectorSize > input.bytes.length)) break;
      claimSector(claimed, next);
      difatIds.push(next);
      const offset = (next + 1) * header.sectorSize;
      const slots = header.sectorSize / 4 - 1;
      const used = Math.min(remaining, slots);
      readPositions(offset, slots, used);
      remaining -= used;
      next = input.u32(offset + header.sectorSize - 4);
    }
    requireDoc(recover ? fatIds.length > 0 : remaining === 0 && fatIds.length === header.fatCount, "invalid-cfb", "DIFAT length does not match its header");
    requireDoc(recover || capacity >= header.sectorCount, "invalid-cfb", "FAT does not cover the file");
    if (recover && (remaining !== 0 || fatIds.length !== header.fatCount || difatIds.length !== header.difatCount)) diagnostics.push({
      code: "cfb-allocation-count-recovered",
      message: "Available declared FAT/DIFAT positions determine the bounded allocation map despite inconsistent counts."
    });
    if (capacity < header.sectorCount) diagnostics.push({
      code: "cfb-unmapped-file-tail",
      message: "Physical file sectors beyond actual FAT capacity cannot supply allocation entries."
    });
    const fat = new Uint32Array(Math.min(header.sectorCount, capacity)).fill(unusedSector);
    for (let index = 0; index < fat.length; index++) {
      const sector = fatPages.get(Math.floor(index / (header.sectorSize / 4)));
      if (sector !== void 0) fat[index] = input.u32((sector + 1) * header.sectorSize + index % (header.sectorSize / 4) * 4);
    }
    const markersValid = fatIds.every((id) => fat[id] === 4294967293 || fat[id] === 4294967294) && difatIds.every((id) => fat[id] === 4294967292);
    requireDoc(recover || markersValid, "invalid-cfb", "Allocation metadata has invalid FAT ownership markers");
    const terminatedFatSectors = fatIds.filter((id) => fat[id] === chainEnd).length;
    if (!markersValid) diagnostics.push({
      code: "cfb-allocation-marker-recovered",
      message: "FAT/DIFAT locations retain exclusive metadata ownership despite inconsistent self markers."
    });
    if (terminatedFatSectors) diagnostics.push({
      code: "fat-sector-end-marker",
      message: `${terminatedFatSectors} FAT sectors use ENDOFCHAIN self markers; their DIFAT locations retain exclusive metadata ownership.`
    });
    if (unusedPointers) diagnostics.push({
      code: "cfb-unused-difat-entries",
      message: `${unusedPointers} unused DIFAT slots contain values. Only declared FAT position prefixes determine allocation metadata.`
    });
    if (next !== 4294967294) diagnostics.push({
      code: "cfb-unused-allocation-pointer",
      message: "The final declared DIFAT page has an unused next pointer. The declared page count bounds traversal."
    });
    return {
      input,
      header,
      fat,
      claimed,
      diagnostics,
      recover
    };
  }
  function claimSector(claimed, id) {
    requireDoc(id < claimed.length && claimed[id] === 0, "invalid-cfb", "Allocation chain is cyclic, shared, or out of bounds");
    claimed[id] = 1;
  }
  function walkChain(table, claimed, start, expected, maximum, diagnostics) {
    const units = [];
    const visited = /* @__PURE__ */ new Set();
    let next = start;
    while (next !== chainEnd) {
      if (diagnostics && expected !== void 0 && units.length === expected) {
        diagnostics.push({
          code: "cfb-chain-tail-ignored",
          message: "Allocation links after the complete declared stream payload are ignored."
        });
        break;
      }
      if (diagnostics && units.length && (next >= table.length || next >= claimed.length || claimed[next] || visited.has(next))) {
        diagnostics.push({
          code: "cfb-stream-truncated",
          message: "An invalid allocation continuation terminates the actual independently owned stream prefix."
        });
        break;
      }
      requireDoc(units.length < maximum, "limit-exceeded", "Allocation chain limit exceeded");
      requireDoc(expected === void 0 || units.length < expected, "invalid-cfb", "Allocation chain is longer than declared");
      requireDoc(next < claimed.length && claimed[next] === 0 && !visited.has(next), "invalid-cfb", "Allocation chain is cyclic, shared, or out of bounds");
      visited.add(next);
      units.push(next);
      requireDoc(next < table.length, "invalid-cfb", "Allocation unit has no next-sector entry");
      next = table[next];
    }
    requireDoc(diagnostics !== void 0 || expected === void 0 || units.length === expected, "invalid-cfb", "Allocation chain is shorter than declared");
    if (diagnostics && expected !== void 0 && units.length < expected) diagnostics.push({
      code: "cfb-stream-truncated",
      message: "The actual allocation prefix is shorter than the declared stream size."
    });
    for (const unit of units) claimed[unit] = 1;
    return units;
  }
  function copyNormalStream(storage, chain, length) {
    if (storage.recover) {
      let actual = 0;
      for (const sector of chain) {
        const available = Math.min(storage.header.sectorSize, Math.max(0, storage.input.bytes.length - (sector + 1) * storage.header.sectorSize));
        actual += available;
        if (available < storage.header.sectorSize) break;
      }
      if (actual < length) {
        storage.diagnostics.push({
          code: "cfb-stream-truncated",
          message: "Only the contiguous actual stream bytes are retained; missing physical bytes are omitted."
        });
        length = actual;
      }
    }
    requireDoc(length <= chain.length * storage.header.sectorSize, "invalid-cfb", "Stream exceeds its allocated chain");
    const result = new Uint8Array(length);
    let offset = 0;
    for (const sector of chain) {
      if (offset === length) break;
      const count = Math.min(storage.header.sectorSize, length - offset);
      result.set(storage.input.slice((sector + 1) * storage.header.sectorSize, count), offset);
      offset += count;
    }
    return result;
  }
  function findFlatDetachedStreams(view, slots, visited) {
    const detached = [];
    for (let id = 1; id < slots; id++) {
      const offset = id * 128, type = view.u8(offset + 66);
      if (type === 0 && view.u16(offset + 64) === 0) {
        let unused = true;
        for (let index = 0; index < 64; index += 2) if (view.u16(offset + index)) {
          unused = false;
          break;
        }
        if (unused) continue;
      }
      if (type !== 2 || view.u32(offset + 76) !== 4294967295) return [];
      if (!visited[id]) detached.push(id);
    }
    return detached;
  }
  function directoryNameKey(name) {
    let key = "";
    for (let index = 0; index < name.length; index++) {
      const unit = name[index];
      const upper = unit.toUpperCase();
      key += upper.length === 1 ? upper : unit;
    }
    return key;
  }
  function readDirectory(bytes, version, inputSize, mode = "all", diagnostics = []) {
    const view = new ByteView(bytes, "invalid-cfb");
    const partial = mode === "requested" && version === 3 && bytes.length % 128 >= 124;
    const slots = Math.floor(bytes.length / 128) + (partial ? 1 : 0);
    const visited = new Uint8Array(slots);
    const names = /* @__PURE__ */ new Set();
    const pending = [{
      id: 0,
      parent: -1
    }];
    const members = [];
    let deviations = partial ? 1 : 0;
    let rootLinkDamaged = false, detachedAttempted = false;
    function scheduleDetached() {
      if (mode !== "requested" || !rootLinkDamaged || detachedAttempted) return false;
      detachedAttempted = true;
      const detached = findFlatDetachedStreams(view, slots, visited);
      for (const id of detached) pending.push({
        id,
        parent: 0
      });
      if (detached.length) diagnostics.push({
        code: "cfb-flat-directory-recovered",
        message: `${detached.length} detached stream records are recovered after a broken root-level link. Every used non-root slot is a stream without children, so root is the only possible parent.`
      });
      return detached.length > 0;
    }
    while (pending.length || scheduleDetached()) {
      const { id, parent } = pending.pop();
      if (mode === "requested" && (id >= slots || visited[id])) {
        if (parent === 0) rootLinkDamaged = true;
        deviations++;
        continue;
      }
      requireDoc(id < slots && !visited[id], "invalid-cfb", "Invalid or cyclic directory identity");
      visited[id] = 1;
      const offset = id * 128;
      for (const field of [68, 72]) {
        const sibling = view.u32(offset + field);
        if (mode === "requested" && id === 0 && sibling !== 4294967295) {
          deviations++;
          continue;
        }
        requireDoc(id !== 0 || sibling === 4294967295, "invalid-cfb", "Root directory cannot have siblings");
        if (sibling !== 4294967295) pending.push({
          id: sibling,
          parent
        });
      }
      let type = view.u8(offset + 66);
      if (mode === "requested" && id === 0 && type !== 5) {
        type = 5;
        diagnostics.push({
          code: "cfb-root-type-recovered",
          message: "Directory slot zero identifies the root despite its damaged type field. Its actual fields and all stream ownership checks remain independently validated."
        });
      }
      if (mode === "requested" && id !== 0 && type !== 1 && type !== 2) {
        deviations++;
        continue;
      }
      requireDoc(id === 0 ? type === 5 : type === 1 || type === 2, "invalid-cfb", "Invalid directory member type");
      let nameBytes = view.u16(offset + 64);
      if (mode === "requested" && (nameBytes < 2 || nameBytes > 64 || nameBytes % 2)) {
        nameBytes = 0;
        for (let index = 0; index < 64; index += 2) if (view.u16(offset + index) === 0) {
          nameBytes = index + 2;
          break;
        }
        deviations++;
      }
      if (mode === "requested" && id !== 0 && nameBytes < 2) {
        deviations++;
        continue;
      }
      requireDoc(nameBytes >= 2 && nameBytes <= 64 && nameBytes % 2 === 0, "invalid-cfb", "Invalid directory name length or terminator");
      const terminated = view.u16(offset + nameBytes - 2) === 0;
      requireDoc(mode === "requested" || id === 0 || terminated, "invalid-cfb", "Invalid directory name length or terminator");
      let name = "";
      for (let index = 0; index < nameBytes - (terminated || id !== 0 ? 2 : 0); index += 2) name += String.fromCharCode(view.u16(offset + index));
      if (mode === "requested" && id !== 0 && (!name.length || /\0/u.test(name))) {
        deviations++;
        continue;
      }
      requireDoc(id === 0 || name.length > 0 && !/\0/u.test(name) && (mode === "requested" || !/[/\\:!]/u.test(name)), "invalid-cfb", "Invalid directory name");
      if (id !== 0 && (!terminated || /[/\\:!]/u.test(name))) deviations++;
      const rootLabelIgnored = id === 0 && (!terminated || directoryNameKey(name) !== "ROOT ENTRY");
      const identity = `${parent}:${directoryNameKey(name)}`;
      requireDoc(!names.has(identity), "invalid-cfb", "Duplicate directory member name");
      names.add(identity);
      const size = type === 1 ? 0 : view.u32(offset + 120) + (version === 4 ? view.u32(offset + 124) * 2 ** 32 : 0);
      if (mode === "all") requireDoc(Number.isSafeInteger(size) && size <= inputSize, "invalid-cfb", "Directory stream size exceeds physical input");
      members.push({
        id,
        parent,
        name,
        type,
        size,
        start: view.u32(offset + 116),
        ...rootLabelIgnored ? { rootLabelIgnored: true } : {}
      });
      const child = view.u32(offset + 76);
      requireDoc(mode === "requested" || type !== 2 || child === 4294967295, "invalid-cfb", "A directory stream cannot contain children");
      if (type === 2 && child !== 4294967295) deviations++;
      if (type !== 2 && child !== 4294967295) pending.push({
        id: child,
        parent: id
      });
    }
    if (deviations) diagnostics.push({
      code: "cfb-directory-recovered",
      message: `${deviations} invalid directory links, members or naming constraints are omitted or bounded while retaining root-reachable storage identities.`
    });
    return members;
  }
  function hasCompoundSignature(bytes) {
    return signature.every((value, index) => bytes[index] === value);
  }
  function readHeader(input, limits, diagnostics, recover = false) {
    requireDoc(input.bytes.length <= limits.maxInputBytes, "limit-exceeded", "Input byte limit exceeded");
    requireDoc(hasCompoundSignature(input.bytes), "unsupported-container", "Expected a CFB container; ZIP, RTF, and other inputs require their own readers");
    input.check(0, 512);
    const version = input.u16(26);
    requireDoc(version === 3 || version === 4, "invalid-cfb", "Unsupported CFB major version");
    const sectorSize = version === 3 ? 512 : 4096;
    requireDoc(input.u16(30) === (version === 3 ? 9 : 12), "invalid-cfb", "Invalid CFB byte order or sector geometry");
    requireDoc(input.bytes.length >= 3 * sectorSize, "invalid-cfb", "Container is truncated or not sector aligned");
    const fields2 = [
      ["byte order", input.u16(28) !== 65534],
      ["mini-sector shift", input.u16(32) !== 6],
      ["mini-stream cutoff", input.u32(56) !== 4096],
      ["header CLSID", input.slice(8, 16).some((value) => value !== 0)],
      ["reserved bytes", input.slice(34, 6).some((value) => value !== 0)],
      ["header padding", input.slice(512, sectorSize - 512).some((value) => value !== 0)]
    ].filter(([, changed]) => changed).map(([name]) => name);
    if (fields2.length) diagnostics.push({
      code: "cfb-header-constants",
      message: `CFB fixed header fields differ (${fields2.join(", ")}). The verified sector layout uses little-endian values, 64-byte mini sectors and a 4096-byte cutoff.`
    });
    if (input.bytes.length % sectorSize !== 0) diagnostics.push({
      code: "cfb-partial-last-sector",
      message: "The final physical CFB sector is partial. Every copied stream range remains bounded by actual input bytes."
    });
    const sectorCount = Math.ceil(input.bytes.length / sectorSize) - 1;
    const header = {
      version,
      sectorSize,
      sectorCount,
      fatCount: input.u32(44),
      directoryStart: input.u32(48),
      directoryCount: input.u32(40),
      miniFatStart: input.u32(60),
      miniFatCount: input.u32(64),
      difatStart: input.u32(68),
      difatCount: input.u32(72)
    };
    const countsValid = header.fatCount > 0 && header.fatCount <= sectorCount && header.miniFatCount <= sectorCount && header.difatCount <= sectorCount && (version === 3 ? header.directoryCount === 0 : header.directoryCount > 0 && header.directoryCount <= sectorCount);
    requireDoc(countsValid || recover && header.fatCount > 0, "invalid-cfb", "Invalid allocation counts");
    if (!countsValid) {
      diagnostics.push({
        code: "cfb-allocation-count-recovered",
        message: "Inconsistent allocation counts are bounded by actual sectors and declared position prefixes; v3 directory count is unused."
      });
      header.fatCount = Math.min(header.fatCount, sectorCount);
      header.miniFatCount = Math.min(header.miniFatCount, sectorCount);
      header.difatCount = Math.min(header.difatCount, sectorCount);
      header.directoryCount = version === 3 ? 0 : Math.min(header.directoryCount, sectorCount);
    }
    const inactive = [];
    if (header.miniFatCount === 0 && header.miniFatStart !== 4294967294) {
      header.miniFatStart = chainEnd;
      inactive.push("MiniFAT");
    }
    if (header.difatCount === 0 && header.difatStart !== 4294967294) {
      header.difatStart = chainEnd;
      inactive.push("DIFAT");
    }
    if (inactive.length) diagnostics.push({
      code: "cfb-unused-allocation-pointer",
      message: `Unused ${inactive.join(" and ")} starting pointers are treated as empty chains because their declared counts are zero.`
    });
    return header;
  }
  function readMiniStorage(storage, root) {
    const { header, fat, claimed } = storage;
    let rootChain = [], miniFatChain = [];
    try {
      requireDoc(Number.isSafeInteger(root.size) && (storage.recover || root.size <= storage.input.bytes.length), "invalid-cfb", "Directory stream size exceeds physical input");
      requireDoc(storage.recover || root.size % 64 === 0, "invalid-cfb", "Root mini stream is not mini-sector aligned");
      if (root.size % 64) storage.diagnostics.push({
        code: "cfb-stream-truncated",
        message: "The unaligned root mini stream supplies only its actual bytes; the final miniature sector may be partial."
      });
      rootChain = walkChain(fat, claimed, root.start, Math.ceil(root.size / header.sectorSize), header.sectorCount, storage.recover ? storage.diagnostics : void 0);
      const bytes = copyNormalStream(storage, rootChain, root.size);
      miniFatChain = walkChain(fat, claimed, header.miniFatStart, header.miniFatCount, header.sectorCount, storage.recover ? storage.diagnostics : void 0);
      const miniFatBytes = new ByteView(copyNormalStream(storage, miniFatChain, header.miniFatCount * header.sectorSize), "invalid-cfb");
      const actualCount = Math.ceil(bytes.length / 64);
      const miniCount = storage.recover ? Math.min(actualCount, Math.floor(miniFatBytes.bytes.length / 4)) : root.size / 64;
      requireDoc(storage.recover || miniCount * 4 <= miniFatBytes.bytes.length, "invalid-cfb", "Mini FAT does not cover root storage");
      if (miniCount < actualCount) storage.diagnostics.push({
        code: "cfb-stream-truncated",
        message: "Only miniature sectors covered by actual MiniFAT entries can supply source bytes."
      });
      const miniature = new Uint32Array(miniCount);
      for (let index = 0; index < miniCount; index++) miniature[index] = miniFatBytes.u32(index * 4);
      return {
        bytes,
        fat: miniature,
        claimed: new Uint8Array(miniCount)
      };
    } catch (error) {
      for (const sector of [...rootChain, ...miniFatChain]) claimed[sector] = 0;
      throw error;
    }
  }
  function createStreamReader(storage, members) {
    const { header } = storage;
    const chains = /* @__PURE__ */ new Map();
    const failures = /* @__PURE__ */ new Map();
    let mini, miniFailed = false, miniFailure;
    function prepareMini() {
      if (miniFailed) throw miniFailure;
      if (mini) return;
      try {
        mini = readMiniStorage(storage, members[0]);
      } catch (error) {
        miniFailed = true;
        miniFailure = error;
        throw error;
      }
    }
    function read(member, copy = true) {
      if (failures.has(member.id)) throw failures.get(member.id);
      let acquired;
      let claimed;
      try {
        requireDoc(Number.isSafeInteger(member.size) && (storage.recover || member.size <= storage.input.bytes.length), "invalid-cfb", "Directory stream size exceeds physical input");
        if (member.size === 0) {
          requireDoc(member.start === chainEnd, "invalid-cfb", "Empty stream has an allocation chain");
          chains.set(member.id, []);
          return /* @__PURE__ */ new Uint8Array();
        }
        const small = member.size < 4096;
        if (small) prepareMini();
        claimed = small ? mini.claimed : storage.claimed;
        let chain = chains.get(member.id);
        if (!chain) {
          chain = walkChain(small ? mini.fat : storage.fat, claimed, member.start, Math.ceil(member.size / (small ? 64 : header.sectorSize)), claimed.length, storage.recover ? storage.diagnostics : void 0);
          acquired = chain;
        }
        requireDoc(chain.length > 0, "invalid-cfb", "Allocation chain is cyclic, shared, or out of bounds");
        if (!copy) {
          chains.set(member.id, chain);
          return /* @__PURE__ */ new Uint8Array();
        }
        let output;
        if (!small) output = copyNormalStream(storage, chain, member.size);
        else {
          let available = 0;
          for (const sector of chain) {
            const count = Math.min(64, Math.max(0, mini.bytes.length - sector * 64));
            available += count;
            if (count < 64) break;
          }
          const length = Math.min(member.size, available);
          if (length < member.size) storage.diagnostics.push({
            code: "cfb-stream-truncated",
            message: "Only actual contiguous miniature stream bytes are retained."
          });
          output = new Uint8Array(length);
          let offset = 0;
          for (const sector of chain) {
            if (offset === output.length) break;
            const count = Math.min(64, output.length - offset);
            output.set(mini.bytes.subarray(sector * 64, sector * 64 + count), offset);
            offset += count;
          }
        }
        chains.set(member.id, chain);
        return output;
      } catch (error) {
        if (acquired && claimed) for (const sector of acquired) claimed[sector] = 0;
        failures.set(member.id, error);
        throw error;
      }
    }
    return {
      prepareMini,
      read,
      /** @param member - Stream identity whose allocation must pass eager source preflight. */
      validate(member) {
        read(member, false);
      },
      /** @returns Aggregated omitted-stream loss; budget and unexpected failures remain fatal. */
      audit() {
        try {
          prepareMini();
        } catch (error) {
          if (!(error instanceof DocReadError) || error.code !== "invalid-cfb") throw error;
        }
        for (const member of members) if (member.type === 2 && !chains.has(member.id) && !failures.has(member.id)) try {
          read(member);
        } catch (error) {
          if (!(error instanceof DocReadError) || error.code !== "invalid-cfb") throw error;
        }
        const count = failures.size;
        return count || miniFailed ? [{
          code: "cfb-unreadable-streams-omitted",
          message: `${count} unreadable source streams${miniFailed ? " and unavailable miniature storage" : ""} are omitted after required Word streams were validated.`
        }] : [];
      }
    };
  }
  function openCompoundFile(bytes, limits, mode = "all") {
    const input = new ByteView(bytes, "invalid-cfb");
    const diagnostics = [];
    const recover = mode === "requested";
    const header = readHeader(input, limits, diagnostics, recover);
    const storage = readAllocation(input, header, recover);
    const directoryChain = walkChain(storage.fat, storage.claimed, header.directoryStart, header.version === 4 ? header.directoryCount : void 0, Math.floor(limits.maxDirectoryEntries * 128 / header.sectorSize), recover ? storage.diagnostics : void 0);
    requireDoc(directoryChain.length > 0, "invalid-cfb", "Directory stream is empty");
    const members = readDirectory(copyNormalStream(storage, directoryChain, directoryChain.length * header.sectorSize), header.version, bytes.length, mode, storage.diagnostics);
    const root = members[0], streams = members.filter((member) => member.type === 2);
    const reader = createStreamReader(storage, members);
    if (mode === "all") {
      reader.prepareMini();
      for (const stream of streams) reader.validate(stream);
    }
    const rootStreams = new Map(streams.filter((stream) => stream.parent === 0).map((stream) => [directoryNameKey(stream.name), stream]));
    return {
      version: header.version,
      /** @param name - Case-insensitive root name. @returns Size of its directory entry, if present. */
      rootStreamSize(name) {
        return rootStreams.get(directoryNameKey(name))?.size;
      },
      /** @param name - Case-insensitive root name. @returns Independent complete stream bytes, or absence. */
      readRootStream(name) {
        const stream = rootStreams.get(directoryNameKey(name));
        return stream ? reader.read(stream) : void 0;
      },
      /** @returns Explicit losses discovered after required stream ownership has been committed. */
      auditUnrequestedStreams() {
        return reader.audit();
      },
      /** @returns Current source deviations, including requested stream acquisition. */
      get diagnostics() {
        return [
          ...diagnostics,
          ...storage.diagnostics,
          ...root.rootLabelIgnored ? [{
            code: "root-label-ignored",
            message: "A nonstandard root label is ignored; the bounded root slot, type and directory topology identify its storage."
          }] : root.name === "Root Entry" ? [] : [{
            code: "root-name-case-variant",
            message: "The root storage label differs from Root Entry only in case; its slot and type identify the root."
          }]
        ];
      }
    };
  }
  var chainEnd, unusedSector, signature;
  var init_reader_CEfHe7xH = __esm({
    "node_modules/@quirekit/lit-doc/dist/reader-CEfHe7xH.mjs"() {
      init_limits_CKhYcXrZ();
      init_bytes_CjQpAsCZ();
      chainEnd = 4294967294;
      unusedSector = 4294967295;
      signature = [
        208,
        207,
        17,
        224,
        161,
        177,
        26,
        225
      ];
    }
  });

  // node_modules/xmlchars/xml/1.0/ed5.js
  var require_ed5 = __commonJS({
    "node_modules/xmlchars/xml/1.0/ed5.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.CHAR = "	\n\r -\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}";
      exports.S = " 	\r\n";
      exports.NAME_START_CHAR = ":A-Z_a-z\xC0-\xD6\xD8-\xF6\xF8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u{10000}-\u{EFFFF}";
      exports.NAME_CHAR = "-" + exports.NAME_START_CHAR + ".0-9\xB7\u0300-\u036F\u203F-\u2040";
      exports.CHAR_RE = new RegExp("^[" + exports.CHAR + "]$", "u");
      exports.S_RE = new RegExp("^[" + exports.S + "]+$", "u");
      exports.NAME_START_CHAR_RE = new RegExp("^[" + exports.NAME_START_CHAR + "]$", "u");
      exports.NAME_CHAR_RE = new RegExp("^[" + exports.NAME_CHAR + "]$", "u");
      exports.NAME_RE = new RegExp("^[" + exports.NAME_START_CHAR + "][" + exports.NAME_CHAR + "]*$", "u");
      exports.NMTOKEN_RE = new RegExp("^[" + exports.NAME_CHAR + "]+$", "u");
      var TAB = 9;
      var NL = 10;
      var CR = 13;
      var SPACE = 32;
      exports.S_LIST = [SPACE, NL, CR, TAB];
      function isChar(c) {
        return c >= SPACE && c <= 55295 || c === NL || c === CR || c === TAB || c >= 57344 && c <= 65533 || c >= 65536 && c <= 1114111;
      }
      exports.isChar = isChar;
      function isS(c) {
        return c === SPACE || c === NL || c === CR || c === TAB;
      }
      exports.isS = isS;
      function isNameStartChar(c) {
        return c >= 65 && c <= 90 || c >= 97 && c <= 122 || c === 58 || c === 95 || c === 8204 || c === 8205 || c >= 192 && c <= 214 || c >= 216 && c <= 246 || c >= 248 && c <= 767 || c >= 880 && c <= 893 || c >= 895 && c <= 8191 || c >= 8304 && c <= 8591 || c >= 11264 && c <= 12271 || c >= 12289 && c <= 55295 || c >= 63744 && c <= 64975 || c >= 65008 && c <= 65533 || c >= 65536 && c <= 983039;
      }
      exports.isNameStartChar = isNameStartChar;
      function isNameChar(c) {
        return isNameStartChar(c) || c >= 48 && c <= 57 || c === 45 || c === 46 || c === 183 || c >= 768 && c <= 879 || c >= 8255 && c <= 8256;
      }
      exports.isNameChar = isNameChar;
    }
  });

  // node_modules/xmlchars/xml/1.1/ed2.js
  var require_ed2 = __commonJS({
    "node_modules/xmlchars/xml/1.1/ed2.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.CHAR = "\x01-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}";
      exports.RESTRICTED_CHAR = "\x01-\b\v\f\x0e-\x1f\x7F-\x84\x86-\x9F";
      exports.S = " 	\r\n";
      exports.NAME_START_CHAR = ":A-Z_a-z\xC0-\xD6\xD8-\xF6\xF8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u{10000}-\u{EFFFF}";
      exports.NAME_CHAR = "-" + exports.NAME_START_CHAR + ".0-9\xB7\u0300-\u036F\u203F-\u2040";
      exports.CHAR_RE = new RegExp("^[" + exports.CHAR + "]$", "u");
      exports.RESTRICTED_CHAR_RE = new RegExp("^[" + exports.RESTRICTED_CHAR + "]$", "u");
      exports.S_RE = new RegExp("^[" + exports.S + "]+$", "u");
      exports.NAME_START_CHAR_RE = new RegExp("^[" + exports.NAME_START_CHAR + "]$", "u");
      exports.NAME_CHAR_RE = new RegExp("^[" + exports.NAME_CHAR + "]$", "u");
      exports.NAME_RE = new RegExp("^[" + exports.NAME_START_CHAR + "][" + exports.NAME_CHAR + "]*$", "u");
      exports.NMTOKEN_RE = new RegExp("^[" + exports.NAME_CHAR + "]+$", "u");
      var TAB = 9;
      var NL = 10;
      var CR = 13;
      var SPACE = 32;
      exports.S_LIST = [SPACE, NL, CR, TAB];
      function isChar(c) {
        return c >= 1 && c <= 55295 || c >= 57344 && c <= 65533 || c >= 65536 && c <= 1114111;
      }
      exports.isChar = isChar;
      function isRestrictedChar(c) {
        return c >= 1 && c <= 8 || c === 11 || c === 12 || c >= 14 && c <= 31 || c >= 127 && c <= 132 || c >= 134 && c <= 159;
      }
      exports.isRestrictedChar = isRestrictedChar;
      function isCharAndNotRestricted(c) {
        return c === 9 || c === 10 || c === 13 || c > 31 && c < 127 || c === 133 || c > 159 && c <= 55295 || c >= 57344 && c <= 65533 || c >= 65536 && c <= 1114111;
      }
      exports.isCharAndNotRestricted = isCharAndNotRestricted;
      function isS(c) {
        return c === SPACE || c === NL || c === CR || c === TAB;
      }
      exports.isS = isS;
      function isNameStartChar(c) {
        return c >= 65 && c <= 90 || c >= 97 && c <= 122 || c === 58 || c === 95 || c === 8204 || c === 8205 || c >= 192 && c <= 214 || c >= 216 && c <= 246 || c >= 248 && c <= 767 || c >= 880 && c <= 893 || c >= 895 && c <= 8191 || c >= 8304 && c <= 8591 || c >= 11264 && c <= 12271 || c >= 12289 && c <= 55295 || c >= 63744 && c <= 64975 || c >= 65008 && c <= 65533 || c >= 65536 && c <= 983039;
      }
      exports.isNameStartChar = isNameStartChar;
      function isNameChar(c) {
        return isNameStartChar(c) || c >= 48 && c <= 57 || c === 45 || c === 46 || c === 183 || c >= 768 && c <= 879 || c >= 8255 && c <= 8256;
      }
      exports.isNameChar = isNameChar;
    }
  });

  // node_modules/xmlchars/xmlns/1.0/ed3.js
  var require_ed3 = __commonJS({
    "node_modules/xmlchars/xmlns/1.0/ed3.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.NC_NAME_START_CHAR = "A-Z_a-z\xC0-\xD6\xD8-\xF6\xF8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u{10000}-\u{EFFFF}";
      exports.NC_NAME_CHAR = "-" + exports.NC_NAME_START_CHAR + ".0-9\xB7\u0300-\u036F\u203F-\u2040";
      exports.NC_NAME_START_CHAR_RE = new RegExp("^[" + exports.NC_NAME_START_CHAR + "]$", "u");
      exports.NC_NAME_CHAR_RE = new RegExp("^[" + exports.NC_NAME_CHAR + "]$", "u");
      exports.NC_NAME_RE = new RegExp("^[" + exports.NC_NAME_START_CHAR + "][" + exports.NC_NAME_CHAR + "]*$", "u");
      function isNCNameStartChar(c) {
        return c >= 65 && c <= 90 || c === 95 || c >= 97 && c <= 122 || c >= 192 && c <= 214 || c >= 216 && c <= 246 || c >= 248 && c <= 767 || c >= 880 && c <= 893 || c >= 895 && c <= 8191 || c >= 8204 && c <= 8205 || c >= 8304 && c <= 8591 || c >= 11264 && c <= 12271 || c >= 12289 && c <= 55295 || c >= 63744 && c <= 64975 || c >= 65008 && c <= 65533 || c >= 65536 && c <= 983039;
      }
      exports.isNCNameStartChar = isNCNameStartChar;
      function isNCNameChar(c) {
        return isNCNameStartChar(c) || (c === 45 || c === 46 || c >= 48 && c <= 57 || c === 183 || c >= 768 && c <= 879 || c >= 8255 && c <= 8256);
      }
      exports.isNCNameChar = isNCNameChar;
    }
  });

  // node_modules/saxes/saxes.js
  var require_saxes = __commonJS({
    "node_modules/saxes/saxes.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var ed5 = require_ed5();
      var ed2 = require_ed2();
      var NSed3 = require_ed3();
      var isS = ed5.isS;
      var isChar10 = ed5.isChar;
      var isNameStartChar = ed5.isNameStartChar;
      var isNameChar = ed5.isNameChar;
      var S_LIST = ed5.S_LIST;
      var NAME_RE = ed5.NAME_RE;
      var isChar11 = ed2.isChar;
      var isNCNameStartChar = NSed3.isNCNameStartChar;
      var isNCNameChar = NSed3.isNCNameChar;
      var NC_NAME_RE = NSed3.NC_NAME_RE;
      var XML_NAMESPACE = "http://www.w3.org/XML/1998/namespace";
      var XMLNS_NAMESPACE = "http://www.w3.org/2000/xmlns/";
      var rootNS = {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        __proto__: null,
        xml: XML_NAMESPACE,
        xmlns: XMLNS_NAMESPACE
      };
      var XML_ENTITIES = {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        __proto__: null,
        amp: "&",
        gt: ">",
        lt: "<",
        quot: '"',
        apos: "'"
      };
      var EOC = -1;
      var NL_LIKE = -2;
      var S_BEGIN = 0;
      var S_BEGIN_WHITESPACE = 1;
      var S_DOCTYPE = 2;
      var S_DOCTYPE_QUOTE = 3;
      var S_DTD = 4;
      var S_DTD_QUOTED = 5;
      var S_DTD_OPEN_WAKA = 6;
      var S_DTD_OPEN_WAKA_BANG = 7;
      var S_DTD_COMMENT = 8;
      var S_DTD_COMMENT_ENDING = 9;
      var S_DTD_COMMENT_ENDED = 10;
      var S_DTD_PI = 11;
      var S_DTD_PI_ENDING = 12;
      var S_TEXT = 13;
      var S_ENTITY = 14;
      var S_OPEN_WAKA = 15;
      var S_OPEN_WAKA_BANG = 16;
      var S_COMMENT = 17;
      var S_COMMENT_ENDING = 18;
      var S_COMMENT_ENDED = 19;
      var S_CDATA = 20;
      var S_CDATA_ENDING = 21;
      var S_CDATA_ENDING_2 = 22;
      var S_PI_FIRST_CHAR = 23;
      var S_PI_REST = 24;
      var S_PI_BODY = 25;
      var S_PI_ENDING = 26;
      var S_XML_DECL_NAME_START = 27;
      var S_XML_DECL_NAME = 28;
      var S_XML_DECL_EQ = 29;
      var S_XML_DECL_VALUE_START = 30;
      var S_XML_DECL_VALUE = 31;
      var S_XML_DECL_SEPARATOR = 32;
      var S_XML_DECL_ENDING = 33;
      var S_OPEN_TAG = 34;
      var S_OPEN_TAG_SLASH = 35;
      var S_ATTRIB = 36;
      var S_ATTRIB_NAME = 37;
      var S_ATTRIB_NAME_SAW_WHITE = 38;
      var S_ATTRIB_VALUE = 39;
      var S_ATTRIB_VALUE_QUOTED = 40;
      var S_ATTRIB_VALUE_CLOSED = 41;
      var S_ATTRIB_VALUE_UNQUOTED = 42;
      var S_CLOSE_TAG = 43;
      var S_CLOSE_TAG_SAW_WHITE = 44;
      var TAB = 9;
      var NL = 10;
      var CR = 13;
      var SPACE = 32;
      var BANG = 33;
      var DQUOTE = 34;
      var AMP = 38;
      var SQUOTE = 39;
      var MINUS = 45;
      var FORWARD_SLASH = 47;
      var SEMICOLON = 59;
      var LESS = 60;
      var EQUAL = 61;
      var GREATER = 62;
      var QUESTION = 63;
      var OPEN_BRACKET = 91;
      var CLOSE_BRACKET = 93;
      var NEL = 133;
      var LS = 8232;
      var isQuote = (c) => c === DQUOTE || c === SQUOTE;
      var QUOTES = [DQUOTE, SQUOTE];
      var DOCTYPE_TERMINATOR = [...QUOTES, OPEN_BRACKET, GREATER];
      var DTD_TERMINATOR = [...QUOTES, LESS, CLOSE_BRACKET];
      var XML_DECL_NAME_TERMINATOR = [EQUAL, QUESTION, ...S_LIST];
      var ATTRIB_VALUE_UNQUOTED_TERMINATOR = [...S_LIST, GREATER, AMP, LESS];
      function nsPairCheck(parser, prefix, uri) {
        switch (prefix) {
          case "xml":
            if (uri !== XML_NAMESPACE) {
              parser.fail(`xml prefix must be bound to ${XML_NAMESPACE}.`);
            }
            break;
          case "xmlns":
            if (uri !== XMLNS_NAMESPACE) {
              parser.fail(`xmlns prefix must be bound to ${XMLNS_NAMESPACE}.`);
            }
            break;
          default:
        }
        switch (uri) {
          case XMLNS_NAMESPACE:
            parser.fail(prefix === "" ? `the default namespace may not be set to ${uri}.` : `may not assign a prefix (even "xmlns") to the URI ${XMLNS_NAMESPACE}.`);
            break;
          case XML_NAMESPACE:
            switch (prefix) {
              case "xml":
                break;
              case "":
                parser.fail(`the default namespace may not be set to ${uri}.`);
                break;
              default:
                parser.fail("may not assign the xml namespace to another prefix.");
            }
            break;
          default:
        }
      }
      function nsMappingCheck(parser, mapping) {
        for (const local of Object.keys(mapping)) {
          nsPairCheck(parser, local, mapping[local]);
        }
      }
      var isNCName = (name) => NC_NAME_RE.test(name);
      var isName = (name) => NAME_RE.test(name);
      var FORBIDDEN_START = 0;
      var FORBIDDEN_BRACKET = 1;
      var FORBIDDEN_BRACKET_BRACKET = 2;
      exports.EVENTS = [
        "xmldecl",
        "text",
        "processinginstruction",
        "doctype",
        "comment",
        "opentagstart",
        "attribute",
        "opentag",
        "closetag",
        "cdata",
        "error",
        "end",
        "ready"
      ];
      var EVENT_NAME_TO_HANDLER_NAME = {
        xmldecl: "xmldeclHandler",
        text: "textHandler",
        processinginstruction: "piHandler",
        doctype: "doctypeHandler",
        comment: "commentHandler",
        opentagstart: "openTagStartHandler",
        attribute: "attributeHandler",
        opentag: "openTagHandler",
        closetag: "closeTagHandler",
        cdata: "cdataHandler",
        error: "errorHandler",
        end: "endHandler",
        ready: "readyHandler"
      };
      var SaxesParser3 = class {
        /**
         * @param opt The parser options.
         */
        constructor(opt) {
          this.opt = opt !== null && opt !== void 0 ? opt : {};
          this.fragmentOpt = !!this.opt.fragment;
          const xmlnsOpt = this.xmlnsOpt = !!this.opt.xmlns;
          this.trackPosition = this.opt.position !== false;
          this.fileName = this.opt.fileName;
          if (xmlnsOpt) {
            this.nameStartCheck = isNCNameStartChar;
            this.nameCheck = isNCNameChar;
            this.isName = isNCName;
            this.processAttribs = this.processAttribsNS;
            this.pushAttrib = this.pushAttribNS;
            this.ns = Object.assign({ __proto__: null }, rootNS);
            const additional = this.opt.additionalNamespaces;
            if (additional != null) {
              nsMappingCheck(this, additional);
              Object.assign(this.ns, additional);
            }
          } else {
            this.nameStartCheck = isNameStartChar;
            this.nameCheck = isNameChar;
            this.isName = isName;
            this.processAttribs = this.processAttribsPlain;
            this.pushAttrib = this.pushAttribPlain;
          }
          this.stateTable = [
            /* eslint-disable @typescript-eslint/unbound-method */
            this.sBegin,
            this.sBeginWhitespace,
            this.sDoctype,
            this.sDoctypeQuote,
            this.sDTD,
            this.sDTDQuoted,
            this.sDTDOpenWaka,
            this.sDTDOpenWakaBang,
            this.sDTDComment,
            this.sDTDCommentEnding,
            this.sDTDCommentEnded,
            this.sDTDPI,
            this.sDTDPIEnding,
            this.sText,
            this.sEntity,
            this.sOpenWaka,
            this.sOpenWakaBang,
            this.sComment,
            this.sCommentEnding,
            this.sCommentEnded,
            this.sCData,
            this.sCDataEnding,
            this.sCDataEnding2,
            this.sPIFirstChar,
            this.sPIRest,
            this.sPIBody,
            this.sPIEnding,
            this.sXMLDeclNameStart,
            this.sXMLDeclName,
            this.sXMLDeclEq,
            this.sXMLDeclValueStart,
            this.sXMLDeclValue,
            this.sXMLDeclSeparator,
            this.sXMLDeclEnding,
            this.sOpenTag,
            this.sOpenTagSlash,
            this.sAttrib,
            this.sAttribName,
            this.sAttribNameSawWhite,
            this.sAttribValue,
            this.sAttribValueQuoted,
            this.sAttribValueClosed,
            this.sAttribValueUnquoted,
            this.sCloseTag,
            this.sCloseTagSawWhite
          ];
          this._init();
        }
        /**
         * Indicates whether or not the parser is closed. If ``true``, wait for
         * the ``ready`` event to write again.
         */
        get closed() {
          return this._closed;
        }
        _init() {
          var _a2;
          this.openWakaBang = "";
          this.text = "";
          this.name = "";
          this.piTarget = "";
          this.entity = "";
          this.q = null;
          this.tags = [];
          this.tag = null;
          this.topNS = null;
          this.chunk = "";
          this.chunkPosition = 0;
          this.i = 0;
          this.prevI = 0;
          this.carriedFromPrevious = void 0;
          this.forbiddenState = FORBIDDEN_START;
          this.attribList = [];
          const { fragmentOpt } = this;
          this.state = fragmentOpt ? S_TEXT : S_BEGIN;
          this.reportedTextBeforeRoot = this.reportedTextAfterRoot = this.closedRoot = this.sawRoot = fragmentOpt;
          this.xmlDeclPossible = !fragmentOpt;
          this.xmlDeclExpects = ["version"];
          this.entityReturnState = void 0;
          let { defaultXMLVersion } = this.opt;
          if (defaultXMLVersion === void 0) {
            if (this.opt.forceXMLVersion === true) {
              throw new Error("forceXMLVersion set but defaultXMLVersion is not set");
            }
            defaultXMLVersion = "1.0";
          }
          this.setXMLVersion(defaultXMLVersion);
          this.positionAtNewLine = 0;
          this.doctype = false;
          this._closed = false;
          this.xmlDecl = {
            version: void 0,
            encoding: void 0,
            standalone: void 0
          };
          this.line = 1;
          this.column = 0;
          this.ENTITIES = Object.create(XML_ENTITIES);
          (_a2 = this.readyHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this);
        }
        /**
         * The stream position the parser is currently looking at. This field is
         * zero-based.
         *
         * This field is not based on counting Unicode characters but is to be
         * interpreted as a plain index into a JavaScript string.
         */
        get position() {
          return this.chunkPosition + this.i;
        }
        /**
         * The column number of the next character to be read by the parser.  *
         * This field is zero-based. (The first column in a line is 0.)
         *
         * This field reports the index at which the next character would be in the
         * line if the line were represented as a JavaScript string.  Note that this
         * *can* be different to a count based on the number of *Unicode characters*
         * due to how JavaScript handles astral plane characters.
         *
         * See [[column]] for a number that corresponds to a count of Unicode
         * characters.
         */
        get columnIndex() {
          return this.position - this.positionAtNewLine;
        }
        /**
         * Set an event listener on an event. The parser supports one handler per
         * event type. If you try to set an event handler over an existing handler,
         * the old handler is silently overwritten.
         *
         * @param name The event to listen to.
         *
         * @param handler The handler to set.
         */
        on(name, handler) {
          this[EVENT_NAME_TO_HANDLER_NAME[name]] = handler;
        }
        /**
         * Unset an event handler.
         *
         * @parma name The event to stop listening to.
         */
        off(name) {
          this[EVENT_NAME_TO_HANDLER_NAME[name]] = void 0;
        }
        /**
         * Make an error object. The error object will have a message that contains
         * the ``fileName`` option passed at the creation of the parser. If position
         * tracking was turned on, it will also have line and column number
         * information.
         *
         * @param message The message describing the error to report.
         *
         * @returns An error object with a properly formatted message.
         */
        makeError(message) {
          var _a2;
          let msg = (_a2 = this.fileName) !== null && _a2 !== void 0 ? _a2 : "";
          if (this.trackPosition) {
            if (msg.length > 0) {
              msg += ":";
            }
            msg += `${this.line}:${this.column}`;
          }
          if (msg.length > 0) {
            msg += ": ";
          }
          return new Error(msg + message);
        }
        /**
         * Report a parsing error. This method is made public so that client code may
         * check for issues that are outside the scope of this project and can report
         * errors.
         *
         * @param message The error to report.
         *
         * @returns this
         */
        fail(message) {
          const err2 = this.makeError(message);
          const handler = this.errorHandler;
          if (handler === void 0) {
            throw err2;
          } else {
            handler(err2);
          }
          return this;
        }
        /**
         * Write a XML data to the parser.
         *
         * @param chunk The XML data to write.
         *
         * @returns this
         */
        write(chunk) {
          if (this.closed) {
            return this.fail("cannot write after close; assign an onready handler.");
          }
          let end = false;
          if (chunk === null) {
            end = true;
            chunk = "";
          } else if (typeof chunk === "object") {
            chunk = chunk.toString();
          }
          if (this.carriedFromPrevious !== void 0) {
            chunk = `${this.carriedFromPrevious}${chunk}`;
            this.carriedFromPrevious = void 0;
          }
          let limit = chunk.length;
          const lastCode = chunk.charCodeAt(limit - 1);
          if (!end && // A trailing CR or surrogate must be carried over to the next
          // chunk.
          (lastCode === CR || lastCode >= 55296 && lastCode <= 56319)) {
            this.carriedFromPrevious = chunk[limit - 1];
            limit--;
            chunk = chunk.slice(0, limit);
          }
          const { stateTable } = this;
          this.chunk = chunk;
          this.i = 0;
          while (this.i < limit) {
            stateTable[this.state].call(this);
          }
          this.chunkPosition += limit;
          return end ? this.end() : this;
        }
        /**
         * Close the current stream. Perform final well-formedness checks and reset
         * the parser tstate.
         *
         * @returns this
         */
        close() {
          return this.write(null);
        }
        /**
         * Get a single code point out of the current chunk. This updates the current
         * position if we do position tracking.
         *
         * This is the algorithm to use for XML 1.0.
         *
         * @returns The character read.
         */
        getCode10() {
          const { chunk, i: i2 } = this;
          this.prevI = i2;
          this.i = i2 + 1;
          if (i2 >= chunk.length) {
            return EOC;
          }
          const code = chunk.charCodeAt(i2);
          this.column++;
          if (code < 55296) {
            if (code >= SPACE || code === TAB) {
              return code;
            }
            switch (code) {
              case NL:
                this.line++;
                this.column = 0;
                this.positionAtNewLine = this.position;
                return NL;
              case CR:
                if (chunk.charCodeAt(i2 + 1) === NL) {
                  this.i = i2 + 2;
                }
                this.line++;
                this.column = 0;
                this.positionAtNewLine = this.position;
                return NL_LIKE;
              default:
                this.fail("disallowed character.");
                return code;
            }
          }
          if (code > 56319) {
            if (!(code >= 57344 && code <= 65533)) {
              this.fail("disallowed character.");
            }
            return code;
          }
          const final = 65536 + (code - 55296) * 1024 + (chunk.charCodeAt(i2 + 1) - 56320);
          this.i = i2 + 2;
          if (final > 1114111) {
            this.fail("disallowed character.");
          }
          return final;
        }
        /**
         * Get a single code point out of the current chunk. This updates the current
         * position if we do position tracking.
         *
         * This is the algorithm to use for XML 1.1.
         *
         * @returns {number} The character read.
         */
        getCode11() {
          const { chunk, i: i2 } = this;
          this.prevI = i2;
          this.i = i2 + 1;
          if (i2 >= chunk.length) {
            return EOC;
          }
          const code = chunk.charCodeAt(i2);
          this.column++;
          if (code < 55296) {
            if (code > 31 && code < 127 || code > 159 && code !== LS || code === TAB) {
              return code;
            }
            switch (code) {
              case NL:
                this.line++;
                this.column = 0;
                this.positionAtNewLine = this.position;
                return NL;
              case CR: {
                const next = chunk.charCodeAt(i2 + 1);
                if (next === NL || next === NEL) {
                  this.i = i2 + 2;
                }
              }
              /* yes, fall through */
              case NEL:
              // 0x85
              case LS:
                this.line++;
                this.column = 0;
                this.positionAtNewLine = this.position;
                return NL_LIKE;
              default:
                this.fail("disallowed character.");
                return code;
            }
          }
          if (code > 56319) {
            if (!(code >= 57344 && code <= 65533)) {
              this.fail("disallowed character.");
            }
            return code;
          }
          const final = 65536 + (code - 55296) * 1024 + (chunk.charCodeAt(i2 + 1) - 56320);
          this.i = i2 + 2;
          if (final > 1114111) {
            this.fail("disallowed character.");
          }
          return final;
        }
        /**
         * Like ``getCode`` but with the return value normalized so that ``NL`` is
         * returned for ``NL_LIKE``.
         */
        getCodeNorm() {
          const c = this.getCode();
          return c === NL_LIKE ? NL : c;
        }
        unget() {
          this.i = this.prevI;
          this.column--;
        }
        /**
         * Capture characters into a buffer until encountering one of a set of
         * characters.
         *
         * @param chars An array of codepoints. Encountering a character in the array
         * ends the capture. (``chars`` may safely contain ``NL``.)
         *
         * @return The character code that made the capture end, or ``EOC`` if we hit
         * the end of the chunk. The return value cannot be NL_LIKE: NL is returned
         * instead.
         */
        captureTo(chars) {
          let { i: start } = this;
          const { chunk } = this;
          while (true) {
            const c = this.getCode();
            const isNLLike = c === NL_LIKE;
            const final = isNLLike ? NL : c;
            if (final === EOC || chars.includes(final)) {
              this.text += chunk.slice(start, this.prevI);
              return final;
            }
            if (isNLLike) {
              this.text += `${chunk.slice(start, this.prevI)}
`;
              start = this.i;
            }
          }
        }
        /**
         * Capture characters into a buffer until encountering a character.
         *
         * @param char The codepoint that ends the capture. **NOTE ``char`` MAY NOT
         * CONTAIN ``NL``.** Passing ``NL`` will result in buggy behavior.
         *
         * @return ``true`` if we ran into the character. Otherwise, we ran into the
         * end of the current chunk.
         */
        captureToChar(char) {
          let { i: start } = this;
          const { chunk } = this;
          while (true) {
            let c = this.getCode();
            switch (c) {
              case NL_LIKE:
                this.text += `${chunk.slice(start, this.prevI)}
`;
                start = this.i;
                c = NL;
                break;
              case EOC:
                this.text += chunk.slice(start);
                return false;
              default:
            }
            if (c === char) {
              this.text += chunk.slice(start, this.prevI);
              return true;
            }
          }
        }
        /**
         * Capture characters that satisfy ``isNameChar`` into the ``name`` field of
         * this parser.
         *
         * @return The character code that made the test fail, or ``EOC`` if we hit
         * the end of the chunk. The return value cannot be NL_LIKE: NL is returned
         * instead.
         */
        captureNameChars() {
          const { chunk, i: start } = this;
          while (true) {
            const c = this.getCode();
            if (c === EOC) {
              this.name += chunk.slice(start);
              return EOC;
            }
            if (!isNameChar(c)) {
              this.name += chunk.slice(start, this.prevI);
              return c === NL_LIKE ? NL : c;
            }
          }
        }
        /**
         * Skip white spaces.
         *
         * @return The character that ended the skip, or ``EOC`` if we hit
         * the end of the chunk. The return value cannot be NL_LIKE: NL is returned
         * instead.
         */
        skipSpaces() {
          while (true) {
            const c = this.getCodeNorm();
            if (c === EOC || !isS(c)) {
              return c;
            }
          }
        }
        setXMLVersion(version) {
          this.currentXMLVersion = version;
          if (version === "1.0") {
            this.isChar = isChar10;
            this.getCode = this.getCode10;
          } else {
            this.isChar = isChar11;
            this.getCode = this.getCode11;
          }
        }
        // STATE ENGINE METHODS
        // This needs to be a state separate from S_BEGIN_WHITESPACE because we want
        // to be sure never to come back to this state later.
        sBegin() {
          if (this.chunk.charCodeAt(0) === 65279) {
            this.i++;
            this.column++;
          }
          this.state = S_BEGIN_WHITESPACE;
        }
        sBeginWhitespace() {
          const iBefore = this.i;
          const c = this.skipSpaces();
          if (this.prevI !== iBefore) {
            this.xmlDeclPossible = false;
          }
          switch (c) {
            case LESS:
              this.state = S_OPEN_WAKA;
              if (this.text.length !== 0) {
                throw new Error("no-empty text at start");
              }
              break;
            case EOC:
              break;
            default:
              this.unget();
              this.state = S_TEXT;
              this.xmlDeclPossible = false;
          }
        }
        sDoctype() {
          var _a2;
          const c = this.captureTo(DOCTYPE_TERMINATOR);
          switch (c) {
            case GREATER: {
              (_a2 = this.doctypeHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, this.text);
              this.text = "";
              this.state = S_TEXT;
              this.doctype = true;
              break;
            }
            case EOC:
              break;
            default:
              this.text += String.fromCodePoint(c);
              if (c === OPEN_BRACKET) {
                this.state = S_DTD;
              } else if (isQuote(c)) {
                this.state = S_DOCTYPE_QUOTE;
                this.q = c;
              }
          }
        }
        sDoctypeQuote() {
          const q = this.q;
          if (this.captureToChar(q)) {
            this.text += String.fromCodePoint(q);
            this.q = null;
            this.state = S_DOCTYPE;
          }
        }
        sDTD() {
          const c = this.captureTo(DTD_TERMINATOR);
          if (c === EOC) {
            return;
          }
          this.text += String.fromCodePoint(c);
          if (c === CLOSE_BRACKET) {
            this.state = S_DOCTYPE;
          } else if (c === LESS) {
            this.state = S_DTD_OPEN_WAKA;
          } else if (isQuote(c)) {
            this.state = S_DTD_QUOTED;
            this.q = c;
          }
        }
        sDTDQuoted() {
          const q = this.q;
          if (this.captureToChar(q)) {
            this.text += String.fromCodePoint(q);
            this.state = S_DTD;
            this.q = null;
          }
        }
        sDTDOpenWaka() {
          const c = this.getCodeNorm();
          this.text += String.fromCodePoint(c);
          switch (c) {
            case BANG:
              this.state = S_DTD_OPEN_WAKA_BANG;
              this.openWakaBang = "";
              break;
            case QUESTION:
              this.state = S_DTD_PI;
              break;
            default:
              this.state = S_DTD;
          }
        }
        sDTDOpenWakaBang() {
          const char = String.fromCodePoint(this.getCodeNorm());
          const owb = this.openWakaBang += char;
          this.text += char;
          if (owb !== "-") {
            this.state = owb === "--" ? S_DTD_COMMENT : S_DTD;
            this.openWakaBang = "";
          }
        }
        sDTDComment() {
          if (this.captureToChar(MINUS)) {
            this.text += "-";
            this.state = S_DTD_COMMENT_ENDING;
          }
        }
        sDTDCommentEnding() {
          const c = this.getCodeNorm();
          this.text += String.fromCodePoint(c);
          this.state = c === MINUS ? S_DTD_COMMENT_ENDED : S_DTD_COMMENT;
        }
        sDTDCommentEnded() {
          const c = this.getCodeNorm();
          this.text += String.fromCodePoint(c);
          if (c === GREATER) {
            this.state = S_DTD;
          } else {
            this.fail("malformed comment.");
            this.state = S_DTD_COMMENT;
          }
        }
        sDTDPI() {
          if (this.captureToChar(QUESTION)) {
            this.text += "?";
            this.state = S_DTD_PI_ENDING;
          }
        }
        sDTDPIEnding() {
          const c = this.getCodeNorm();
          this.text += String.fromCodePoint(c);
          if (c === GREATER) {
            this.state = S_DTD;
          }
        }
        sText() {
          if (this.tags.length !== 0) {
            this.handleTextInRoot();
          } else {
            this.handleTextOutsideRoot();
          }
        }
        sEntity() {
          let { i: start } = this;
          const { chunk } = this;
          loop:
            while (true) {
              switch (this.getCode()) {
                case NL_LIKE:
                  this.entity += `${chunk.slice(start, this.prevI)}
`;
                  start = this.i;
                  break;
                case SEMICOLON: {
                  const { entityReturnState } = this;
                  const entity = this.entity + chunk.slice(start, this.prevI);
                  this.state = entityReturnState;
                  let parsed;
                  if (entity === "") {
                    this.fail("empty entity name.");
                    parsed = "&;";
                  } else {
                    parsed = this.parseEntity(entity);
                    this.entity = "";
                  }
                  if (entityReturnState !== S_TEXT || this.textHandler !== void 0) {
                    this.text += parsed;
                  }
                  break loop;
                }
                case EOC:
                  this.entity += chunk.slice(start);
                  break loop;
                default:
              }
            }
        }
        sOpenWaka() {
          const c = this.getCode();
          if (isNameStartChar(c)) {
            this.state = S_OPEN_TAG;
            this.unget();
            this.xmlDeclPossible = false;
          } else {
            switch (c) {
              case FORWARD_SLASH:
                this.state = S_CLOSE_TAG;
                this.xmlDeclPossible = false;
                break;
              case BANG:
                this.state = S_OPEN_WAKA_BANG;
                this.openWakaBang = "";
                this.xmlDeclPossible = false;
                break;
              case QUESTION:
                this.state = S_PI_FIRST_CHAR;
                break;
              default:
                this.fail("disallowed character in tag name");
                this.state = S_TEXT;
                this.xmlDeclPossible = false;
            }
          }
        }
        sOpenWakaBang() {
          this.openWakaBang += String.fromCodePoint(this.getCodeNorm());
          switch (this.openWakaBang) {
            case "[CDATA[":
              if (!this.sawRoot && !this.reportedTextBeforeRoot) {
                this.fail("text data outside of root node.");
                this.reportedTextBeforeRoot = true;
              }
              if (this.closedRoot && !this.reportedTextAfterRoot) {
                this.fail("text data outside of root node.");
                this.reportedTextAfterRoot = true;
              }
              this.state = S_CDATA;
              this.openWakaBang = "";
              break;
            case "--":
              this.state = S_COMMENT;
              this.openWakaBang = "";
              break;
            case "DOCTYPE":
              this.state = S_DOCTYPE;
              if (this.doctype || this.sawRoot) {
                this.fail("inappropriately located doctype declaration.");
              }
              this.openWakaBang = "";
              break;
            default:
              if (this.openWakaBang.length >= 7) {
                this.fail("incorrect syntax.");
              }
          }
        }
        sComment() {
          if (this.captureToChar(MINUS)) {
            this.state = S_COMMENT_ENDING;
          }
        }
        sCommentEnding() {
          var _a2;
          const c = this.getCodeNorm();
          if (c === MINUS) {
            this.state = S_COMMENT_ENDED;
            (_a2 = this.commentHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, this.text);
            this.text = "";
          } else {
            this.text += `-${String.fromCodePoint(c)}`;
            this.state = S_COMMENT;
          }
        }
        sCommentEnded() {
          const c = this.getCodeNorm();
          if (c !== GREATER) {
            this.fail("malformed comment.");
            this.text += `--${String.fromCodePoint(c)}`;
            this.state = S_COMMENT;
          } else {
            this.state = S_TEXT;
          }
        }
        sCData() {
          if (this.captureToChar(CLOSE_BRACKET)) {
            this.state = S_CDATA_ENDING;
          }
        }
        sCDataEnding() {
          const c = this.getCodeNorm();
          if (c === CLOSE_BRACKET) {
            this.state = S_CDATA_ENDING_2;
          } else {
            this.text += `]${String.fromCodePoint(c)}`;
            this.state = S_CDATA;
          }
        }
        sCDataEnding2() {
          var _a2;
          const c = this.getCodeNorm();
          switch (c) {
            case GREATER: {
              (_a2 = this.cdataHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, this.text);
              this.text = "";
              this.state = S_TEXT;
              break;
            }
            case CLOSE_BRACKET:
              this.text += "]";
              break;
            default:
              this.text += `]]${String.fromCodePoint(c)}`;
              this.state = S_CDATA;
          }
        }
        // We need this separate state to check the first character fo the pi target
        // with this.nameStartCheck which allows less characters than this.nameCheck.
        sPIFirstChar() {
          const c = this.getCodeNorm();
          if (this.nameStartCheck(c)) {
            this.piTarget += String.fromCodePoint(c);
            this.state = S_PI_REST;
          } else if (c === QUESTION || isS(c)) {
            this.fail("processing instruction without a target.");
            this.state = c === QUESTION ? S_PI_ENDING : S_PI_BODY;
          } else {
            this.fail("disallowed character in processing instruction name.");
            this.piTarget += String.fromCodePoint(c);
            this.state = S_PI_REST;
          }
        }
        sPIRest() {
          const { chunk, i: start } = this;
          while (true) {
            const c = this.getCodeNorm();
            if (c === EOC) {
              this.piTarget += chunk.slice(start);
              return;
            }
            if (!this.nameCheck(c)) {
              this.piTarget += chunk.slice(start, this.prevI);
              const isQuestion = c === QUESTION;
              if (isQuestion || isS(c)) {
                if (this.piTarget === "xml") {
                  if (!this.xmlDeclPossible) {
                    this.fail("an XML declaration must be at the start of the document.");
                  }
                  this.state = isQuestion ? S_XML_DECL_ENDING : S_XML_DECL_NAME_START;
                } else {
                  this.state = isQuestion ? S_PI_ENDING : S_PI_BODY;
                }
              } else {
                this.fail("disallowed character in processing instruction name.");
                this.piTarget += String.fromCodePoint(c);
              }
              break;
            }
          }
        }
        sPIBody() {
          if (this.text.length === 0) {
            const c = this.getCodeNorm();
            if (c === QUESTION) {
              this.state = S_PI_ENDING;
            } else if (!isS(c)) {
              this.text = String.fromCodePoint(c);
            }
          } else if (this.captureToChar(QUESTION)) {
            this.state = S_PI_ENDING;
          }
        }
        sPIEnding() {
          var _a2;
          const c = this.getCodeNorm();
          if (c === GREATER) {
            const { piTarget } = this;
            if (piTarget.toLowerCase() === "xml") {
              this.fail("the XML declaration must appear at the start of the document.");
            }
            (_a2 = this.piHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, {
              target: piTarget,
              body: this.text
            });
            this.piTarget = this.text = "";
            this.state = S_TEXT;
          } else if (c === QUESTION) {
            this.text += "?";
          } else {
            this.text += `?${String.fromCodePoint(c)}`;
            this.state = S_PI_BODY;
          }
          this.xmlDeclPossible = false;
        }
        sXMLDeclNameStart() {
          const c = this.skipSpaces();
          if (c === QUESTION) {
            this.state = S_XML_DECL_ENDING;
            return;
          }
          if (c !== EOC) {
            this.state = S_XML_DECL_NAME;
            this.name = String.fromCodePoint(c);
          }
        }
        sXMLDeclName() {
          const c = this.captureTo(XML_DECL_NAME_TERMINATOR);
          if (c === QUESTION) {
            this.state = S_XML_DECL_ENDING;
            this.name += this.text;
            this.text = "";
            this.fail("XML declaration is incomplete.");
            return;
          }
          if (!(isS(c) || c === EQUAL)) {
            return;
          }
          this.name += this.text;
          this.text = "";
          if (!this.xmlDeclExpects.includes(this.name)) {
            switch (this.name.length) {
              case 0:
                this.fail("did not expect any more name/value pairs.");
                break;
              case 1:
                this.fail(`expected the name ${this.xmlDeclExpects[0]}.`);
                break;
              default:
                this.fail(`expected one of ${this.xmlDeclExpects.join(", ")}`);
            }
          }
          this.state = c === EQUAL ? S_XML_DECL_VALUE_START : S_XML_DECL_EQ;
        }
        sXMLDeclEq() {
          const c = this.getCodeNorm();
          if (c === QUESTION) {
            this.state = S_XML_DECL_ENDING;
            this.fail("XML declaration is incomplete.");
            return;
          }
          if (isS(c)) {
            return;
          }
          if (c !== EQUAL) {
            this.fail("value required.");
          }
          this.state = S_XML_DECL_VALUE_START;
        }
        sXMLDeclValueStart() {
          const c = this.getCodeNorm();
          if (c === QUESTION) {
            this.state = S_XML_DECL_ENDING;
            this.fail("XML declaration is incomplete.");
            return;
          }
          if (isS(c)) {
            return;
          }
          if (!isQuote(c)) {
            this.fail("value must be quoted.");
            this.q = SPACE;
          } else {
            this.q = c;
          }
          this.state = S_XML_DECL_VALUE;
        }
        sXMLDeclValue() {
          const c = this.captureTo([this.q, QUESTION]);
          if (c === QUESTION) {
            this.state = S_XML_DECL_ENDING;
            this.text = "";
            this.fail("XML declaration is incomplete.");
            return;
          }
          if (c === EOC) {
            return;
          }
          const value = this.text;
          this.text = "";
          switch (this.name) {
            case "version": {
              this.xmlDeclExpects = ["encoding", "standalone"];
              const version = value;
              this.xmlDecl.version = version;
              if (!/^1\.[0-9]+$/.test(version)) {
                this.fail("version number must match /^1\\.[0-9]+$/.");
              } else if (!this.opt.forceXMLVersion) {
                this.setXMLVersion(version);
              }
              break;
            }
            case "encoding":
              if (!/^[A-Za-z][A-Za-z0-9._-]*$/.test(value)) {
                this.fail("encoding value must match /^[A-Za-z0-9][A-Za-z0-9._-]*$/.");
              }
              this.xmlDeclExpects = ["standalone"];
              this.xmlDecl.encoding = value;
              break;
            case "standalone":
              if (value !== "yes" && value !== "no") {
                this.fail('standalone value must match "yes" or "no".');
              }
              this.xmlDeclExpects = [];
              this.xmlDecl.standalone = value;
              break;
            default:
          }
          this.name = "";
          this.state = S_XML_DECL_SEPARATOR;
        }
        sXMLDeclSeparator() {
          const c = this.getCodeNorm();
          if (c === QUESTION) {
            this.state = S_XML_DECL_ENDING;
            return;
          }
          if (!isS(c)) {
            this.fail("whitespace required.");
            this.unget();
          }
          this.state = S_XML_DECL_NAME_START;
        }
        sXMLDeclEnding() {
          var _a2;
          const c = this.getCodeNorm();
          if (c === GREATER) {
            if (this.piTarget !== "xml") {
              this.fail("processing instructions are not allowed before root.");
            } else if (this.name !== "version" && this.xmlDeclExpects.includes("version")) {
              this.fail("XML declaration must contain a version.");
            }
            (_a2 = this.xmldeclHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, this.xmlDecl);
            this.name = "";
            this.piTarget = this.text = "";
            this.state = S_TEXT;
          } else {
            this.fail("The character ? is disallowed anywhere in XML declarations.");
          }
          this.xmlDeclPossible = false;
        }
        sOpenTag() {
          var _a2;
          const c = this.captureNameChars();
          if (c === EOC) {
            return;
          }
          const tag = this.tag = {
            name: this.name,
            attributes: /* @__PURE__ */ Object.create(null)
          };
          this.name = "";
          if (this.xmlnsOpt) {
            this.topNS = tag.ns = /* @__PURE__ */ Object.create(null);
          }
          (_a2 = this.openTagStartHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, tag);
          this.sawRoot = true;
          if (!this.fragmentOpt && this.closedRoot) {
            this.fail("documents may contain only one root.");
          }
          switch (c) {
            case GREATER:
              this.openTag();
              break;
            case FORWARD_SLASH:
              this.state = S_OPEN_TAG_SLASH;
              break;
            default:
              if (!isS(c)) {
                this.fail("disallowed character in tag name.");
              }
              this.state = S_ATTRIB;
          }
        }
        sOpenTagSlash() {
          if (this.getCode() === GREATER) {
            this.openSelfClosingTag();
          } else {
            this.fail("forward-slash in opening tag not followed by >.");
            this.state = S_ATTRIB;
          }
        }
        sAttrib() {
          const c = this.skipSpaces();
          if (c === EOC) {
            return;
          }
          if (isNameStartChar(c)) {
            this.unget();
            this.state = S_ATTRIB_NAME;
          } else if (c === GREATER) {
            this.openTag();
          } else if (c === FORWARD_SLASH) {
            this.state = S_OPEN_TAG_SLASH;
          } else {
            this.fail("disallowed character in attribute name.");
          }
        }
        sAttribName() {
          const c = this.captureNameChars();
          if (c === EQUAL) {
            this.state = S_ATTRIB_VALUE;
          } else if (isS(c)) {
            this.state = S_ATTRIB_NAME_SAW_WHITE;
          } else if (c === GREATER) {
            this.fail("attribute without value.");
            this.pushAttrib(this.name, this.name);
            this.name = this.text = "";
            this.openTag();
          } else if (c !== EOC) {
            this.fail("disallowed character in attribute name.");
          }
        }
        sAttribNameSawWhite() {
          const c = this.skipSpaces();
          switch (c) {
            case EOC:
              return;
            case EQUAL:
              this.state = S_ATTRIB_VALUE;
              break;
            default:
              this.fail("attribute without value.");
              this.text = "";
              this.name = "";
              if (c === GREATER) {
                this.openTag();
              } else if (isNameStartChar(c)) {
                this.unget();
                this.state = S_ATTRIB_NAME;
              } else {
                this.fail("disallowed character in attribute name.");
                this.state = S_ATTRIB;
              }
          }
        }
        sAttribValue() {
          const c = this.getCodeNorm();
          if (isQuote(c)) {
            this.q = c;
            this.state = S_ATTRIB_VALUE_QUOTED;
          } else if (!isS(c)) {
            this.fail("unquoted attribute value.");
            this.state = S_ATTRIB_VALUE_UNQUOTED;
            this.unget();
          }
        }
        sAttribValueQuoted() {
          const { q, chunk } = this;
          let { i: start } = this;
          while (true) {
            switch (this.getCode()) {
              case q:
                this.pushAttrib(this.name, this.text + chunk.slice(start, this.prevI));
                this.name = this.text = "";
                this.q = null;
                this.state = S_ATTRIB_VALUE_CLOSED;
                return;
              case AMP:
                this.text += chunk.slice(start, this.prevI);
                this.state = S_ENTITY;
                this.entityReturnState = S_ATTRIB_VALUE_QUOTED;
                return;
              case NL:
              case NL_LIKE:
              case TAB:
                this.text += `${chunk.slice(start, this.prevI)} `;
                start = this.i;
                break;
              case LESS:
                this.text += chunk.slice(start, this.prevI);
                this.fail("disallowed character.");
                return;
              case EOC:
                this.text += chunk.slice(start);
                return;
              default:
            }
          }
        }
        sAttribValueClosed() {
          const c = this.getCodeNorm();
          if (isS(c)) {
            this.state = S_ATTRIB;
          } else if (c === GREATER) {
            this.openTag();
          } else if (c === FORWARD_SLASH) {
            this.state = S_OPEN_TAG_SLASH;
          } else if (isNameStartChar(c)) {
            this.fail("no whitespace between attributes.");
            this.unget();
            this.state = S_ATTRIB_NAME;
          } else {
            this.fail("disallowed character in attribute name.");
          }
        }
        sAttribValueUnquoted() {
          const c = this.captureTo(ATTRIB_VALUE_UNQUOTED_TERMINATOR);
          switch (c) {
            case AMP:
              this.state = S_ENTITY;
              this.entityReturnState = S_ATTRIB_VALUE_UNQUOTED;
              break;
            case LESS:
              this.fail("disallowed character.");
              break;
            case EOC:
              break;
            default:
              if (this.text.includes("]]>")) {
                this.fail('the string "]]>" is disallowed in char data.');
              }
              this.pushAttrib(this.name, this.text);
              this.name = this.text = "";
              if (c === GREATER) {
                this.openTag();
              } else {
                this.state = S_ATTRIB;
              }
          }
        }
        sCloseTag() {
          const c = this.captureNameChars();
          if (c === GREATER) {
            this.closeTag();
          } else if (isS(c)) {
            this.state = S_CLOSE_TAG_SAW_WHITE;
          } else if (c !== EOC) {
            this.fail("disallowed character in closing tag.");
          }
        }
        sCloseTagSawWhite() {
          switch (this.skipSpaces()) {
            case GREATER:
              this.closeTag();
              break;
            case EOC:
              break;
            default:
              this.fail("disallowed character in closing tag.");
          }
        }
        // END OF STATE ENGINE METHODS
        handleTextInRoot() {
          let { i: start, forbiddenState } = this;
          const { chunk, textHandler: handler } = this;
          scanLoop:
            while (true) {
              switch (this.getCode()) {
                case LESS: {
                  this.state = S_OPEN_WAKA;
                  if (handler !== void 0) {
                    const { text } = this;
                    const slice = chunk.slice(start, this.prevI);
                    if (text.length !== 0) {
                      handler(text + slice);
                      this.text = "";
                    } else if (slice.length !== 0) {
                      handler(slice);
                    }
                  }
                  forbiddenState = FORBIDDEN_START;
                  break scanLoop;
                }
                case AMP:
                  this.state = S_ENTITY;
                  this.entityReturnState = S_TEXT;
                  if (handler !== void 0) {
                    this.text += chunk.slice(start, this.prevI);
                  }
                  forbiddenState = FORBIDDEN_START;
                  break scanLoop;
                case CLOSE_BRACKET:
                  switch (forbiddenState) {
                    case FORBIDDEN_START:
                      forbiddenState = FORBIDDEN_BRACKET;
                      break;
                    case FORBIDDEN_BRACKET:
                      forbiddenState = FORBIDDEN_BRACKET_BRACKET;
                      break;
                    case FORBIDDEN_BRACKET_BRACKET:
                      break;
                    default:
                      throw new Error("impossible state");
                  }
                  break;
                case GREATER:
                  if (forbiddenState === FORBIDDEN_BRACKET_BRACKET) {
                    this.fail('the string "]]>" is disallowed in char data.');
                  }
                  forbiddenState = FORBIDDEN_START;
                  break;
                case NL_LIKE:
                  if (handler !== void 0) {
                    this.text += `${chunk.slice(start, this.prevI)}
`;
                  }
                  start = this.i;
                  forbiddenState = FORBIDDEN_START;
                  break;
                case EOC:
                  if (handler !== void 0) {
                    this.text += chunk.slice(start);
                  }
                  break scanLoop;
                default:
                  forbiddenState = FORBIDDEN_START;
              }
            }
          this.forbiddenState = forbiddenState;
        }
        handleTextOutsideRoot() {
          let { i: start } = this;
          const { chunk, textHandler: handler } = this;
          let nonSpace = false;
          outRootLoop:
            while (true) {
              const code = this.getCode();
              switch (code) {
                case LESS: {
                  this.state = S_OPEN_WAKA;
                  if (handler !== void 0) {
                    const { text } = this;
                    const slice = chunk.slice(start, this.prevI);
                    if (text.length !== 0) {
                      handler(text + slice);
                      this.text = "";
                    } else if (slice.length !== 0) {
                      handler(slice);
                    }
                  }
                  break outRootLoop;
                }
                case AMP:
                  this.state = S_ENTITY;
                  this.entityReturnState = S_TEXT;
                  if (handler !== void 0) {
                    this.text += chunk.slice(start, this.prevI);
                  }
                  nonSpace = true;
                  break outRootLoop;
                case NL_LIKE:
                  if (handler !== void 0) {
                    this.text += `${chunk.slice(start, this.prevI)}
`;
                  }
                  start = this.i;
                  break;
                case EOC:
                  if (handler !== void 0) {
                    this.text += chunk.slice(start);
                  }
                  break outRootLoop;
                default:
                  if (!isS(code)) {
                    nonSpace = true;
                  }
              }
            }
          if (!nonSpace) {
            return;
          }
          if (!this.sawRoot && !this.reportedTextBeforeRoot) {
            this.fail("text data outside of root node.");
            this.reportedTextBeforeRoot = true;
          }
          if (this.closedRoot && !this.reportedTextAfterRoot) {
            this.fail("text data outside of root node.");
            this.reportedTextAfterRoot = true;
          }
        }
        pushAttribNS(name, value) {
          var _a2;
          const { prefix, local } = this.qname(name);
          const attr = { name, prefix, local, value };
          this.attribList.push(attr);
          (_a2 = this.attributeHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, attr);
          if (prefix === "xmlns") {
            const trimmed = value.trim();
            if (this.currentXMLVersion === "1.0" && trimmed === "") {
              this.fail("invalid attempt to undefine prefix in XML 1.0");
            }
            this.topNS[local] = trimmed;
            nsPairCheck(this, local, trimmed);
          } else if (name === "xmlns") {
            const trimmed = value.trim();
            this.topNS[""] = trimmed;
            nsPairCheck(this, "", trimmed);
          }
        }
        pushAttribPlain(name, value) {
          var _a2;
          const attr = { name, value };
          this.attribList.push(attr);
          (_a2 = this.attributeHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, attr);
        }
        /**
         * End parsing. This performs final well-formedness checks and resets the
         * parser to a clean state.
         *
         * @returns this
         */
        end() {
          var _a2, _b2;
          if (!this.sawRoot) {
            this.fail("document must contain a root element.");
          }
          const { tags } = this;
          while (tags.length > 0) {
            const tag = tags.pop();
            this.fail(`unclosed tag: ${tag.name}`);
          }
          if (this.state !== S_BEGIN && this.state !== S_TEXT) {
            this.fail("unexpected end.");
          }
          const { text } = this;
          if (text.length !== 0) {
            (_a2 = this.textHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, text);
            this.text = "";
          }
          this._closed = true;
          (_b2 = this.endHandler) === null || _b2 === void 0 ? void 0 : _b2.call(this);
          this._init();
          return this;
        }
        /**
         * Resolve a namespace prefix.
         *
         * @param prefix The prefix to resolve.
         *
         * @returns The namespace URI or ``undefined`` if the prefix is not defined.
         */
        resolve(prefix) {
          var _a2, _b2;
          let uri = this.topNS[prefix];
          if (uri !== void 0) {
            return uri;
          }
          const { tags } = this;
          for (let index = tags.length - 1; index >= 0; index--) {
            uri = tags[index].ns[prefix];
            if (uri !== void 0) {
              return uri;
            }
          }
          uri = this.ns[prefix];
          if (uri !== void 0) {
            return uri;
          }
          return (_b2 = (_a2 = this.opt).resolvePrefix) === null || _b2 === void 0 ? void 0 : _b2.call(_a2, prefix);
        }
        /**
         * Parse a qname into its prefix and local name parts.
         *
         * @param name The name to parse
         *
         * @returns
         */
        qname(name) {
          const colon = name.indexOf(":");
          if (colon === -1) {
            return { prefix: "", local: name };
          }
          const local = name.slice(colon + 1);
          const prefix = name.slice(0, colon);
          if (prefix === "" || local === "" || local.includes(":")) {
            this.fail(`malformed name: ${name}.`);
          }
          return { prefix, local };
        }
        processAttribsNS() {
          var _a2;
          const { attribList } = this;
          const tag = this.tag;
          {
            const { prefix, local } = this.qname(tag.name);
            tag.prefix = prefix;
            tag.local = local;
            const uri = tag.uri = (_a2 = this.resolve(prefix)) !== null && _a2 !== void 0 ? _a2 : "";
            if (prefix !== "") {
              if (prefix === "xmlns") {
                this.fail('tags may not have "xmlns" as prefix.');
              }
              if (uri === "") {
                this.fail(`unbound namespace prefix: ${JSON.stringify(prefix)}.`);
                tag.uri = prefix;
              }
            }
          }
          if (attribList.length === 0) {
            return;
          }
          const { attributes } = tag;
          const seen = /* @__PURE__ */ new Set();
          for (const attr of attribList) {
            const { name, prefix, local } = attr;
            let uri;
            let eqname;
            if (prefix === "") {
              uri = name === "xmlns" ? XMLNS_NAMESPACE : "";
              eqname = name;
            } else {
              uri = this.resolve(prefix);
              if (uri === void 0) {
                this.fail(`unbound namespace prefix: ${JSON.stringify(prefix)}.`);
                uri = prefix;
              }
              eqname = `{${uri}}${local}`;
            }
            if (seen.has(eqname)) {
              this.fail(`duplicate attribute: ${eqname}.`);
            }
            seen.add(eqname);
            attr.uri = uri;
            attributes[name] = attr;
          }
          this.attribList = [];
        }
        processAttribsPlain() {
          const { attribList } = this;
          const attributes = this.tag.attributes;
          for (const { name, value } of attribList) {
            if (attributes[name] !== void 0) {
              this.fail(`duplicate attribute: ${name}.`);
            }
            attributes[name] = value;
          }
          this.attribList = [];
        }
        /**
         * Handle a complete open tag. This parser code calls this once it has seen
         * the whole tag. This method checks for well-formeness and then emits
         * ``onopentag``.
         */
        openTag() {
          var _a2;
          this.processAttribs();
          const { tags } = this;
          const tag = this.tag;
          tag.isSelfClosing = false;
          (_a2 = this.openTagHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, tag);
          tags.push(tag);
          this.state = S_TEXT;
          this.name = "";
        }
        /**
         * Handle a complete self-closing tag. This parser code calls this once it has
         * seen the whole tag. This method checks for well-formeness and then emits
         * ``onopentag`` and ``onclosetag``.
         */
        openSelfClosingTag() {
          var _a2, _b2, _c;
          this.processAttribs();
          const { tags } = this;
          const tag = this.tag;
          tag.isSelfClosing = true;
          (_a2 = this.openTagHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, tag);
          (_b2 = this.closeTagHandler) === null || _b2 === void 0 ? void 0 : _b2.call(this, tag);
          const top = this.tag = (_c = tags[tags.length - 1]) !== null && _c !== void 0 ? _c : null;
          if (top === null) {
            this.closedRoot = true;
          }
          this.state = S_TEXT;
          this.name = "";
        }
        /**
         * Handle a complete close tag. This parser code calls this once it has seen
         * the whole tag. This method checks for well-formeness and then emits
         * ``onclosetag``.
         */
        closeTag() {
          const { tags, name } = this;
          this.state = S_TEXT;
          this.name = "";
          if (name === "") {
            this.fail("weird empty close tag.");
            this.text += "</>";
            return;
          }
          const handler = this.closeTagHandler;
          let l = tags.length;
          while (l-- > 0) {
            const tag = this.tag = tags.pop();
            this.topNS = tag.ns;
            handler === null || handler === void 0 ? void 0 : handler(tag);
            if (tag.name === name) {
              break;
            }
            this.fail("unexpected close tag.");
          }
          if (l === 0) {
            this.closedRoot = true;
          } else if (l < 0) {
            this.fail(`unmatched closing tag: ${name}.`);
            this.text += `</${name}>`;
          }
        }
        /**
         * Resolves an entity. Makes any necessary well-formedness checks.
         *
         * @param entity The entity to resolve.
         *
         * @returns The parsed entity.
         */
        parseEntity(entity) {
          if (entity[0] !== "#") {
            const defined = this.ENTITIES[entity];
            if (defined !== void 0) {
              return defined;
            }
            this.fail(this.isName(entity) ? "undefined entity." : "disallowed character in entity name.");
            return `&${entity};`;
          }
          let num = NaN;
          if (entity[1] === "x" && /^#x[0-9a-f]+$/i.test(entity)) {
            num = parseInt(entity.slice(2), 16);
          } else if (/^#[0-9]+$/.test(entity)) {
            num = parseInt(entity.slice(1), 10);
          }
          if (!this.isChar(num)) {
            this.fail("malformed character entity.");
            return `&${entity};`;
          }
          return String.fromCodePoint(num);
        }
      };
      exports.SaxesParser = SaxesParser3;
    }
  });

  // node_modules/@noble/ciphers/esm/utils.js
  function isBytes(a) {
    return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array";
  }
  function abytes(b, ...lengths) {
    if (!isBytes(b))
      throw new Error("Uint8Array expected");
    if (lengths.length > 0 && !lengths.includes(b.length))
      throw new Error("Uint8Array expected of length " + lengths + ", got length=" + b.length);
  }
  function u32(arr) {
    return new Uint32Array(arr.buffer, arr.byteOffset, Math.floor(arr.byteLength / 4));
  }
  function clean(...arrays) {
    for (let i2 = 0; i2 < arrays.length; i2++) {
      arrays[i2].fill(0);
    }
  }
  function overlapBytes(a, b) {
    return a.buffer === b.buffer && // best we can do, may fail with an obscure Proxy
    a.byteOffset < b.byteOffset + b.byteLength && // a starts before b end
    b.byteOffset < a.byteOffset + a.byteLength;
  }
  function complexOverlapBytes(input, output) {
    if (overlapBytes(input, output) && input.byteOffset < output.byteOffset)
      throw new Error("complex overlap of input and output is not supported");
  }
  function equalBytes(a, b) {
    if (a.length !== b.length)
      return false;
    let diff = 0;
    for (let i2 = 0; i2 < a.length; i2++)
      diff |= a[i2] ^ b[i2];
    return diff === 0;
  }
  function getOutput(expectedLength, out, onlyAligned = true) {
    if (out === void 0)
      return new Uint8Array(expectedLength);
    if (out.length !== expectedLength)
      throw new Error("invalid output length, expected " + expectedLength + ", got: " + out.length);
    if (onlyAligned && !isAligned32(out))
      throw new Error("invalid output, must be aligned");
    return out;
  }
  function isAligned32(bytes) {
    return bytes.byteOffset % 4 === 0;
  }
  function copyBytes(bytes) {
    return Uint8Array.from(bytes);
  }
  var isLE, wrapCipher;
  var init_utils = __esm({
    "node_modules/@noble/ciphers/esm/utils.js"() {
      isLE = /* @__PURE__ */ (() => new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68)();
      wrapCipher = /* @__NO_SIDE_EFFECTS__ */ (params, constructor) => {
        function wrappedCipher(key, ...args) {
          abytes(key);
          if (!isLE)
            throw new Error("Non little-endian hardware is not yet supported");
          if (params.nonceLength !== void 0) {
            const nonce = args[0];
            if (!nonce)
              throw new Error("nonce / iv required");
            if (params.varSizeNonce)
              abytes(nonce);
            else
              abytes(nonce, params.nonceLength);
          }
          const tagl = params.tagLength;
          if (tagl && args[1] !== void 0) {
            abytes(args[1]);
          }
          const cipher = constructor(key, ...args);
          const checkOutput = (fnLength, output) => {
            if (output !== void 0) {
              if (fnLength !== 2)
                throw new Error("cipher output not supported");
              abytes(output);
            }
          };
          let called = false;
          const wrCipher = {
            encrypt(data, output) {
              if (called)
                throw new Error("cannot encrypt() twice with same key + nonce");
              called = true;
              abytes(data);
              checkOutput(cipher.encrypt.length, output);
              return cipher.encrypt(data, output);
            },
            decrypt(data, output) {
              abytes(data);
              if (tagl && data.length < tagl)
                throw new Error("invalid ciphertext length: smaller than tagLength=" + tagl);
              checkOutput(cipher.decrypt.length, output);
              return cipher.decrypt(data, output);
            }
          };
          return wrCipher;
        }
        Object.assign(wrappedCipher, params);
        return wrappedCipher;
      };
    }
  });

  // node_modules/@noble/ciphers/esm/aes.js
  function mul2(n) {
    return n << 1 ^ POLY & -(n >> 7);
  }
  function mul(a, b) {
    let res = 0;
    for (; b > 0; b >>= 1) {
      res ^= a & -(b & 1);
      a = mul2(a);
    }
    return res;
  }
  function genTtable(sbox2, fn) {
    if (sbox2.length !== 256)
      throw new Error("Wrong sbox length");
    const T0 = new Uint32Array(256).map((_, j) => fn(sbox2[j]));
    const T1 = T0.map(rotl32_8);
    const T2 = T1.map(rotl32_8);
    const T3 = T2.map(rotl32_8);
    const T01 = new Uint32Array(256 * 256);
    const T23 = new Uint32Array(256 * 256);
    const sbox22 = new Uint16Array(256 * 256);
    for (let i2 = 0; i2 < 256; i2++) {
      for (let j = 0; j < 256; j++) {
        const idx = i2 * 256 + j;
        T01[idx] = T0[i2] ^ T1[j];
        T23[idx] = T2[i2] ^ T3[j];
        sbox22[idx] = sbox2[i2] << 8 | sbox2[j];
      }
    }
    return { sbox: sbox2, sbox2: sbox22, T0, T1, T2, T3, T01, T23 };
  }
  function expandKeyLE(key) {
    abytes(key);
    const len = key.length;
    if (![16, 24, 32].includes(len))
      throw new Error("aes: invalid key size, should be 16, 24 or 32, got " + len);
    const { sbox2 } = tableEncoding;
    const toClean = [];
    if (!isAligned32(key))
      toClean.push(key = copyBytes(key));
    const k32 = u32(key);
    const Nk = k32.length;
    const subByte = (n) => applySbox(sbox2, n, n, n, n);
    const xk = new Uint32Array(len + 28);
    xk.set(k32);
    for (let i2 = Nk; i2 < xk.length; i2++) {
      let t = xk[i2 - 1];
      if (i2 % Nk === 0)
        t = subByte(rotr32_8(t)) ^ xPowers[i2 / Nk - 1];
      else if (Nk > 6 && i2 % Nk === 4)
        t = subByte(t);
      xk[i2] = xk[i2 - Nk] ^ t;
    }
    clean(...toClean);
    return xk;
  }
  function expandKeyDecLE(key) {
    const encKey = expandKeyLE(key);
    const xk = encKey.slice();
    const Nk = encKey.length;
    const { sbox2 } = tableEncoding;
    const { T0, T1, T2, T3 } = tableDecoding;
    for (let i2 = 0; i2 < Nk; i2 += 4) {
      for (let j = 0; j < 4; j++)
        xk[i2 + j] = encKey[Nk - i2 - 4 + j];
    }
    clean(encKey);
    for (let i2 = 4; i2 < Nk - 4; i2++) {
      const x2 = xk[i2];
      const w = applySbox(sbox2, x2, x2, x2, x2);
      xk[i2] = T0[w & 255] ^ T1[w >>> 8 & 255] ^ T2[w >>> 16 & 255] ^ T3[w >>> 24];
    }
    return xk;
  }
  function apply0123(T01, T23, s0, s1, s2, s3) {
    return T01[s0 << 8 & 65280 | s1 >>> 8 & 255] ^ T23[s2 >>> 8 & 65280 | s3 >>> 24 & 255];
  }
  function applySbox(sbox2, s0, s1, s2, s3) {
    return sbox2[s0 & 255 | s1 & 65280] | sbox2[s2 >>> 16 & 255 | s3 >>> 16 & 65280] << 16;
  }
  function encrypt(xk, s0, s1, s2, s3) {
    const { sbox2, T01, T23 } = tableEncoding;
    let k = 0;
    s0 ^= xk[k++], s1 ^= xk[k++], s2 ^= xk[k++], s3 ^= xk[k++];
    const rounds = xk.length / 4 - 2;
    for (let i2 = 0; i2 < rounds; i2++) {
      const t02 = xk[k++] ^ apply0123(T01, T23, s0, s1, s2, s3);
      const t12 = xk[k++] ^ apply0123(T01, T23, s1, s2, s3, s0);
      const t22 = xk[k++] ^ apply0123(T01, T23, s2, s3, s0, s1);
      const t32 = xk[k++] ^ apply0123(T01, T23, s3, s0, s1, s2);
      s0 = t02, s1 = t12, s2 = t22, s3 = t32;
    }
    const t0 = xk[k++] ^ applySbox(sbox2, s0, s1, s2, s3);
    const t1 = xk[k++] ^ applySbox(sbox2, s1, s2, s3, s0);
    const t2 = xk[k++] ^ applySbox(sbox2, s2, s3, s0, s1);
    const t3 = xk[k++] ^ applySbox(sbox2, s3, s0, s1, s2);
    return { s0: t0, s1: t1, s2: t2, s3: t3 };
  }
  function decrypt(xk, s0, s1, s2, s3) {
    const { sbox2, T01, T23 } = tableDecoding;
    let k = 0;
    s0 ^= xk[k++], s1 ^= xk[k++], s2 ^= xk[k++], s3 ^= xk[k++];
    const rounds = xk.length / 4 - 2;
    for (let i2 = 0; i2 < rounds; i2++) {
      const t02 = xk[k++] ^ apply0123(T01, T23, s0, s3, s2, s1);
      const t12 = xk[k++] ^ apply0123(T01, T23, s1, s0, s3, s2);
      const t22 = xk[k++] ^ apply0123(T01, T23, s2, s1, s0, s3);
      const t32 = xk[k++] ^ apply0123(T01, T23, s3, s2, s1, s0);
      s0 = t02, s1 = t12, s2 = t22, s3 = t32;
    }
    const t0 = xk[k++] ^ applySbox(sbox2, s0, s3, s2, s1);
    const t1 = xk[k++] ^ applySbox(sbox2, s1, s0, s3, s2);
    const t2 = xk[k++] ^ applySbox(sbox2, s2, s1, s0, s3);
    const t3 = xk[k++] ^ applySbox(sbox2, s3, s2, s1, s0);
    return { s0: t0, s1: t1, s2: t2, s3: t3 };
  }
  function validateBlockDecrypt(data) {
    abytes(data);
    if (data.length % BLOCK_SIZE !== 0) {
      throw new Error("aes-(cbc/ecb).decrypt ciphertext should consist of blocks with size " + BLOCK_SIZE);
    }
  }
  function validateBlockEncrypt(plaintext, pcks5, dst) {
    abytes(plaintext);
    let outLen = plaintext.length;
    const remaining = outLen % BLOCK_SIZE;
    if (!pcks5 && remaining !== 0)
      throw new Error("aec/(cbc-ecb): unpadded plaintext with disabled padding");
    if (!isAligned32(plaintext))
      plaintext = copyBytes(plaintext);
    const b = u32(plaintext);
    if (pcks5) {
      let left = BLOCK_SIZE - remaining;
      if (!left)
        left = BLOCK_SIZE;
      outLen = outLen + left;
    }
    dst = getOutput(outLen, dst);
    complexOverlapBytes(plaintext, dst);
    const o = u32(dst);
    return { b, o, out: dst };
  }
  function validatePCKS(data, pcks5) {
    if (!pcks5)
      return data;
    const len = data.length;
    if (!len)
      throw new Error("aes/pcks5: empty ciphertext not allowed");
    const lastByte = data[len - 1];
    if (lastByte <= 0 || lastByte > 16)
      throw new Error("aes/pcks5: wrong padding");
    const out = data.subarray(0, -lastByte);
    for (let i2 = 0; i2 < lastByte; i2++)
      if (data[len - i2 - 1] !== lastByte)
        throw new Error("aes/pcks5: wrong padding");
    return out;
  }
  function padPCKS(left) {
    const tmp = new Uint8Array(16);
    const tmp32 = u32(tmp);
    tmp.set(left);
    const paddingByte = BLOCK_SIZE - left.length;
    for (let i2 = BLOCK_SIZE - paddingByte; i2 < BLOCK_SIZE; i2++)
      tmp[i2] = paddingByte;
    return tmp32;
  }
  var BLOCK_SIZE, POLY, sbox, invSbox, rotr32_8, rotl32_8, tableEncoding, tableDecoding, xPowers, cbc;
  var init_aes = __esm({
    "node_modules/@noble/ciphers/esm/aes.js"() {
      init_utils();
      BLOCK_SIZE = 16;
      POLY = 283;
      sbox = /* @__PURE__ */ (() => {
        const t = new Uint8Array(256);
        for (let i2 = 0, x2 = 1; i2 < 256; i2++, x2 ^= mul2(x2))
          t[i2] = x2;
        const box = new Uint8Array(256);
        box[0] = 99;
        for (let i2 = 0; i2 < 255; i2++) {
          let x2 = t[255 - i2];
          x2 |= x2 << 8;
          box[t[i2]] = (x2 ^ x2 >> 4 ^ x2 >> 5 ^ x2 >> 6 ^ x2 >> 7 ^ 99) & 255;
        }
        clean(t);
        return box;
      })();
      invSbox = /* @__PURE__ */ sbox.map((_, j) => sbox.indexOf(j));
      rotr32_8 = (n) => n << 24 | n >>> 8;
      rotl32_8 = (n) => n << 8 | n >>> 24;
      tableEncoding = /* @__PURE__ */ genTtable(sbox, (s) => mul(s, 3) << 24 | s << 16 | s << 8 | mul(s, 2));
      tableDecoding = /* @__PURE__ */ genTtable(invSbox, (s) => mul(s, 11) << 24 | mul(s, 13) << 16 | mul(s, 9) << 8 | mul(s, 14));
      xPowers = /* @__PURE__ */ (() => {
        const p = new Uint8Array(16);
        for (let i2 = 0, x2 = 1; i2 < 16; i2++, x2 = mul2(x2))
          p[i2] = x2;
        return p;
      })();
      cbc = /* @__PURE__ */ wrapCipher({ blockSize: 16, nonceLength: 16 }, function aescbc(key, iv, opts = {}) {
        const pcks5 = !opts.disablePadding;
        return {
          encrypt(plaintext, dst) {
            const xk = expandKeyLE(key);
            const { b, o, out: _out } = validateBlockEncrypt(plaintext, pcks5, dst);
            let _iv = iv;
            const toClean = [xk];
            if (!isAligned32(_iv))
              toClean.push(_iv = copyBytes(_iv));
            const n32 = u32(_iv);
            let s0 = n32[0], s1 = n32[1], s2 = n32[2], s3 = n32[3];
            let i2 = 0;
            for (; i2 + 4 <= b.length; ) {
              s0 ^= b[i2 + 0], s1 ^= b[i2 + 1], s2 ^= b[i2 + 2], s3 ^= b[i2 + 3];
              ({ s0, s1, s2, s3 } = encrypt(xk, s0, s1, s2, s3));
              o[i2++] = s0, o[i2++] = s1, o[i2++] = s2, o[i2++] = s3;
            }
            if (pcks5) {
              const tmp32 = padPCKS(plaintext.subarray(i2 * 4));
              s0 ^= tmp32[0], s1 ^= tmp32[1], s2 ^= tmp32[2], s3 ^= tmp32[3];
              ({ s0, s1, s2, s3 } = encrypt(xk, s0, s1, s2, s3));
              o[i2++] = s0, o[i2++] = s1, o[i2++] = s2, o[i2++] = s3;
            }
            clean(...toClean);
            return _out;
          },
          decrypt(ciphertext, dst) {
            validateBlockDecrypt(ciphertext);
            const xk = expandKeyDecLE(key);
            let _iv = iv;
            const toClean = [xk];
            if (!isAligned32(_iv))
              toClean.push(_iv = copyBytes(_iv));
            const n32 = u32(_iv);
            dst = getOutput(ciphertext.length, dst);
            if (!isAligned32(ciphertext))
              toClean.push(ciphertext = copyBytes(ciphertext));
            complexOverlapBytes(ciphertext, dst);
            const b = u32(ciphertext);
            const o = u32(dst);
            let s0 = n32[0], s1 = n32[1], s2 = n32[2], s3 = n32[3];
            for (let i2 = 0; i2 + 4 <= b.length; ) {
              const ps0 = s0, ps1 = s1, ps2 = s2, ps3 = s3;
              s0 = b[i2 + 0], s1 = b[i2 + 1], s2 = b[i2 + 2], s3 = b[i2 + 3];
              const { s0: o0, s1: o1, s2: o2, s3: o3 } = decrypt(xk, s0, s1, s2, s3);
              o[i2++] = o0 ^ ps0, o[i2++] = o1 ^ ps1, o[i2++] = o2 ^ ps2, o[i2++] = o3 ^ ps3;
            }
            clean(...toClean);
            return validatePCKS(dst, pcks5);
          }
        };
      });
    }
  });

  // node_modules/@noble/hashes/esm/crypto.js
  var crypto;
  var init_crypto = __esm({
    "node_modules/@noble/hashes/esm/crypto.js"() {
      crypto = typeof globalThis === "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
    }
  });

  // node_modules/@noble/hashes/esm/utils.js
  function isBytes2(a) {
    return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array";
  }
  function anumber(n) {
    if (!Number.isSafeInteger(n) || n < 0)
      throw new Error("positive integer expected, got " + n);
  }
  function abytes2(b, ...lengths) {
    if (!isBytes2(b))
      throw new Error("Uint8Array expected");
    if (lengths.length > 0 && !lengths.includes(b.length))
      throw new Error("Uint8Array expected of length " + lengths + ", got length=" + b.length);
  }
  function ahash(h) {
    if (typeof h !== "function" || typeof h.create !== "function")
      throw new Error("Hash should be wrapped by utils.createHasher");
    anumber(h.outputLen);
    anumber(h.blockLen);
  }
  function aexists(instance, checkFinished = true) {
    if (instance.destroyed)
      throw new Error("Hash instance has been destroyed");
    if (checkFinished && instance.finished)
      throw new Error("Hash#digest() has already been called");
  }
  function aoutput(out, instance) {
    abytes2(out);
    const min = instance.outputLen;
    if (out.length < min) {
      throw new Error("digestInto() expects output buffer of length at least " + min);
    }
  }
  function clean2(...arrays) {
    for (let i2 = 0; i2 < arrays.length; i2++) {
      arrays[i2].fill(0);
    }
  }
  function createView2(arr) {
    return new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
  }
  function utf8ToBytes(str) {
    if (typeof str !== "string")
      throw new Error("string expected");
    return new Uint8Array(new TextEncoder().encode(str));
  }
  function toBytes(data) {
    if (typeof data === "string")
      data = utf8ToBytes(data);
    abytes2(data);
    return data;
  }
  function concatBytes2(...arrays) {
    let sum = 0;
    for (let i2 = 0; i2 < arrays.length; i2++) {
      const a = arrays[i2];
      abytes2(a);
      sum += a.length;
    }
    const res = new Uint8Array(sum);
    for (let i2 = 0, pad = 0; i2 < arrays.length; i2++) {
      const a = arrays[i2];
      res.set(a, pad);
      pad += a.length;
    }
    return res;
  }
  function createHasher(hashCons) {
    const hashC = (msg) => hashCons().update(toBytes(msg)).digest();
    const tmp = hashCons();
    hashC.outputLen = tmp.outputLen;
    hashC.blockLen = tmp.blockLen;
    hashC.create = () => hashCons();
    return hashC;
  }
  function randomBytes(bytesLength = 32) {
    if (crypto && typeof crypto.getRandomValues === "function") {
      return crypto.getRandomValues(new Uint8Array(bytesLength));
    }
    if (crypto && typeof crypto.randomBytes === "function") {
      return Uint8Array.from(crypto.randomBytes(bytesLength));
    }
    throw new Error("crypto.getRandomValues must be defined");
  }
  var Hash;
  var init_utils2 = __esm({
    "node_modules/@noble/hashes/esm/utils.js"() {
      init_crypto();
      Hash = class {
      };
    }
  });

  // node_modules/@noble/hashes/esm/_md.js
  function setBigUint642(view, byteOffset, value, isLE2) {
    if (typeof view.setBigUint64 === "function")
      return view.setBigUint64(byteOffset, value, isLE2);
    const _32n2 = BigInt(32);
    const _u32_max = BigInt(4294967295);
    const wh = Number(value >> _32n2 & _u32_max);
    const wl = Number(value & _u32_max);
    const h = isLE2 ? 4 : 0;
    const l = isLE2 ? 0 : 4;
    view.setUint32(byteOffset + h, wh, isLE2);
    view.setUint32(byteOffset + l, wl, isLE2);
  }
  var HashMD, SHA512_IV;
  var init_md = __esm({
    "node_modules/@noble/hashes/esm/_md.js"() {
      init_utils2();
      HashMD = class extends Hash {
        constructor(blockLen, outputLen, padOffset, isLE2) {
          super();
          this.finished = false;
          this.length = 0;
          this.pos = 0;
          this.destroyed = false;
          this.blockLen = blockLen;
          this.outputLen = outputLen;
          this.padOffset = padOffset;
          this.isLE = isLE2;
          this.buffer = new Uint8Array(blockLen);
          this.view = createView2(this.buffer);
        }
        update(data) {
          aexists(this);
          data = toBytes(data);
          abytes2(data);
          const { view, buffer, blockLen } = this;
          const len = data.length;
          for (let pos = 0; pos < len; ) {
            const take = Math.min(blockLen - this.pos, len - pos);
            if (take === blockLen) {
              const dataView = createView2(data);
              for (; blockLen <= len - pos; pos += blockLen)
                this.process(dataView, pos);
              continue;
            }
            buffer.set(data.subarray(pos, pos + take), this.pos);
            this.pos += take;
            pos += take;
            if (this.pos === blockLen) {
              this.process(view, 0);
              this.pos = 0;
            }
          }
          this.length += data.length;
          this.roundClean();
          return this;
        }
        digestInto(out) {
          aexists(this);
          aoutput(out, this);
          this.finished = true;
          const { buffer, view, blockLen, isLE: isLE2 } = this;
          let { pos } = this;
          buffer[pos++] = 128;
          clean2(this.buffer.subarray(pos));
          if (this.padOffset > blockLen - pos) {
            this.process(view, 0);
            pos = 0;
          }
          for (let i2 = pos; i2 < blockLen; i2++)
            buffer[i2] = 0;
          setBigUint642(view, blockLen - 8, BigInt(this.length * 8), isLE2);
          this.process(view, 0);
          const oview = createView2(out);
          const len = this.outputLen;
          if (len % 4)
            throw new Error("_sha2: outputLen should be aligned to 32bit");
          const outLen = len / 4;
          const state = this.get();
          if (outLen > state.length)
            throw new Error("_sha2: outputLen bigger than state");
          for (let i2 = 0; i2 < outLen; i2++)
            oview.setUint32(4 * i2, state[i2], isLE2);
        }
        digest() {
          const { buffer, outputLen } = this;
          this.digestInto(buffer);
          const res = buffer.slice(0, outputLen);
          this.destroy();
          return res;
        }
        _cloneInto(to) {
          to || (to = new this.constructor());
          to.set(...this.get());
          const { blockLen, buffer, length, finished, destroyed, pos } = this;
          to.destroyed = destroyed;
          to.finished = finished;
          to.length = length;
          to.pos = pos;
          if (length % blockLen)
            to.buffer.set(buffer);
          return to;
        }
        clone() {
          return this._cloneInto();
        }
      };
      SHA512_IV = /* @__PURE__ */ Uint32Array.from([
        1779033703,
        4089235720,
        3144134277,
        2227873595,
        1013904242,
        4271175723,
        2773480762,
        1595750129,
        1359893119,
        2917565137,
        2600822924,
        725511199,
        528734635,
        4215389547,
        1541459225,
        327033209
      ]);
    }
  });

  // node_modules/@noble/hashes/esm/_u64.js
  function fromBig(n, le = false) {
    if (le)
      return { h: Number(n & U32_MASK64), l: Number(n >> _32n & U32_MASK64) };
    return { h: Number(n >> _32n & U32_MASK64) | 0, l: Number(n & U32_MASK64) | 0 };
  }
  function split(lst, le = false) {
    const len = lst.length;
    let Ah = new Uint32Array(len);
    let Al = new Uint32Array(len);
    for (let i2 = 0; i2 < len; i2++) {
      const { h, l } = fromBig(lst[i2], le);
      [Ah[i2], Al[i2]] = [h, l];
    }
    return [Ah, Al];
  }
  function add(Ah, Al, Bh, Bl) {
    const l = (Al >>> 0) + (Bl >>> 0);
    return { h: Ah + Bh + (l / 2 ** 32 | 0) | 0, l: l | 0 };
  }
  var U32_MASK64, _32n, shrSH, shrSL, rotrSH, rotrSL, rotrBH, rotrBL, add3L, add3H, add4L, add4H, add5L, add5H;
  var init_u64 = __esm({
    "node_modules/@noble/hashes/esm/_u64.js"() {
      U32_MASK64 = /* @__PURE__ */ BigInt(2 ** 32 - 1);
      _32n = /* @__PURE__ */ BigInt(32);
      shrSH = (h, _l, s) => h >>> s;
      shrSL = (h, l, s) => h << 32 - s | l >>> s;
      rotrSH = (h, l, s) => h >>> s | l << 32 - s;
      rotrSL = (h, l, s) => h << 32 - s | l >>> s;
      rotrBH = (h, l, s) => h << 64 - s | l >>> s - 32;
      rotrBL = (h, l, s) => h >>> s - 32 | l << 64 - s;
      add3L = (Al, Bl, Cl) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0);
      add3H = (low, Ah, Bh, Ch) => Ah + Bh + Ch + (low / 2 ** 32 | 0) | 0;
      add4L = (Al, Bl, Cl, Dl) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0) + (Dl >>> 0);
      add4H = (low, Ah, Bh, Ch, Dh) => Ah + Bh + Ch + Dh + (low / 2 ** 32 | 0) | 0;
      add5L = (Al, Bl, Cl, Dl, El) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0) + (Dl >>> 0) + (El >>> 0);
      add5H = (low, Ah, Bh, Ch, Dh, Eh) => Ah + Bh + Ch + Dh + Eh + (low / 2 ** 32 | 0) | 0;
    }
  });

  // node_modules/@noble/hashes/esm/sha2.js
  var K512, SHA512_Kh, SHA512_Kl, SHA512_W_H, SHA512_W_L, SHA512, sha512;
  var init_sha2 = __esm({
    "node_modules/@noble/hashes/esm/sha2.js"() {
      init_md();
      init_u64();
      init_utils2();
      K512 = /* @__PURE__ */ (() => split([
        "0x428a2f98d728ae22",
        "0x7137449123ef65cd",
        "0xb5c0fbcfec4d3b2f",
        "0xe9b5dba58189dbbc",
        "0x3956c25bf348b538",
        "0x59f111f1b605d019",
        "0x923f82a4af194f9b",
        "0xab1c5ed5da6d8118",
        "0xd807aa98a3030242",
        "0x12835b0145706fbe",
        "0x243185be4ee4b28c",
        "0x550c7dc3d5ffb4e2",
        "0x72be5d74f27b896f",
        "0x80deb1fe3b1696b1",
        "0x9bdc06a725c71235",
        "0xc19bf174cf692694",
        "0xe49b69c19ef14ad2",
        "0xefbe4786384f25e3",
        "0x0fc19dc68b8cd5b5",
        "0x240ca1cc77ac9c65",
        "0x2de92c6f592b0275",
        "0x4a7484aa6ea6e483",
        "0x5cb0a9dcbd41fbd4",
        "0x76f988da831153b5",
        "0x983e5152ee66dfab",
        "0xa831c66d2db43210",
        "0xb00327c898fb213f",
        "0xbf597fc7beef0ee4",
        "0xc6e00bf33da88fc2",
        "0xd5a79147930aa725",
        "0x06ca6351e003826f",
        "0x142929670a0e6e70",
        "0x27b70a8546d22ffc",
        "0x2e1b21385c26c926",
        "0x4d2c6dfc5ac42aed",
        "0x53380d139d95b3df",
        "0x650a73548baf63de",
        "0x766a0abb3c77b2a8",
        "0x81c2c92e47edaee6",
        "0x92722c851482353b",
        "0xa2bfe8a14cf10364",
        "0xa81a664bbc423001",
        "0xc24b8b70d0f89791",
        "0xc76c51a30654be30",
        "0xd192e819d6ef5218",
        "0xd69906245565a910",
        "0xf40e35855771202a",
        "0x106aa07032bbd1b8",
        "0x19a4c116b8d2d0c8",
        "0x1e376c085141ab53",
        "0x2748774cdf8eeb99",
        "0x34b0bcb5e19b48a8",
        "0x391c0cb3c5c95a63",
        "0x4ed8aa4ae3418acb",
        "0x5b9cca4f7763e373",
        "0x682e6ff3d6b2b8a3",
        "0x748f82ee5defb2fc",
        "0x78a5636f43172f60",
        "0x84c87814a1f0ab72",
        "0x8cc702081a6439ec",
        "0x90befffa23631e28",
        "0xa4506cebde82bde9",
        "0xbef9a3f7b2c67915",
        "0xc67178f2e372532b",
        "0xca273eceea26619c",
        "0xd186b8c721c0c207",
        "0xeada7dd6cde0eb1e",
        "0xf57d4f7fee6ed178",
        "0x06f067aa72176fba",
        "0x0a637dc5a2c898a6",
        "0x113f9804bef90dae",
        "0x1b710b35131c471b",
        "0x28db77f523047d84",
        "0x32caab7b40c72493",
        "0x3c9ebe0a15c9bebc",
        "0x431d67c49c100d4c",
        "0x4cc5d4becb3e42b6",
        "0x597f299cfc657e2a",
        "0x5fcb6fab3ad6faec",
        "0x6c44198c4a475817"
      ].map((n) => BigInt(n))))();
      SHA512_Kh = /* @__PURE__ */ (() => K512[0])();
      SHA512_Kl = /* @__PURE__ */ (() => K512[1])();
      SHA512_W_H = /* @__PURE__ */ new Uint32Array(80);
      SHA512_W_L = /* @__PURE__ */ new Uint32Array(80);
      SHA512 = class extends HashMD {
        constructor(outputLen = 64) {
          super(128, outputLen, 16, false);
          this.Ah = SHA512_IV[0] | 0;
          this.Al = SHA512_IV[1] | 0;
          this.Bh = SHA512_IV[2] | 0;
          this.Bl = SHA512_IV[3] | 0;
          this.Ch = SHA512_IV[4] | 0;
          this.Cl = SHA512_IV[5] | 0;
          this.Dh = SHA512_IV[6] | 0;
          this.Dl = SHA512_IV[7] | 0;
          this.Eh = SHA512_IV[8] | 0;
          this.El = SHA512_IV[9] | 0;
          this.Fh = SHA512_IV[10] | 0;
          this.Fl = SHA512_IV[11] | 0;
          this.Gh = SHA512_IV[12] | 0;
          this.Gl = SHA512_IV[13] | 0;
          this.Hh = SHA512_IV[14] | 0;
          this.Hl = SHA512_IV[15] | 0;
        }
        // prettier-ignore
        get() {
          const { Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl } = this;
          return [Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl];
        }
        // prettier-ignore
        set(Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl) {
          this.Ah = Ah | 0;
          this.Al = Al | 0;
          this.Bh = Bh | 0;
          this.Bl = Bl | 0;
          this.Ch = Ch | 0;
          this.Cl = Cl | 0;
          this.Dh = Dh | 0;
          this.Dl = Dl | 0;
          this.Eh = Eh | 0;
          this.El = El | 0;
          this.Fh = Fh | 0;
          this.Fl = Fl | 0;
          this.Gh = Gh | 0;
          this.Gl = Gl | 0;
          this.Hh = Hh | 0;
          this.Hl = Hl | 0;
        }
        process(view, offset) {
          for (let i2 = 0; i2 < 16; i2++, offset += 4) {
            SHA512_W_H[i2] = view.getUint32(offset);
            SHA512_W_L[i2] = view.getUint32(offset += 4);
          }
          for (let i2 = 16; i2 < 80; i2++) {
            const W15h = SHA512_W_H[i2 - 15] | 0;
            const W15l = SHA512_W_L[i2 - 15] | 0;
            const s0h = rotrSH(W15h, W15l, 1) ^ rotrSH(W15h, W15l, 8) ^ shrSH(W15h, W15l, 7);
            const s0l = rotrSL(W15h, W15l, 1) ^ rotrSL(W15h, W15l, 8) ^ shrSL(W15h, W15l, 7);
            const W2h = SHA512_W_H[i2 - 2] | 0;
            const W2l = SHA512_W_L[i2 - 2] | 0;
            const s1h = rotrSH(W2h, W2l, 19) ^ rotrBH(W2h, W2l, 61) ^ shrSH(W2h, W2l, 6);
            const s1l = rotrSL(W2h, W2l, 19) ^ rotrBL(W2h, W2l, 61) ^ shrSL(W2h, W2l, 6);
            const SUMl = add4L(s0l, s1l, SHA512_W_L[i2 - 7], SHA512_W_L[i2 - 16]);
            const SUMh = add4H(SUMl, s0h, s1h, SHA512_W_H[i2 - 7], SHA512_W_H[i2 - 16]);
            SHA512_W_H[i2] = SUMh | 0;
            SHA512_W_L[i2] = SUMl | 0;
          }
          let { Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl } = this;
          for (let i2 = 0; i2 < 80; i2++) {
            const sigma1h = rotrSH(Eh, El, 14) ^ rotrSH(Eh, El, 18) ^ rotrBH(Eh, El, 41);
            const sigma1l = rotrSL(Eh, El, 14) ^ rotrSL(Eh, El, 18) ^ rotrBL(Eh, El, 41);
            const CHIh = Eh & Fh ^ ~Eh & Gh;
            const CHIl = El & Fl ^ ~El & Gl;
            const T1ll = add5L(Hl, sigma1l, CHIl, SHA512_Kl[i2], SHA512_W_L[i2]);
            const T1h = add5H(T1ll, Hh, sigma1h, CHIh, SHA512_Kh[i2], SHA512_W_H[i2]);
            const T1l = T1ll | 0;
            const sigma0h = rotrSH(Ah, Al, 28) ^ rotrBH(Ah, Al, 34) ^ rotrBH(Ah, Al, 39);
            const sigma0l = rotrSL(Ah, Al, 28) ^ rotrBL(Ah, Al, 34) ^ rotrBL(Ah, Al, 39);
            const MAJh = Ah & Bh ^ Ah & Ch ^ Bh & Ch;
            const MAJl = Al & Bl ^ Al & Cl ^ Bl & Cl;
            Hh = Gh | 0;
            Hl = Gl | 0;
            Gh = Fh | 0;
            Gl = Fl | 0;
            Fh = Eh | 0;
            Fl = El | 0;
            ({ h: Eh, l: El } = add(Dh | 0, Dl | 0, T1h | 0, T1l | 0));
            Dh = Ch | 0;
            Dl = Cl | 0;
            Ch = Bh | 0;
            Cl = Bl | 0;
            Bh = Ah | 0;
            Bl = Al | 0;
            const All = add3L(T1l, sigma0l, MAJl);
            Ah = add3H(All, T1h, sigma0h, MAJh);
            Al = All | 0;
          }
          ({ h: Ah, l: Al } = add(this.Ah | 0, this.Al | 0, Ah | 0, Al | 0));
          ({ h: Bh, l: Bl } = add(this.Bh | 0, this.Bl | 0, Bh | 0, Bl | 0));
          ({ h: Ch, l: Cl } = add(this.Ch | 0, this.Cl | 0, Ch | 0, Cl | 0));
          ({ h: Dh, l: Dl } = add(this.Dh | 0, this.Dl | 0, Dh | 0, Dl | 0));
          ({ h: Eh, l: El } = add(this.Eh | 0, this.El | 0, Eh | 0, El | 0));
          ({ h: Fh, l: Fl } = add(this.Fh | 0, this.Fl | 0, Fh | 0, Fl | 0));
          ({ h: Gh, l: Gl } = add(this.Gh | 0, this.Gl | 0, Gh | 0, Gl | 0));
          ({ h: Hh, l: Hl } = add(this.Hh | 0, this.Hl | 0, Hh | 0, Hl | 0));
          this.set(Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl);
        }
        roundClean() {
          clean2(SHA512_W_H, SHA512_W_L);
        }
        destroy() {
          clean2(this.buffer);
          this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        }
      };
      sha512 = /* @__PURE__ */ createHasher(() => new SHA512());
    }
  });

  // node_modules/@quirekit/lit-doc/dist/cipher-07CwhpbY.mjs
  async function yieldToOfficeHost(signal) {
    await new Promise((resolve) => setTimeout(resolve, 0));
    signal?.throwIfAborted();
  }
  function agilePayloadCipher(key, salt2, block) {
    return cbc(key, sha512(concatBytes2(salt2, block)).subarray(0, 16), { disablePadding: true });
  }
  var agileSegmentBytes, agileYieldBytes, agileHmacKeyBlock, agileHmacValueBlock;
  var init_cipher_07CwhpbY = __esm({
    "node_modules/@quirekit/lit-doc/dist/cipher-07CwhpbY.mjs"() {
      init_aes();
      init_sha2();
      init_utils2();
      agileSegmentBytes = 4096;
      agileYieldBytes = 512 * 1024;
      agileHmacKeyBlock = Uint8Array.of(95, 178, 173, 1, 12, 185, 225, 246);
      agileHmacValueBlock = Uint8Array.of(160, 103, 127, 2, 178, 44, 132, 51);
    }
  });

  // node_modules/@noble/hashes/esm/hmac.js
  var HMAC, hmac;
  var init_hmac = __esm({
    "node_modules/@noble/hashes/esm/hmac.js"() {
      init_utils2();
      HMAC = class extends Hash {
        constructor(hash, _key) {
          super();
          this.finished = false;
          this.destroyed = false;
          ahash(hash);
          const key = toBytes(_key);
          this.iHash = hash.create();
          if (typeof this.iHash.update !== "function")
            throw new Error("Expected instance of class which extends utils.Hash");
          this.blockLen = this.iHash.blockLen;
          this.outputLen = this.iHash.outputLen;
          const blockLen = this.blockLen;
          const pad = new Uint8Array(blockLen);
          pad.set(key.length > blockLen ? hash.create().update(key).digest() : key);
          for (let i2 = 0; i2 < pad.length; i2++)
            pad[i2] ^= 54;
          this.iHash.update(pad);
          this.oHash = hash.create();
          for (let i2 = 0; i2 < pad.length; i2++)
            pad[i2] ^= 54 ^ 92;
          this.oHash.update(pad);
          clean2(pad);
        }
        update(buf) {
          aexists(this);
          this.iHash.update(buf);
          return this;
        }
        digestInto(out) {
          aexists(this);
          abytes2(out, this.outputLen);
          this.finished = true;
          this.iHash.digestInto(out);
          this.oHash.update(out);
          this.oHash.digestInto(out);
          this.destroy();
        }
        digest() {
          const out = new Uint8Array(this.oHash.outputLen);
          this.digestInto(out);
          return out;
        }
        _cloneInto(to) {
          to || (to = Object.create(Object.getPrototypeOf(this), {}));
          const { oHash, iHash, finished, destroyed, blockLen, outputLen } = this;
          to = to;
          to.finished = finished;
          to.destroyed = destroyed;
          to.blockLen = blockLen;
          to.outputLen = outputLen;
          to.oHash = oHash._cloneInto(to.oHash);
          to.iHash = iHash._cloneInto(to.iHash);
          return to;
        }
        clone() {
          return this._cloneInto();
        }
        destroy() {
          this.destroyed = true;
          this.oHash.destroy();
          this.iHash.destroy();
        }
      };
      hmac = (hash, key, message) => new HMAC(hash, key).update(message).digest();
      hmac.create = (hash, key) => new HMAC(hash, key);
    }
  });

  // node_modules/@quirekit/lit-doc/dist/decrypt-C8OIMZp4.mjs
  var decrypt_C8OIMZp4_exports = {};
  __export(decrypt_C8OIMZp4_exports, {
    decryptAgilePackage: () => decryptAgilePackage
  });
  async function unwrapPackageKey(password, info, signal) {
    signal?.throwIfAborted();
    requireDoc(typeof password === "string", "invalid-input", "Expected an opening password string");
    const unicode2 = new Uint8Array(password.length * 2);
    const units = new DataView(unicode2.buffer);
    for (let i2 = 0; i2 < password.length; i2++) units.setUint16(i2 * 2, password.charCodeAt(i2), true);
    let hash = sha512.create().update(info.passwordSalt).update(unicode2).digest();
    unicode2.fill(0);
    const round = new Uint8Array(4 + hash.length);
    const counter = new DataView(round.buffer);
    for (let i2 = 0; i2 < info.spinCount; i2++) {
      counter.setUint32(0, i2, true);
      round.set(hash, 4);
      hash = sha512(round);
      if ((i2 + 1) % 2048 === 0) await yieldToOfficeHost(signal);
    }
    function unwrap(block, ciphertext) {
      return cbc(sha512(concatBytes2(hash, block)).subarray(0, 32), info.passwordSalt, { disablePadding: true }).decrypt(ciphertext);
    }
    requireDoc(equalBytes(sha512(unwrap(verifierBlock, info.verifier)), unwrap(verifierHashBlock, info.verifierHash)), "incorrect-password", "Incorrect Office opening password");
    return unwrap(packageKeyBlock, info.packageKey);
  }
  async function decryptAgilePackage(info, stream, length, password, signal) {
    const key = await unwrapPackageKey(password, info, signal);
    function decryptField(block, ciphertext) {
      return agilePayloadCipher(key, info.packageSalt, block).decrypt(ciphertext);
    }
    try {
      const mac = hmac.create(sha512, decryptField(agileHmacKeyBlock, info.hmacKey));
      for (let i2 = 0; i2 < stream.length; i2 += agileYieldBytes) {
        if (i2) await yieldToOfficeHost(signal);
        mac.update(stream.subarray(i2, i2 + agileYieldBytes));
      }
      requireDoc(equalBytes(mac.digest(), decryptField(agileHmacValueBlock, info.hmacValue)), "invalid-encryption", "Encrypted Office package integrity check failed");
      const bytes = new Uint8Array(length);
      const block = /* @__PURE__ */ new Uint8Array(4);
      const index = new DataView(block.buffer);
      for (let i2 = 0; i2 < length; i2 += agileSegmentBytes) {
        if (i2 && i2 % 524288 === 0) await yieldToOfficeHost(signal);
        index.setUint32(0, i2 / agileSegmentBytes, true);
        const clear = decryptField(block, stream.subarray(8 + i2, 8 + i2 + agileSegmentBytes));
        bytes.set(clear.subarray(0, length - i2), i2);
      }
      signal?.throwIfAborted();
      return {
        bytes,
        key
      };
    } catch (error) {
      key.fill(0);
      throw error;
    }
  }
  var verifierBlock, verifierHashBlock, packageKeyBlock;
  var init_decrypt_C8OIMZp4 = __esm({
    "node_modules/@quirekit/lit-doc/dist/decrypt-C8OIMZp4.mjs"() {
      init_limits_CKhYcXrZ();
      init_cipher_07CwhpbY();
      init_aes();
      init_utils();
      init_hmac();
      init_sha2();
      init_utils2();
      verifierBlock = Uint8Array.of(254, 167, 210, 118, 59, 75, 158, 121);
      verifierHashBlock = Uint8Array.of(215, 170, 15, 109, 48, 97, 52, 78);
      packageKeyBlock = Uint8Array.of(20, 110, 11, 231, 171, 172, 208, 214);
    }
  });

  // (disabled):fs
  var require_fs = __commonJS({
    "(disabled):fs"() {
    }
  });

  // node_modules/cfb/cfb.js
  var require_cfb = __commonJS({
    "node_modules/cfb/cfb.js"(exports, module) {
      var Base64_map = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
      function Base64_encode(input) {
        var o = "";
        var c1 = 0, c2 = 0, c3 = 0, e1 = 0, e2 = 0, e3 = 0, e4 = 0;
        for (var i2 = 0; i2 < input.length; ) {
          c1 = input.charCodeAt(i2++);
          e1 = c1 >> 2;
          c2 = input.charCodeAt(i2++);
          e2 = (c1 & 3) << 4 | c2 >> 4;
          c3 = input.charCodeAt(i2++);
          e3 = (c2 & 15) << 2 | c3 >> 6;
          e4 = c3 & 63;
          if (isNaN(c2)) e3 = e4 = 64;
          else if (isNaN(c3)) e4 = 64;
          o += Base64_map.charAt(e1) + Base64_map.charAt(e2) + Base64_map.charAt(e3) + Base64_map.charAt(e4);
        }
        return o;
      }
      function Base64_decode(input) {
        var o = "";
        var c1 = 0, c2 = 0, c3 = 0, e1 = 0, e2 = 0, e3 = 0, e4 = 0;
        input = input.replace(/[^\w\+\/\=]/g, "");
        for (var i2 = 0; i2 < input.length; ) {
          e1 = Base64_map.indexOf(input.charAt(i2++));
          e2 = Base64_map.indexOf(input.charAt(i2++));
          c1 = e1 << 2 | e2 >> 4;
          o += String.fromCharCode(c1);
          e3 = Base64_map.indexOf(input.charAt(i2++));
          c2 = (e2 & 15) << 4 | e3 >> 2;
          if (e3 !== 64) o += String.fromCharCode(c2);
          e4 = Base64_map.indexOf(input.charAt(i2++));
          c3 = (e3 & 3) << 6 | e4;
          if (e4 !== 64) o += String.fromCharCode(c3);
        }
        return o;
      }
      var has_buf = (function() {
        return typeof Buffer !== "undefined" && typeof process !== "undefined" && typeof process.versions !== "undefined" && !!process.versions.node;
      })();
      var Buffer_from = (function() {
        if (typeof Buffer !== "undefined") {
          var nbfs = !Buffer.from;
          if (!nbfs) try {
            Buffer.from("foo", "utf8");
          } catch (e) {
            nbfs = true;
          }
          return nbfs ? function(buf, enc) {
            return enc ? new Buffer(buf, enc) : new Buffer(buf);
          } : Buffer.from.bind(Buffer);
        }
        return function() {
        };
      })();
      function new_raw_buf(len) {
        if (has_buf) {
          if (Buffer.alloc) return Buffer.alloc(len);
          var b = new Buffer(len);
          b.fill(0);
          return b;
        }
        return typeof Uint8Array != "undefined" ? new Uint8Array(len) : new Array(len);
      }
      function new_unsafe_buf(len) {
        if (has_buf) return Buffer.allocUnsafe ? Buffer.allocUnsafe(len) : new Buffer(len);
        return typeof Uint8Array != "undefined" ? new Uint8Array(len) : new Array(len);
      }
      var s2a = function s2a2(s) {
        if (has_buf) return Buffer_from(s, "binary");
        return s.split("").map(function(x2) {
          return x2.charCodeAt(0) & 255;
        });
      };
      var chr0 = /\u0000/g;
      var chr1 = /[\u0001-\u0006]/g;
      var __toBuffer = function(bufs) {
        var x2 = [];
        for (var i2 = 0; i2 < bufs[0].length; ++i2) {
          x2.push.apply(x2, bufs[0][i2]);
        }
        return x2;
      };
      var ___toBuffer = __toBuffer;
      var __utf16le = function(b, s, e) {
        var ss = [];
        for (var i2 = s; i2 < e; i2 += 2) ss.push(String.fromCharCode(__readUInt16LE(b, i2)));
        return ss.join("").replace(chr0, "");
      };
      var ___utf16le = __utf16le;
      var __hexlify = function(b, s, l) {
        var ss = [];
        for (var i2 = s; i2 < s + l; ++i2) ss.push(("0" + b[i2].toString(16)).slice(-2));
        return ss.join("");
      };
      var ___hexlify = __hexlify;
      var __bconcat = function(bufs) {
        if (Array.isArray(bufs[0])) return [].concat.apply([], bufs);
        var maxlen = 0, i2 = 0;
        for (i2 = 0; i2 < bufs.length; ++i2) maxlen += bufs[i2].length;
        var o = new Uint8Array(maxlen);
        for (i2 = 0, maxlen = 0; i2 < bufs.length; maxlen += bufs[i2].length, ++i2) o.set(bufs[i2], maxlen);
        return o;
      };
      var bconcat = __bconcat;
      if (has_buf) {
        __utf16le = function(b, s, e) {
          if (!Buffer.isBuffer(b)) return ___utf16le(b, s, e);
          return b.toString("utf16le", s, e).replace(chr0, "");
        };
        __hexlify = function(b, s, l) {
          return Buffer.isBuffer(b) ? b.toString("hex", s, s + l) : ___hexlify(b, s, l);
        };
        __toBuffer = function(bufs) {
          return bufs[0].length > 0 && Buffer.isBuffer(bufs[0][0]) ? Buffer.concat(bufs[0]) : ___toBuffer(bufs);
        };
        s2a = function(s) {
          return Buffer_from(s, "binary");
        };
        bconcat = function(bufs) {
          return Buffer.isBuffer(bufs[0]) ? Buffer.concat(bufs) : __bconcat(bufs);
        };
      }
      var __readUInt8 = function(b, idx) {
        return b[idx];
      };
      var __readUInt16LE = function(b, idx) {
        return b[idx + 1] * (1 << 8) + b[idx];
      };
      var __readInt16LE = function(b, idx) {
        var u = b[idx + 1] * (1 << 8) + b[idx];
        return u < 32768 ? u : (65535 - u + 1) * -1;
      };
      var __readUInt32LE = function(b, idx) {
        return b[idx + 3] * (1 << 24) + (b[idx + 2] << 16) + (b[idx + 1] << 8) + b[idx];
      };
      var __readInt32LE = function(b, idx) {
        return (b[idx + 3] << 24) + (b[idx + 2] << 16) + (b[idx + 1] << 8) + b[idx];
      };
      function ReadShift(size, t) {
        var oI, oS, type = 0;
        switch (size) {
          case 1:
            oI = __readUInt8(this, this.l);
            break;
          case 2:
            oI = (t !== "i" ? __readUInt16LE : __readInt16LE)(this, this.l);
            break;
          case 4:
            oI = __readInt32LE(this, this.l);
            break;
          case 16:
            type = 2;
            oS = __hexlify(this, this.l, size);
        }
        this.l += size;
        if (type === 0) return oI;
        return oS;
      }
      var __writeUInt32LE = function(b, val, idx) {
        b[idx] = val & 255;
        b[idx + 1] = val >>> 8 & 255;
        b[idx + 2] = val >>> 16 & 255;
        b[idx + 3] = val >>> 24 & 255;
      };
      var __writeInt32LE = function(b, val, idx) {
        b[idx] = val & 255;
        b[idx + 1] = val >> 8 & 255;
        b[idx + 2] = val >> 16 & 255;
        b[idx + 3] = val >> 24 & 255;
      };
      function WriteShift(t, val, f) {
        var size = 0, i2 = 0;
        switch (f) {
          case "hex":
            for (; i2 < t; ++i2) {
              this[this.l++] = parseInt(val.slice(2 * i2, 2 * i2 + 2), 16) || 0;
            }
            return this;
          case "utf16le":
            var end = this.l + t;
            for (i2 = 0; i2 < Math.min(val.length, t); ++i2) {
              var cc = val.charCodeAt(i2);
              this[this.l++] = cc & 255;
              this[this.l++] = cc >> 8;
            }
            while (this.l < end) this[this.l++] = 0;
            return this;
        }
        switch (t) {
          case 1:
            size = 1;
            this[this.l] = val & 255;
            break;
          case 2:
            size = 2;
            this[this.l] = val & 255;
            val >>>= 8;
            this[this.l + 1] = val & 255;
            break;
          case 4:
            size = 4;
            __writeUInt32LE(this, val, this.l);
            break;
          case -4:
            size = 4;
            __writeInt32LE(this, val, this.l);
            break;
        }
        this.l += size;
        return this;
      }
      function CheckField(hexstr, fld) {
        var m = __hexlify(this, this.l, hexstr.length >> 1);
        if (m !== hexstr) throw new Error(fld + "Expected " + hexstr + " saw " + m);
        this.l += hexstr.length >> 1;
      }
      function prep_blob(blob, pos) {
        blob.l = pos;
        blob.read_shift = ReadShift;
        blob.chk = CheckField;
        blob.write_shift = WriteShift;
      }
      function new_buf(sz) {
        var o = new_raw_buf(sz);
        prep_blob(o, 0);
        return o;
      }
      var CRC32 = (function() {
        var CRC322 = {};
        CRC322.version = "1.2.1";
        function signed_crc_table() {
          var c = 0, table = new Array(256);
          for (var n = 0; n != 256; ++n) {
            c = n;
            c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
            c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
            c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
            c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
            c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
            c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
            c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
            c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
            table[n] = c;
          }
          return typeof Int32Array !== "undefined" ? new Int32Array(table) : table;
        }
        var T0 = signed_crc_table();
        function slice_by_16_tables(T) {
          var c = 0, v = 0, n = 0, table = typeof Int32Array !== "undefined" ? new Int32Array(4096) : new Array(4096);
          for (n = 0; n != 256; ++n) table[n] = T[n];
          for (n = 0; n != 256; ++n) {
            v = T[n];
            for (c = 256 + n; c < 4096; c += 256) v = table[c] = v >>> 8 ^ T[v & 255];
          }
          var out = [];
          for (n = 1; n != 16; ++n) out[n - 1] = typeof Int32Array !== "undefined" ? table.subarray(n * 256, n * 256 + 256) : table.slice(n * 256, n * 256 + 256);
          return out;
        }
        var TT = slice_by_16_tables(T0);
        var T1 = TT[0], T2 = TT[1], T3 = TT[2], T4 = TT[3], T5 = TT[4];
        var T6 = TT[5], T7 = TT[6], T8 = TT[7], T9 = TT[8], Ta = TT[9];
        var Tb = TT[10], Tc = TT[11], Td = TT[12], Te = TT[13], Tf = TT[14];
        function crc32_bstr(bstr, seed) {
          var C = seed ^ -1;
          for (var i2 = 0, L = bstr.length; i2 < L; ) C = C >>> 8 ^ T0[(C ^ bstr.charCodeAt(i2++)) & 255];
          return ~C;
        }
        function crc32_buf(B, seed) {
          var C = seed ^ -1, L = B.length - 15, i2 = 0;
          for (; i2 < L; ) C = Tf[B[i2++] ^ C & 255] ^ Te[B[i2++] ^ C >> 8 & 255] ^ Td[B[i2++] ^ C >> 16 & 255] ^ Tc[B[i2++] ^ C >>> 24] ^ Tb[B[i2++]] ^ Ta[B[i2++]] ^ T9[B[i2++]] ^ T8[B[i2++]] ^ T7[B[i2++]] ^ T6[B[i2++]] ^ T5[B[i2++]] ^ T4[B[i2++]] ^ T3[B[i2++]] ^ T2[B[i2++]] ^ T1[B[i2++]] ^ T0[B[i2++]];
          L += 15;
          while (i2 < L) C = C >>> 8 ^ T0[(C ^ B[i2++]) & 255];
          return ~C;
        }
        function crc32_str(str, seed) {
          var C = seed ^ -1;
          for (var i2 = 0, L = str.length, c = 0, d = 0; i2 < L; ) {
            c = str.charCodeAt(i2++);
            if (c < 128) {
              C = C >>> 8 ^ T0[(C ^ c) & 255];
            } else if (c < 2048) {
              C = C >>> 8 ^ T0[(C ^ (192 | c >> 6 & 31)) & 255];
              C = C >>> 8 ^ T0[(C ^ (128 | c & 63)) & 255];
            } else if (c >= 55296 && c < 57344) {
              c = (c & 1023) + 64;
              d = str.charCodeAt(i2++) & 1023;
              C = C >>> 8 ^ T0[(C ^ (240 | c >> 8 & 7)) & 255];
              C = C >>> 8 ^ T0[(C ^ (128 | c >> 2 & 63)) & 255];
              C = C >>> 8 ^ T0[(C ^ (128 | d >> 6 & 15 | (c & 3) << 4)) & 255];
              C = C >>> 8 ^ T0[(C ^ (128 | d & 63)) & 255];
            } else {
              C = C >>> 8 ^ T0[(C ^ (224 | c >> 12 & 15)) & 255];
              C = C >>> 8 ^ T0[(C ^ (128 | c >> 6 & 63)) & 255];
              C = C >>> 8 ^ T0[(C ^ (128 | c & 63)) & 255];
            }
          }
          return ~C;
        }
        CRC322.table = T0;
        CRC322.bstr = crc32_bstr;
        CRC322.buf = crc32_buf;
        CRC322.str = crc32_str;
        return CRC322;
      })();
      var CFB = (function _CFB() {
        var exports2 = {};
        exports2.version = "1.2.2";
        function namecmp(l, r) {
          var L = l.split("/"), R = r.split("/");
          for (var i3 = 0, c = 0, Z = Math.min(L.length, R.length); i3 < Z; ++i3) {
            if (c = L[i3].length - R[i3].length) return c;
            if (L[i3] != R[i3]) return L[i3] < R[i3] ? -1 : 1;
          }
          return L.length - R.length;
        }
        function dirname(p) {
          if (p.charAt(p.length - 1) == "/") return p.slice(0, -1).indexOf("/") === -1 ? p : dirname(p.slice(0, -1));
          var c = p.lastIndexOf("/");
          return c === -1 ? p : p.slice(0, c + 1);
        }
        function filename(p) {
          if (p.charAt(p.length - 1) == "/") return filename(p.slice(0, -1));
          var c = p.lastIndexOf("/");
          return c === -1 ? p : p.slice(c + 1);
        }
        function write_dos_date(buf, date) {
          if (typeof date === "string") date = new Date(date);
          var hms = date.getHours();
          hms = hms << 6 | date.getMinutes();
          hms = hms << 5 | date.getSeconds() >>> 1;
          buf.write_shift(2, hms);
          var ymd = date.getFullYear() - 1980;
          ymd = ymd << 4 | date.getMonth() + 1;
          ymd = ymd << 5 | date.getDate();
          buf.write_shift(2, ymd);
        }
        function parse_dos_date(buf) {
          var hms = buf.read_shift(2) & 65535;
          var ymd = buf.read_shift(2) & 65535;
          var val = /* @__PURE__ */ new Date();
          var d = ymd & 31;
          ymd >>>= 5;
          var m = ymd & 15;
          ymd >>>= 4;
          val.setMilliseconds(0);
          val.setFullYear(ymd + 1980);
          val.setMonth(m - 1);
          val.setDate(d);
          var S = hms & 31;
          hms >>>= 5;
          var M = hms & 63;
          hms >>>= 6;
          val.setHours(hms);
          val.setMinutes(M);
          val.setSeconds(S << 1);
          return val;
        }
        function parse_extra_field(blob) {
          prep_blob(blob, 0);
          var o = {};
          var flags = 0;
          while (blob.l <= blob.length - 4) {
            var type = blob.read_shift(2);
            var sz = blob.read_shift(2), tgt = blob.l + sz;
            var p = {};
            switch (type) {
              /* UNIX-style Timestamps */
              case 21589:
                {
                  flags = blob.read_shift(1);
                  if (flags & 1) p.mtime = blob.read_shift(4);
                  if (sz > 5) {
                    if (flags & 2) p.atime = blob.read_shift(4);
                    if (flags & 4) p.ctime = blob.read_shift(4);
                  }
                  if (p.mtime) p.mt = new Date(p.mtime * 1e3);
                }
                break;
            }
            blob.l = tgt;
            o[type] = p;
          }
          return o;
        }
        var fs;
        function get_fs() {
          return fs || (fs = require_fs());
        }
        function parse(file, options) {
          if (file[0] == 80 && file[1] == 75) return parse_zip(file, options);
          if ((file[0] | 32) == 109 && (file[1] | 32) == 105) return parse_mad(file, options);
          if (file.length < 512) throw new Error("CFB file size " + file.length + " < 512");
          var mver = 3;
          var ssz = 512;
          var nmfs = 0;
          var difat_sec_cnt = 0;
          var dir_start = 0;
          var minifat_start = 0;
          var difat_start = 0;
          var fat_addrs = [];
          var blob = file.slice(0, 512);
          prep_blob(blob, 0);
          var mv = check_get_mver(blob);
          mver = mv[0];
          switch (mver) {
            case 3:
              ssz = 512;
              break;
            case 4:
              ssz = 4096;
              break;
            case 0:
              if (mv[1] == 0) return parse_zip(file, options);
            /* falls through */
            default:
              throw new Error("Major Version: Expected 3 or 4 saw " + mver);
          }
          if (ssz !== 512) {
            blob = file.slice(0, ssz);
            prep_blob(
              blob,
              28
              /* blob.l */
            );
          }
          var header = file.slice(0, ssz);
          check_shifts(blob, mver);
          var dir_cnt = blob.read_shift(4, "i");
          if (mver === 3 && dir_cnt !== 0) throw new Error("# Directory Sectors: Expected 0 saw " + dir_cnt);
          blob.l += 4;
          dir_start = blob.read_shift(4, "i");
          blob.l += 4;
          blob.chk("00100000", "Mini Stream Cutoff Size: ");
          minifat_start = blob.read_shift(4, "i");
          nmfs = blob.read_shift(4, "i");
          difat_start = blob.read_shift(4, "i");
          difat_sec_cnt = blob.read_shift(4, "i");
          for (var q2 = -1, j = 0; j < 109; ++j) {
            q2 = blob.read_shift(4, "i");
            if (q2 < 0) break;
            fat_addrs[j] = q2;
          }
          var sectors = sectorify(file, ssz);
          sleuth_fat(difat_start, difat_sec_cnt, sectors, ssz, fat_addrs);
          var sector_list = make_sector_list(sectors, dir_start, fat_addrs, ssz);
          sector_list[dir_start].name = "!Directory";
          if (nmfs > 0 && minifat_start !== ENDOFCHAIN) sector_list[minifat_start].name = "!MiniFAT";
          sector_list[fat_addrs[0]].name = "!FAT";
          sector_list.fat_addrs = fat_addrs;
          sector_list.ssz = ssz;
          var files = {}, Paths = [], FileIndex = [], FullPaths = [];
          read_directory(dir_start, sector_list, sectors, Paths, nmfs, files, FileIndex, minifat_start);
          build_full_paths(FileIndex, FullPaths, Paths);
          Paths.shift();
          var o = {
            FileIndex,
            FullPaths
          };
          if (options && options.raw) o.raw = { header, sectors };
          return o;
        }
        function check_get_mver(blob) {
          if (blob[blob.l] == 80 && blob[blob.l + 1] == 75) return [0, 0];
          blob.chk(HEADER_SIGNATURE, "Header Signature: ");
          blob.l += 16;
          var mver = blob.read_shift(2, "u");
          return [blob.read_shift(2, "u"), mver];
        }
        function check_shifts(blob, mver) {
          var shift = 9;
          blob.l += 2;
          switch (shift = blob.read_shift(2)) {
            case 9:
              if (mver != 3) throw new Error("Sector Shift: Expected 9 saw " + shift);
              break;
            case 12:
              if (mver != 4) throw new Error("Sector Shift: Expected 12 saw " + shift);
              break;
            default:
              throw new Error("Sector Shift: Expected 9 or 12 saw " + shift);
          }
          blob.chk("0600", "Mini Sector Shift: ");
          blob.chk("000000000000", "Reserved: ");
        }
        function sectorify(file, ssz) {
          var nsectors = Math.ceil(file.length / ssz) - 1;
          var sectors = [];
          for (var i3 = 1; i3 < nsectors; ++i3) sectors[i3 - 1] = file.slice(i3 * ssz, (i3 + 1) * ssz);
          sectors[nsectors - 1] = file.slice(nsectors * ssz);
          return sectors;
        }
        function build_full_paths(FI, FP, Paths) {
          var i3 = 0, L = 0, R = 0, C = 0, j = 0, pl = Paths.length;
          var dad = [], q2 = [];
          for (; i3 < pl; ++i3) {
            dad[i3] = q2[i3] = i3;
            FP[i3] = Paths[i3];
          }
          for (; j < q2.length; ++j) {
            i3 = q2[j];
            L = FI[i3].L;
            R = FI[i3].R;
            C = FI[i3].C;
            if (dad[i3] === i3) {
              if (L !== -1 && dad[L] !== L) dad[i3] = dad[L];
              if (R !== -1 && dad[R] !== R) dad[i3] = dad[R];
            }
            if (C !== -1) dad[C] = i3;
            if (L !== -1 && i3 != dad[i3]) {
              dad[L] = dad[i3];
              if (q2.lastIndexOf(L) < j) q2.push(L);
            }
            if (R !== -1 && i3 != dad[i3]) {
              dad[R] = dad[i3];
              if (q2.lastIndexOf(R) < j) q2.push(R);
            }
          }
          for (i3 = 1; i3 < pl; ++i3) if (dad[i3] === i3) {
            if (R !== -1 && dad[R] !== R) dad[i3] = dad[R];
            else if (L !== -1 && dad[L] !== L) dad[i3] = dad[L];
          }
          for (i3 = 1; i3 < pl; ++i3) {
            if (FI[i3].type === 0) continue;
            j = i3;
            if (j != dad[j]) do {
              j = dad[j];
              FP[i3] = FP[j] + "/" + FP[i3];
            } while (j !== 0 && -1 !== dad[j] && j != dad[j]);
            dad[i3] = -1;
          }
          FP[0] += "/";
          for (i3 = 1; i3 < pl; ++i3) {
            if (FI[i3].type !== 2) FP[i3] += "/";
          }
        }
        function get_mfat_entry(entry, payload, mini) {
          var start = entry.start, size = entry.size;
          var o = [];
          var idx = start;
          while (mini && size > 0 && idx >= 0) {
            o.push(payload.slice(idx * MSSZ, idx * MSSZ + MSSZ));
            size -= MSSZ;
            idx = __readInt32LE(mini, idx * 4);
          }
          if (o.length === 0) return new_buf(0);
          return bconcat(o).slice(0, entry.size);
        }
        function sleuth_fat(idx, cnt, sectors, ssz, fat_addrs) {
          var q2 = ENDOFCHAIN;
          if (idx === ENDOFCHAIN) {
            if (cnt !== 0) throw new Error("DIFAT chain shorter than expected");
          } else if (idx !== -1) {
            var sector = sectors[idx], m = (ssz >>> 2) - 1;
            if (!sector) return;
            for (var i3 = 0; i3 < m; ++i3) {
              if ((q2 = __readInt32LE(sector, i3 * 4)) === ENDOFCHAIN) break;
              fat_addrs.push(q2);
            }
            if (cnt >= 1) sleuth_fat(__readInt32LE(sector, ssz - 4), cnt - 1, sectors, ssz, fat_addrs);
          }
        }
        function get_sector_list(sectors, start, fat_addrs, ssz, chkd) {
          var buf = [], buf_chain = [];
          if (!chkd) chkd = [];
          var modulus = ssz - 1, j = 0, jj = 0;
          for (j = start; j >= 0; ) {
            chkd[j] = true;
            buf[buf.length] = j;
            buf_chain.push(sectors[j]);
            var addr = fat_addrs[Math.floor(j * 4 / ssz)];
            jj = j * 4 & modulus;
            if (ssz < 4 + jj) throw new Error("FAT boundary crossed: " + j + " 4 " + ssz);
            if (!sectors[addr]) break;
            j = __readInt32LE(sectors[addr], jj);
          }
          return { nodes: buf, data: __toBuffer([buf_chain]) };
        }
        function make_sector_list(sectors, dir_start, fat_addrs, ssz) {
          var sl = sectors.length, sector_list = [];
          var chkd = [], buf = [], buf_chain = [];
          var modulus = ssz - 1, i3 = 0, j = 0, k = 0, jj = 0;
          for (i3 = 0; i3 < sl; ++i3) {
            buf = [];
            k = i3 + dir_start;
            if (k >= sl) k -= sl;
            if (chkd[k]) continue;
            buf_chain = [];
            var seen = [];
            for (j = k; j >= 0; ) {
              seen[j] = true;
              chkd[j] = true;
              buf[buf.length] = j;
              buf_chain.push(sectors[j]);
              var addr = fat_addrs[Math.floor(j * 4 / ssz)];
              jj = j * 4 & modulus;
              if (ssz < 4 + jj) throw new Error("FAT boundary crossed: " + j + " 4 " + ssz);
              if (!sectors[addr]) break;
              j = __readInt32LE(sectors[addr], jj);
              if (seen[j]) break;
            }
            sector_list[k] = { nodes: buf, data: __toBuffer([buf_chain]) };
          }
          return sector_list;
        }
        function read_directory(dir_start, sector_list, sectors, Paths, nmfs, files, FileIndex, mini) {
          var minifat_store = 0, pl = Paths.length ? 2 : 0;
          var sector = sector_list[dir_start].data;
          var i3 = 0, namelen = 0, name;
          for (; i3 < sector.length; i3 += 128) {
            var blob = sector.slice(i3, i3 + 128);
            prep_blob(blob, 64);
            namelen = blob.read_shift(2);
            name = __utf16le(blob, 0, namelen - pl);
            Paths.push(name);
            var o = {
              name,
              type: blob.read_shift(1),
              color: blob.read_shift(1),
              L: blob.read_shift(4, "i"),
              R: blob.read_shift(4, "i"),
              C: blob.read_shift(4, "i"),
              clsid: blob.read_shift(16),
              state: blob.read_shift(4, "i"),
              start: 0,
              size: 0
            };
            var ctime = blob.read_shift(2) + blob.read_shift(2) + blob.read_shift(2) + blob.read_shift(2);
            if (ctime !== 0) o.ct = read_date(blob, blob.l - 8);
            var mtime = blob.read_shift(2) + blob.read_shift(2) + blob.read_shift(2) + blob.read_shift(2);
            if (mtime !== 0) o.mt = read_date(blob, blob.l - 8);
            o.start = blob.read_shift(4, "i");
            o.size = blob.read_shift(4, "i");
            if (o.size < 0 && o.start < 0) {
              o.size = o.type = 0;
              o.start = ENDOFCHAIN;
              o.name = "";
            }
            if (o.type === 5) {
              minifat_store = o.start;
              if (nmfs > 0 && minifat_store !== ENDOFCHAIN) sector_list[minifat_store].name = "!StreamData";
            } else if (o.size >= 4096) {
              o.storage = "fat";
              if (sector_list[o.start] === void 0) sector_list[o.start] = get_sector_list(sectors, o.start, sector_list.fat_addrs, sector_list.ssz);
              sector_list[o.start].name = o.name;
              o.content = sector_list[o.start].data.slice(0, o.size);
            } else {
              o.storage = "minifat";
              if (o.size < 0) o.size = 0;
              else if (minifat_store !== ENDOFCHAIN && o.start !== ENDOFCHAIN && sector_list[minifat_store]) {
                o.content = get_mfat_entry(o, sector_list[minifat_store].data, (sector_list[mini] || {}).data);
              }
            }
            if (o.content) prep_blob(o.content, 0);
            files[name] = o;
            FileIndex.push(o);
          }
        }
        function read_date(blob, offset) {
          return new Date((__readUInt32LE(blob, offset + 4) / 1e7 * Math.pow(2, 32) + __readUInt32LE(blob, offset) / 1e7 - 11644473600) * 1e3);
        }
        function read_file(filename2, options) {
          get_fs();
          return parse(fs.readFileSync(filename2), options);
        }
        function read(blob, options) {
          var type = options && options.type;
          if (!type) {
            if (has_buf && Buffer.isBuffer(blob)) type = "buffer";
          }
          switch (type || "base64") {
            case "file":
              return read_file(blob, options);
            case "base64":
              return parse(s2a(Base64_decode(blob)), options);
            case "binary":
              return parse(s2a(blob), options);
          }
          return parse(blob, options);
        }
        function init_cfb(cfb, opts) {
          var o = opts || {}, root = o.root || "Root Entry";
          if (!cfb.FullPaths) cfb.FullPaths = [];
          if (!cfb.FileIndex) cfb.FileIndex = [];
          if (cfb.FullPaths.length !== cfb.FileIndex.length) throw new Error("inconsistent CFB structure");
          if (cfb.FullPaths.length === 0) {
            cfb.FullPaths[0] = root + "/";
            cfb.FileIndex[0] = { name: root, type: 5 };
          }
          if (o.CLSID) cfb.FileIndex[0].clsid = o.CLSID;
          seed_cfb(cfb);
        }
        function seed_cfb(cfb) {
          var nm = "\x01Sh33tJ5";
          if (CFB.find(cfb, "/" + nm)) return;
          var p = new_buf(4);
          p[0] = 55;
          p[1] = p[3] = 50;
          p[2] = 54;
          cfb.FileIndex.push({ name: nm, type: 2, content: p, size: 4, L: 69, R: 69, C: 69 });
          cfb.FullPaths.push(cfb.FullPaths[0] + nm);
          rebuild_cfb(cfb);
        }
        function rebuild_cfb(cfb, f) {
          init_cfb(cfb);
          var gc = false, s = false;
          for (var i3 = cfb.FullPaths.length - 1; i3 >= 0; --i3) {
            var _file = cfb.FileIndex[i3];
            switch (_file.type) {
              case 0:
                if (s) gc = true;
                else {
                  cfb.FileIndex.pop();
                  cfb.FullPaths.pop();
                }
                break;
              case 1:
              case 2:
              case 5:
                s = true;
                if (isNaN(_file.R * _file.L * _file.C)) gc = true;
                if (_file.R > -1 && _file.L > -1 && _file.R == _file.L) gc = true;
                break;
              default:
                gc = true;
                break;
            }
          }
          if (!gc && !f) return;
          var now = new Date(1987, 1, 19), j = 0;
          var fullPaths = Object.create ? /* @__PURE__ */ Object.create(null) : {};
          var data = [];
          for (i3 = 0; i3 < cfb.FullPaths.length; ++i3) {
            fullPaths[cfb.FullPaths[i3]] = true;
            if (cfb.FileIndex[i3].type === 0) continue;
            data.push([cfb.FullPaths[i3], cfb.FileIndex[i3]]);
          }
          for (i3 = 0; i3 < data.length; ++i3) {
            var dad = dirname(data[i3][0]);
            s = fullPaths[dad];
            while (!s) {
              while (dirname(dad) && !fullPaths[dirname(dad)]) dad = dirname(dad);
              data.push([dad, {
                name: filename(dad).replace("/", ""),
                type: 1,
                clsid: HEADER_CLSID,
                ct: now,
                mt: now,
                content: null
              }]);
              fullPaths[dad] = true;
              dad = dirname(data[i3][0]);
              s = fullPaths[dad];
            }
          }
          data.sort(function(x2, y) {
            return namecmp(x2[0], y[0]);
          });
          cfb.FullPaths = [];
          cfb.FileIndex = [];
          for (i3 = 0; i3 < data.length; ++i3) {
            cfb.FullPaths[i3] = data[i3][0];
            cfb.FileIndex[i3] = data[i3][1];
          }
          for (i3 = 0; i3 < data.length; ++i3) {
            var elt = cfb.FileIndex[i3];
            var nm = cfb.FullPaths[i3];
            elt.name = filename(nm).replace("/", "");
            elt.L = elt.R = elt.C = -(elt.color = 1);
            elt.size = elt.content ? elt.content.length : 0;
            elt.start = 0;
            elt.clsid = elt.clsid || HEADER_CLSID;
            if (i3 === 0) {
              elt.C = data.length > 1 ? 1 : -1;
              elt.size = 0;
              elt.type = 5;
            } else if (nm.slice(-1) == "/") {
              for (j = i3 + 1; j < data.length; ++j) if (dirname(cfb.FullPaths[j]) == nm) break;
              elt.C = j >= data.length ? -1 : j;
              for (j = i3 + 1; j < data.length; ++j) if (dirname(cfb.FullPaths[j]) == dirname(nm)) break;
              elt.R = j >= data.length ? -1 : j;
              elt.type = 1;
            } else {
              if (dirname(cfb.FullPaths[i3 + 1] || "") == dirname(nm)) elt.R = i3 + 1;
              elt.type = 2;
            }
          }
        }
        function _write(cfb, options) {
          var _opts = options || {};
          if (_opts.fileType == "mad") return write_mad(cfb, _opts);
          rebuild_cfb(cfb);
          switch (_opts.fileType) {
            case "zip":
              return write_zip(cfb, _opts);
          }
          var L = (function(cfb2) {
            var mini_size = 0, fat_size = 0;
            for (var i4 = 0; i4 < cfb2.FileIndex.length; ++i4) {
              var file2 = cfb2.FileIndex[i4];
              if (!file2.content) continue;
              var flen2 = file2.content.length;
              if (flen2 > 0) {
                if (flen2 < 4096) mini_size += flen2 + 63 >> 6;
                else fat_size += flen2 + 511 >> 9;
              }
            }
            var dir_cnt = cfb2.FullPaths.length + 3 >> 2;
            var mini_cnt = mini_size + 7 >> 3;
            var mfat_cnt = mini_size + 127 >> 7;
            var fat_base = mini_cnt + fat_size + dir_cnt + mfat_cnt;
            var fat_cnt = fat_base + 127 >> 7;
            var difat_cnt = fat_cnt <= 109 ? 0 : Math.ceil((fat_cnt - 109) / 127);
            while (fat_base + fat_cnt + difat_cnt + 127 >> 7 > fat_cnt) difat_cnt = ++fat_cnt <= 109 ? 0 : Math.ceil((fat_cnt - 109) / 127);
            var L2 = [1, difat_cnt, fat_cnt, mfat_cnt, dir_cnt, fat_size, mini_size, 0];
            cfb2.FileIndex[0].size = mini_size << 6;
            L2[7] = (cfb2.FileIndex[0].start = L2[0] + L2[1] + L2[2] + L2[3] + L2[4] + L2[5]) + (L2[6] + 7 >> 3);
            return L2;
          })(cfb);
          var o = new_buf(L[7] << 9);
          var i3 = 0, T = 0;
          {
            for (i3 = 0; i3 < 8; ++i3) o.write_shift(1, HEADER_SIG[i3]);
            for (i3 = 0; i3 < 8; ++i3) o.write_shift(2, 0);
            o.write_shift(2, 62);
            o.write_shift(2, 3);
            o.write_shift(2, 65534);
            o.write_shift(2, 9);
            o.write_shift(2, 6);
            for (i3 = 0; i3 < 3; ++i3) o.write_shift(2, 0);
            o.write_shift(4, 0);
            o.write_shift(4, L[2]);
            o.write_shift(4, L[0] + L[1] + L[2] + L[3] - 1);
            o.write_shift(4, 0);
            o.write_shift(4, 1 << 12);
            o.write_shift(4, L[3] ? L[0] + L[1] + L[2] - 1 : ENDOFCHAIN);
            o.write_shift(4, L[3]);
            o.write_shift(-4, L[1] ? L[0] - 1 : ENDOFCHAIN);
            o.write_shift(4, L[1]);
            for (i3 = 0; i3 < 109; ++i3) o.write_shift(-4, i3 < L[2] ? L[1] + i3 : -1);
          }
          if (L[1]) {
            for (T = 0; T < L[1]; ++T) {
              for (; i3 < 236 + T * 127; ++i3) o.write_shift(-4, i3 < L[2] ? L[1] + i3 : -1);
              o.write_shift(-4, T === L[1] - 1 ? ENDOFCHAIN : T + 1);
            }
          }
          var chainit = function(w) {
            for (T += w; i3 < T - 1; ++i3) o.write_shift(-4, i3 + 1);
            if (w) {
              ++i3;
              o.write_shift(-4, ENDOFCHAIN);
            }
          };
          T = i3 = 0;
          for (T += L[1]; i3 < T; ++i3) o.write_shift(-4, consts.DIFSECT);
          for (T += L[2]; i3 < T; ++i3) o.write_shift(-4, consts.FATSECT);
          chainit(L[3]);
          chainit(L[4]);
          var j = 0, flen = 0;
          var file = cfb.FileIndex[0];
          for (; j < cfb.FileIndex.length; ++j) {
            file = cfb.FileIndex[j];
            if (!file.content) continue;
            flen = file.content.length;
            if (flen < 4096) continue;
            file.start = T;
            chainit(flen + 511 >> 9);
          }
          chainit(L[6] + 7 >> 3);
          while (o.l & 511) o.write_shift(-4, consts.ENDOFCHAIN);
          T = i3 = 0;
          for (j = 0; j < cfb.FileIndex.length; ++j) {
            file = cfb.FileIndex[j];
            if (!file.content) continue;
            flen = file.content.length;
            if (!flen || flen >= 4096) continue;
            file.start = T;
            chainit(flen + 63 >> 6);
          }
          while (o.l & 511) o.write_shift(-4, consts.ENDOFCHAIN);
          for (i3 = 0; i3 < L[4] << 2; ++i3) {
            var nm = cfb.FullPaths[i3];
            if (!nm || nm.length === 0) {
              for (j = 0; j < 17; ++j) o.write_shift(4, 0);
              for (j = 0; j < 3; ++j) o.write_shift(4, -1);
              for (j = 0; j < 12; ++j) o.write_shift(4, 0);
              continue;
            }
            file = cfb.FileIndex[i3];
            if (i3 === 0) file.start = file.size ? file.start - 1 : ENDOFCHAIN;
            var _nm = i3 === 0 && _opts.root || file.name;
            if (_nm.length > 32) {
              console.error("Name " + _nm + " will be truncated to " + _nm.slice(0, 32));
              _nm = _nm.slice(0, 32);
            }
            flen = 2 * (_nm.length + 1);
            o.write_shift(64, _nm, "utf16le");
            o.write_shift(2, flen);
            o.write_shift(1, file.type);
            o.write_shift(1, file.color);
            o.write_shift(-4, file.L);
            o.write_shift(-4, file.R);
            o.write_shift(-4, file.C);
            if (!file.clsid) for (j = 0; j < 4; ++j) o.write_shift(4, 0);
            else o.write_shift(16, file.clsid, "hex");
            o.write_shift(4, file.state || 0);
            o.write_shift(4, 0);
            o.write_shift(4, 0);
            o.write_shift(4, 0);
            o.write_shift(4, 0);
            o.write_shift(4, file.start);
            o.write_shift(4, file.size);
            o.write_shift(4, 0);
          }
          for (i3 = 1; i3 < cfb.FileIndex.length; ++i3) {
            file = cfb.FileIndex[i3];
            if (file.size >= 4096) {
              o.l = file.start + 1 << 9;
              if (has_buf && Buffer.isBuffer(file.content)) {
                file.content.copy(o, o.l, 0, file.size);
                o.l += file.size + 511 & -512;
              } else {
                for (j = 0; j < file.size; ++j) o.write_shift(1, file.content[j]);
                for (; j & 511; ++j) o.write_shift(1, 0);
              }
            }
          }
          for (i3 = 1; i3 < cfb.FileIndex.length; ++i3) {
            file = cfb.FileIndex[i3];
            if (file.size > 0 && file.size < 4096) {
              if (has_buf && Buffer.isBuffer(file.content)) {
                file.content.copy(o, o.l, 0, file.size);
                o.l += file.size + 63 & -64;
              } else {
                for (j = 0; j < file.size; ++j) o.write_shift(1, file.content[j]);
                for (; j & 63; ++j) o.write_shift(1, 0);
              }
            }
          }
          if (has_buf) {
            o.l = o.length;
          } else {
            while (o.l < o.length) o.write_shift(1, 0);
          }
          return o;
        }
        function find(cfb, path) {
          var UCFullPaths = cfb.FullPaths.map(function(x2) {
            return x2.toUpperCase();
          });
          var UCPaths = UCFullPaths.map(function(x2) {
            var y = x2.split("/");
            return y[y.length - (x2.slice(-1) == "/" ? 2 : 1)];
          });
          var k = false;
          if (path.charCodeAt(0) === 47) {
            k = true;
            path = UCFullPaths[0].slice(0, -1) + path;
          } else k = path.indexOf("/") !== -1;
          var UCPath = path.toUpperCase();
          var w = k === true ? UCFullPaths.indexOf(UCPath) : UCPaths.indexOf(UCPath);
          if (w !== -1) return cfb.FileIndex[w];
          var m = !UCPath.match(chr1);
          UCPath = UCPath.replace(chr0, "");
          if (m) UCPath = UCPath.replace(chr1, "!");
          for (w = 0; w < UCFullPaths.length; ++w) {
            if ((m ? UCFullPaths[w].replace(chr1, "!") : UCFullPaths[w]).replace(chr0, "") == UCPath) return cfb.FileIndex[w];
            if ((m ? UCPaths[w].replace(chr1, "!") : UCPaths[w]).replace(chr0, "") == UCPath) return cfb.FileIndex[w];
          }
          return null;
        }
        var MSSZ = 64;
        var ENDOFCHAIN = -2;
        var HEADER_SIGNATURE = "d0cf11e0a1b11ae1";
        var HEADER_SIG = [208, 207, 17, 224, 161, 177, 26, 225];
        var HEADER_CLSID = "00000000000000000000000000000000";
        var consts = {
          /* 2.1 Compund File Sector Numbers and Types */
          MAXREGSECT: -6,
          DIFSECT: -4,
          FATSECT: -3,
          ENDOFCHAIN,
          FREESECT: -1,
          /* 2.2 Compound File Header */
          HEADER_SIGNATURE,
          HEADER_MINOR_VERSION: "3e00",
          MAXREGSID: -6,
          NOSTREAM: -1,
          HEADER_CLSID,
          /* 2.6.1 Compound File Directory Entry */
          EntryTypes: ["unknown", "storage", "stream", "lockbytes", "property", "root"]
        };
        function write_file(cfb, filename2, options) {
          get_fs();
          var o = _write(cfb, options);
          fs.writeFileSync(filename2, o);
        }
        function a2s(o) {
          var out = new Array(o.length);
          for (var i3 = 0; i3 < o.length; ++i3) out[i3] = String.fromCharCode(o[i3]);
          return out.join("");
        }
        function write2(cfb, options) {
          var o = _write(cfb, options);
          switch (options && options.type || "buffer") {
            case "file":
              get_fs();
              fs.writeFileSync(options.filename, o);
              return o;
            case "binary":
              return typeof o == "string" ? o : a2s(o);
            case "base64":
              return Base64_encode(typeof o == "string" ? o : a2s(o));
            case "buffer":
              if (has_buf) return Buffer.isBuffer(o) ? o : Buffer_from(o);
            /* falls through */
            case "array":
              return typeof o == "string" ? s2a(o) : o;
          }
          return o;
        }
        var _zlib;
        function use_zlib(zlib) {
          try {
            var InflateRaw = zlib.InflateRaw;
            var InflRaw = new InflateRaw();
            InflRaw._processChunk(new Uint8Array([3, 0]), InflRaw._finishFlushFlag);
            if (InflRaw.bytesRead) _zlib = zlib;
            else throw new Error("zlib does not expose bytesRead");
          } catch (e) {
            console.error("cannot use native zlib: " + (e.message || e));
          }
        }
        function _inflateRawSync(payload, usz) {
          if (!_zlib) return _inflate(payload, usz);
          var InflateRaw = _zlib.InflateRaw;
          var InflRaw = new InflateRaw();
          var out = InflRaw._processChunk(payload.slice(payload.l), InflRaw._finishFlushFlag);
          payload.l += InflRaw.bytesRead;
          return out;
        }
        function _deflateRawSync(payload) {
          return _zlib ? _zlib.deflateRawSync(payload) : _deflate(payload);
        }
        var CLEN_ORDER = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
        var LEN_LN = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258];
        var DST_LN = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577];
        function bit_swap_8(n) {
          var t = (n << 1 | n << 11) & 139536 | (n << 5 | n << 15) & 558144;
          return (t >> 16 | t >> 8 | t) & 255;
        }
        var use_typed_arrays = typeof Uint8Array !== "undefined";
        var bitswap8 = use_typed_arrays ? new Uint8Array(1 << 8) : [];
        for (var q = 0; q < 1 << 8; ++q) bitswap8[q] = bit_swap_8(q);
        function bit_swap_n(n, b) {
          var rev2 = bitswap8[n & 255];
          if (b <= 8) return rev2 >>> 8 - b;
          rev2 = rev2 << 8 | bitswap8[n >> 8 & 255];
          if (b <= 16) return rev2 >>> 16 - b;
          rev2 = rev2 << 8 | bitswap8[n >> 16 & 255];
          return rev2 >>> 24 - b;
        }
        function read_bits_2(buf, bl) {
          var w = bl & 7, h = bl >>> 3;
          return (buf[h] | (w <= 6 ? 0 : buf[h + 1] << 8)) >>> w & 3;
        }
        function read_bits_3(buf, bl) {
          var w = bl & 7, h = bl >>> 3;
          return (buf[h] | (w <= 5 ? 0 : buf[h + 1] << 8)) >>> w & 7;
        }
        function read_bits_4(buf, bl) {
          var w = bl & 7, h = bl >>> 3;
          return (buf[h] | (w <= 4 ? 0 : buf[h + 1] << 8)) >>> w & 15;
        }
        function read_bits_5(buf, bl) {
          var w = bl & 7, h = bl >>> 3;
          return (buf[h] | (w <= 3 ? 0 : buf[h + 1] << 8)) >>> w & 31;
        }
        function read_bits_7(buf, bl) {
          var w = bl & 7, h = bl >>> 3;
          return (buf[h] | (w <= 1 ? 0 : buf[h + 1] << 8)) >>> w & 127;
        }
        function read_bits_n(buf, bl, n) {
          var w = bl & 7, h = bl >>> 3, f = (1 << n) - 1;
          var v = buf[h] >>> w;
          if (n < 8 - w) return v & f;
          v |= buf[h + 1] << 8 - w;
          if (n < 16 - w) return v & f;
          v |= buf[h + 2] << 16 - w;
          if (n < 24 - w) return v & f;
          v |= buf[h + 3] << 24 - w;
          return v & f;
        }
        function write_bits_3(buf, bl, v) {
          var w = bl & 7, h = bl >>> 3;
          if (w <= 5) buf[h] |= (v & 7) << w;
          else {
            buf[h] |= v << w & 255;
            buf[h + 1] = (v & 7) >> 8 - w;
          }
          return bl + 3;
        }
        function write_bits_1(buf, bl, v) {
          var w = bl & 7, h = bl >>> 3;
          v = (v & 1) << w;
          buf[h] |= v;
          return bl + 1;
        }
        function write_bits_8(buf, bl, v) {
          var w = bl & 7, h = bl >>> 3;
          v <<= w;
          buf[h] |= v & 255;
          v >>>= 8;
          buf[h + 1] = v;
          return bl + 8;
        }
        function write_bits_16(buf, bl, v) {
          var w = bl & 7, h = bl >>> 3;
          v <<= w;
          buf[h] |= v & 255;
          v >>>= 8;
          buf[h + 1] = v & 255;
          buf[h + 2] = v >>> 8;
          return bl + 16;
        }
        function realloc(b, sz) {
          var L = b.length, M = 2 * L > sz ? 2 * L : sz + 5, i3 = 0;
          if (L >= sz) return b;
          if (has_buf) {
            var o = new_unsafe_buf(M);
            if (b.copy) b.copy(o);
            else for (; i3 < b.length; ++i3) o[i3] = b[i3];
            return o;
          } else if (use_typed_arrays) {
            var a = new Uint8Array(M);
            if (a.set) a.set(b);
            else for (; i3 < L; ++i3) a[i3] = b[i3];
            return a;
          }
          b.length = M;
          return b;
        }
        function zero_fill_array(n) {
          var o = new Array(n);
          for (var i3 = 0; i3 < n; ++i3) o[i3] = 0;
          return o;
        }
        function build_tree(clens, cmap, MAX) {
          var maxlen = 1, w = 0, i3 = 0, j = 0, ccode = 0, L = clens.length;
          var bl_count = use_typed_arrays ? new Uint16Array(32) : zero_fill_array(32);
          for (i3 = 0; i3 < 32; ++i3) bl_count[i3] = 0;
          for (i3 = L; i3 < MAX; ++i3) clens[i3] = 0;
          L = clens.length;
          var ctree = use_typed_arrays ? new Uint16Array(L) : zero_fill_array(L);
          for (i3 = 0; i3 < L; ++i3) {
            bl_count[w = clens[i3]]++;
            if (maxlen < w) maxlen = w;
            ctree[i3] = 0;
          }
          bl_count[0] = 0;
          for (i3 = 1; i3 <= maxlen; ++i3) bl_count[i3 + 16] = ccode = ccode + bl_count[i3 - 1] << 1;
          for (i3 = 0; i3 < L; ++i3) {
            ccode = clens[i3];
            if (ccode != 0) ctree[i3] = bl_count[ccode + 16]++;
          }
          var cleni = 0;
          for (i3 = 0; i3 < L; ++i3) {
            cleni = clens[i3];
            if (cleni != 0) {
              ccode = bit_swap_n(ctree[i3], maxlen) >> maxlen - cleni;
              for (j = (1 << maxlen + 4 - cleni) - 1; j >= 0; --j)
                cmap[ccode | j << cleni] = cleni & 15 | i3 << 4;
            }
          }
          return maxlen;
        }
        var fix_lmap = use_typed_arrays ? new Uint16Array(512) : zero_fill_array(512);
        var fix_dmap = use_typed_arrays ? new Uint16Array(32) : zero_fill_array(32);
        if (!use_typed_arrays) {
          for (var i2 = 0; i2 < 512; ++i2) fix_lmap[i2] = 0;
          for (i2 = 0; i2 < 32; ++i2) fix_dmap[i2] = 0;
        }
        (function() {
          var dlens = [];
          var i3 = 0;
          for (; i3 < 32; i3++) dlens.push(5);
          build_tree(dlens, fix_dmap, 32);
          var clens = [];
          i3 = 0;
          for (; i3 <= 143; i3++) clens.push(8);
          for (; i3 <= 255; i3++) clens.push(9);
          for (; i3 <= 279; i3++) clens.push(7);
          for (; i3 <= 287; i3++) clens.push(8);
          build_tree(clens, fix_lmap, 288);
        })();
        var _deflateRaw = (function _deflateRawIIFE() {
          var DST_LN_RE = use_typed_arrays ? new Uint8Array(32768) : [];
          var j = 0, k = 0;
          for (; j < DST_LN.length - 1; ++j) {
            for (; k < DST_LN[j + 1]; ++k) DST_LN_RE[k] = j;
          }
          for (; k < 32768; ++k) DST_LN_RE[k] = 29;
          var LEN_LN_RE = use_typed_arrays ? new Uint8Array(259) : [];
          for (j = 0, k = 0; j < LEN_LN.length - 1; ++j) {
            for (; k < LEN_LN[j + 1]; ++k) LEN_LN_RE[k] = j;
          }
          function write_stored(data, out) {
            var boff = 0;
            while (boff < data.length) {
              var L = Math.min(65535, data.length - boff);
              var h = boff + L == data.length;
              out.write_shift(1, +h);
              out.write_shift(2, L);
              out.write_shift(2, ~L & 65535);
              while (L-- > 0) out[out.l++] = data[boff++];
            }
            return out.l;
          }
          function write_huff_fixed(data, out) {
            var bl = 0;
            var boff = 0;
            var addrs = use_typed_arrays ? new Uint16Array(32768) : [];
            while (boff < data.length) {
              var L = (
                /* data.length - boff; */
                Math.min(65535, data.length - boff)
              );
              if (L < 10) {
                bl = write_bits_3(out, bl, +!!(boff + L == data.length));
                if (bl & 7) bl += 8 - (bl & 7);
                out.l = bl / 8 | 0;
                out.write_shift(2, L);
                out.write_shift(2, ~L & 65535);
                while (L-- > 0) out[out.l++] = data[boff++];
                bl = out.l * 8;
                continue;
              }
              bl = write_bits_3(out, bl, +!!(boff + L == data.length) + 2);
              var hash = 0;
              while (L-- > 0) {
                var d = data[boff];
                hash = (hash << 5 ^ d) & 32767;
                var match = -1, mlen = 0;
                if (match = addrs[hash]) {
                  match |= boff & ~32767;
                  if (match > boff) match -= 32768;
                  if (match < boff) while (data[match + mlen] == data[boff + mlen] && mlen < 250) ++mlen;
                }
                if (mlen > 2) {
                  d = LEN_LN_RE[mlen];
                  if (d <= 22) bl = write_bits_8(out, bl, bitswap8[d + 1] >> 1) - 1;
                  else {
                    write_bits_8(out, bl, 3);
                    bl += 5;
                    write_bits_8(out, bl, bitswap8[d - 23] >> 5);
                    bl += 3;
                  }
                  var len_eb = d < 8 ? 0 : d - 4 >> 2;
                  if (len_eb > 0) {
                    write_bits_16(out, bl, mlen - LEN_LN[d]);
                    bl += len_eb;
                  }
                  d = DST_LN_RE[boff - match];
                  bl = write_bits_8(out, bl, bitswap8[d] >> 3);
                  bl -= 3;
                  var dst_eb = d < 4 ? 0 : d - 2 >> 1;
                  if (dst_eb > 0) {
                    write_bits_16(out, bl, boff - match - DST_LN[d]);
                    bl += dst_eb;
                  }
                  for (var q2 = 0; q2 < mlen; ++q2) {
                    addrs[hash] = boff & 32767;
                    hash = (hash << 5 ^ data[boff]) & 32767;
                    ++boff;
                  }
                  L -= mlen - 1;
                } else {
                  if (d <= 143) d = d + 48;
                  else bl = write_bits_1(out, bl, 1);
                  bl = write_bits_8(out, bl, bitswap8[d]);
                  addrs[hash] = boff & 32767;
                  ++boff;
                }
              }
              bl = write_bits_8(out, bl, 0) - 1;
            }
            out.l = (bl + 7) / 8 | 0;
            return out.l;
          }
          return function _deflateRaw2(data, out) {
            if (data.length < 8) return write_stored(data, out);
            return write_huff_fixed(data, out);
          };
        })();
        function _deflate(data) {
          var buf = new_buf(50 + Math.floor(data.length * 1.1));
          var off = _deflateRaw(data, buf);
          return buf.slice(0, off);
        }
        var dyn_lmap = use_typed_arrays ? new Uint16Array(32768) : zero_fill_array(32768);
        var dyn_dmap = use_typed_arrays ? new Uint16Array(32768) : zero_fill_array(32768);
        var dyn_cmap = use_typed_arrays ? new Uint16Array(128) : zero_fill_array(128);
        var dyn_len_1 = 1, dyn_len_2 = 1;
        function dyn(data, boff) {
          var _HLIT = read_bits_5(data, boff) + 257;
          boff += 5;
          var _HDIST = read_bits_5(data, boff) + 1;
          boff += 5;
          var _HCLEN = read_bits_4(data, boff) + 4;
          boff += 4;
          var w = 0;
          var clens = use_typed_arrays ? new Uint8Array(19) : zero_fill_array(19);
          var ctree = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
          var maxlen = 1;
          var bl_count = use_typed_arrays ? new Uint8Array(8) : zero_fill_array(8);
          var next_code = use_typed_arrays ? new Uint8Array(8) : zero_fill_array(8);
          var L = clens.length;
          for (var i3 = 0; i3 < _HCLEN; ++i3) {
            clens[CLEN_ORDER[i3]] = w = read_bits_3(data, boff);
            if (maxlen < w) maxlen = w;
            bl_count[w]++;
            boff += 3;
          }
          var ccode = 0;
          bl_count[0] = 0;
          for (i3 = 1; i3 <= maxlen; ++i3) next_code[i3] = ccode = ccode + bl_count[i3 - 1] << 1;
          for (i3 = 0; i3 < L; ++i3) if ((ccode = clens[i3]) != 0) ctree[i3] = next_code[ccode]++;
          var cleni = 0;
          for (i3 = 0; i3 < L; ++i3) {
            cleni = clens[i3];
            if (cleni != 0) {
              ccode = bitswap8[ctree[i3]] >> 8 - cleni;
              for (var j = (1 << 7 - cleni) - 1; j >= 0; --j) dyn_cmap[ccode | j << cleni] = cleni & 7 | i3 << 3;
            }
          }
          var hcodes = [];
          maxlen = 1;
          for (; hcodes.length < _HLIT + _HDIST; ) {
            ccode = dyn_cmap[read_bits_7(data, boff)];
            boff += ccode & 7;
            switch (ccode >>>= 3) {
              case 16:
                w = 3 + read_bits_2(data, boff);
                boff += 2;
                ccode = hcodes[hcodes.length - 1];
                while (w-- > 0) hcodes.push(ccode);
                break;
              case 17:
                w = 3 + read_bits_3(data, boff);
                boff += 3;
                while (w-- > 0) hcodes.push(0);
                break;
              case 18:
                w = 11 + read_bits_7(data, boff);
                boff += 7;
                while (w-- > 0) hcodes.push(0);
                break;
              default:
                hcodes.push(ccode);
                if (maxlen < ccode) maxlen = ccode;
                break;
            }
          }
          var h1 = hcodes.slice(0, _HLIT), h2 = hcodes.slice(_HLIT);
          for (i3 = _HLIT; i3 < 286; ++i3) h1[i3] = 0;
          for (i3 = _HDIST; i3 < 30; ++i3) h2[i3] = 0;
          dyn_len_1 = build_tree(h1, dyn_lmap, 286);
          dyn_len_2 = build_tree(h2, dyn_dmap, 30);
          return boff;
        }
        function inflate(data, usz) {
          if (data[0] == 3 && !(data[1] & 3)) {
            return [new_raw_buf(usz), 2];
          }
          var boff = 0;
          var header = 0;
          var outbuf = new_unsafe_buf(usz ? usz : 1 << 18);
          var woff = 0;
          var OL = outbuf.length >>> 0;
          var max_len_1 = 0, max_len_2 = 0;
          while ((header & 1) == 0) {
            header = read_bits_3(data, boff);
            boff += 3;
            if (header >>> 1 == 0) {
              if (boff & 7) boff += 8 - (boff & 7);
              var sz = data[boff >>> 3] | data[(boff >>> 3) + 1] << 8;
              boff += 32;
              if (sz > 0) {
                if (!usz && OL < woff + sz) {
                  outbuf = realloc(outbuf, woff + sz);
                  OL = outbuf.length;
                }
                while (sz-- > 0) {
                  outbuf[woff++] = data[boff >>> 3];
                  boff += 8;
                }
              }
              continue;
            } else if (header >> 1 == 1) {
              max_len_1 = 9;
              max_len_2 = 5;
            } else {
              boff = dyn(data, boff);
              max_len_1 = dyn_len_1;
              max_len_2 = dyn_len_2;
            }
            for (; ; ) {
              if (!usz && OL < woff + 32767) {
                outbuf = realloc(outbuf, woff + 32767);
                OL = outbuf.length;
              }
              var bits2 = read_bits_n(data, boff, max_len_1);
              var code = header >>> 1 == 1 ? fix_lmap[bits2] : dyn_lmap[bits2];
              boff += code & 15;
              code >>>= 4;
              if ((code >>> 8 & 255) === 0) outbuf[woff++] = code;
              else if (code == 256) break;
              else {
                code -= 257;
                var len_eb = code < 8 ? 0 : code - 4 >> 2;
                if (len_eb > 5) len_eb = 0;
                var tgt = woff + LEN_LN[code];
                if (len_eb > 0) {
                  tgt += read_bits_n(data, boff, len_eb);
                  boff += len_eb;
                }
                bits2 = read_bits_n(data, boff, max_len_2);
                code = header >>> 1 == 1 ? fix_dmap[bits2] : dyn_dmap[bits2];
                boff += code & 15;
                code >>>= 4;
                var dst_eb = code < 4 ? 0 : code - 2 >> 1;
                var dst = DST_LN[code];
                if (dst_eb > 0) {
                  dst += read_bits_n(data, boff, dst_eb);
                  boff += dst_eb;
                }
                if (!usz && OL < tgt) {
                  outbuf = realloc(outbuf, tgt + 100);
                  OL = outbuf.length;
                }
                while (woff < tgt) {
                  outbuf[woff] = outbuf[woff - dst];
                  ++woff;
                }
              }
            }
          }
          if (usz) return [outbuf, boff + 7 >>> 3];
          return [outbuf.slice(0, woff), boff + 7 >>> 3];
        }
        function _inflate(payload, usz) {
          var data = payload.slice(payload.l || 0);
          var out = inflate(data, usz);
          payload.l += out[1];
          return out[0];
        }
        function warn_or_throw(wrn, msg) {
          if (wrn) {
            if (typeof console !== "undefined") console.error(msg);
          } else throw new Error(msg);
        }
        function parse_zip(file, options) {
          var blob = file;
          prep_blob(blob, 0);
          var FileIndex = [], FullPaths = [];
          var o = {
            FileIndex,
            FullPaths
          };
          init_cfb(o, { root: options.root });
          var i3 = blob.length - 4;
          while ((blob[i3] != 80 || blob[i3 + 1] != 75 || blob[i3 + 2] != 5 || blob[i3 + 3] != 6) && i3 >= 0) --i3;
          blob.l = i3 + 4;
          blob.l += 4;
          var fcnt = blob.read_shift(2);
          blob.l += 6;
          var start_cd = blob.read_shift(4);
          blob.l = start_cd;
          for (i3 = 0; i3 < fcnt; ++i3) {
            blob.l += 20;
            var csz = blob.read_shift(4);
            var usz = blob.read_shift(4);
            var namelen = blob.read_shift(2);
            var efsz = blob.read_shift(2);
            var fcsz = blob.read_shift(2);
            blob.l += 8;
            var offset = blob.read_shift(4);
            var EF = parse_extra_field(blob.slice(blob.l + namelen, blob.l + namelen + efsz));
            blob.l += namelen + efsz + fcsz;
            var L = blob.l;
            blob.l = offset + 4;
            parse_local_file(blob, csz, usz, o, EF);
            blob.l = L;
          }
          return o;
        }
        function parse_local_file(blob, csz, usz, o, EF) {
          blob.l += 2;
          var flags = blob.read_shift(2);
          var meth = blob.read_shift(2);
          var date = parse_dos_date(blob);
          if (flags & 8257) throw new Error("Unsupported ZIP encryption");
          var crc32 = blob.read_shift(4);
          var _csz = blob.read_shift(4);
          var _usz = blob.read_shift(4);
          var namelen = blob.read_shift(2);
          var efsz = blob.read_shift(2);
          var name = "";
          for (var i3 = 0; i3 < namelen; ++i3) name += String.fromCharCode(blob[blob.l++]);
          if (efsz) {
            var ef = parse_extra_field(blob.slice(blob.l, blob.l + efsz));
            if ((ef[21589] || {}).mt) date = ef[21589].mt;
            if (((EF || {})[21589] || {}).mt) date = EF[21589].mt;
          }
          blob.l += efsz;
          var data = blob.slice(blob.l, blob.l + _csz);
          switch (meth) {
            case 8:
              data = _inflateRawSync(blob, _usz);
              break;
            case 0:
              break;
            // TODO: scan for magic number
            default:
              throw new Error("Unsupported ZIP Compression method " + meth);
          }
          var wrn = false;
          if (flags & 8) {
            crc32 = blob.read_shift(4);
            if (crc32 == 134695760) {
              crc32 = blob.read_shift(4);
              wrn = true;
            }
            _csz = blob.read_shift(4);
            _usz = blob.read_shift(4);
          }
          if (_csz != csz) warn_or_throw(wrn, "Bad compressed size: " + csz + " != " + _csz);
          if (_usz != usz) warn_or_throw(wrn, "Bad uncompressed size: " + usz + " != " + _usz);
          var _crc32 = CRC32.buf(data, 0);
          if (crc32 >> 0 != _crc32 >> 0) warn_or_throw(wrn, "Bad CRC32 checksum: " + crc32 + " != " + _crc32);
          cfb_add(o, name, data, { unsafe: true, mt: date });
        }
        function write_zip(cfb, options) {
          var _opts = options || {};
          var out = [], cdirs = [];
          var o = new_buf(1);
          var method = _opts.compression ? 8 : 0, flags = 0;
          var desc = false;
          if (desc) flags |= 8;
          var i3 = 0, j = 0;
          var start_cd = 0, fcnt = 0;
          var root = cfb.FullPaths[0], fp = root, fi = cfb.FileIndex[0];
          var crcs = [];
          var sz_cd = 0;
          for (i3 = 1; i3 < cfb.FullPaths.length; ++i3) {
            fp = cfb.FullPaths[i3].slice(root.length);
            fi = cfb.FileIndex[i3];
            if (!fi.size || !fi.content || fp == "\x01Sh33tJ5") continue;
            var start = start_cd;
            var namebuf = new_buf(fp.length);
            for (j = 0; j < fp.length; ++j) namebuf.write_shift(1, fp.charCodeAt(j) & 127);
            namebuf = namebuf.slice(0, namebuf.l);
            crcs[fcnt] = CRC32.buf(fi.content, 0);
            var outbuf = fi.content;
            if (method == 8) outbuf = _deflateRawSync(outbuf);
            o = new_buf(30);
            o.write_shift(4, 67324752);
            o.write_shift(2, 20);
            o.write_shift(2, flags);
            o.write_shift(2, method);
            if (fi.mt) write_dos_date(o, fi.mt);
            else o.write_shift(4, 0);
            o.write_shift(-4, flags & 8 ? 0 : crcs[fcnt]);
            o.write_shift(4, flags & 8 ? 0 : outbuf.length);
            o.write_shift(4, flags & 8 ? 0 : fi.content.length);
            o.write_shift(2, namebuf.length);
            o.write_shift(2, 0);
            start_cd += o.length;
            out.push(o);
            start_cd += namebuf.length;
            out.push(namebuf);
            start_cd += outbuf.length;
            out.push(outbuf);
            if (flags & 8) {
              o = new_buf(12);
              o.write_shift(-4, crcs[fcnt]);
              o.write_shift(4, outbuf.length);
              o.write_shift(4, fi.content.length);
              start_cd += o.l;
              out.push(o);
            }
            o = new_buf(46);
            o.write_shift(4, 33639248);
            o.write_shift(2, 0);
            o.write_shift(2, 20);
            o.write_shift(2, flags);
            o.write_shift(2, method);
            o.write_shift(4, 0);
            o.write_shift(-4, crcs[fcnt]);
            o.write_shift(4, outbuf.length);
            o.write_shift(4, fi.content.length);
            o.write_shift(2, namebuf.length);
            o.write_shift(2, 0);
            o.write_shift(2, 0);
            o.write_shift(2, 0);
            o.write_shift(2, 0);
            o.write_shift(4, 0);
            o.write_shift(4, start);
            sz_cd += o.l;
            cdirs.push(o);
            sz_cd += namebuf.length;
            cdirs.push(namebuf);
            ++fcnt;
          }
          o = new_buf(22);
          o.write_shift(4, 101010256);
          o.write_shift(2, 0);
          o.write_shift(2, 0);
          o.write_shift(2, fcnt);
          o.write_shift(2, fcnt);
          o.write_shift(4, sz_cd);
          o.write_shift(4, start_cd);
          o.write_shift(2, 0);
          return bconcat([bconcat(out), bconcat(cdirs), o]);
        }
        var ContentTypeMap = {
          "htm": "text/html",
          "xml": "text/xml",
          "gif": "image/gif",
          "jpg": "image/jpeg",
          "png": "image/png",
          "mso": "application/x-mso",
          "thmx": "application/vnd.ms-officetheme",
          "sh33tj5": "application/octet-stream"
        };
        function get_content_type(fi, fp) {
          if (fi.ctype) return fi.ctype;
          var ext = fi.name || "", m = ext.match(/\.([^\.]+)$/);
          if (m && ContentTypeMap[m[1]]) return ContentTypeMap[m[1]];
          if (fp) {
            m = (ext = fp).match(/[\.\\]([^\.\\])+$/);
            if (m && ContentTypeMap[m[1]]) return ContentTypeMap[m[1]];
          }
          return "application/octet-stream";
        }
        function write_base64_76(bstr) {
          var data = Base64_encode(bstr);
          var o = [];
          for (var i3 = 0; i3 < data.length; i3 += 76) o.push(data.slice(i3, i3 + 76));
          return o.join("\r\n") + "\r\n";
        }
        function write_quoted_printable(text) {
          var encoded = text.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7E-\xFF=]/g, function(c) {
            var w = c.charCodeAt(0).toString(16).toUpperCase();
            return "=" + (w.length == 1 ? "0" + w : w);
          });
          encoded = encoded.replace(/ $/mg, "=20").replace(/\t$/mg, "=09");
          if (encoded.charAt(0) == "\n") encoded = "=0D" + encoded.slice(1);
          encoded = encoded.replace(/\r(?!\n)/mg, "=0D").replace(/\n\n/mg, "\n=0A").replace(/([^\r\n])\n/mg, "$1=0A");
          var o = [], split2 = encoded.split("\r\n");
          for (var si = 0; si < split2.length; ++si) {
            var str = split2[si];
            if (str.length == 0) {
              o.push("");
              continue;
            }
            for (var i3 = 0; i3 < str.length; ) {
              var end = 76;
              var tmp = str.slice(i3, i3 + end);
              if (tmp.charAt(end - 1) == "=") end--;
              else if (tmp.charAt(end - 2) == "=") end -= 2;
              else if (tmp.charAt(end - 3) == "=") end -= 3;
              tmp = str.slice(i3, i3 + end);
              i3 += end;
              if (i3 < str.length) tmp += "=";
              o.push(tmp);
            }
          }
          return o.join("\r\n");
        }
        function parse_quoted_printable(data) {
          var o = [];
          for (var di = 0; di < data.length; ++di) {
            var line = data[di];
            while (di <= data.length && line.charAt(line.length - 1) == "=") line = line.slice(0, line.length - 1) + data[++di];
            o.push(line);
          }
          for (var oi = 0; oi < o.length; ++oi) o[oi] = o[oi].replace(/[=][0-9A-Fa-f]{2}/g, function($$) {
            return String.fromCharCode(parseInt($$.slice(1), 16));
          });
          return s2a(o.join("\r\n"));
        }
        function parse_mime(cfb, data, root) {
          var fname = "", cte = "", ctype = "", fdata;
          var di = 0;
          for (; di < 10; ++di) {
            var line = data[di];
            if (!line || line.match(/^\s*$/)) break;
            var m = line.match(/^(.*?):\s*([^\s].*)$/);
            if (m) switch (m[1].toLowerCase()) {
              case "content-location":
                fname = m[2].trim();
                break;
              case "content-type":
                ctype = m[2].trim();
                break;
              case "content-transfer-encoding":
                cte = m[2].trim();
                break;
            }
          }
          ++di;
          switch (cte.toLowerCase()) {
            case "base64":
              fdata = s2a(Base64_decode(data.slice(di).join("")));
              break;
            case "quoted-printable":
              fdata = parse_quoted_printable(data.slice(di));
              break;
            default:
              throw new Error("Unsupported Content-Transfer-Encoding " + cte);
          }
          var file = cfb_add(cfb, fname.slice(root.length), fdata, { unsafe: true });
          if (ctype) file.ctype = ctype;
        }
        function parse_mad(file, options) {
          if (a2s(file.slice(0, 13)).toLowerCase() != "mime-version:") throw new Error("Unsupported MAD header");
          var root = options && options.root || "";
          var data = (has_buf && Buffer.isBuffer(file) ? file.toString("binary") : a2s(file)).split("\r\n");
          var di = 0, row = "";
          for (di = 0; di < data.length; ++di) {
            row = data[di];
            if (!/^Content-Location:/i.test(row)) continue;
            row = row.slice(row.indexOf("file"));
            if (!root) root = row.slice(0, row.lastIndexOf("/") + 1);
            if (row.slice(0, root.length) == root) continue;
            while (root.length > 0) {
              root = root.slice(0, root.length - 1);
              root = root.slice(0, root.lastIndexOf("/") + 1);
              if (row.slice(0, root.length) == root) break;
            }
          }
          var mboundary = (data[1] || "").match(/boundary="(.*?)"/);
          if (!mboundary) throw new Error("MAD cannot find boundary");
          var boundary = "--" + (mboundary[1] || "");
          var FileIndex = [], FullPaths = [];
          var o = {
            FileIndex,
            FullPaths
          };
          init_cfb(o);
          var start_di, fcnt = 0;
          for (di = 0; di < data.length; ++di) {
            var line = data[di];
            if (line !== boundary && line !== boundary + "--") continue;
            if (fcnt++) parse_mime(o, data.slice(start_di, di), root);
            start_di = di;
          }
          return o;
        }
        function write_mad(cfb, options) {
          var opts = options || {};
          var boundary = opts.boundary || "SheetJS";
          boundary = "------=" + boundary;
          var out = [
            "MIME-Version: 1.0",
            'Content-Type: multipart/related; boundary="' + boundary.slice(2) + '"',
            "",
            "",
            ""
          ];
          var root = cfb.FullPaths[0], fp = root, fi = cfb.FileIndex[0];
          for (var i3 = 1; i3 < cfb.FullPaths.length; ++i3) {
            fp = cfb.FullPaths[i3].slice(root.length);
            fi = cfb.FileIndex[i3];
            if (!fi.size || !fi.content || fp == "\x01Sh33tJ5") continue;
            fp = fp.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7E-\xFF]/g, function(c) {
              return "_x" + c.charCodeAt(0).toString(16) + "_";
            }).replace(/[\u0080-\uFFFF]/g, function(u) {
              return "_u" + u.charCodeAt(0).toString(16) + "_";
            });
            var ca = fi.content;
            var cstr = has_buf && Buffer.isBuffer(ca) ? ca.toString("binary") : a2s(ca);
            var dispcnt = 0, L = Math.min(1024, cstr.length), cc = 0;
            for (var csl = 0; csl <= L; ++csl) if ((cc = cstr.charCodeAt(csl)) >= 32 && cc < 128) ++dispcnt;
            var qp = dispcnt >= L * 4 / 5;
            out.push(boundary);
            out.push("Content-Location: " + (opts.root || "file:///C:/SheetJS/") + fp);
            out.push("Content-Transfer-Encoding: " + (qp ? "quoted-printable" : "base64"));
            out.push("Content-Type: " + get_content_type(fi, fp));
            out.push("");
            out.push(qp ? write_quoted_printable(cstr) : write_base64_76(cstr));
          }
          out.push(boundary + "--\r\n");
          return out.join("\r\n");
        }
        function cfb_new(opts) {
          var o = {};
          init_cfb(o, opts);
          return o;
        }
        function cfb_add(cfb, name, content, opts) {
          var unsafe = opts && opts.unsafe;
          if (!unsafe) init_cfb(cfb);
          var file = !unsafe && CFB.find(cfb, name);
          if (!file) {
            var fpath = cfb.FullPaths[0];
            if (name.slice(0, fpath.length) == fpath) fpath = name;
            else {
              if (fpath.slice(-1) != "/") fpath += "/";
              fpath = (fpath + name).replace("//", "/");
            }
            file = { name: filename(name), type: 2 };
            cfb.FileIndex.push(file);
            cfb.FullPaths.push(fpath);
            if (!unsafe) CFB.utils.cfb_gc(cfb);
          }
          file.content = content;
          file.size = content ? content.length : 0;
          if (opts) {
            if (opts.CLSID) file.clsid = opts.CLSID;
            if (opts.mt) file.mt = opts.mt;
            if (opts.ct) file.ct = opts.ct;
          }
          return file;
        }
        function cfb_del(cfb, name) {
          init_cfb(cfb);
          var file = CFB.find(cfb, name);
          if (file) {
            for (var j = 0; j < cfb.FileIndex.length; ++j) if (cfb.FileIndex[j] == file) {
              cfb.FileIndex.splice(j, 1);
              cfb.FullPaths.splice(j, 1);
              return true;
            }
          }
          return false;
        }
        function cfb_mov(cfb, old_name, new_name) {
          init_cfb(cfb);
          var file = CFB.find(cfb, old_name);
          if (file) {
            for (var j = 0; j < cfb.FileIndex.length; ++j) if (cfb.FileIndex[j] == file) {
              cfb.FileIndex[j].name = filename(new_name);
              cfb.FullPaths[j] = new_name;
              return true;
            }
          }
          return false;
        }
        function cfb_gc(cfb) {
          rebuild_cfb(cfb, true);
        }
        exports2.find = find;
        exports2.read = read;
        exports2.parse = parse;
        exports2.write = write2;
        exports2.writeFile = write_file;
        exports2.utils = {
          cfb_new,
          cfb_add,
          cfb_del,
          cfb_mov,
          cfb_gc,
          ReadShift,
          CheckField,
          prep_blob,
          bconcat,
          use_zlib,
          _deflateRaw: _deflate,
          _inflateRaw: _inflate,
          consts
        };
        return exports2;
      })();
      if (typeof __require !== "undefined" && typeof module !== "undefined" && typeof DO_NOT_EXPORT_CFB === "undefined") {
        module.exports = CFB;
      }
    }
  });

  // node_modules/@quirekit/lit-doc/dist/encrypt-CzCu0-AH.mjs
  var encrypt_CzCu0_AH_exports = {};
  __export(encrypt_CzCu0_AH_exports, {
    encryptAgilePackage: () => encryptAgilePackage
  });
  function dwords(...words) {
    const bytes = new Uint8Array(words.length * 4);
    const view = new DataView(bytes.buffer);
    words.forEach((word, index) => view.setUint32(index * 4, word, true));
    return bytes;
  }
  function unicode(value) {
    const length = value.length * 2;
    const bytes = new Uint8Array(4 + Math.ceil(length / 4) * 4);
    const view = new DataView(bytes.buffer);
    view.setUint32(0, length, true);
    for (let index = 0; index < value.length; index++) view.setUint16(4 + index * 2, value.charCodeAt(index), true);
    return bytes;
  }
  function writeAgileContainer(info, payload) {
    const versions2 = dwords(1, 1, 1);
    const mapEntry = concatBytes2(dwords(1, 0), unicode(packageName), unicode(dataSpaceName));
    const transformId = unicode("{FF9A3F03-56EF-4613-BDD5-5A41C1D07246}");
    const transformHeader = concatBytes2(dwords(8 + transformId.length, 1), transformId, unicode("Microsoft.Container.EncryptionTransform"), versions2);
    const container = import_cfb.utils.cfb_new({ root: "Root Entry" });
    import_cfb.utils.cfb_add(container, "Root Entry/\x06DataSpaces/Version", concatBytes2(unicode("Microsoft.Container.DataSpaces"), versions2));
    import_cfb.utils.cfb_add(container, "Root Entry/\x06DataSpaces/DataSpaceMap", concatBytes2(dwords(8, 1, 4 + mapEntry.length), mapEntry));
    import_cfb.utils.cfb_add(container, "Root Entry/\x06DataSpaces/DataSpaceInfo/StrongEncryptionDataSpace", concatBytes2(dwords(8, 1), unicode(transformName)));
    import_cfb.utils.cfb_add(container, "Root Entry/\x06DataSpaces/TransformInfo/StrongEncryptionTransform/\x06Primary", concatBytes2(transformHeader, dwords(0, 0, 0, 4)));
    import_cfb.utils.cfb_add(container, "Root Entry/EncryptionInfo", info);
    import_cfb.utils.cfb_add(container, "Root Entry/EncryptedPackage", payload);
    return new Uint8Array((0, import_cfb.write)(container, {
      fileType: "cfb",
      type: "buffer"
    }));
  }
  async function encryptAgilePackage(info, key, bytes, signal) {
    signal?.throwIfAborted();
    const maximum = resolveLimits({}).maxInputBytes;
    requireDoc(bytes instanceof Uint8Array && bytes.byteLength > 0, "invalid-input", "Expected Office package bytes");
    requireDoc(bytes.byteLength < maximum, "limit-exceeded", "Encrypted Office container size limit exceeded");
    const packageSalt = randomBytes(16);
    const integrityKey = randomBytes(16);
    const stream = new Uint8Array(8 + Math.ceil(bytes.byteLength / 16) * 16);
    new DataView(stream.buffer).setUint32(0, bytes.byteLength, true);
    const mac = hmac.create(sha512, integrityKey);
    mac.update(stream.subarray(0, 8));
    try {
      const block = /* @__PURE__ */ new Uint8Array(4);
      const index = new DataView(block.buffer);
      for (let offset = 0; offset < bytes.length; offset += agileSegmentBytes) {
        if (offset && offset % 524288 === 0) await yieldToOfficeHost(signal);
        index.setUint32(0, offset / agileSegmentBytes, true);
        const segment = bytes.subarray(offset, offset + agileSegmentBytes);
        const clear = new Uint8Array(Math.ceil(segment.length / 16) * 16);
        clear.set(segment);
        const protectedSegment = agilePayloadCipher(key, packageSalt, block).encrypt(clear);
        clear.fill(0);
        stream.set(protectedSegment, 8 + offset);
        mac.update(protectedSegment);
      }
      signal?.throwIfAborted();
      const output = writeAgileContainer(writeAgileDescriptor({
        ...info,
        packageSalt,
        hmacKey: agilePayloadCipher(key, packageSalt, agileHmacKeyBlock).encrypt(integrityKey),
        hmacValue: agilePayloadCipher(key, packageSalt, agileHmacValueBlock).encrypt(mac.digest())
      }), stream);
      requireDoc(output.byteLength <= maximum, "limit-exceeded", "Encrypted Office container size limit exceeded");
      return output;
    } finally {
      integrityKey.fill(0);
      mac.destroy();
    }
  }
  var import_cfb, dataSpaceName, transformName, packageName;
  var init_encrypt_CzCu0_AH = __esm({
    "node_modules/@quirekit/lit-doc/dist/encrypt-CzCu0-AH.mjs"() {
      init_limits_CKhYcXrZ();
      init_open_C2znN46S();
      init_cipher_07CwhpbY();
      init_hmac();
      init_sha2();
      init_utils2();
      import_cfb = __toESM(require_cfb(), 1);
      dataSpaceName = "StrongEncryptionDataSpace";
      transformName = "StrongEncryptionTransform";
      packageName = "EncryptedPackage";
    }
  });

  // node_modules/@quirekit/lit-doc/dist/open-C2znN46S.mjs
  function attribute(tag, key) {
    const value = tag.attributes[key]?.value;
    requireDoc(value !== void 0, "invalid-encryption", "Missing Office encryption attribute");
    return value;
  }
  function binary(tag, key, ...sizes) {
    const value = atob(attribute(tag, key));
    requireDoc(sizes.includes(value.length), "invalid-encryption", "Invalid Office encryption field length");
    return Uint8Array.from(value, (character) => character.charCodeAt(0));
  }
  function salt(tag) {
    requireDoc(attribute(tag, "cipherAlgorithm") === "AES" && attribute(tag, "cipherChaining") === "ChainingModeCBC" && attribute(tag, "hashAlgorithm") === "SHA512" && attribute(tag, "keyBits") === "256", "unsupported-encryption", "Unsupported Office encryption algorithms");
    requireDoc(attribute(tag, "saltSize") === "16" && attribute(tag, "blockSize") === "16" && attribute(tag, "hashSize") === "64", "invalid-encryption", "Invalid AES-256/SHA-512 field sizes");
    return binary(tag, "saltValue", 16);
  }
  function readAgileDescriptor(xml) {
    const parser = new import_saxes2.SaxesParser({ xmlns: true });
    const path = [];
    const elements = /* @__PURE__ */ new Map();
    const allowed = /* @__PURE__ */ new Set([
      "encryption",
      "encryption/keyData",
      "encryption/dataIntegrity",
      "encryption/keyEncryptors",
      "encryption/keyEncryptors/keyEncryptor",
      "encryption/keyEncryptors/keyEncryptor/encryptedKey"
    ]);
    try {
      parser.on("doctype", () => {
        throw new DocReadError("invalid-encryption", "Unexpected encryption document type");
      });
      parser.on("opentag", (tag) => {
        path.push(tag.local);
        const location = path.join("/");
        requireDoc(allowed.has(location), "unsupported-encryption", "Unsupported Office encryption descriptor");
        if (tag.local === "keyEncryptor") requireDoc(attribute(tag, "uri") === passwordNs && !elements.has(location), "unsupported-encryption", "A single password key encryptor is required");
        requireDoc(tag.uri === (tag.local === "encryptedKey" ? passwordNs : encryptionNs), "unsupported-encryption", "Unsupported Office encryption namespace");
        requireDoc(!elements.has(location), "invalid-encryption", "Duplicate encryption descriptor element");
        elements.set(location, tag);
      });
      parser.on("closetag", () => {
        path.pop();
      });
      parser.write(new TextDecoder("utf-8", { fatal: true }).decode(xml)).close();
      const data = elements.get("encryption/keyData");
      const integrity = elements.get("encryption/dataIntegrity");
      const password = elements.get("encryption/keyEncryptors/keyEncryptor/encryptedKey");
      requireDoc(data && integrity && password, "invalid-encryption", "Incomplete password-encrypted package");
      const spins = attribute(password, "spinCount");
      requireDoc(/^\d+$/u.test(spins), "invalid-encryption", "Invalid Office password iteration count");
      const spinCount = Number(spins);
      requireDoc(spinCount <= 1e6, "limit-exceeded", "Office password iteration limit exceeded");
      return {
        packageSalt: salt(data),
        passwordSalt: salt(password),
        spinCount,
        verifier: binary(password, "encryptedVerifierHashInput", 16),
        verifierHash: binary(password, "encryptedVerifierHashValue", 64),
        packageKey: binary(password, "encryptedKeyValue", 32),
        hmacKey: binary(integrity, "encryptedHmacKey", 16, 64),
        hmacValue: binary(integrity, "encryptedHmacValue", 64)
      };
    } catch (error) {
      if (error instanceof DocReadError) throw error;
      throw new DocReadError("invalid-encryption", "Malformed Office encryption descriptor");
    }
  }
  function base64(bytes) {
    return btoa(String.fromCharCode(...bytes));
  }
  function writeAgileDescriptor(info) {
    const profile = 'saltSize="16" blockSize="16" keyBits="256" hashSize="64" cipherAlgorithm="AES" cipherChaining="ChainingModeCBC" hashAlgorithm="SHA512"';
    const xml = new TextEncoder().encode(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<encryption xmlns="${encryptionNs}" xmlns:p="${passwordNs}">
  <keyData ${profile} saltValue="${base64(info.packageSalt)}"/>
  <dataIntegrity encryptedHmacKey="${base64(info.hmacKey)}" encryptedHmacValue="${base64(info.hmacValue)}"/>
  <keyEncryptors>
    <keyEncryptor uri="${passwordNs}">
      <p:encryptedKey ${profile} spinCount="${info.spinCount}" saltValue="${base64(info.passwordSalt)}" encryptedVerifierHashInput="${base64(info.verifier)}" encryptedVerifierHashValue="${base64(info.verifierHash)}" encryptedKeyValue="${base64(info.packageKey)}"/>
    </keyEncryptor>
  </keyEncryptors>
</encryption>`);
    const bytes = new Uint8Array(8 + xml.byteLength);
    bytes.set([
      4,
      0,
      4,
      0,
      64,
      0,
      0,
      0
    ]);
    bytes.set(xml, 8);
    return bytes;
  }
  function inspectCompoundOfficeEncryption(container, byteLength) {
    const infoSize = container.rootStreamSize("EncryptionInfo");
    const packageSize = container.rootStreamSize("EncryptedPackage");
    if (infoSize === void 0 && packageSize === void 0) return;
    requireDoc(infoSize !== void 0 && packageSize !== void 0, "invalid-encryption", "Incomplete encrypted Office container");
    requireDoc(infoSize <= 64 * 1024, "limit-exceeded", "Office encryption descriptor size limit exceeded");
    const info = new ByteView(container.readRootStream("EncryptionInfo"), "invalid-encryption");
    requireDoc(info.bytes.length >= 8 && info.bytes.length === infoSize, "invalid-encryption", "Truncated Office encryption descriptor");
    requireDoc(info.u16(0) === 4 && info.u16(2) === 4, "unsupported-encryption", "Unsupported Office encryption version");
    requireDoc(info.u32(4) === 64, "invalid-encryption", "Invalid Agile encryption header");
    const descriptor = readAgileDescriptor(info.bytes.subarray(8));
    requireDoc(packageSize <= byteLength, "invalid-encryption", "Encrypted package exceeds its container");
    const payload = new ByteView(container.readRootStream("EncryptedPackage"), "invalid-encryption");
    const length = payload.u32(0);
    requireDoc(payload.u32(4) === 0 && length > 0 && packageSize === payload.bytes.length && packageSize === 8 + Math.ceil(length / 16) * 16, "invalid-encryption", "Invalid encrypted package length");
    return {
      /** @param password - Exact opening password. @param signal - Read lifetime. @returns Authenticated bytes and local saving authority. */
      async unlock(password, signal) {
        signal?.throwIfAborted();
        const { decryptAgilePackage: decryptAgilePackage2 } = await Promise.resolve().then(() => (init_decrypt_C8OIMZp4(), decrypt_C8OIMZp4_exports));
        const { bytes, key } = await decryptAgilePackage2(descriptor, payload.bytes, length, password, signal);
        let released = false;
        return {
          bytes,
          /** @param replacement - Edited ZIP. @param lifetime - Save lifetime. @returns Encrypted container. */
          async protect(replacement, lifetime) {
            lifetime?.throwIfAborted();
            requireDoc(!released, "invalid-input", "Office package encryption was released");
            const workingKey = key.slice();
            try {
              const { encryptAgilePackage: encryptAgilePackage2 } = await Promise.resolve().then(() => (init_encrypt_CzCu0_AH(), encrypt_CzCu0_AH_exports));
              return await encryptAgilePackage2(descriptor, workingKey, replacement, lifetime);
            } finally {
              workingKey.fill(0);
            }
          },
          /** Clears the unlocked package key on document release. */
          release() {
            released = true;
            key.fill(0);
          }
        };
      }
    };
  }
  function inspectWordFile(bytes) {
    requireDoc(bytes instanceof Uint8Array, "invalid-input", "Expected Word file bytes");
    if (!hasCompoundSignature(bytes)) return {
      format: "docx",
      bytes
    };
    const encrypted = inspectCompoundOfficeEncryption(openCompoundFile(bytes, resolveLimits({}), "requested"), bytes.byteLength);
    if (!encrypted) return {
      format: "doc",
      bytes
    };
    return {
      format: "encrypted-docx",
      /** @param password - One opening password. @param signal - Read lifetime. @returns Authenticated original OOXML bytes. */
      async decrypt(password, signal) {
        const opened = await encrypted.unlock(password, signal);
        opened.release();
        return opened.bytes;
      }
    };
  }
  var import_saxes2, encryptionNs, passwordNs;
  var init_open_C2znN46S = __esm({
    "node_modules/@quirekit/lit-doc/dist/open-C2znN46S.mjs"() {
      init_limits_CKhYcXrZ();
      init_bytes_CjQpAsCZ();
      init_reader_CEfHe7xH();
      import_saxes2 = __toESM(require_saxes(), 1);
      encryptionNs = "http://schemas.microsoft.com/office/2006/encryption";
      passwordNs = "http://schemas.microsoft.com/office/2006/keyEncryptor/password";
    }
  });

  // doc-entry.mjs
  var doc_entry_exports = {};
  __export(doc_entry_exports, {
    convertDocToDocx: () => convertDocToDocx,
    inspectDoc: () => inspectDoc,
    inspectWordFile: () => inspectWordFile
  });

  // node_modules/@quirekit/lit-doc/dist/api-C4RcGCBs.mjs
  init_limits_CKhYcXrZ();
  init_bytes_CjQpAsCZ();

  // node_modules/@quirekit/lit-doc/dist/read-CjQUUpcd.mjs
  init_limits_CKhYcXrZ();
  init_bytes_CjQpAsCZ();
  init_reader_CEfHe7xH();

  // node_modules/@quirekit/lit-doc/dist/arrays-3ekqp9Xg.mjs
  init_limits_CKhYcXrZ();
  init_bytes_CjQpAsCZ();
  var palette = [
    "auto",
    "000000",
    "0000FF",
    "00FFFF",
    "00FF00",
    "FF00FF",
    "FF0000",
    "FFFF00",
    "FFFFFF",
    "000080",
    "008080",
    "008000",
    "800080",
    "800000",
    "808000",
    "808080",
    "C0C0C0"
  ];
  function colorRefValue(value) {
    if (value >>> 24 === 255) return "auto";
    return [
      value & 255,
      value >>> 8 & 255,
      value >>> 16 & 255
    ].map((byte) => byte.toString(16).padStart(2, "0")).join("").toUpperCase();
  }
  function nil() {
    return {
      pattern: 65535,
      foreground: "auto",
      background: "auto"
    };
  }
  function readDocShading(operation) {
    const { operand, opcode } = operation;
    requireDoc(operand.length === (opcode === 17453 ? 2 : 11) && (opcode === 17453 || operand[0] === 10), "invalid-formatting-data", "Invalid paragraph shading operand length");
    const value = new ByteView(opcode === 17453 ? operand : operand.subarray(1), "invalid-formatting-data");
    if (opcode === 17453) {
      const bits2 = value.u16(0);
      if (bits2 === 65535) return nil();
      const foreground2 = bits2 & 31, background2 = bits2 >>> 5 & 31;
      requireDoc(foreground2 <= 16 && background2 <= 16, "invalid-formatting-data", "Invalid paragraph shading palette index");
      return {
        pattern: bits2 >>> 10,
        foreground: palette[foreground2],
        background: palette[background2]
      };
    }
    const foreground = value.u32(0), background = value.u32(4), pattern = value.u16(8);
    for (const color of [foreground, background]) requireDoc(color >>> 24 === 0 || color >>> 24 === 255, "invalid-formatting-data", "Invalid paragraph shading automatic color flag");
    if (pattern === 65535 || pattern === 0 && foreground === 4294967295 && background === 4294967295) return nil();
    return {
      pattern,
      foreground: colorRefValue(foreground),
      background: colorRefValue(background)
    };
  }
  function modernShadingSegments(operations) {
    const segments = /* @__PURE__ */ new Set();
    let segment = 0;
    for (const operation of operations) {
      if (operation.opcode === 17920) segment++;
      if (operation.opcode === 50765) segments.add(segment);
    }
    return segments;
  }
  var officeArtArrayProperties = /* @__PURE__ */ new Set([
    325,
    326,
    407,
    463,
    899,
    928
  ]);

  // node_modules/@quirekit/lit-doc/dist/read-CjQUUpcd.mjs
  var versions = /* @__PURE__ */ new Map([
    [192, [93, 0]],
    [193, [93, 0]],
    [194, [93, 0]],
    [195, [93, 0]],
    [217, [108, 2]],
    [257, [136, 2]],
    [268, [164, 2]],
    [274, [183, 5]]
  ]);
  var storyKinds = [
    "main",
    "footnote",
    "header",
    "comment",
    "endnote",
    "textbox",
    "headerTextbox"
  ];
  var storyFields = [
    3,
    4,
    5,
    7,
    8,
    9,
    10
  ];
  function readWordHeader(bytes, limits, recover = false) {
    const view = new ByteView(bytes, "invalid-fib");
    view.check(0, 32);
    requireDoc(view.u16(0) === 42476, "not-word-document", "WordDocument does not contain a Word FIB");
    const flags = view.u16(10);
    requireDoc((flags & 256) === 0, "encrypted-document", "Encrypted or obfuscated DOC is not supported");
    const baseVersion = view.u16(2);
    requireDoc(versions.has(baseVersion) || recover && baseVersion === 191, "unsupported-version", `Unsupported DOC FIB version: ${baseVersion}`);
    const shortCount = view.u16(32);
    requireDoc(shortCount >= 14, "invalid-fib", "Incomplete FIB word region");
    let position2 = 34 + shortCount * 2;
    const longCount = view.u16(position2);
    requireDoc(longCount >= 22, "invalid-fib", "Incomplete FIB double-word region");
    const longStart = position2 + 2;
    view.check(longStart, longCount * 4);
    position2 = longStart + longCount * 4;
    const recordCount = view.u16(position2);
    const recordStart = position2 + 2;
    view.check(recordStart, recordCount * 8);
    position2 = recordStart + recordCount * 8;
    const newCount = view.u16(position2);
    view.check(position2 + 2, newCount * 2);
    const version = newCount ? view.u16(position2 + 2) : baseVersion;
    const expected = versions.get(version);
    requireDoc(expected, "unsupported-version", `Unsupported newer DOC FIB version: ${version}`);
    const missingExtension = newCount === 0 && expected[1] !== 0;
    const complete = recordCount >= expected[0] && (newCount >= expected[1] || missingExtension);
    requireDoc(complete || recover && recordCount >= 34, "invalid-fib", "FIB lengths disagree with effective version");
    const diagnostics = missingExtension ? [{
      code: "missing-fib-version-extension",
      message: "The FIB omits its newer-version extension; its known base version and complete locator count agree."
    }] : [];
    if (!complete || baseVersion === 191) diagnostics.push({
      code: "fib-locator-prefix-recovered",
      message: "The known effective version is read using its actual complete locator prefix. Unavailable version-tail semantics are omitted during ordinary-text recovery."
    });
    if (shortCount > 14 || longCount > 22 || recordCount > expected[0] || newCount > expected[1]) diagnostics.push({
      code: "extended-fib-regions",
      message: "The FIB contains additional counted fields; only the complete known version prefixes are interpreted."
    });
    const headerLength = position2 + 2 + newCount * 2;
    let meaningfulBytes = view.u32(longStart);
    const lengthValid = meaningfulBytes >= headerLength && meaningfulBytes <= bytes.length;
    requireDoc(recover || lengthValid, "invalid-fib", "Meaningful WordDocument length is outside the stream");
    if (!lengthValid) {
      meaningfulBytes = bytes.length;
      diagnostics.push({
        code: "fib-length-hint-ignored",
        message: "The invalid cbMac hint is replaced by the actual WordDocument stream boundary; every locator and text span remains independently bounded."
      });
    }
    const records = [];
    for (let index = 0; index < Math.min(expected[0], recordCount); index++) records.push({
      offset: view.u32(recordStart + index * 8),
      length: view.u32(recordStart + index * 8 + 4)
    });
    const stories = [];
    let end = 0;
    let hasSubdocuments = false;
    for (let index = 0; index < storyKinds.length; index++) {
      const count = view.u32(longStart + storyFields[index] * 4);
      requireDoc(count <= 2147483647, "invalid-fib", "Negative subdocument character count");
      requireDoc(count <= limits.maxTextCodeUnits - end, "limit-exceeded", "Text code-unit limit exceeded");
      stories.push({
        kind: storyKinds[index],
        start: end,
        end: end + count
      });
      end += count;
      if (index > 0 && count > 0) hasSubdocuments = true;
    }
    const textLength = end + (hasSubdocuments ? 1 : 0);
    requireDoc(textLength <= limits.maxTextCodeUnits, "limit-exceeded", "Text code-unit limit exceeded");
    return {
      version,
      tableStream: flags & 512 ? "1Table" : "0Table",
      meaningfulBytes,
      headerLength,
      records,
      stories,
      textLength,
      diagnostics
    };
  }
  var compressedMappings = /* @__PURE__ */ new Map([
    [130, 8218],
    [131, 402],
    [132, 8222],
    [133, 8230],
    [134, 8224],
    [135, 8225],
    [136, 710],
    [137, 8240],
    [138, 352],
    [139, 8249],
    [140, 338],
    [145, 8216],
    [146, 8217],
    [147, 8220],
    [148, 8221],
    [149, 8226],
    [150, 8211],
    [151, 8212],
    [152, 732],
    [153, 8482],
    [154, 353],
    [155, 8250],
    [156, 339],
    [159, 376]
  ]);
  function decodeTextSpan(bytes, unicode2) {
    requireDoc(!unicode2 || bytes.length % 2 === 0, "invalid-text-map", "Incomplete UTF-16 code unit");
    const width2 = unicode2 ? 2 : 1;
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const parts = [];
    for (let start = 0; start < bytes.length; start += 4096 * width2) {
      const units = [];
      const end = Math.min(bytes.length, start + 4096 * width2);
      for (let offset = start; offset < end; offset += width2) {
        const value = unicode2 ? view.getUint16(offset, true) : view.getUint8(offset);
        units.push(unicode2 ? value : compressedMappings.get(value) ?? value);
      }
      parts.push(String.fromCharCode(...units));
    }
    return parts.join("");
  }
  function readTextStorage(wordBytes, tableBytes, header, limits, recover = false) {
    const range = header.records[33];
    requireDoc(range.length > 0, "invalid-text-map", "DOC has no CLX piece table");
    const table = new ByteView(tableBytes, "invalid-text-map");
    const available = recover ? Math.min(range.length, Math.max(0, tableBytes.length - range.offset)) : range.length;
    const clx = new ByteView(table.slice(range.offset, available), "invalid-text-map");
    const word = new ByteView(recover ? wordBytes : wordBytes.subarray(0, header.meaningfulBytes), "invalid-text-map");
    const propertyGroups = [];
    let position2 = 0;
    while (clx.u8(position2) === 1) {
      requireDoc(propertyGroups.length < 32768, "limit-exceeded", "CLX property-group limit exceeded");
      const length2 = clx.u16(position2 + 1);
      requireDoc(length2 <= 16290, "invalid-text-map", "Invalid CLX property-group length");
      propertyGroups.push(clx.slice(position2 + 3, length2));
      position2 += 3 + length2;
    }
    requireDoc(clx.u8(position2) === 2, "invalid-text-map", "CLX does not end in a text piece table");
    const length = clx.u32(position2 + 1);
    requireDoc(length >= 4 && (length - 4) % 12 === 0 && (recover ? position2 + 5 + length <= clx.bytes.length : position2 + 5 + length === clx.bytes.length), "invalid-text-map", "Invalid text piece table size");
    const count = (length - 4) / 12;
    requireDoc(count <= limits.maxPieces, "limit-exceeded", "Text piece limit exceeded");
    const plc = new ByteView(clx.slice(position2 + 5, length), "invalid-text-map");
    const endpointsValid = plc.u32(0) === 0 && plc.u32(count * 4) === header.textLength;
    requireDoc(recover || endpointsValid, "invalid-text-map", "Text piece endpoints disagree with subdocument counts");
    const pieces = [];
    const parts = [];
    let damaged = !endpointsValid || available !== range.length;
    let retainedStart = plc.u32(0), retainedEnd = retainedStart;
    for (let index = 0; index < count; index++) {
      const start = plc.u32(index * 4);
      let end = plc.u32((index + 1) * 4);
      if (recover && start === end) {
        damaged = true;
        continue;
      }
      if (recover && end < start) {
        damaged = true;
        break;
      }
      requireDoc(start < end && (recover || end <= header.textLength), "invalid-text-map", "Text positions are not strictly increasing");
      const descriptor = (count + 1) * 4 + index * 8;
      const encoded = plc.u32(descriptor + 2);
      const unicode2 = (encoded & 1073741824) === 0;
      const address = encoded & 1073741823;
      requireDoc(unicode2 || address % 2 === 0, "invalid-text-map", "Compressed text has an odd encoded byte position");
      const byteOffset = unicode2 ? address : address / 2;
      if (recover && end > header.textLength) {
        damaged = true;
        end = header.textLength;
      }
      if (recover && end <= start) break;
      requireDoc(end <= limits.maxTextCodeUnits, "limit-exceeded", "Text code-unit limit exceeded");
      if (recover) {
        const readableEnd = start + Math.floor(Math.max(0, word.bytes.length - byteOffset) / (unicode2 ? 2 : 1));
        const clipped = Math.min(end, readableEnd);
        if (clipped < end) {
          damaged = true;
          end = clipped;
        }
        if (end <= start) break;
      }
      const byteLength = (end - start) * (unicode2 ? 2 : 1);
      if (recover && byteOffset + byteLength > header.meaningfulBytes) {
        header.meaningfulBytes = wordBytes.length;
        header.diagnostics = [...header.diagnostics, {
          code: "fib-length-hint-ignored",
          message: "A validated text span exceeds cbMac. Actual WordDocument bytes bound source reads."
        }];
      }
      requireDoc(byteOffset >= header.headerLength, "invalid-text-map", "Text overlaps the file information block");
      const propertyModifier = plc.u16(descriptor + 6);
      const propertyValid = (propertyModifier & 1) === 0 || propertyModifier >>> 1 < propertyGroups.length;
      requireDoc(recover || propertyValid, "invalid-text-map", "Text property reference has no CLX group");
      if (!propertyValid) damaged = true;
      const piece = {
        start,
        end,
        byteOffset,
        byteLength,
        unicode: unicode2,
        flags: plc.u16(descriptor),
        propertyModifier
      };
      parts.push(decodeTextSpan(word.slice(byteOffset, byteLength), unicode2));
      pieces.push(piece);
      retainedEnd = end;
      if (end !== plc.u32((index + 1) * 4)) break;
    }
    if (!damaged) return {
      text: parts.join(""),
      pieces,
      propertyGroups
    };
    const main = header.stories[0];
    retainedStart = Math.max(retainedStart, main.start);
    retainedEnd = Math.min(retainedEnd, main.end);
    requireDoc(retainedEnd > retainedStart, "invalid-text-map", "No independently readable main-story text range remains");
    const text = parts.join("").slice(retainedStart - plc.u32(0), retainedEnd - plc.u32(0));
    requireDoc(retainedStart === 0 || !header.records[16].length && !/[\u0013-\u0015]/u.test(text), "invalid-text-map", "Missing main-story prefix prevents establishing field visibility");
    header.diagnostics = [...header.diagnostics, {
      code: "text-map-range-recovered",
      message: `Only the actual continuous main-story CP interval [${retainedStart}, ${retainedEnd}) is recovered from the damaged text map.`
    }];
    return {
      text,
      pieces,
      propertyGroups,
      recoveredRange: {
        kind: "main",
        start: retainedStart,
        end: retainedEnd
      }
    };
  }
  function readDocumentSource(input, options, mode = "all") {
    requireDoc(input instanceof Uint8Array && options && typeof options === "object", "invalid-input", "Expected DOC bytes and reader options");
    const limits = resolveLimits(options);
    requireDoc(input.byteLength <= limits.maxInputBytes, "limit-exceeded", "Input byte limit exceeded");
    const container = openCompoundFile(new Uint8Array(input), limits, mode);
    const encryptedInfo = container.readRootStream("EncryptionInfo");
    const encryptedPackage = container.readRootStream("EncryptedPackage");
    requireDoc(!encryptedInfo || !encryptedPackage, "encrypted-document", "Encrypted OOXML is not an unencrypted DOC file");
    const word = container.readRootStream("WordDocument");
    requireDoc(word, "not-word-document", "CFB container has no root WordDocument stream");
    const header = readWordHeader(word, limits, mode === "requested");
    const table = container.readRootStream(header.tableStream);
    requireDoc(table, "invalid-fib", `Selected ${header.tableStream} stream is absent`);
    return {
      container,
      word,
      table,
      header,
      storage: readTextStorage(word, table, header, limits, mode === "requested"),
      limits
    };
  }
  function readWordStyles(table, header) {
    const range = header.records[1];
    requireDoc(range.length > 0, "invalid-formatting-data", "Paragraph formatting requires a stylesheet");
    const declared = new ByteView(new ByteView(table, "invalid-formatting-data").slice(range.offset, range.length), "invalid-formatting-data");
    const headerSize = declared.u16(0);
    requireDoc(headerSize >= 18 && headerSize % 2 === 0, "invalid-formatting-data", "Invalid stylesheet header size");
    declared.check(2, headerSize);
    const count = declared.u16(2);
    const fixed = declared.u16(4);
    requireDoc(count >= 15 && count < 4094 && (fixed === 10 || fixed === 18), "invalid-formatting-data", "Unsupported stylesheet record counts or header size");
    let boundary = table.length;
    for (const record of header.records) if (record.length > 0 && record.offset > range.offset) boundary = Math.min(boundary, record.offset);
    const source = new ByteView(table.subarray(range.offset, Math.max(range.offset + range.length, boundary)), "invalid-formatting-data");
    const result = [];
    let position2 = 2 + headerSize;
    for (let index = 0; index < count; index++) {
      const size = source.u16(position2);
      requireDoc(size <= 32767, "invalid-formatting-data", "Negative style record size");
      const bytes = source.slice(position2 + 2, size);
      position2 += 2 + size + size % 2;
      source.check(position2, 0);
      if (!size) {
        result.push(void 0);
        continue;
      }
      result.push(readStyle(bytes, fixed, index));
    }
    return {
      styles: result,
      diagnostics: position2 > range.length ? [{
        code: "extended-stylesheet-range",
        message: "Complete counted styles extend beyond the declared stylesheet length within the next source-region boundary."
      }] : []
    };
  }
  function readStyle(bytes, fixed, index) {
    const source = new ByteView(bytes, "invalid-formatting-data");
    const kind = source.u16(2) & 15;
    const parent = source.u16(2) >>> 4;
    const count = source.u16(4) & 15;
    requireDoc(kind >= 1 && kind <= 4, "invalid-formatting-data", "Unknown stylesheet kind");
    requireDoc(kind === 1 ? count === 2 || count === 3 : kind === 2 ? count === 1 || count === 2 : kind === 3 ? count === 3 : count === 1, "invalid-formatting-data", "Invalid style property-set count");
    const nameLength = source.u16(fixed);
    requireDoc(nameLength > 0, "invalid-formatting-data", "Style name must not be empty");
    let position2 = fixed + 2 + nameLength * 2;
    requireDoc(source.u16(position2) === 0, "invalid-formatting-data", "Unterminated style name");
    position2 += 2;
    const propertySets = [];
    let paragraph = /* @__PURE__ */ new Uint8Array(0);
    let character = /* @__PURE__ */ new Uint8Array(0);
    for (let i2 = 0; i2 < count; i2++) {
      const size = source.u16(position2);
      const payload = source.slice(position2 + 2, size);
      propertySets.push(payload);
      if (kind === 1 && i2 === 0) {
        requireDoc(size >= 2 && new ByteView(payload, "invalid-formatting-data").u16(0) === index, "invalid-formatting-data", "Paragraph style payload has the wrong owner");
        paragraph = payload.subarray(2);
      }
      if (kind === 1 && i2 === 1 || kind === 2 && i2 === 0) character = payload;
      position2 += 2 + size + size % 2;
      source.check(position2, 0);
    }
    return {
      kind,
      parent,
      paragraph,
      character,
      propertySets,
      metadataBytes: source.slice(8, fixed - 8),
      nameBytes: source.slice(fixed + 2, nameLength * 2),
      next: source.u16(4) >>> 4,
      builtinId: source.u16(0) & 4095
    };
  }
  function readRowDefinitionCount(operations) {
    let count = 0;
    for (const operation of operations) count = readRowDefinitionChange(operation, count)?.count ?? count;
    return count;
  }
  function readRowDefinitionChange(operation, count) {
    const { opcode, operand } = operation;
    const value = new ByteView(operand, "invalid-table-data");
    if (opcode === 54792) {
      count = value.u8(2);
      const end = 3 + (count + 1) * 2;
      requireDoc(count <= 63 && operand.length >= end && (operand.length - end) % 20 === 0, "invalid-table-data", "Invalid initial table-cell definitions");
      let previous = -31681;
      const edges = [];
      for (let i2 = 0; i2 <= count; i2++) {
        const raw = value.u16(3 + i2 * 2);
        const edge = raw >= 32768 ? raw - 65536 : raw;
        requireDoc(edge >= previous && Math.abs(edge) <= 31680, "invalid-table-data", "Invalid table-cell edge order or range");
        previous = edge;
        edges.push(edge);
      }
      const cells = Array.from({ length: Math.min(count, (operand.length - end) / 20) }, (_, index) => value.slice(end + index * 20, 20));
      return {
        kind: "initial",
        count,
        edges,
        cells
      };
    } else if (opcode === 30241) {
      const at = value.u8(0);
      const inserted = value.u8(1);
      requireDoc(at <= count && inserted > 0 && count + inserted <= 63 && value.u16(2) <= 31680, "invalid-table-data", "Invalid table-cell definition insertion");
      return {
        kind: "insert",
        count: count + inserted,
        at,
        inserted,
        width: value.u16(2)
      };
    } else if (opcode === 22050) {
      const first = value.u8(0);
      const end = value.u8(1);
      requireDoc(first < count && first <= end && end <= count && end - first < count, "invalid-table-data", "Invalid table-cell definition deletion");
      return {
        kind: "delete",
        count: count - (end - first),
        first,
        end
      };
    }
    return null;
  }
  function tableDistance(raw) {
    const value = raw >= 32768 ? raw - 65536 : raw;
    requireDoc(Math.abs(value) <= 31680, "invalid-table-data", "Table distance is outside its valid range");
    return value;
  }
  function tableBoolean(value) {
    requireDoc(value <= 1, "invalid-table-data", "Invalid table Boolean operand");
    return value === 1;
  }
  function tableWidth(type, raw, signed2 = false) {
    requireDoc(type <= 3, "unsupported-table", `Table width unit ${type} has no admitted mapping`);
    const value = signed2 ? tableDistance(raw) : raw;
    requireDoc(signed2 || raw <= 32767, "invalid-table-data", "Negative preferred table or cell width");
    requireDoc(type !== 2 || value >= 0 && value <= 3e4, "invalid-table-data", "Preferred percentage exceeds the source interval");
    requireDoc(type !== 3 || Math.abs(value) <= 31680, "invalid-table-data", "Preferred table width exceeds the source distance interval");
    return {
      type: [
        "nil",
        "auto",
        "pct",
        "dxa"
      ][type],
      value: type <= 1 ? 0 : value
    };
  }
  function tableCellRange(source, offset, count) {
    const first = source.u8(offset), end = source.u8(offset + 1);
    requireDoc(first < count && first <= end && end <= count, "invalid-table-data", "Table property refers outside the current cell definitions");
    return [first, end];
  }
  var tablePositionOpcodes = /* @__PURE__ */ new Set([
    13837,
    37902,
    37903,
    37904,
    37905,
    37918,
    37919,
    13413
  ]);
  var paragraphFrameOpcodes = /* @__PURE__ */ new Set([
    9755,
    33816,
    33817,
    33818,
    17451,
    17452,
    9251,
    33838,
    33839,
    9264,
    9314,
    17466
  ]);
  var horizontalAlignments = /* @__PURE__ */ new Map([
    [0, { alignment: "left" }],
    [-4, { alignment: "center" }],
    [-8, { alignment: "right" }],
    [-12, { alignment: "inside" }],
    [-16, { alignment: "outside" }]
  ]);
  var verticalAlignments = /* @__PURE__ */ new Map([
    [0, { alignment: "inline" }],
    [-4, { alignment: "top" }],
    [-8, { alignment: "center" }],
    [-12, { alignment: "bottom" }],
    [-16, { alignment: "inside" }],
    [-20, { alignment: "outside" }]
  ]);
  function readTablePosition(operations, reader) {
    let anchors;
    let horizontal = 0;
    let vertical2 = 0;
    let allowOverlap = true;
    const distances = {
      leftFromText: 0,
      rightFromText: 0,
      topFromText: 0,
      bottomFromText: 0
    };
    reader.consume(operations.length);
    for (const { opcode, operand } of operations) {
      if (!tablePositionOpcodes.has(opcode)) continue;
      const value = new ByteView(operand, "invalid-table-data");
      if (opcode === 13837) anchors = value.u8(0) & 240;
      else if (opcode === 37902) horizontal = encodedDistance(value.u16(0));
      else if (opcode === 37903) vertical2 = encodedDistance(value.u16(0));
      else if (opcode === 13413) allowOverlap = !tableBoolean(value.u8(0));
      else {
        const distance = value.u16(0);
        requireDoc(distance <= 31680, "invalid-table-data", "Table text clearance exceeds its valid range");
        if (opcode === 37904) distances.leftFromText = distance;
        if (opcode === 37918) distances.rightFromText = distance;
        if (opcode === 37905) distances.topFromText = distance;
        if (opcode === 37919) distances.bottomFromText = distance;
      }
    }
    const defaultPlacement = horizontal === 0 && vertical2 === 0 && Object.values(distances).every((value) => value === 0);
    const defaultValues = defaultPlacement && allowOverlap;
    if (anchors === void 0 && defaultPlacement) {
      requireDoc(allowOverlap, "unsupported-table", "Standalone inline-table overlap metadata requires a separate projection");
      return;
    }
    const horizontalAnchor = (anchors ?? 0) >>> 6;
    const verticalAnchor = (anchors ?? 0) >>> 4 & 3;
    if (horizontalAnchor === 3 || verticalAnchor === 3) {
      requireDoc(horizontalAnchor === 3 && verticalAnchor === 3 && defaultValues, "unsupported-table", "Mixed or nonempty None table anchors require separate interpretation");
      return;
    }
    return {
      horizontalAnchor: [
        "column",
        "margin",
        "page"
      ][horizontalAnchor],
      verticalAnchor: [
        "margin",
        "page",
        "paragraph"
      ][verticalAnchor],
      horizontal: { ...horizontalAlignments.get(horizontal) ?? { offset: horizontal - 1 } },
      vertical: { ...verticalAlignments.get(vertical2) ?? { offset: vertical2 - 1 } },
      ...distances,
      allowOverlap
    };
  }
  function encodedDistance(raw) {
    const value = raw >= 32768 ? raw - 65536 : raw;
    requireDoc(value >= -31679 && value <= 31681, "invalid-table-data", "Encoded table position exceeds its valid range");
    return value;
  }
  function readParagraphFrameSignature(operations) {
    const values = /* @__PURE__ */ new Map();
    for (const { opcode, operand } of operations) if (paragraphFrameOpcodes.has(opcode)) values.set(opcode, Array.from(operand));
    return values.size ? JSON.stringify([...values].sort(([left], [right]) => left - right)) : void 0;
  }
  function validateNestedFrameOwners(tables, frames) {
    const diagnostics = [];
    for (const table of tables) {
      if (table.identity.position || !table.rows.some((row) => frames.has(row.markerStart))) continue;
      const signature2 = frames.get(table.rows[0].markerStart)?.first;
      const uniform = signature2 !== void 0 && table.rows.every((row) => {
        const values = frames.get(row.markerStart);
        return values !== void 0 && values.first === signature2 && values.signatures.size === 1 && values.signatures.has(signature2);
      });
      const owner = enclosingPositionFrames(table, tables, frames);
      requireDoc(uniform && owner !== void 0 && signature2 !== void 0 && owner.first === signature2 && owner.signatures.size === 1 && owner.signatures.has(signature2), "unsupported-table", "Paragraph-frame table positioning requires a dedicated projection");
      diagnostics.push({
        code: "redundant-nested-table-frame",
        message: `Nested table at CP ${table.start} repeats its enclosing positioned row's complete paragraph-frame tuple; the outer table owns placement and no independent inner frame is created.`
      });
    }
    return diagnostics;
  }
  function enclosingPositionFrames(table, tables, frames) {
    let current = table;
    while (current.parent) {
      const parent = current.parent, ancestor = tables[parent.tableIndex];
      requireDoc(ancestor && ancestor.level < current.level, "invalid-table-data", "Invalid nested table frame ancestry");
      const row = ancestor.rows[parent.rowIndex];
      requireDoc(row, "invalid-table-data", "Missing enclosing table frame row");
      if (ancestor.identity.position) return frames.get(row.markerStart);
      current = ancestor;
    }
  }
  function hasTablePropertyRevision(operations) {
    let retained = false, marked = false;
    for (const { opcode, operand } of operations) {
      if (opcode !== 13928 && opcode !== 54887) continue;
      const source = new ByteView(operand, "invalid-table-data");
      if (opcode === 13928) {
        requireDoc(operand.length === 1 && source.u8(0) <= 1, "invalid-table-data", "Invalid table property-revision checkpoint");
        retained = source.u8(0) === 1;
      } else {
        requireDoc(operand.length === 8 && source.u8(0) === 7 && source.u8(1) <= 1, "invalid-table-data", "Invalid table property-revision mark envelope");
        marked = source.u8(1) === 1;
      }
    }
    return retained || marked;
  }
  var knownTableProperties = /* @__PURE__ */ new Set([
    21504,
    38401,
    38402,
    13315,
    13316,
    54789,
    37895,
    54792,
    54793,
    29706,
    22027,
    54796,
    13837,
    37902,
    37903,
    37904,
    37905,
    54802,
    54803,
    62996,
    13845,
    54806,
    62999,
    63e3,
    13849,
    54810,
    54811,
    54812,
    54813,
    37918,
    37919,
    54816,
    30241,
    22050,
    30243,
    22052,
    22053,
    30249,
    54827,
    54828,
    54829,
    54830,
    54831,
    54834,
    54835,
    54836,
    54837,
    63030,
    54841,
    22074,
    54846,
    54850,
    54880,
    63073,
    54882,
    22116,
    13413,
    13414,
    54887,
    13928,
    29801,
    54890,
    54896,
    54897,
    54898,
    29817,
    13436,
    13437,
    54399,
    54912,
    54913,
    54914,
    54915,
    54916,
    54917,
    54918,
    54919,
    13448,
    13449,
    21642
  ]);
  var admitted = /* @__PURE__ */ new Set([
    9238,
    9239,
    26185,
    26186,
    9291,
    9292,
    54792,
    30241,
    22050,
    22074,
    29801,
    22027,
    22116,
    54887,
    13928
  ]);
  function validateTableOperations(operations) {
    hasTablePropertyRevision(operations);
    for (const { opcode } of operations) {
      requireDoc(opcode !== 54890, "unsupported-table", "Conditional table properties require table-style projection");
      requireDoc((opcode >>> 10 & 7) !== 5 || knownTableProperties.has(opcode), "unsupported-table", `Unknown table property 0x${opcode.toString(16)}`);
    }
  }
  function readTableIdentity(operations, styles) {
    let styleIndex = null;
    let group = null;
    let bidi = false;
    let oldBidi = false;
    for (const { opcode, operand } of operations) {
      const value = new ByteView(operand, "invalid-table-data");
      if (opcode === 22074) {
        const index = value.u16(0);
        styleIndex = styles()[index]?.kind === 3 ? index : 11;
      } else if (opcode === 29801) group = value.u32(0);
      else if (opcode === 22027 || opcode === 22116) {
        requireDoc(value.u16(0) <= 1, "invalid-table-data", "Invalid table direction Boolean");
        if (opcode === 22027) bidi = value.u16(0) === 1;
        else oldBidi = value.u16(0) === 1;
      }
    }
    return {
      styleIndex,
      group,
      bidi: bidi || oldBidi
    };
  }
  function unresolvedTableOperations(operations) {
    return [...new Set(operations.map((operation) => operation.opcode).filter((code) => !admitted.has(code) && !tablePositionOpcodes.has(code)))].sort((a, b) => a - b);
  }
  var paragraphModifiers = /* @__PURE__ */ new Map([
    [4, 9730],
    [5, 9313],
    [7, 9221],
    [8, 9222],
    [9, 9223],
    [12, 9738],
    [13, 9328],
    [14, 9228],
    [15, 9329],
    [24, 9238],
    [25, 9239],
    [29, 9755],
    [37, 9251],
    [44, 9258],
    [50, 9264],
    [51, 9265],
    [53, 9267],
    [54, 9268],
    [55, 9269],
    [56, 9270],
    [57, 9271],
    [58, 9272],
    [120, 9792],
    [126, 9283]
  ]);
  var characterModifiers = /* @__PURE__ */ new Map([
    [0, 10361],
    [65, 2048],
    [66, 2049],
    [67, 2050],
    [71, 2054],
    [75, 2058],
    [77, 10764],
    [78, 2136],
    [79, 10329],
    [80, 2065],
    [81, 2072],
    [83, 10803],
    [85, 2101],
    [86, 2102],
    [87, 2103],
    [88, 2104],
    [89, 2105],
    [90, 2106],
    [91, 2107],
    [92, 2108],
    [94, 10814],
    [98, 10818],
    [104, 10824],
    [115, 10835],
    [116, 2132],
    [117, 2133],
    [118, 2134],
    [123, 10896],
    [124, 10886]
  ]);
  function readPieceParagraphProperties(modifier, storage, reader) {
    if (modifier & 1) return reader.read(storage.propertyGroups[modifier >>> 1]).filter((operation) => (operation.opcode >>> 10 & 7) === 1);
    const index = modifier >>> 1 & 127;
    const opcode = paragraphModifiers.get(index);
    requireDoc(opcode !== void 0 || characterModifiers.has(index), "unsupported-formatting", "Unknown compact piece modifier");
    return opcode === void 0 ? [] : [{
      opcode,
      operand: Uint8Array.of(modifier >>> 8)
    }];
  }
  function readPieceCharacterProperties(modifier, storage, reader) {
    if (modifier & 1) return reader.read(storage.propertyGroups[modifier >>> 1]).filter((operation) => (operation.opcode >>> 10 & 7) === 2);
    if (!modifier) return [];
    const index = modifier >>> 1 & 127;
    const opcode = characterModifiers.get(index);
    requireDoc(opcode !== void 0 || paragraphModifiers.has(index), "unsupported-formatting", "Unknown compact piece modifier");
    return opcode === void 0 ? [] : [{
      opcode,
      operand: Uint8Array.of(modifier >>> 8)
    }];
  }
  function outsideWordPropertyRange(opcode, group) {
    if ((opcode >>> 10 & 7) !== group) return false;
    const number = opcode & 511;
    return group === 4 ? number > 68 : number > 144 || number > 66 && number < 96;
  }
  function readTableRoles(paragraphs, storage, reader, limits, version, paragraphOffset = 0, omitted) {
    return paragraphs.map((paragraph, index) => {
      const direct = reader.read(paragraph.formatting.properties);
      const piece = readPieceParagraphProperties(paragraph.propertyModifier, storage, reader);
      reader.consume(direct.length + piece.length);
      const decoded = [...paragraph.endsFormattingRecord ? direct : direct.filter((operation) => ![
        9239,
        9291,
        9292
      ].includes(operation.opcode)), ...piece];
      const operations = omitted ? decoded.filter(({ opcode }) => {
        if (!outsideWordPropertyRange(opcode, 5)) return true;
        omitted.add(opcode);
        return false;
      }) : decoded;
      let member = false;
      let level = 0;
      let outerRow = false;
      let innerCell = false;
      let innerRow = false;
      let explicitDepth = false;
      for (const operation of operations) {
        const value = new ByteView(operation.operand, "invalid-table-data");
        const code = operation.opcode;
        if ([
          9238,
          9239,
          9291,
          9292
        ].includes(code)) {
          requireDoc(value.u8(0) <= 1, "invalid-table-data", "Invalid table-role Boolean");
          const flag = value.u8(0) === 1;
          if (code === 9238) member = flag;
          if (code === 9239) outerRow = flag;
          if (code === 9291) innerCell = flag;
          if (code === 9292) innerRow = flag;
        } else if (code === 26185 || code === 26186) {
          explicitDepth = true;
          const unsigned = value.u32(0);
          const signed2 = unsigned > 2147483647 ? unsigned - 4294967296 : unsigned;
          level = code === 26185 ? signed2 : level + signed2;
          requireDoc(level >= 0, "invalid-table-data", "Negative table nesting depth");
        }
      }
      const implicitDepth = member && !explicitDepth && !innerCell && !innerRow && (version === 193 || version === 217);
      if (implicitDepth) level = 1;
      requireDoc(level <= limits.maxTableDepth, "limit-exceeded", "Table nesting depth limit exceeded");
      requireDoc(member || level === 0, "invalid-table-data", "Table depth requires direct membership");
      requireDoc(!member || level > 0, "unsupported-table", "Table membership without a nonzero depth is not admitted");
      const mark = storage.text.charCodeAt(paragraph.end - 1);
      const row = level === 1 ? outerRow : innerRow;
      requireDoc((!outerRow || level === 1) && (!(innerCell || innerRow) || level > 1), "invalid-table-data", "Table end flags disagree with the source depth");
      requireDoc(level !== 0 || mark !== 7, "invalid-table-data", "Cell marker outside a table");
      requireDoc(level === 0 || (level === 1 ? mark === 7 || mark === 13 : mark === 13), "invalid-table-data", "Table paragraph has an invalid source marker");
      requireDoc(!row || paragraph.end - paragraph.start === 1 && mark === (level === 1 ? 7 : 13), "invalid-table-data", "Table row marker must be a standalone source character");
      return {
        start: paragraph.start,
        end: paragraph.end,
        ending: paragraph.ending,
        index: index + paragraphOffset,
        level,
        role: !level ? "body" : row ? "row" : level === 1 && mark === 7 || innerCell ? "cell" : "paragraph",
        operations,
        ...implicitDepth ? { implicitDepth: true } : {}
      };
    });
  }
  function readTables(table, header, storage, paragraphs, reader, limits, rowOperations, paragraphOffset = 0, budget = { remaining: limits.maxTables }, recoverExtensions = false) {
    const omitted = recoverExtensions ? /* @__PURE__ */ new Set() : void 0;
    const roles = readTableRoles(paragraphs, storage, reader, limits, header.version, paragraphOffset, omitted);
    if (roles.some((role) => role.level > 0)) {
      requireDoc(!header.records[138]?.length && !header.records[142]?.length, "unsupported-table", "Table boundaries with SDT/protection ranges are not admitted");
      for (const role of roles) if (role.level > 0) validateTableOperations(role.operations);
    }
    const tables = [];
    const frameRows = /* @__PURE__ */ new Map();
    let cursor = 0;
    let sourceStyles;
    function styles() {
      return (sourceStyles ??= readWordStyles(table, header)).styles;
    }
    function row(level) {
      const start = roles[cursor].start;
      let cellStart = start;
      let blocks = [];
      let directParagraphs = 0;
      const frameSignatures = /* @__PURE__ */ new Set();
      let firstFrame;
      const cells = [];
      while (cursor < roles.length && roles[cursor].level >= level) {
        const role = roles[cursor];
        if (role.level > level) {
          const nested = group(level + 1);
          blocks.push(...nested.map((index) => ({
            kind: "table",
            index
          })));
          continue;
        }
        const frame = readParagraphFrameSignature(role.operations);
        if (role.start === start && role.role !== "row") firstFrame = frame;
        if (frame !== void 0) frameSignatures.add(frame);
        if (role.role === "row") {
          requireDoc(cells.length > 0 && !blocks.length && cellStart === role.start, "invalid-table-data", "Row marker must immediately follow a complete cell");
          reader.consume(role.operations.length);
          requireDoc(readRowDefinitionCount(role.operations) === cells.length, "invalid-table-data", "Declared table cells disagree with source cell markers");
          const position2 = readTablePosition(role.operations, reader);
          if (frameSignatures.size) frameRows.set(role.start, {
            signatures: frameSignatures,
            first: firstFrame
          });
          rowOperations?.set(role.start, role.operations);
          cursor++;
          return {
            row: {
              start,
              end: role.end,
              markerStart: role.start,
              cells,
              unsupportedOpcodes: unresolvedTableOperations(role.operations)
            },
            identity: {
              ...readTableIdentity(role.operations, styles),
              ...position2 ? { position: position2 } : {}
            }
          };
        }
        blocks.push({
          kind: "paragraph",
          index: role.index
        });
        directParagraphs++;
        cursor++;
        if (role.role === "cell") {
          requireDoc(cells.length < 63 && directParagraphs > 0, "invalid-table-data", "Invalid source table-cell count or content");
          cells.push({
            start: cellStart,
            end: role.end,
            blocks
          });
          cellStart = role.end;
          blocks = [];
          directParagraphs = 0;
        }
      }
      requireDoc(false, "invalid-table-data", "Table row or cell ended without its source terminator");
    }
    function group(level) {
      requireDoc(level <= limits.maxTableDepth, "limit-exceeded", "Table recursion depth limit exceeded");
      const result2 = [];
      let current;
      let identity = "";
      while (cursor < roles.length && roles[cursor].level >= level) {
        const source = row(level);
        const key = JSON.stringify(source.identity);
        if (!current || identity !== key) {
          requireDoc(budget.remaining > 0, "limit-exceeded", "Table count limit exceeded");
          budget.remaining--;
          current = {
            start: source.row.start,
            end: source.row.end,
            level,
            identity: source.identity,
            rows: []
          };
          result2.push(tables.length);
          tables.push(current);
          identity = key;
        }
        current.rows.push(source.row);
        current.end = source.row.end;
      }
      return result2;
    }
    while (cursor < roles.length) if (roles[cursor].level === 0) cursor++;
    else group(1);
    const sorted = tables.map((value, index) => ({
      value,
      index
    })).sort((a, b) => a.value.level - b.value.level || a.value.start - b.value.start);
    const indexes = new Map(sorted.map(({ index }, final) => [index, final]));
    sorted.forEach(({ value }, tableIndex) => value.rows.forEach((source, rowIndex) => source.cells.forEach((cell, cellIndex) => {
      for (const block of cell.blocks) if (block.kind === "table") {
        const nested = tables[block.index];
        requireDoc(!nested.parent, "invalid-table-data", "Nested table has multiple owning cells");
        nested.parent = {
          tableIndex,
          rowIndex,
          cellIndex
        };
        block.index = indexes.get(block.index);
      }
    })));
    const result = sorted.map(({ value }) => value);
    const frameDiagnostics = validateNestedFrameOwners(result, frameRows);
    return {
      tables: result,
      diagnostics: [
        ...sourceStyles?.diagnostics ?? [],
        ...frameDiagnostics,
        ...omitted?.size ? [{
          code: "table-extension-omitted",
          message: `Table properties outside Word's processed range were omitted: ${[...omitted].map((code) => "0x" + code.toString(16)).join(", ")}.`
        }] : [],
        ...roles.some((role) => role.implicitDepth) ? [{
          code: "implicit-table-depth",
          message: "Word 97/2000 table membership without any depth operation is interpreted as outer depth one; explicit depths and end markers remain validated."
        }] : []
      ]
    };
  }
  function readIndirectPropertyGroup(offset, data) {
    if (!data || !Number.isSafeInteger(offset) || offset < 0 || offset > 2147483647 || offset > data.length - 2) return void 0;
    const length = new DataView(data.buffer, data.byteOffset, data.byteLength).getInt16(offset, true);
    if (length < 0 || length > 16290 || length > data.length - offset - 2) return void 0;
    return data.subarray(offset + 2, offset + 2 + length);
  }
  function readPropertyOperand(source, position2, opcode, recover) {
    try {
      let operand = source.slice(position2, operandLength(source, position2, opcode));
      if (recover && opcode === 54792) {
        requireDoc(operand.length >= 3, "invalid-formatting-data", "Table property omits its column-count byte");
        const columns = operand[2];
        const complete = 3 + (columns + 1) * 2 + columns * 20;
        if (columns <= 63 && complete === operand.length + 1 && position2 + complete === source.bytes.length) operand = source.slice(position2, complete);
      }
      return operand;
    } catch (error) {
      const family = opcode >>> 10 & 7;
      if (recover && [
        1,
        4,
        5
      ].includes(family) && error instanceof DocReadError && error.code === "invalid-formatting-data") return void 0;
      throw error;
    }
  }
  function operandLength(source, position2, opcode) {
    const kind = opcode >>> 13;
    if (kind !== 6) return [
      1,
      1,
      2,
      4,
      2,
      2,
      0,
      3
    ][kind];
    if (opcode === 54792) {
      const size2 = source.u16(position2);
      requireDoc(size2 >= 1, "invalid-formatting-data", "Table property length must include its count byte");
      return size2 + 1;
    }
    const size = source.u8(position2);
    if (opcode !== 50709 || size !== 255) return size + 1;
    const removed = source.u8(position2 + 1);
    requireDoc(removed <= 64, "invalid-formatting-data", "Too many removed tab stops");
    const added = source.u8(position2 + 2 + removed * 4);
    requireDoc(added <= 64, "invalid-formatting-data", "Too many added tab stops");
    return 3 + removed * 4 + added * 3;
  }
  var forbiddenInParagraphStyle = /* @__PURE__ */ new Set([
    9238,
    9239,
    26185,
    9291,
    25701,
    9828,
    25703,
    50799,
    50757,
    9283,
    17920,
    50689,
    9730,
    17936,
    50709,
    17452,
    26182,
    9292,
    9306,
    18015,
    9314,
    50793,
    25707,
    50796,
    50790
  ]);
  var forbiddenInCharacterStyle = /* @__PURE__ */ new Set([
    2048,
    2049,
    2138,
    2178,
    2050,
    2133,
    2054,
    2058,
    2065,
    2134,
    27139,
    51799,
    51849,
    10883,
    18535,
    27145,
    10351,
    10764,
    10896,
    10886,
    26645,
    26646,
    26647,
    18436,
    26629,
    18531,
    26724,
    51226,
    2072,
    18992,
    51761,
    10803,
    51783,
    51810,
    10361,
    26759,
    18568,
    51845
  ]);
  function createPropertyReader(data, limits, diagnostics, recover = false) {
    let remaining = limits.maxPropertyOperations;
    let legacyStyleTabs = false;
    const cache = /* @__PURE__ */ new WeakMap();
    const styleCache = /* @__PURE__ */ new WeakMap();
    const characterStyleCache = /* @__PURE__ */ new WeakMap();
    const paragraphCharacterCache = /* @__PURE__ */ new WeakMap();
    const styleVariants = /* @__PURE__ */ new Set();
    function noteStyleVariant(code, message) {
      if (styleVariants.has(code)) return;
      styleVariants.add(code);
      diagnostics?.push({
        code,
        message
      });
    }
    function consume(count) {
      remaining -= count;
      requireDoc(remaining >= 0, "limit-exceeded", "Formatting operation budget exceeded");
    }
    function expand(bytes, active, style) {
      const source = new ByteView(bytes, "invalid-formatting-data");
      const result = [];
      for (let position2 = 0; position2 < bytes.length; ) {
        consume(1);
        const opcode = source.u16(position2);
        requireDoc(style !== "paragraph" || (opcode >>> 10 & 7) === 1 && (!forbiddenInParagraphStyle.has(opcode) || opcode === 50709 || opcode === 9314) && !(recover && opcode === 26181), "invalid-formatting-data", "Illegal operation in paragraph style");
        const styleText = style === "character" || style === "paragraph-character";
        requireDoc(!styleText || (opcode >>> 10 & 7) === 2 && (!forbiddenInCharacterStyle.has(opcode) || opcode === 10351 || opcode === 10764), "invalid-formatting-data", "Illegal operation in character style");
        const operand = readPropertyOperand(source, position2 + 2, opcode, recover);
        if (!operand) {
          noteStyleVariant("property-tail-omitted", "An incomplete structural property and its remaining group tail were omitted; preceding complete properties remain.");
          break;
        }
        const length = operand.length;
        if (recover && opcode === 54792 && length === source.u16(position2 + 2) + 2) noteStyleVariant("table-definition-length-compatibility", "A final table definition undercounts its complete source TC80 array by one byte; the actual bounded array was interpreted.");
        if (style === "paragraph" && opcode === 9314) {
          requireDoc(operand[0] <= 1, "invalid-formatting-data", "Invalid style frame-overlap flag");
          noteStyleVariant("legacy-style-frame-overlap", "A paragraph style stores a frame-overlap flag; its raw operation remains unprojected in its original style layer.");
        }
        if (styleText && opcode === 10351) {
          requireDoc([
            0,
            1,
            2,
            255
          ].includes(operand[0]), "invalid-formatting-data", "Invalid character script hint");
          noteStyleVariant("legacy-style-script-hint", "A legacy style stores a script hint; its original value remains in the same character-property layer.");
        }
        if (styleText && opcode === 10764) {
          requireDoc(operand[0] <= 16, "invalid-formatting-data", "Invalid style highlight color");
          if (style === "character") {
            noteStyleVariant("character-style-highlight-ignored", "Character-style highlighting is ignored without clearing underlying paragraph or direct highlighting.");
            position2 += 2 + length;
            continue;
          }
          noteStyleVariant("legacy-paragraph-style-highlight", "A legacy paragraph style stores character highlighting; its original value and explicit clear remain in the paragraph style.");
        }
        if (style === "paragraph" && opcode === 50709 && !legacyStyleTabs) {
          diagnostics?.push({
            code: "legacy-style-tab-operation",
            message: "A legacy paragraph style stores PChgTabs edits; its complete counted tab operand is interpreted."
          });
          legacyStyleTabs = true;
        }
        if (opcode === 25707 || (opcode === 26182 || recover && opcode === 26181) && position2 === 0) {
          const offset = new ByteView(operand, "invalid-formatting-data").u32(0);
          requireDoc(active.size < limits.maxFormattingDepth, "limit-exceeded", "Indirect property depth exceeded");
          const group = readIndirectPropertyGroup(offset, data);
          if (recover && (!group || active.has(offset))) {
            noteStyleVariant("indirect-property-omitted", "An unavailable or cyclic indirect property reference was omitted; complete local properties remain.");
            position2 += 2 + length;
            continue;
          }
          requireDoc(data, "invalid-formatting-data", "Indirect paragraph properties require a Data stream");
          requireDoc(!active.has(offset), "invalid-formatting-data", "Cyclic indirect paragraph properties");
          requireDoc(group && (recover || group.length >= 10), "invalid-formatting-data", "Invalid indirect property group length");
          if (opcode === 26181 || group.length < 10) noteStyleVariant("indirect-property-compatibility", "A legacy indirect opcode or short complete PrcData group was interpreted within its actual source bytes.");
          const path = new Set(active);
          path.add(offset);
          const expanded = expand(group, path, void 0);
          consume(expanded.length);
          for (const operation of expanded) result.push(operation);
          break;
        }
        result.push({
          opcode,
          operand
        });
        position2 += 2 + length;
      }
      return result;
    }
    function read(bytes, style) {
      const values = style === "paragraph" ? styleCache : style === "character" ? characterStyleCache : style === "paragraph-character" ? paragraphCharacterCache : cache;
      let result = values.get(bytes);
      if (!result) {
        result = expand(bytes, /* @__PURE__ */ new Set(), style);
        values.set(bytes, result);
      }
      return result;
    }
    return {
      read,
      consume,
      recoverProperties: recover
    };
  }
  function readSectionEnds(table, header, text, limits) {
    const range = header.records[6];
    if (!range.length) return /* @__PURE__ */ new Set();
    requireDoc(range.length >= 20 && (range.length - 4) % 16 === 0, "invalid-paragraph-data", "Invalid section boundary table length");
    const count = (range.length - 4) / 16;
    requireDoc(count <= limits.maxParagraphs, "limit-exceeded", "Section boundary limit exceeded");
    const view = new ByteView(new ByteView(table, "invalid-paragraph-data").slice(range.offset, range.length), "invalid-paragraph-data");
    const mainEnd = header.stories[0].end;
    requireDoc(view.u32(0) === 0, "invalid-paragraph-data", "Section table must start at main story CP zero");
    const result = /* @__PURE__ */ new Set();
    let previous = 0;
    for (let i2 = 1; i2 <= count; i2++) {
      const end = view.u32(i2 * 4);
      requireDoc(end > previous && end <= 2147483647, "invalid-paragraph-data", "Section positions must strictly increase");
      if (i2 < count) {
        requireDoc(end < mainEnd && text.charCodeAt(end - 1) === 12, "invalid-paragraph-data", "Nonfinal section must end with a main-story section mark");
        result.add(end);
      } else requireDoc(end >= mainEnd, "invalid-paragraph-data", "Final section does not cover the main story");
      previous = end;
    }
    return result;
  }
  function findByteInterval(boundaries, value) {
    if (value < boundaries[0] || value >= boundaries[boundaries.length - 1]) return -1;
    let low = 0;
    let high = boundaries.length - 1;
    while (low + 1 < high) {
      const middle = Math.floor((low + high) / 2);
      if (boundaries[middle] <= value) low = middle;
      else high = middle;
    }
    return low;
  }
  function readFormattingIndex(word, table, header, limits, options) {
    const { label, code } = options;
    const range = header.records[options.field];
    requireDoc(range.length >= 12 && (range.length - 4) % 8 === 0, code, `Missing or invalid ${label.toLowerCase()} formatting index`);
    const count = (range.length - 4) / 8;
    requireDoc(count <= limits.maxFormattingPages, "limit-exceeded", `${label} formatting page limit exceeded`);
    const index = new ByteView(new ByteView(table, code).slice(range.offset, range.length), code);
    const source = new ByteView(word.subarray(0, header.meaningfulBytes), code);
    const boundaries = Array.from({ length: count + 1 }, (_, i2) => index.u32(i2 * 4));
    for (let i2 = 0; i2 < count; i2++) requireDoc(boundaries[i2] < boundaries[i2 + 1], code, `${label} index FC boundaries must strictly increase`);
    const pages = /* @__PURE__ */ new Map();
    function page(entry) {
      const offset = (index.u32((count + 1) * 4 + entry * 4) & 4194303) * 512;
      let records = pages.get(offset);
      if (!records) {
        requireDoc(offset >= header.headerLength, code, `${label} page overlaps FIB`);
        records = options.readPage(source.slice(offset, 512));
        pages.set(offset, records);
      }
      return records;
    }
    function lookup(byteOffset, width2, allowMissing) {
      source.check(byteOffset, width2);
      const entry = findByteInterval(boundaries, byteOffset);
      if (entry < 0 && allowMissing) {
        requireDoc(byteOffset + width2 <= boundaries[0] || byteOffset >= boundaries[count], code, `${label} character partially overlaps formatting-index coverage`);
        return;
      }
      requireDoc(entry >= 0 && byteOffset + width2 <= boundaries[entry + 1], code, `${label} ending has no complete formatting-index coverage`);
      const records = page(entry);
      const cuts = records.map((record) => record.byteStart);
      cuts.push(records[records.length - 1].byteEnd);
      const selected = findByteInterval(cuts, byteOffset);
      if (selected < 0 && allowMissing) {
        requireDoc(byteOffset + width2 <= cuts[0] || byteOffset >= cuts[cuts.length - 1], code, `${label} character partially overlaps formatting-page coverage`);
        return;
      }
      requireDoc(selected >= 0 && byteOffset + width2 <= records[selected].byteEnd, code, `${label} ending has no complete formatting-page coverage`);
      return {
        record: records[selected],
        rangeEnd: boundaries[entry + 1]
      };
    }
    return {
      /** @param byteOffset - Complete source character FC. @param width - Encoded character width. @returns Required original source record and BTE extent. */
      locate(byteOffset, width2) {
        return lookup(byteOffset, width2, false);
      },
      /** @param byteOffset - Complete source character FC. @param width - Encoded character width. @returns Actual coverage or explicit absence, preserving malformed-source errors. */
      find(byteOffset, width2) {
        return lookup(byteOffset, width2, true);
      },
      /** @param byteOffset - Exact proposed end of both original authorities. @returns Whether the index and validated page agree without extending coverage. */
      endsAt(byteOffset) {
        if (byteOffset !== boundaries[count]) return false;
        const records = page(count - 1);
        return records[records.length - 1].byteEnd === byteOffset;
      }
    };
  }
  function readParagraphPage(bytes) {
    const view = new ByteView(bytes, "invalid-paragraph-data");
    requireDoc(bytes.length === 512, "invalid-paragraph-data", "Paragraph formatting page must contain 512 bytes");
    const count = view.u8(511);
    requireDoc(count >= 1 && count <= 29, "invalid-paragraph-data", "Invalid paragraph formatting page count");
    const metadataEnd = (count + 1) * 4 + count * 13;
    const result = [];
    for (let index = 0; index < count; index++) {
      const byteStart = view.u32(index * 4);
      const byteEnd = view.u32((index + 1) * 4);
      requireDoc(byteStart < byteEnd, "invalid-paragraph-data", "Paragraph FC boundaries must strictly increase");
      const offset = view.u8((count + 1) * 4 + index * 13) * 2;
      let styleIndex = 0;
      let properties2 = /* @__PURE__ */ new Uint8Array(0);
      if (offset !== 0) {
        requireDoc(offset >= metadataEnd && offset < 511, "invalid-paragraph-data", "Paragraph properties overlap page metadata");
        const prefix = view.u8(offset);
        const start = offset + (prefix ? 1 : 2);
        const length = prefix ? prefix * 2 - 1 : view.u8(offset + 1) * 2;
        requireDoc(length >= 2 && start + length <= 511, "invalid-paragraph-data", "Paragraph property envelope exceeds page data");
        styleIndex = view.u16(start);
        properties2 = view.slice(start + 2, length - 2);
      }
      result.push({
        byteStart,
        byteEnd,
        styleIndex,
        properties: properties2
      });
    }
    return result;
  }
  function readParagraphPropertyIndex(word, table, header, limits, recoveryDiagnostics) {
    const index = readFormattingIndex(word, table, header, limits, {
      field: 13,
      label: "Paragraph",
      code: "invalid-paragraph-data",
      readPage: readParagraphPage
    });
    function locate(byteOffset, width2) {
      if (!recoveryDiagnostics) return index.locate(byteOffset, width2).record;
      const match = index.find(byteOffset, width2);
      if (match) return match.record;
      if (!recoveryDiagnostics.some((diagnostic) => diagnostic.code === "paragraph-properties-defaulted")) recoveryDiagnostics.push({
        code: "paragraph-properties-defaulted",
        message: "A validated paragraph mark has no covering PAPX; style zero and empty direct properties were used for that paragraph."
      });
      return {
        byteStart: byteOffset,
        byteEnd: byteOffset + width2,
        styleIndex: 0,
        properties: /* @__PURE__ */ new Uint8Array(0),
        defaulted: true
      };
    }
    return { locate };
  }
  function readParagraphRecords(word, table, header, storage, limits, story = header.stories[0], budget = { remaining: limits.maxParagraphs }, recoveryDiagnostics) {
    const { start: storyStart, end: storyEnd } = story;
    requireDoc(storyEnd > storyStart && storyEnd <= storage.text.length && storage.text.charCodeAt(storyEnd - 1) === 13, "invalid-paragraph-data", `${story.kind} story must end with a paragraph mark`);
    const sections = story.kind === "main" ? readSectionEnds(table, header, storage.text, limits) : /* @__PURE__ */ new Set();
    const properties2 = readParagraphPropertyIndex(word, table, header, limits, recoveryDiagnostics);
    const paragraphs = [];
    let start = storyStart;
    let pieceIndex = 0;
    for (let cp = storyStart; cp < storyEnd; cp++) {
      const unit = storage.text.charCodeAt(cp);
      if (unit !== 13 && unit !== 7 && !(unit === 12 && sections.has(cp + 1))) continue;
      requireDoc(paragraphs.length < limits.maxParagraphs && budget.remaining > 0, "limit-exceeded", "Paragraph count limit exceeded");
      while (cp >= storage.pieces[pieceIndex].end) pieceIndex++;
      const piece = storage.pieces[pieceIndex];
      const width2 = piece.unicode ? 2 : 1;
      const fc = piece.byteOffset + (cp - piece.start) * width2;
      const formatting = properties2.locate(fc, width2);
      budget.remaining--;
      paragraphs.push({
        start,
        end: cp + 1,
        ending: unit === 13 ? "paragraph" : unit === 7 ? "cell-or-row" : "section",
        formatting,
        pieceIndex,
        propertyModifier: piece.propertyModifier,
        endsFormattingRecord: !formatting.defaulted && fc + width2 === formatting.byteEnd
      });
      start = cp + 1;
    }
    return paragraphs;
  }
  function signed$1(source, offset) {
    const value = source.u16(offset);
    return value > 32767 ? value - 65536 : value;
  }
  function readTabOperation(operation) {
    const { opcode, operand } = operation;
    const source = new ByteView(operand, "invalid-formatting-data");
    const extended = opcode === 50709;
    const length = source.u8(0);
    requireDoc(length >= 2 && (extended && length === 255 || length + 1 === operand.length), "invalid-formatting-data", "Invalid tab operand length");
    const removed = source.u8(1);
    requireDoc(removed <= 64, "invalid-formatting-data", "Too many removed tab stops");
    const addOffset = 2 + removed * (extended ? 4 : 2);
    const added = source.u8(addOffset);
    requireDoc(added <= 64 && addOffset + 1 + added * 3 === operand.length, "invalid-formatting-data", "Tab counts disagree with the complete operand");
    const removals = [];
    let prior = -Infinity;
    for (let index = 0; index < removed; index++) {
      const position2 = signed$1(source, 2 + index * 2);
      requireDoc(position2 >= (extended ? -32768 : -31680) && position2 <= 31680 && position2 >= prior, "invalid-formatting-data", "Invalid or unordered tab deletion position");
      const distance = extended ? signed$1(source, 2 + removed * 2 + index * 2) : 25;
      requireDoc(distance >= -31680 && distance <= 31681, "invalid-formatting-data", "Invalid tab deletion radius");
      const radius = Math.max(25, distance);
      removals.push({
        position: position2,
        start: position2 - radius,
        end: position2 + radius
      });
      prior = position2;
    }
    const additions = [];
    prior = -Infinity;
    for (let index = 0; index < added; index++) {
      const position2 = signed$1(source, addOffset + 1 + index * 2);
      const descriptor = source.u8(addOffset + 1 + added * 2 + index);
      const alignment2 = descriptor & 7;
      const leader = alignment2 === 4 ? 0 : descriptor >>> 3 & 7;
      requireDoc(position2 >= -31680 && position2 <= 31680 && position2 >= prior, "invalid-formatting-data", "Invalid or unordered tab position");
      requireDoc([
        0,
        1,
        2,
        3,
        4,
        6
      ].includes(alignment2) && [
        0,
        1,
        2,
        3,
        4,
        5,
        7
      ].includes(leader), "invalid-formatting-data", "Invalid tab alignment or leader");
      additions.push({
        position: position2,
        alignment: alignment2,
        leader
      });
      prior = position2;
    }
    return {
      removals,
      additions
    };
  }
  function applyTabOperation(tabs, operation, reader) {
    reader.consume(operation.operand.length);
    const edits = readTabOperation(operation);
    reader.consume(tabs.stops.length + tabs.changes.length);
    const stops = new Map(tabs.stops.map((stop) => [stop.position, stop]));
    const changes = new Map(tabs.changes.map((change) => [change.position, change.value]));
    for (const removal of edits.removals) {
      reader.consume(stops.size + 1);
      changes.set(removal.position, null);
      for (const position2 of stops.keys()) if (position2 >= removal.start && position2 <= removal.end) {
        stops.delete(position2);
        changes.set(position2, null);
      }
    }
    reader.consume(edits.additions.length);
    for (const stop of edits.additions) {
      stops.set(stop.position, stop);
      changes.set(stop.position, stop);
    }
    requireDoc(stops.size <= 64, "invalid-formatting-data", "Effective custom tab count exceeds 64");
    return {
      stops: [...stops.values()].sort((left, right) => left.position - right.position),
      changes: [...changes].sort(([left], [right]) => left - right).map(([position2, value]) => ({
        position: position2,
        value
      })),
      rangeDeletion: tabs.rangeDeletion || edits.removals.length > 0
    };
  }
  function validateLegacyNumberingDescriptor(operand) {
    const value = new ByteView(operand, "invalid-formatting-data");
    requireDoc(operand.length === 85 && value.u8(0) === 84, "invalid-formatting-data", "Invalid legacy Word numbering descriptor length");
    requireDoc(value.u8(2) + value.u8(3) <= 32, "invalid-formatting-data", "Legacy numbering text exceeds its fixed storage");
  }
  function defaultParagraphFormat(styleIndex) {
    return {
      scope: "paragraph-base",
      styleIndex,
      outlineLevel: 9,
      alignment: {
        value: 0,
        logical: false
      },
      leftIndent: {
        twips: 0,
        logical: false
      },
      rightIndent: {
        twips: 0,
        logical: false
      },
      firstLineIndentTwips: 0,
      spacingBeforeTwips: 0,
      spacingAfterTwips: 0,
      lineSpacing: {
        value: 240,
        multiple: true
      },
      tabs: {
        stops: [],
        changes: [],
        rangeDeletion: false
      },
      shading: null,
      borders: {},
      keepLines: false,
      keepNext: false,
      pageBreakBefore: false,
      widowControl: true,
      bidi: false,
      autoSpaceLatin: true,
      autoSpaceNumber: true,
      unsupportedOpcodes: []
    };
  }
  function copyParagraphFormat(format) {
    return {
      ...format,
      alignment: { ...format.alignment },
      leftIndent: { ...format.leftIndent },
      rightIndent: { ...format.rightIndent },
      lineSpacing: { ...format.lineSpacing },
      shading: format.shading ? { ...format.shading } : null,
      borders: { ...format.borders },
      tabs: {
        stops: format.tabs.stops.map((stop) => ({ ...stop })),
        changes: [],
        rangeDeletion: false
      },
      unsupportedOpcodes: [...format.unsupportedOpcodes]
    };
  }
  function replaceParagraphStyle(format, index, styles, fields2, numbering) {
    const next = copyParagraphFormat(styles.resolve(index));
    fields2?.clear();
    if (index >= 1 && index <= 9) {
      next.outlineLevel = index - 1;
      fields2?.add("outlineLevel");
    }
    Object.assign(format, next);
    if (numbering) {
      const inherited = styles.resolveNumbering(index);
      numbering.rawIndex = inherited?.rawIndex ?? 0;
      numbering.rawLevel = inherited?.rawLevel ?? 0;
      delete numbering.referenceChanged;
      delete numbering.levelChanged;
    }
  }
  var lineStyles = /* @__PURE__ */ new Map([
    [0, "none"],
    [1, "single"],
    [3, "double"],
    [6, "dotted"],
    [7, "dashed"],
    [8, "dotDash"],
    [9, "dotDotDash"],
    [10, "triple"],
    [11, "thinThickSmallGap"],
    [12, "thickThinSmallGap"],
    [13, "thinThickThinSmallGap"],
    [14, "thinThickMediumGap"],
    [15, "thickThinMediumGap"],
    [16, "thinThickThinMediumGap"],
    [17, "thinThickLargeGap"],
    [18, "thickThinLargeGap"],
    [19, "thinThickThinLargeGap"],
    [20, "wave"],
    [21, "doubleWave"],
    [22, "dashSmallGap"],
    [23, "dashDotStroked"],
    [24, "threeDEmboss"],
    [25, "threeDEngrave"],
    [26, "outset"],
    [27, "inset"]
  ]);
  function readLineBorder(bytes, modern) {
    const view = new ByteView(bytes, "invalid-formatting-data");
    const offset = modern ? 4 : 0, width2 = view.u8(offset), style = view.u8(offset + 1);
    requireDoc(lineStyles.has(style), "unsupported-formatting", "Unsupported border style");
    requireDoc(modern || style <= 25, "invalid-formatting-data", "Invalid old border style");
    requireDoc(width2 <= 96, "unsupported-formatting", "Unsupported border width");
    const flags = view.u8(modern ? 6 : 3);
    let color;
    if (modern) {
      requireDoc(view.u8(3) === 0 || view.u8(3) === 255, "invalid-formatting-data", "Invalid border automatic color");
      color = colorRefValue(view.u32(0));
    } else {
      requireDoc(view.u8(2) <= 16, "invalid-formatting-data", "Invalid border palette color");
      color = palette[view.u8(2)];
    }
    return {
      val: lineStyles.get(style),
      sz: Math.max(2, width2),
      space: flags & 31,
      color,
      shadow: flags & 32 ? "1" : "0",
      frame: flags & 64 ? "1" : "0"
    };
  }
  var sides = /* @__PURE__ */ new Map([
    [25636, "top"],
    [25637, "left"],
    [25638, "bottom"],
    [25639, "right"],
    [25640, "between"],
    [26153, "bar"],
    [50766, "top"],
    [50767, "left"],
    [50768, "bottom"],
    [50769, "right"],
    [50770, "between"],
    [50771, "bar"]
  ]);
  function borderSide(opcode) {
    return sides.get(opcode);
  }
  function modernBorderSides(operations) {
    const result = /* @__PURE__ */ new Set();
    let segment = 0;
    for (const { opcode } of operations) {
      if (opcode === 17920) segment++;
      if (opcode >= 50766 && opcode <= 50771) result.add(`${segment}:${sides.get(opcode)}`);
    }
    return result;
  }
  function readParagraphBorder(operation) {
    const modern = operation.opcode >= 50766;
    const bytes = modern ? operation.operand.subarray(1) : operation.operand;
    if (bytes.length !== (modern ? 8 : 4) || modern && operation.operand[0] !== 8) return void 0;
    const view = new ByteView(bytes, "invalid-formatting-data");
    if (!modern && view.u32(0) === 4294967295) return null;
    try {
      const border = readLineBorder(bytes, modern);
      return border.val === "none" ? null : border;
    } catch (error) {
      if (error instanceof DocReadError) return void 0;
      throw error;
    }
  }
  var outsideScope$1 = /* @__PURE__ */ new Set([
    9738,
    17931,
    9228,
    50701,
    50709,
    9238,
    9239,
    33816,
    33817,
    33818,
    9755,
    9251,
    9258,
    17451,
    17452,
    33838,
    33839,
    9264,
    9267,
    9268,
    9269,
    9270,
    17465,
    17466,
    9283,
    50757,
    26182,
    9287,
    9288,
    26185,
    26186,
    9291,
    9292,
    26196,
    17493,
    17494,
    17495,
    17496,
    17497,
    9306,
    9307,
    9308,
    9314,
    9828,
    25701,
    50790,
    25703,
    50793,
    50796,
    9325,
    50799,
    9328,
    9329
  ]);
  var booleans = /* @__PURE__ */ new Map([
    [9221, "keepLines"],
    [9222, "keepNext"],
    [9223, "pageBreakBefore"],
    [9265, "widowControl"],
    [9281, "bidi"],
    [9271, "autoSpaceLatin"],
    [9272, "autoSpaceNumber"]
  ]);
  function applyParagraphProperties(format, operations, reader, fields2, numbering, styles) {
    reader.consume(operations.length);
    const unsupported = new Set(format.unsupportedOpcodes);
    const modernShading = modernShadingSegments(operations), modernBorders = modernBorderSides(operations);
    let segment = 0;
    for (const operation of operations) {
      const { opcode, operand } = operation;
      const value = new ByteView(operand, "invalid-formatting-data");
      if (numbering && opcode === 17931) {
        numbering.rawIndex = value.u16(0);
        numbering.referenceChanged = true;
      }
      if (numbering && opcode === 9738) {
        numbering.rawLevel = value.u8(0);
        numbering.levelChanged = true;
      }
      const boolean = booleans.get(opcode);
      if (opcode === 17920) {
        segment++;
        requireDoc(styles, "unsupported-formatting", "Paragraph style replacement requires a direct paragraph source");
        replaceParagraphStyle(format, value.u16(0), styles, fields2, numbering);
        for (const code of format.unsupportedOpcodes) unsupported.add(code);
      } else if (opcode === 50701 || opcode === 50709) {
        format.tabs = applyTabOperation(format.tabs, operation, reader);
        fields2?.add("tabs");
      } else if (opcode === 50750) {
        validateLegacyNumberingDescriptor(operand);
        unsupported.add(opcode);
      } else if (opcode === 17453 || opcode === 50765) {
        const shading = readDocShading(operation);
        if (opcode === 50765 || !modernShading.has(segment)) {
          format.shading = shading;
          fields2?.add("shading");
        }
      } else if (borderSide(opcode)) {
        const side = borderSide(opcode);
        if (opcode >= 50766 || !modernBorders.has(`${segment}:${side}`)) {
          const border = readParagraphBorder(operation);
          if (border === void 0) unsupported.add(opcode);
          else {
            format.borders = {
              ...format.borders,
              [side]: border
            };
            fields2?.add("borders");
          }
        }
      } else if (opcode === 9220) {
        requireDoc(value.u8(0) <= 1, "invalid-formatting-data", "Invalid legacy side-by-side paragraph flag");
        unsupported.add(opcode);
      } else if (boolean) {
        requireDoc(value.u8(0) <= 1, "invalid-formatting-data", "Invalid paragraph Boolean operand");
        format[boolean] = value.u8(0) === 1;
        fields2?.add(boolean);
      } else if (opcode === 9792) {
        requireDoc(value.u8(0) <= 9, "invalid-formatting-data", "Invalid paragraph outline level");
        format.outlineLevel = value.u8(0);
        fields2?.add("outlineLevel");
      } else if (opcode === 9219 || opcode === 9313) {
        requireDoc(value.u8(0) <= (opcode === 9219 ? 5 : 9), "invalid-formatting-data", "Invalid paragraph justification");
        format.alignment = {
          value: value.u8(0),
          logical: opcode === 9313
        };
        fields2?.add("alignment");
      } else if ([
        33806,
        33807,
        33809,
        33885,
        33886,
        33888
      ].includes(opcode)) {
        fields2?.add(opcode === 33809 || opcode === 33888 ? "firstLineIndentTwips" : opcode === 33806 || opcode === 33885 ? "rightIndent" : "leftIndent");
        const twips = signedDistance(value.u16(0));
        if (opcode === 33809 || opcode === 33888) format.firstLineIndentTwips = twips;
        else if (opcode === 33806 || opcode === 33885) format.rightIndent = {
          twips,
          logical: opcode === 33885
        };
        else format.leftIndent = {
          twips,
          logical: opcode === 33886
        };
      } else if (opcode === 42003 || opcode === 42004) {
        fields2?.add(opcode === 42003 ? "spacingBeforeTwips" : "spacingAfterTwips");
        const twips = value.u16(0);
        requireDoc(twips <= 31680, "invalid-formatting-data", "Paragraph spacing is outside its valid range");
        if (opcode === 42003) format.spacingBeforeTwips = twips;
        else format.spacingAfterTwips = twips;
      } else if (opcode === 25618) {
        requireDoc(value.u16(2) <= 1, "invalid-formatting-data", "Invalid line-spacing multiplier flag");
        format.lineSpacing = {
          value: signedDistance(value.u16(0)),
          multiple: value.u16(2) === 1
        };
        fields2?.add("lineSpacing");
      } else {
        const group = opcode >>> 10 & 7;
        const boundedZeroFlag = reader.recoverProperties && opcode === 9344 && value.u8(0) === 0;
        requireDoc(group >= 1 && group <= 5 && (group !== 1 || outsideScope$1.has(opcode) || boundedZeroFlag), "unsupported-formatting", `Unsupported paragraph formatting operation 0x${opcode.toString(16)}`);
        unsupported.add(opcode);
      }
    }
    format.unsupportedOpcodes = [...unsupported].sort((a, b) => a - b);
  }
  function signedDistance(value) {
    const signed2 = value >= 32768 ? value - 65536 : value;
    requireDoc(Math.abs(signed2) <= 31680, "invalid-formatting-data", "Paragraph distance is outside its valid range");
    return signed2;
  }
  function createParagraphStyles(context, limits, includeNumbering = false) {
    const { styles, reader } = context;
    const cache = /* @__PURE__ */ new Map();
    function resolve(index, active) {
      requireDoc(!active.has(index), "invalid-formatting-data", "Cyclic paragraph style inheritance");
      requireDoc(active.size < limits.maxFormattingDepth, "limit-exceeded", "Paragraph style depth exceeded");
      const cached = cache.get(index);
      if (cached) return cached;
      const style = styles[index];
      requireDoc(style?.kind === 1, "invalid-formatting-data", "Paragraph style refers to an empty, missing or wrong-type definition");
      const path = new Set(active);
      path.add(index);
      const parent = style.parent === 4095 ? void 0 : resolve(style.parent, path);
      const depth = (parent?.depth ?? 0) + 1;
      requireDoc(depth <= limits.maxFormattingDepth, "limit-exceeded", "Paragraph style depth exceeded");
      const format = parent ? copyParagraphFormat(parent.format) : defaultParagraphFormat(index);
      format.styleIndex = index;
      const numbering = includeNumbering ? {
        rawIndex: parent?.numbering?.rawIndex ?? 0,
        rawLevel: parent?.numbering?.rawLevel ?? 0
      } : void 0;
      applyParagraphProperties(format, reader.read(style.paragraph, "paragraph"), reader, void 0, numbering);
      const result = {
        format,
        depth,
        ...numbering ? { numbering } : {}
      };
      cache.set(index, result);
      return result;
    }
    return {
      resolve: (index) => resolve(index, /* @__PURE__ */ new Set()).format,
      resolveNumbering: (index) => resolve(index, /* @__PURE__ */ new Set()).numbering
    };
  }
  function readParagraphFormats(storage, paragraphs, context, limits, traces, numberingStates, resolvedStyles) {
    const { reader } = context;
    const styles = resolvedStyles ?? createParagraphStyles(context, limits, numberingStates !== void 0);
    return paragraphs.map((paragraph, index) => {
      const bytes = paragraph.formatting.properties;
      if (bytes[0] === 70 && bytes[1] === 102) {
        const canonical = paragraph.formatting.styleIndex === 0 && bytes.length === 6;
        requireDoc(context.recoverProperties || canonical, "invalid-formatting-data", "Indirect PAPX must be the sole direct operation with style zero");
        if (!canonical && !context.diagnostics.some((item) => item.code === "indirect-property-compatibility")) context.diagnostics.push({
          code: "indirect-property-compatibility",
          message: "A noncanonical indirect PAPX retains its actual source style index and bounded local property bytes."
        });
      }
      const format = copyParagraphFormat(styles.resolve(paragraph.formatting.styleIndex));
      const inherited = numberingStates ? styles.resolveNumbering(paragraph.formatting.styleIndex) : void 0;
      const numbering = inherited ? {
        rawIndex: inherited.rawIndex,
        rawLevel: inherited.rawLevel
      } : void 0;
      applyParagraphProperties(format, reader.read(bytes), reader, traces?.[index], numbering, styles);
      applyParagraphProperties(format, readPieceParagraphProperties(paragraph.propertyModifier, storage, reader), reader, traces?.[index], numbering, styles);
      if (numbering) numberingStates.push(numbering);
      return format;
    });
  }
  function resolveDefaultCharacterParent(styles, reader, diagnostics) {
    const parent = styles[10];
    if (parent?.kind !== 2 || parent.builtinId !== 65 || parent.parent !== 4095 || parent.character.length) return styles;
    let count = 0;
    const resolved = styles.map((style) => {
      if (style?.kind !== 2 || style.parent !== 10) return style;
      const bytes = style.character;
      if (bytes[0] !== 48 || bytes[1] !== 74 || bytes[2] !== 10 || bytes[3] !== 0) return style;
      reader.consume(1);
      count++;
      return {
        ...style,
        character: bytes.subarray(4)
      };
    });
    if (count) diagnostics.push({
      code: "redundant-default-character-parent",
      message: `${count} character style(s) repeat their empty built-in parent before their own overrides; the original inheritance and subsequent formatting are retained.`
    });
    return resolved;
  }
  function readUtf16Units(source, offset, count) {
    source.check(offset, count * 2);
    const chunks = [];
    for (let start = 0; start < count; start += 4096) {
      const units = Array.from({ length: Math.min(4096, count - start) }, (_, i2) => source.u16(offset + (start + i2) * 2));
      chunks.push(String.fromCharCode(...units));
    }
    return chunks.join("");
  }
  var charsets = /* @__PURE__ */ new Set([
    0,
    1,
    2,
    77,
    128,
    129,
    130,
    134,
    136,
    161,
    162,
    163,
    177,
    178,
    186,
    204,
    222,
    238,
    255
  ]);
  function readFontRecords(bytes) {
    const source = new ByteView(bytes, "invalid-formatting-data");
    const count = source.u16(0);
    requireDoc(count <= 32752 && source.u16(2) === 0, "invalid-formatting-data", "Invalid source font-table header");
    const result = [];
    let position2 = 4;
    for (let i2 = 0; i2 < count; i2++) {
      const size = source.u8(position2++);
      const record = source.slice(position2, size);
      result.push(readFont(record));
      position2 += size;
    }
    requireDoc(position2 === bytes.length, "invalid-formatting-data", "Font table contains unexplained trailing data");
    return result;
  }
  function readFont(bytes) {
    requireDoc(bytes.length >= 41 && (bytes.length - 39) % 2 === 0, "invalid-formatting-data", "Font record has an invalid descriptor/name envelope");
    const source = new ByteView(bytes, "invalid-formatting-data");
    const flags = source.u8(0);
    const pitch = flags & 3;
    const family = flags >>> 4 & 7;
    const weight = source.u16(1);
    const charset = source.u8(3);
    requireDoc(pitch <= 2 && family <= 5 && weight <= 1e3 && charsets.has(charset), "invalid-formatting-data", "Invalid source font substitution descriptor");
    const length = (bytes.length - 39) / 2;
    const firstEnd = nameEnd(source, 0, length);
    const alternate = source.u8(4);
    const name = readUtf16Units(source, 39, firstEnd);
    let alternateName;
    let finalEnd = firstEnd;
    if (alternate) {
      requireDoc(alternate === firstEnd + 1, "invalid-formatting-data", "Font alias does not follow its primary name");
      const end = nameEnd(source, alternate, length);
      alternateName = readUtf16Units(source, 39 + alternate * 2, end - alternate);
      finalEnd = end;
    }
    for (let cursor = finalEnd + 1; cursor < length; cursor++) requireDoc(source.u16(39 + cursor * 2) === 0, "invalid-formatting-data", "Font name padding contains nonzero data");
    const namePadding = length - finalEnd - 1;
    return {
      name,
      ...alternateName === void 0 ? {} : { alternateName },
      ...namePadding ? { namePadding } : {},
      pitch,
      family,
      trueType: (flags & 4) !== 0,
      weight,
      charset,
      panose: Array.from(source.slice(5, 10)),
      signature: Array.from({ length: 6 }, (_, i2) => source.u32(15 + i2 * 4))
    };
  }
  function nameEnd(source, start, length) {
    let cursor = start;
    while (cursor < length && source.u16(39 + cursor * 2) !== 0) cursor++;
    requireDoc(cursor > start && cursor < length, "invalid-formatting-data", "Font name is empty or unterminated");
    return cursor;
  }
  function createFormattingContext(table, data, header, limits, characters, recover = false) {
    let fonts2;
    if (characters) {
      const indexes = [header.records[12], header.records[13]];
      requireDoc(indexes.every((range2) => range2.length >= 12 && (range2.length - 4) % 8 === 0), "invalid-formatting-data", "Missing or invalid character/paragraph formatting index");
      requireDoc(indexes.reduce((sum, range2) => sum + (range2.length - 4) / 8, 0) <= limits.maxFormattingPages, "limit-exceeded", "Combined formatting page limit exceeded");
      const range = header.records[1];
      const view = new ByteView(new ByteView(table, "invalid-formatting-data").slice(range.offset, range.length), "invalid-formatting-data");
      fonts2 = {
        ascii: view.u16(14),
        eastAsia: view.u16(16),
        other: view.u16(18),
        complex: view.u16(0) >= 20 ? view.u16(20) : null
      };
      requireDoc(Object.values(fonts2).every((value) => value === null || value <= 32767), "invalid-formatting-data", "Negative default font index");
    }
    const source = readWordStyles(table, header);
    const diagnostics = [...source.diagnostics];
    const reader = createPropertyReader(data, limits, diagnostics, recover);
    const styles = recover ? resolveDefaultCharacterParent(source.styles, reader, diagnostics) : source.styles;
    let names;
    function fontName(index) {
      if (!names) {
        const range = header.records[15];
        names = readFontRecords(new ByteView(table, "invalid-formatting-data").slice(range.offset, range.length));
      }
      requireDoc(names[index], "invalid-formatting-data", "Character font slot points outside the source font table");
      return names[index].name;
    }
    return {
      recoverProperties: recover,
      styles,
      diagnostics,
      fonts: fonts2,
      reader,
      fontName
    };
  }
  function defaultCharacterFormat(paragraphStyleIndex, fonts2) {
    return {
      scope: "character-base",
      paragraphStyleIndex,
      characterStyleIndex: 10,
      bold: false,
      italic: false,
      strike: false,
      doubleStrike: false,
      outline: false,
      shadow: false,
      smallCaps: false,
      caps: false,
      hidden: false,
      emboss: false,
      imprint: false,
      boldComplex: false,
      italicComplex: false,
      noProof: false,
      rightToLeft: null,
      complexScript: null,
      special: false,
      inserted: false,
      deleted: false,
      fieldHidden: false,
      webHidden: false,
      fontIndexes: { ...fonts2 },
      fontSizeHalfPoints: 20,
      fontSizeComplexHalfPoints: null,
      underline: 0,
      color: {
        encoding: "colorref",
        value: 4278190080
      },
      colorComplex: null,
      underlineColorRef: 4278190080,
      highlight: 0,
      shading: null,
      verticalAlign: 0,
      spacingTwips: 0,
      positionHalfPoints: 0,
      scalePercent: 100,
      kerningHalfPoints: 0,
      emphasis: 0,
      language: 0,
      languageEastAsia: 0,
      languageComplex: 0,
      scriptHint: 0,
      unsupportedOpcodes: []
    };
  }
  function copyCharacterFormat(format) {
    return {
      ...format,
      fontIndexes: { ...format.fontIndexes },
      color: { ...format.color },
      shading: format.shading ? { ...format.shading } : null,
      unsupportedOpcodes: [...format.unsupportedOpcodes]
    };
  }
  var underlines = /* @__PURE__ */ new Set([
    0,
    1,
    2,
    3,
    4,
    6,
    7,
    9,
    10,
    11,
    20,
    23,
    25,
    26,
    27,
    39,
    43,
    55
  ]);
  var fonts = /* @__PURE__ */ new Map([
    [19023, "ascii"],
    [19024, "eastAsia"],
    [19025, "other"],
    [19038, "complex"]
  ]);
  var languages = /* @__PURE__ */ new Map([
    [18541, "language"],
    [18547, "language"],
    [18542, "languageEastAsia"],
    [18548, "languageEastAsia"],
    [18527, "languageComplex"]
  ]);
  var notedZeroSize = /* @__PURE__ */ new WeakSet();
  function applyCharacterScalar(target, operation, diagnostics) {
    const { opcode, operand } = operation;
    const source = new ByteView(operand, "invalid-formatting-data");
    const font = fonts.get(opcode);
    const language = languages.get(opcode);
    if (font) {
      target.fontIndexes[font] = integer(source.u16(0), 0, 32767);
      return `font:${font}`;
    }
    if (language) {
      target[language] = source.u16(0);
      return language;
    }
    if (opcode === 19011) {
      const value = source.u16(0);
      target.fontSizeHalfPoints = value === 0 ? 0 : integer(value, 2, 3276);
      if (value === 0 && diagnostics && !notedZeroSize.has(diagnostics)) {
        notedZeroSize.add(diagnostics);
        diagnostics.push({
          code: "legacy-zero-font-size",
          message: "An explicit legacy ordinary font size of zero is retained as stored; portable Word-compatible rendering remains unsupported."
        });
      }
      return "fontSizeHalfPoints";
    }
    if (opcode === 19041) {
      target.fontSizeComplexHalfPoints = integer(source.u16(0), 0, 3276);
      return "fontSizeComplexHalfPoints";
    }
    if (opcode === 10814) {
      requireDoc(underlines.has(source.u8(0)), "invalid-formatting-data", "Invalid underline kind");
      target.underline = source.u8(0);
      return "underline";
    }
    if (opcode === 10824) {
      target.verticalAlign = integer(source.u8(0), 0, 2);
      return "verticalAlign";
    }
    if (opcode === 10804) {
      target.emphasis = integer(source.u8(0), 0, 4);
      return "emphasis";
    }
    if (opcode === 34880) {
      target.spacingTwips = integer(signed(source.u16(0)), -31680, 31680);
      return "spacingTwips";
    }
    if (opcode === 18501) {
      target.positionHalfPoints = integer(signed(source.u16(0)), -3168, 3168);
      return "positionHalfPoints";
    }
    if (opcode === 18514) {
      target.scalePercent = integer(source.u16(0), 1, 600);
      return "scalePercent";
    }
    if (opcode === 18507) {
      target.kerningHalfPoints = integer(source.u16(0), 0, 3276);
      return "kerningHalfPoints";
    }
    if (opcode === 10351) {
      requireDoc([
        0,
        1,
        2,
        255
      ].includes(source.u8(0)), "invalid-formatting-data", "Invalid character script hint");
      target.scriptHint = source.u8(0);
      return "scriptHint";
    }
    if (opcode === 10764) {
      target.highlight = integer(source.u8(0), 0, 16);
      return "highlight";
    }
    if (opcode === 18534 || opcode === 51825) {
      target.shading = readDocShading({
        ...operation,
        opcode: opcode === 18534 ? 17453 : 50765
      });
      return "shading";
    }
    if (opcode === 10818) {
      target.color = {
        encoding: "palette",
        value: integer(source.u8(0), 0, 16)
      };
      return "color";
    }
    if (opcode === 19040) {
      target.colorComplex = integer(source.u16(0), 0, 16);
      return "colorComplex";
    }
    if (opcode === 26736) {
      target.color = {
        encoding: "colorref",
        value: colorRef(source.u32(0))
      };
      return "color";
    }
    if (opcode === 26743) {
      target.underlineColorRef = colorRef(source.u32(0));
      return "underlineColorRef";
    }
  }
  function integer(value, minimum, maximum) {
    requireDoc(value >= minimum && value <= maximum, "invalid-formatting-data", "Character property is outside its valid range");
    return value;
  }
  function signed(value) {
    return value >= 32768 ? value - 65536 : value;
  }
  function colorRef(value) {
    requireDoc(value >>> 24 === 0 || value >>> 24 === 255, "invalid-formatting-data", "Invalid automatic color flag");
    return value;
  }
  var fields$1 = /* @__PURE__ */ new Map([
    [2101, "bold"],
    [2102, "italic"],
    [2103, "strike"],
    [10835, "doubleStrike"],
    [2104, "outline"],
    [2105, "shadow"],
    [2106, "smallCaps"],
    [2107, "caps"],
    [2108, "hidden"],
    [2136, "emboss"],
    [2132, "imprint"],
    [2140, "boldComplex"],
    [2141, "italicComplex"],
    [2165, "noProof"],
    [2138, "rightToLeft"],
    [2178, "complexScript"],
    [2133, "special"],
    [2049, "inserted"],
    [2048, "deleted"],
    [2050, "fieldHidden"],
    [2065, "webHidden"]
  ]);
  var notedImplicitRtl = /* @__PURE__ */ new WeakSet();
  function characterToggleField(opcode) {
    return fields$1.get(opcode);
  }
  function applyCharacterToggle(target, style, operation, diagnostics) {
    const field = fields$1.get(operation.opcode);
    if (!field) return void 0;
    const value = operation.operand[0];
    requireDoc([
      0,
      1,
      128,
      129
    ].includes(value), "invalid-formatting-data", "Invalid character toggle operand");
    const inherited = style[field];
    const implicitRtl = field === "rightToLeft" && value === 129 && inherited === null;
    requireDoc(value !== 129 || inherited !== null || implicitRtl, "unsupported-formatting", "Cannot invert an unresolved automatic character property");
    if (implicitRtl && diagnostics && !notedImplicitRtl.has(diagnostics)) {
      notedImplicitRtl.add(diagnostics);
      diagnostics.push({
        code: "implicit-rtl-style-inversion",
        message: "An inverse RTL operation uses the unset stored style flag as false; ordinary automatic direction remains unresolved."
      });
    }
    const result = value === 0 ? false : value === 1 ? true : value === 128 ? inherited : !inherited;
    if (field === "rightToLeft" || field === "complexScript") target[field] = result;
    else {
      requireDoc(result !== null, "invalid-formatting-data", "Unexpected automatic Boolean character property");
      target[field] = result;
    }
    return field;
  }
  var outsideScope = /* @__PURE__ */ new Set([
    27139,
    18436,
    26629,
    2054,
    18439,
    27145,
    2058,
    26645,
    26646,
    26647,
    2072,
    51226,
    18510,
    2134,
    51799,
    10329,
    51810,
    18531,
    26724,
    26725,
    18535,
    2152,
    18539,
    51826,
    51830,
    51832,
    10361,
    10883,
    51845,
    10886,
    26759,
    18568,
    51849,
    10896
  ]);
  function applyCharacterValue(target, style, operation, diagnostics) {
    const field = applyCharacterToggle(target, style, operation, diagnostics) ?? applyCharacterScalar(target, operation, diagnostics);
    if (field) return field;
    const group = operation.opcode >>> 10 & 7;
    requireDoc(group >= 1 && group <= 5 && (group !== 2 || outsideScope.has(operation.opcode)), "unsupported-formatting", `Unsupported character formatting operation 0x${operation.opcode.toString(16)}`);
    target.unsupportedOpcodes = [.../* @__PURE__ */ new Set([...target.unsupportedOpcodes, operation.opcode])].sort((a, b) => a - b);
  }
  function validateCharacterFormat(format) {
    requireDoc(!(format.emboss && (format.imprint || format.outline || format.shadow)) && !(format.imprint && (format.outline || format.shadow)), "invalid-formatting-data", "Incompatible character effects");
  }
  function colorValue(color) {
    return color.encoding === "palette" ? palette[color.value] : colorRefValue(color.value);
  }
  function readMajoritySelection(operand, defaults3, reader) {
    requireDoc(operand.length > 0 && operand[0] === operand.length - 1, "invalid-formatting-data", "Invalid character majority comparison envelope");
    const operations = reader.read(operand.subarray(1)), result = copyCharacterFormat(defaults3);
    reader.consume(operations.length);
    for (const operation of operations) {
      requireDoc((operation.opcode >>> 10 & 7) === 2, "unsupported-formatting", "Majority comparisons require ordinary character properties");
      applyCharacterValue(result, defaults3, operation);
    }
    requireDoc(result.unsupportedOpcodes.length === 0, "unsupported-formatting", "Majority comparison contains an unimplemented character property");
    requireDoc(result.fontSizeHalfPoints !== 0, "unsupported-formatting", "Majority cannot compare a nonportable zero font size");
    validateCharacterFormat(result);
    return result;
  }
  var properties = [
    "bold",
    "italic",
    "smallCaps",
    "hidden",
    "boldComplex",
    "italicComplex",
    "strike",
    "caps",
    "shadow",
    "outline",
    "doubleStrike",
    "emboss",
    "imprint",
    "noProof",
    "fontSizeHalfPoints",
    "fontSizeComplexHalfPoints",
    "positionHalfPoints",
    "verticalAlign",
    "emphasis",
    "underline",
    "spacingTwips",
    "language",
    "languageEastAsia",
    "languageComplex"
  ];
  function restore(target, paragraph, field) {
    target[field] = paragraph[field];
  }
  function restoreFont(target, paragraph, slot) {
    target.fontIndexes[slot] = paragraph.fontIndexes[slot];
  }
  function applyCharacterMajority(target, paragraph, operand, reader, context, fields2, modes) {
    const selection = readMajoritySelection(operand, context.defaults, reader);
    if (target.characterStyleIndex !== 10) return;
    requireDoc(!target.unsupportedOpcodes.includes(10329) && !paragraph.unsupportedOpcodes.includes(10329), "unsupported-formatting", "Majority cannot reset an unresolved text animation");
    const selected = [];
    for (const field of properties) {
      if (target[field] !== selection[field]) {
        requireDoc(target[field] !== null && selection[field] !== null, "unsupported-formatting", "Majority cannot compare unresolved automatic character properties");
        continue;
      }
      if (field !== "noProof" || target.noProof !== true) selected.push(field);
    }
    const fonts2 = [];
    for (const slot of [
      "ascii",
      "eastAsia",
      "other",
      "complex"
    ]) {
      const current = target.fontIndexes[slot], wanted = selection.fontIndexes[slot];
      if (current !== wanted) {
        requireDoc(current !== null && wanted !== null, "unsupported-formatting", "Majority cannot compare an unresolved automatic font");
        continue;
      }
      if (slot === "eastAsia" && current !== paragraph.fontIndexes.eastAsia) {
        requireDoc(context.fontName, "unsupported-formatting", "Majority East Asian font reset requires source font names");
        const name = context.fontName(paragraph.fontIndexes.eastAsia);
        requireDoc(typeof name === "string" && name.length > 0, "unsupported-formatting", "Majority target font name is unavailable");
        if (name.toLowerCase() === "times new roman") continue;
      }
      fonts2.push(slot);
    }
    const color = colorValue(target.color) === colorValue(selection.color);
    for (const field of selected) {
      restore(target, paragraph, field);
      fields2?.delete(field);
      modes?.delete(field);
    }
    for (const slot of fonts2) {
      restoreFont(target, paragraph, slot);
      fields2?.delete(`font:${slot}`);
    }
    if (color) {
      target.color = { ...paragraph.color };
      fields2?.delete("color");
    }
  }
  var preserved = /* @__PURE__ */ new Set([
    "highlight",
    "rightToLeft",
    "complexScript",
    "special",
    "inserted",
    "deleted",
    "fieldHidden",
    "webHidden",
    "scriptHint"
  ]);
  function applyCharacterLayers(paragraph, layers, styles, reader, fields2, toggleModes, diagnostics, majority) {
    let style = paragraph;
    let result = copyCharacterFormat(paragraph);
    for (const operations of layers) {
      reader.consume(operations.length);
      for (const operation of operations) if (operation.opcode === 51783) {
        requireDoc(majority, "unsupported-formatting", "Character majority requires source document defaults");
        applyCharacterMajority(result, paragraph, operation.operand, reader, majority, fields2, toggleModes);
      } else if (operation.opcode === 18992 || operation.opcode === 10803) {
        const source = new ByteView(operation.operand, "invalid-formatting-data");
        if (operation.opcode === 10803) requireDoc(source.u8(0) === 0, "invalid-formatting-data", "Invalid clear-character-format operand");
        const next = operation.opcode === 10803 ? paragraph : styles.character(paragraph, source.u16(0));
        const previous = result;
        result = copyCharacterFormat(next);
        result.highlight = previous.highlight;
        result.scriptHint = previous.scriptHint;
        result.rightToLeft = previous.rightToLeft;
        result.complexScript = previous.complexScript;
        result.special = previous.special;
        result.inserted = previous.inserted;
        result.deleted = previous.deleted;
        result.fieldHidden = previous.fieldHidden;
        result.webHidden = previous.webHidden;
        result.unsupportedOpcodes = [.../* @__PURE__ */ new Set([...previous.unsupportedOpcodes, ...result.unsupportedOpcodes])].sort((a, b) => a - b);
        if (fields2) {
          for (const field of fields2) if (!preserved.has(field)) fields2.delete(field);
        }
        if (toggleModes) {
          for (const field of toggleModes.keys()) if (!preserved.has(field)) toggleModes.delete(field);
        }
        style = next;
      } else {
        const field = applyCharacterValue(result, style, operation, diagnostics);
        if (field) fields2?.add(field);
        const toggle = toggleModes && characterToggleField(operation.opcode);
        if (toggle) toggleModes.set(toggle, operation.operand[0]);
      }
    }
    return result;
  }
  function createCharacterStyles(context, limits) {
    const { styles, reader, fonts: fonts2 } = context;
    requireDoc(fonts2, "invalid-formatting-data", "Character inspection requires font defaults");
    const chains = /* @__PURE__ */ new Map();
    const paragraphs = /* @__PURE__ */ new Map();
    const characters = /* @__PURE__ */ new Map();
    function ancestry(index, kind) {
      const key = `${kind}:${index}`;
      const cached = chains.get(key);
      if (cached) return cached;
      const result = [];
      const seen = /* @__PURE__ */ new Set();
      let current = index;
      while (current !== 4095) {
        requireDoc(!seen.has(current), "invalid-formatting-data", "Cyclic character-property style inheritance");
        requireDoc(result.length < limits.maxFormattingDepth, "limit-exceeded", "Character-property style depth exceeded");
        const style = styles[current];
        if (kind === 2 && current === 10 && !style) break;
        requireDoc(style?.kind === kind, "invalid-formatting-data", "Character properties reference an invalid style kind or slot");
        seen.add(current);
        result.unshift(current);
        current = style.parent;
      }
      chains.set(key, result);
      return result;
    }
    function compile(baseline, indexes) {
      let result = copyCharacterFormat(baseline);
      for (const index of indexes) {
        const parent = result;
        result = copyCharacterFormat(parent);
        const source = styles[index];
        const operations = reader.read(source.character, source.kind === 1 ? "paragraph-character" : "character");
        reader.consume(operations.length);
        for (const operation of operations) applyCharacterValue(result, parent, operation, context.diagnostics);
      }
      return result;
    }
    function paragraph(index) {
      let result = paragraphs.get(index);
      if (!result) {
        result = compile(defaultCharacterFormat(index, fonts2), ancestry(index, 1));
        paragraphs.set(index, result);
      }
      return result;
    }
    function character(baseline, index) {
      const key = `${baseline.paragraphStyleIndex}:${index}`;
      let result = characters.get(key);
      if (!result) {
        result = compile(baseline, ancestry(index, 2));
        result.characterStyleIndex = index;
        if (characters.size < 4096) characters.set(key, result);
      }
      return result;
    }
    return {
      paragraph,
      character
    };
  }
  function readCharacterPage(bytes) {
    const source = new ByteView(bytes, "invalid-formatting-data");
    requireDoc(bytes.length === 512, "invalid-formatting-data", "Character formatting page must contain 512 bytes");
    const count = source.u8(511);
    requireDoc(count >= 1 && count <= 101, "invalid-formatting-data", "Invalid character formatting page count");
    const metadataEnd = (count + 1) * 4 + count;
    const records = [];
    for (let i2 = 0; i2 < count; i2++) {
      const byteStart = source.u32(i2 * 4);
      const byteEnd = source.u32((i2 + 1) * 4);
      requireDoc(byteStart < byteEnd, "invalid-formatting-data", "Character FC boundaries must strictly increase");
      const offset = source.u8((count + 1) * 4 + i2) * 2;
      let properties2 = /* @__PURE__ */ new Uint8Array(0);
      if (offset) {
        requireDoc(offset >= metadataEnd && offset < 511, "invalid-formatting-data", "Character properties overlap page metadata");
        const length = source.u8(offset);
        requireDoc(offset + 1 + length <= 511, "invalid-formatting-data", "Character properties exceed page data");
        properties2 = source.slice(offset + 1, length);
      }
      records.push({
        byteStart,
        byteEnd,
        properties: properties2
      });
    }
    return records;
  }
  function readCharacterSources(word, table, header, storage, paragraphs, limits, budget = { remaining: limits.maxCharacterRuns }, diagnostics) {
    const index = readFormattingIndex(word, table, header, limits, {
      field: 12,
      label: "Character",
      code: "invalid-formatting-data",
      readPage: readCharacterPage
    });
    requireDoc(paragraphs.length > 0, "invalid-paragraph-data", "Character inspection requires source paragraphs");
    const storyStart = paragraphs[0].start;
    const storyEnd = paragraphs[paragraphs.length - 1].end;
    const main = header.stories[0];
    const result = [];
    let paragraphIndex = 0;
    for (let pieceIndex = 0; pieceIndex < storage.pieces.length; pieceIndex++) {
      const piece = storage.pieces[pieceIndex];
      if (piece.start >= storyEnd) break;
      if (piece.end <= storyStart) continue;
      const width2 = piece.unicode ? 2 : 1;
      const pieceEnd = Math.min(piece.end, storyEnd);
      for (let cp = Math.max(piece.start, storyStart); cp < pieceEnd; ) {
        while (cp >= paragraphs[paragraphIndex].end) paragraphIndex++;
        const paragraph = paragraphs[paragraphIndex];
        const fc = piece.byteOffset + (cp - piece.start) * width2;
        const absentTerminal = storyStart === main.start && storyEnd === main.end && main.kind === "main" && cp === main.end - 1 && cp > piece.start && !piece.propertyModifier && storage.text.charCodeAt(cp) === 13 && index.endsAt(fc);
        const { record, rangeEnd } = absentTerminal ? {
          record: {
            byteStart: fc,
            byteEnd: fc + width2,
            properties: /* @__PURE__ */ new Uint8Array(0)
          },
          rangeEnd: fc + width2
        } : index.locate(fc, width2);
        const bytes = Math.min(record.byteEnd - fc, rangeEnd - fc, (pieceEnd - cp) * width2, (paragraph.end - cp) * width2);
        requireDoc(bytes >= width2 && bytes % width2 === 0, "invalid-formatting-data", "Character range splits a UTF-16 code unit");
        requireDoc(result.length < limits.maxCharacterRuns && budget.remaining > 0, "limit-exceeded", "Character run count limit exceeded");
        budget.remaining--;
        const end = cp + bytes / width2;
        result.push({
          start: cp,
          end,
          paragraphIndex,
          pieceIndex,
          formatting: record,
          propertyModifier: piece.propertyModifier
        });
        if (absentTerminal) diagnostics?.push({
          code: "terminal-character-format-absent",
          message: "The final main-story paragraph mark has no direct CHPX: its complete BTE and final FKP end exactly before it, so the original paragraph style remains authoritative."
        });
        cp = end;
      }
    }
    return result;
  }
  function readCharacterFormats(word, table, header, storage, paragraphs, context, limits, operationLayers, paragraphFormats) {
    return resolveCharacterFormats(readCharacterSources(word, table, header, storage, paragraphs, limits, void 0, context.diagnostics), storage, paragraphs, context, limits, void 0, void 0, operationLayers, paragraphFormats);
  }
  function resolveCharacterFormats(sources, storage, paragraphs, context, limits, traces, toggleModes, operationLayers, paragraphFormats) {
    requireDoc(!paragraphFormats || paragraphFormats.length === paragraphs.length, "invalid-formatting-data", "Final paragraph formats must cover every source paragraph");
    const styles = createCharacterStyles(context, limits);
    const majority = {
      defaults: defaultCharacterFormat(0, context.fonts),
      fontName: context.fontName
    };
    return sources.map((run, index) => {
      const paragraph = paragraphs[run.paragraphIndex];
      const baseline = styles.paragraph(paragraphFormats?.[run.paragraphIndex]?.styleIndex ?? paragraph.formatting.styleIndex);
      const layers = [context.reader.read(run.formatting.properties), readPieceCharacterProperties(run.propertyModifier, storage, context.reader)];
      operationLayers?.push(layers.flat());
      const baseFormat = applyCharacterLayers(baseline, layers, styles, context.reader, traces?.[index], toggleModes?.[index], context.diagnostics, majority);
      validateCharacterFormat(baseFormat);
      return {
        start: run.start,
        end: run.end,
        baseFormat
      };
    });
  }
  function createNumberingBudget(limits) {
    let levels = 0;
    let units = 0;
    return {
      /** Consumes one source level before allocation. */
      consumeLevel() {
        requireDoc(++levels <= limits.maxNumberingLevels, "limit-exceeded", "Numbering level limit exceeded");
      },
      /**
      * Reserves template units before decoding.
      * @param count - UTF-16 units declared by the source Xst.
      */
      consumeText(count) {
        requireDoc(count <= limits.maxNumberingTextCodeUnits - units, "limit-exceeded", "Numbering template limit exceeded");
        units += count;
      }
    };
  }
  function readNumberingLevel(bytes, at, index, hybrid, budget) {
    budget.consumeLevel();
    const view = new ByteView(bytes, "invalid-numbering-data");
    view.check(at, 28);
    const rawStartAt = view.u32(at) | 0;
    const numberFormat = view.u8(at + 4);
    const flags = view.u8(at + 5);
    const sequence = numberFormat !== 23 && numberFormat !== 255;
    requireDoc(![
      8,
      9,
      15,
      19
    ].includes(numberFormat), "invalid-numbering-data", "Reserved numbering format");
    requireDoc(!sequence || rawStartAt >= 0 && rawStartAt <= 32767, "invalid-numbering-data", "Invalid numbering start");
    requireDoc((flags & 3) <= 2, "invalid-numbering-data", "Invalid numbering alignment");
    const suffix = view.u8(at + 15);
    requireDoc(suffix <= 2, "invalid-numbering-data", "Invalid numbering suffix");
    const savedIndentTwips = flags & 16 ? view.u32(at + 16) | 0 : null;
    requireDoc(savedIndentTwips === null || Math.abs(savedIndentTwips) <= 31680, "invalid-numbering-data", "Invalid saved numbering indentation");
    const restartLimit = sequence && flags & 8 ? view.u8(at + 26) : null;
    requireDoc(restartLimit === null || restartLimit <= index, "invalid-numbering-data", "Invalid numbering restart level");
    const paragraphLength = view.u8(at + 25);
    const characterLength = view.u8(at + 24);
    const textAt = at + 28 + paragraphLength + characterLength;
    const count = view.u16(textAt);
    view.check(textAt + 2, count * 2);
    budget.consumeText(count);
    const template = readUtf16Units(view, textAt + 2, count);
    const placeholderOffsets = [];
    for (let item = 0; item < 9; item++) {
      const position2 = view.u8(at + 6 + item);
      if (!position2) break;
      requireDoc(position2 > (placeholderOffsets.at(-1) ?? 0) && position2 <= count && template.charCodeAt(position2 - 1) <= index, "invalid-numbering-data", "Invalid numbering placeholder");
      placeholderOffsets.push(position2);
    }
    requireDoc(placeholderOffsets.length <= index + 1 && (numberFormat !== 23 || count === 1 && !placeholderOffsets.length), "invalid-numbering-data", "Invalid bullet or level placeholder count");
    return {
      end: textAt + 2 + count * 2,
      level: {
        index,
        rawStartAt,
        startAt: sequence ? rawStartAt : null,
        numberFormat,
        alignment: flags & 3,
        legal: !!(flags & 4),
        restartLimit,
        savedIndentTwips,
        converted: !!(flags & 32),
        tentative: hybrid ? !!(flags & 128) : null,
        suffix,
        htmlFlags: view.u8(at + 27),
        template,
        placeholderOffsets,
        paragraphProperties: view.slice(at + 28, paragraphLength).slice(),
        characterProperties: view.slice(at + 28 + paragraphLength, characterLength).slice(),
        headerBytes: view.slice(at, 28).slice()
      }
    };
  }
  function readNumberingDefinitions(table, range, limits, budget) {
    if (!range.length) return {
      definitions: [],
      end: range.offset
    };
    const view = new ByteView(table, "invalid-numbering-data");
    view.check(range.offset, range.length);
    const count = view.u16(range.offset);
    requireDoc(count <= 32767, "invalid-numbering-data", "Invalid signed numbering definition count");
    requireDoc(count <= limits.maxNumberingDefinitions, "limit-exceeded", "Numbering definition limit exceeded");
    requireDoc(range.length === 2 + count * 28, "invalid-numbering-data", "Invalid numbering definition array length");
    const definitions = [];
    const identities = /* @__PURE__ */ new Set();
    let end = range.offset + range.length;
    for (let index = 0; index < count; index++) {
      const at = range.offset + 2 + index * 28;
      const sourceId = view.u32(at) | 0;
      requireDoc(sourceId !== -1 && !identities.has(sourceId), "invalid-numbering-data", "Invalid or duplicate numbering identity");
      identities.add(sourceId);
      const flags = view.u8(at + 26);
      const simple = !!(flags & 1);
      const hybrid = !!(flags & 16);
      const styleIndexes = Array.from({ length: 9 }, (_, item) => view.u16(at + 8 + item * 2));
      requireDoc(styleIndexes.every((style) => style <= 4095), "invalid-numbering-data", "Invalid linked numbering style index");
      const levels = [];
      for (let level = 0; level < (simple ? 1 : 9); level++) {
        const result = readNumberingLevel(table, end, level, hybrid, budget);
        levels.push(result.level);
        end = result.end;
      }
      definitions.push({
        sourceId,
        templateCode: view.u32(at + 4),
        styleIndexes,
        simple,
        autoNumbered: !!(flags & 4),
        hybrid,
        htmlFlags: view.u8(at + 27),
        levels,
        headerBytes: view.slice(at, 28).slice()
      });
    }
    return {
      definitions,
      end
    };
  }
  function readNumberingInstances(table, range, definitions, mainEnd, limits, budget) {
    if (!range.length) return [];
    const view = new ByteView(new ByteView(table, "invalid-numbering-data").slice(range.offset, range.length), "invalid-numbering-data");
    const count = view.u32(0);
    requireDoc(count <= limits.maxNumberingInstances, "limit-exceeded", "Numbering instance limit exceeded");
    view.check(4, count * 16);
    const byIdentity = new Map(definitions.map((definition, index) => [definition.sourceId, index]));
    const instances = [];
    let end = 4 + count * 16;
    for (let index = 0; index < count; index++) {
      const at = 4 + index * 16;
      const sourceId = view.u32(at) | 0;
      const definitionIndex = byIdentity.get(sourceId);
      requireDoc(definitionIndex !== void 0, "invalid-numbering-data", "Numbering instance refers to a missing definition");
      const definition = definitions[definitionIndex];
      const autoNumberField = view.u8(at + 13);
      requireDoc([
        0,
        252,
        253,
        254,
        255
      ].includes(autoNumberField) && definition.autoNumbered === (autoNumberField >= 252 && autoNumberField <= 254), "invalid-numbering-data", "Inconsistent automatic numbering field");
      const cp = view.u32(end);
      end += 4;
      requireDoc(cp === 4294967295 || cp <= mainEnd, "invalid-numbering-data", "Numbering first paragraph CP exceeds main story");
      const overrides = [];
      const levels = /* @__PURE__ */ new Set();
      for (let item = 0; item < view.u8(at + 12); item++) {
        const position2 = end;
        const rawStartAt = view.u32(position2) | 0;
        const packed = view.u32(position2 + 4);
        const level = packed & 15;
        requireDoc(level <= 8 && level < definition.levels.length, "invalid-numbering-data", "Invalid numbering override level");
        requireDoc(!levels.has(level), "unsupported-numbering", "Repeated source numbering override level is outside the admitted scope");
        levels.add(level);
        const hasStartOverride = !!(packed & 16);
        const hasFormatting = !!(packed & 32);
        const startOverride = hasStartOverride && !hasFormatting ? rawStartAt : null;
        requireDoc(startOverride === null || startOverride >= 0 && startOverride <= 32767, "invalid-numbering-data", "Invalid numbering start override");
        end += 8;
        const replacement = hasFormatting ? readNumberingLevel(view.bytes, end, level, definition.hybrid, budget) : null;
        if (replacement) end = replacement.end;
        overrides.push({
          level,
          rawStartAt,
          hasStartOverride,
          hasFormatting,
          startOverride,
          formatting: replacement?.level ?? null,
          htmlFlags: packed >>> 6 & 255,
          headerBytes: view.slice(position2, 8).slice()
        });
      }
      instances.push({
        index: index + 1,
        sourceId,
        definitionIndex,
        firstParagraphCp: cp === 4294967295 ? null : cp,
        autoNumberField,
        htmlFlags: view.u8(at + 14),
        overrides,
        headerBytes: view.slice(at, 16).slice()
      });
    }
    requireDoc(end === range.length, "invalid-numbering-data", "Unexplained trailing numbering instance bytes");
    return instances;
  }
  function readNumberingRecords(table, header, limits) {
    const definitionsRange = header.records[73];
    const instancesRange = header.records[74];
    requireDoc(definitionsRange && instancesRange, "invalid-numbering-data", "Missing numbering FIB locators");
    const budget = createNumberingBudget(limits);
    const { definitions, end } = readNumberingDefinitions(table, definitionsRange, limits, budget);
    if (definitionsRange.length && instancesRange.length) requireDoc(end <= instancesRange.offset || instancesRange.offset + instancesRange.length <= definitionsRange.offset, "invalid-numbering-data", "Numbering definitions and instances overlap");
    return {
      definitions,
      instances: readNumberingInstances(table, instancesRange, definitions, header.stories.find((story) => story.kind === "main").end, limits, budget)
    };
  }
  function resolveParagraphNumbering(state, records) {
    const { rawIndex, rawLevel } = state;
    if (rawIndex === 0 || rawIndex === 63489) return {
      rawIndex,
      rawLevel,
      instanceIndex: null,
      level: null,
      keepLogicalIndentation: false
    };
    requireDoc(rawIndex >= 1 && rawIndex <= 2046 || rawIndex >= 63490 && rawIndex <= 65535, "invalid-numbering-data", "Invalid paragraph list reference");
    const keepLogicalIndentation = rawIndex >= 63490;
    const instanceIndex = keepLogicalIndentation ? 65536 - rawIndex : rawIndex;
    const instance = records.instances[instanceIndex - 1];
    requireDoc(instance?.index === instanceIndex, "invalid-numbering-data", "Paragraph refers to a missing numbering instance");
    const definition = records.definitions[instance.definitionIndex];
    requireDoc(definition && (rawLevel === 12 || rawLevel <= 8 && !!definition.levels[rawLevel]), "invalid-numbering-data", "Paragraph refers to a missing numbering level");
    return {
      rawIndex,
      rawLevel,
      instanceIndex,
      level: rawLevel,
      keepLogicalIndentation
    };
  }
  var variants = [
    ["header", "even"],
    ["header", "default"],
    ["footer", "even"],
    ["footer", "default"],
    ["header", "first"],
    ["footer", "first"]
  ];
  var separatorRoles = [
    "separator",
    "continuationSeparator",
    "continuationNotice"
  ];
  function readHeaderFooterRecords(table, header, storage, limits, diagnostics) {
    const stream = new ByteView(table, "invalid-story-data");
    const settings = header.records[31];
    const result = {
      scope: "header-footer-source",
      evenAndOddHeaders: settings.length ? Boolean(new ByteView(stream.slice(settings.offset, settings.length), "invalid-story-data").u8(0) & 1) : null,
      positions: [],
      separators: [],
      stories: []
    };
    const story = header.stories[2];
    const length = story.end - story.start;
    const range = header.records[11];
    if (!length) {
      if (range.length) diagnostics?.push({
        code: "stale-header-directory",
        message: "A nonempty header directory locator is ignored because the header text length is zero."
      });
      return result;
    }
    requireDoc(length > 0 && range.length > 0 && header.records[6].length > 0, "invalid-story-data", "Header text, directory and section table must agree");
    const sectionCount = (header.records[6].length - 4) / 16;
    requireDoc(Number.isInteger(sectionCount) && sectionCount >= 1, "invalid-story-data", "Invalid section count for header directory");
    const storyCount = 6 + sectionCount * 6;
    requireDoc(storyCount <= limits.maxHeaderFooterStories, "limit-exceeded", "Header/footer story count limit exceeded");
    readSectionEnds(table, header, storage.text, limits);
    requireDoc(range.length === (storyCount + 2) * 4, "invalid-story-data", "Header directory length disagrees with section count");
    const source = new ByteView(stream.slice(range.offset, range.length), "invalid-story-data");
    const positions = [];
    for (let index = 0; index <= storyCount; index++) {
      const position2 = source.u32(index * 4);
      requireDoc(position2 < length && position2 >= (positions[index - 1] ?? 0), "invalid-story-data", "Invalid or unordered header story position");
      positions.push(position2);
    }
    requireDoc(positions[0] === 0 && positions[storyCount] === length - 1 && storage.text.charCodeAt(story.end - 1) === 13, "invalid-story-data", "Header directory does not cover its complete source document");
    function interval(index) {
      const start = story.start + positions[index];
      const end = story.start + positions[index + 1];
      if (end > start) {
        requireDoc(storage.text.charCodeAt(end - 1) === 13, "invalid-story-data", "Header story is missing its guard paragraph");
        requireDoc(index < 6 || end - start >= 2 && storage.text.charCodeAt(end - 2) === 13, "invalid-story-data", "Header/footer content must end with its own paragraph mark");
      }
      return {
        start,
        end,
        contentEnd: end > start ? end - 1 : start
      };
    }
    return {
      ...result,
      positions,
      separators: Array.from({ length: 6 }, (_, index) => ({
        kind: index < 3 ? "footnote" : "endnote",
        role: separatorRoles[index % 3],
        ...interval(index)
      })),
      stories: Array.from({ length: sectionCount * 6 }, (_, index) => ({
        section: Math.floor(index / 6),
        kind: variants[index % 6][0],
        variant: variants[index % 6][1],
        ...interval(index + 6)
      }))
    };
  }
  function readNoteRecords(table, header, storage, limits) {
    const stream = new ByteView(table, "invalid-story-data");
    const entries = [];
    const anchors = /* @__PURE__ */ new Set();
    let remaining = limits.maxNotes;
    for (const [kind, storyIndex, referenceIndex, textIndex] of [[
      "footnote",
      1,
      2,
      3
    ], [
      "endnote",
      4,
      46,
      47
    ]]) {
      const story = header.stories[storyIndex];
      const referenceRange = header.records[referenceIndex];
      const textRange = header.records[textIndex];
      const count = referenceRange.length ? (referenceRange.length - 4) / 6 : 0;
      requireDoc(Number.isInteger(count) && count >= 0, "invalid-story-data", "Invalid note reference directory size");
      requireDoc(count <= remaining, "limit-exceeded", "Combined footnote/endnote count limit exceeded");
      remaining -= count;
      const length = story.end - story.start;
      if (!length) {
        requireDoc(count === 0 && textRange.length === 0, "invalid-story-data", "Empty note story has active source indexes");
        continue;
      }
      requireDoc(textRange.length === (count + 2) * 4, "invalid-story-data", "Note reference and content counts disagree");
      const content = new ByteView(stream.slice(textRange.offset, textRange.length), "invalid-story-data");
      requireDoc(content.u32(0) === 0 && content.u32(count * 4) === length - 1 && storage.text.charCodeAt(story.end - 1) === 13, "invalid-story-data", "Note directory does not cover its complete story");
      if (!count) continue;
      const references = new ByteView(stream.slice(referenceRange.offset, referenceRange.length), "invalid-story-data");
      let previousAnchor = -1;
      let localStart = 0;
      for (let index = 0; index < count; index++) {
        const anchor = references.u32(index * 4);
        const referenceValue = references.u16((count + 1) * 4 + index * 2);
        requireDoc(anchor > previousAnchor && anchor < header.stories[0].end && !anchors.has(anchor), "invalid-story-data", "Invalid, unordered or duplicate note anchor");
        requireDoc(referenceValue === 0 || storage.text.charCodeAt(anchor) === 2, "invalid-story-data", "Automatic note reference does not point to its source control");
        const localEnd = content.u32((index + 1) * 4);
        requireDoc(localEnd > localStart && localEnd < length && storage.text.charCodeAt(story.start + localEnd - 1) === 13, "invalid-story-data", "Invalid note text range or missing paragraph ending");
        entries.push({
          kind,
          index,
          anchor,
          start: story.start + localStart,
          end: story.start + localEnd,
          referenceValue,
          autoNumbered: referenceValue !== 0
        });
        anchors.add(anchor);
        previousAnchor = anchor;
        localStart = localEnd;
      }
    }
    return {
      scope: "note-source",
      entries
    };
  }
  function readSectionRecords(source, reader) {
    const { table, word, header, storage, limits } = source;
    const range = header.records[6];
    requireDoc(range.length >= 20, "invalid-paragraph-data", "Section settings require an explicit section table");
    readSectionEnds(table, header, storage.text, limits);
    const count = (range.length - 4) / 16;
    const view = new ByteView(new ByteView(table, "invalid-paragraph-data").slice(range.offset, range.length), "invalid-paragraph-data");
    const document = new ByteView(word, "invalid-formatting-data");
    const result = [];
    for (let index = 0; index < count; index++) {
      const offset = view.u32((count + 1) * 4 + index * 12 + 2);
      requireDoc(offset <= 2147483647 && offset >= header.headerLength, "invalid-formatting-data", "Invalid section property offset");
      const length = document.u16(offset);
      requireDoc(length <= 32767, "invalid-formatting-data", "Negative section property length");
      const operations = reader.read(document.slice(offset + 2, length));
      reader.consume(operations.length);
      requireDoc(operations.every((operation) => (operation.opcode >>> 10 & 7) === 4), "invalid-formatting-data", "Non-section operation in SEPX");
      result.push({
        start: view.u32(index * 4),
        end: Math.min(view.u32((index + 1) * 4), header.stories[0].end),
        operations
      });
    }
    return result;
  }
  function readNoteDocumentSettings(table, header) {
    const range = header.records[31];
    if (!range.length) return null;
    const source = new ByteView(new ByteView(table, "invalid-formatting-data").slice(range.offset, range.length), "invalid-formatting-data");
    const endnotePosition = source.u16(54) & 3;
    requireDoc(endnotePosition === 0 || endnotePosition === 3, "invalid-formatting-data", "Invalid document endnote position");
    if (header.version > 217) return { endnotePosition };
    const position2 = source.u8(0) >>> 5 & 3;
    requireDoc(position2 <= 2, "invalid-formatting-data", "Invalid document footnote position");
    return {
      endnotePosition,
      legacyNumbering: {
        footnote: {
          ...readLegacyRule(source, 2, 492),
          position: position2
        },
        endnote: readLegacyRule(source, 52, 494)
      }
    };
  }
  function readLegacyRule(source, offset, formatOffset) {
    const packed = source.u16(offset);
    const restart = packed & 3;
    requireDoc(restart <= 2, "invalid-formatting-data", "Invalid document note restart selector");
    return {
      format: source.u16(formatOffset),
      restart,
      start: packed >>> 2
    };
  }
  var fields = /* @__PURE__ */ new Map([
    [12347, ["footnote", "position"]],
    [12348, ["footnote", "restart"]],
    [12350, ["endnote", "restart"]],
    [20543, ["footnote", "offset"]],
    [20544, ["footnote", "format"]],
    [20545, ["endnote", "offset"]],
    [20546, ["endnote", "format"]]
  ]);
  function readNoteSectionSettings(section) {
    const explicit = {
      footnote: /* @__PURE__ */ new Set(),
      endnote: /* @__PURE__ */ new Set()
    };
    const result = {
      start: section.start,
      end: section.end,
      footnote: {
        format: 0,
        restart: 0,
        offset: 0,
        position: 1,
        explicit: []
      },
      endnote: {
        format: 2,
        restart: 0,
        offset: 0,
        explicit: []
      }
    };
    for (const operation of section.operations) {
      if (operation.opcode === 12306) {
        const value2 = new ByteView(operation.operand, "invalid-formatting-data").u8(0);
        requireDoc(value2 <= 1, "invalid-formatting-data", "Invalid section endnote display Boolean");
        result.suppressEndnotes = value2 === 0;
        continue;
      }
      const field = fields.get(operation.opcode);
      if (!field) continue;
      const [kind, name] = field;
      const source = new ByteView(operation.operand, "invalid-formatting-data");
      const value = name === "format" || name === "offset" ? source.u16(0) : source.u8(0);
      requireDoc(name !== "position" || value === 1 || value === 2, "invalid-formatting-data", "Invalid section footnote position");
      requireDoc(name !== "restart" || value <= (kind === "footnote" ? 2 : 1), "invalid-formatting-data", "Invalid section note restart selector");
      requireDoc(name !== "offset" || value <= 16383, "invalid-formatting-data", "Invalid section note offset");
      result[kind][name] = value;
      explicit[kind].add(name);
    }
    result.footnote.explicit = [...explicit.footnote];
    result.endnote.explicit = [...explicit.endnote];
    return result;
  }
  var recordIndexes = {
    main: 16,
    header: 17,
    footnote: 18,
    comment: 19,
    endnote: 48,
    textbox: 57,
    headerTextbox: 59
  };
  function readFlags(raw) {
    return {
      raw,
      differ: !!(raw & 1),
      zombieEmbed: !!(raw & 2),
      resultsDirty: !!(raw & 4),
      resultsEdited: !!(raw & 8),
      locked: !!(raw & 16),
      privateResult: !!(raw & 32),
      nested: !!(raw & 64),
      hasSeparator: !!(raw & 128)
    };
  }
  function readFieldIndex(table, header, storage, story, limits, budget) {
    const range = header.records[recordIndexes[story.kind]];
    if (!range.length) return {
      ...story,
      tokens: [],
      entries: []
    };
    const count = (range.length - 4) / 6;
    requireDoc(Number.isInteger(count) && count >= 0, "invalid-field-data", "Invalid field PLC byte length");
    requireDoc(count <= budget.remaining * 3, "limit-exceeded", "Combined field count limit exceeded");
    const data = new ByteView(new ByteView(table, "invalid-field-data").slice(range.offset, range.length), "invalid-field-data");
    const tokens = [], entries = [];
    const stack = [];
    const terminalCp = data.u32(count * 4);
    let previous = -1;
    for (let index = 0; index < count; index++) {
      const position2 = data.u32(index * 4), next = data.u32((index + 1) * 4);
      const rawCode = data.u8((count + 1) * 4 + index * 2);
      const code = rawCode & 31;
      const value = data.u8((count + 1) * 4 + index * 2 + 1);
      requireDoc(position2 > previous && next > position2 && position2 < story.end - story.start, "invalid-field-data", "Unordered or out-of-part field marker position");
      requireDoc((code === 19 || code === 20 || code === 21) && storage.text.charCodeAt(story.start + position2) === code, "invalid-field-data", "Field index does not point to its declared source control");
      tokens.push({
        relativePosition: position2,
        nextRelativePosition: next,
        rawCode,
        code,
        value
      });
      const absolute = story.start + position2;
      if (code === 19) {
        requireDoc(budget.remaining > 0 && stack.length < limits.maxFieldDepth, "limit-exceeded", "Field count or nesting limit exceeded");
        budget.remaining--;
        stack.push({
          start: absolute,
          separator: null,
          indexDepth: stack.length + 1,
          lastParsedType: value
        });
      } else {
        const frame = stack[stack.length - 1];
        requireDoc(frame, "invalid-field-data", "Field separator or end has no indexed begin");
        if (code === 20) {
          requireDoc(frame.separator === null, "invalid-field-data", "Field has duplicate indexed separators");
          frame.separator = absolute;
        } else {
          stack.pop();
          entries.push({
            ...frame,
            end: absolute + 1,
            flags: readFlags(value)
          });
        }
      }
      previous = position2;
    }
    requireDoc(stack.length === 0, "invalid-field-data", "Unclosed indexed field");
    entries.sort((left, right) => left.start - right.start);
    return {
      ...story,
      terminalCp,
      tokens,
      entries
    };
  }
  function readFieldRecords(table, header, storage, limits) {
    const budget = { remaining: limits.maxFields };
    return {
      scope: "field-index-source",
      indexes: header.stories.map((story) => readFieldIndex(table, header, storage, story, limits, budget))
    };
  }
  function readBookmarkPairs(starts, ends, count, maximum, options = {}) {
    const code = options.errorCode ?? "invalid-bookmark-data";
    const entries = [], usedEnds = /* @__PURE__ */ new Set();
    let previousStart = -1, previousEnd = -1;
    for (let index = 0; index < count; index++) {
      const start = starts.u32(index * 4), orderedEnd = ends.u32(index * 4);
      requireDoc(start >= previousStart && start <= maximum && orderedEnd >= previousEnd && orderedEnd <= maximum, code, "Unordered or out-of-document bookmark CP");
      const descriptor = (count + 1) * 4 + index * 4;
      const endIndex = starts.u16(descriptor), rawFlags = starts.u16(descriptor + 2);
      requireDoc(endIndex < count && (options.allowEquivalentEndIndexes || !usedEnds.has(endIndex)), code, "Invalid or repeated bookmark end index");
      const end = ends.u32(endIndex * 4);
      requireDoc(start <= end && end <= maximum, code, "Reversed or out-of-document bookmark range");
      const columns = rawFlags & 32768 ? {
        first: rawFlags & 127,
        limit: rawFlags >>> 8 & 63
      } : null;
      requireDoc(!columns || columns.first < columns.limit, code, "Invalid source bookmark column range");
      entries.push({
        index,
        start,
        end,
        endIndex,
        rawFlags,
        native: !!(rawFlags & 16384),
        columns
      });
      usedEnds.add(endIndex);
      previousStart = start;
      previousEnd = orderedEnd;
    }
    if (usedEnds.size < count) {
      const remaining = /* @__PURE__ */ new Map();
      for (let index = 0; index < count; index++) {
        const cp = ends.u32(index * 4);
        remaining.set(cp, (remaining.get(cp) ?? 0) + 1);
      }
      for (const entry of entries) {
        const capacity = remaining.get(entry.end) ?? 0;
        requireDoc(capacity > 0, code, "Repeated bookmark index has no equivalent unused endpoint");
        remaining.set(entry.end, capacity - 1);
      }
    }
    return entries;
  }
  function readNames(data, count) {
    requireDoc(data.u16(0) === 65535 && data.u16(2) === count && data.u16(4) === 0, "invalid-bookmark-data", "Invalid extended bookmark name table or parallel count");
    const names = [], seen = /* @__PURE__ */ new Set();
    let offset = 6;
    for (let index = 0; index < count; index++) {
      const size = data.u16(offset);
      requireDoc(size > 0 && size <= 40, "invalid-bookmark-data", "Invalid bookmark name length");
      const name = readUtf16Units(data, offset + 2, size);
      requireDoc(!seen.has(name), "invalid-bookmark-data", "Duplicate source bookmark name");
      seen.add(name);
      names.push(name);
      offset += 2 + size * 2;
    }
    requireDoc(offset === data.bytes.length, "invalid-bookmark-data", "Unexpected trailing bookmark name data");
    return names;
  }
  function readBookmarkRecords(table, header, limits, diagnostics) {
    const namesRange = header.records[21], startsRange = header.records[22], endsRange = header.records[23];
    if (!namesRange.length && !startsRange.length && !endsRange.length) return {
      scope: "bookmark-source",
      entries: []
    };
    const count = (startsRange.length - 4) / 8;
    requireDoc(Number.isInteger(count) && count >= 0 && endsRange.length === 4 + count * 4 && namesRange.length >= 6, "invalid-bookmark-data", "Bookmark tables have inconsistent counts or byte lengths");
    requireDoc(count <= limits.maxBookmarks, "limit-exceeded", "Bookmark count limit exceeded");
    const stream = new ByteView(table, "invalid-bookmark-data");
    const names = readNames(new ByteView(stream.slice(namesRange.offset, namesRange.length), "invalid-bookmark-data"), count);
    const starts = new ByteView(stream.slice(startsRange.offset, startsRange.length), "invalid-bookmark-data");
    const ends = new ByteView(stream.slice(endsRange.offset, endsRange.length), "invalid-bookmark-data");
    const maximum = header.stories[header.stories.length - 1].end;
    const entries = readBookmarkPairs(starts, ends, count, maximum, { allowEquivalentEndIndexes: true }).map(({ index, ...pair }) => ({
      index,
      name: names[index],
      ...pair
    }));
    if (new Set(entries.map((entry) => entry.endIndex)).size < count) diagnostics.push({
      code: "bookmark-equivalent-end-index",
      message: "Repeated bookmark end indexes retain their original ranges; equal-CP physical endpoints provide complete one-to-one capacity."
    });
    return {
      scope: "bookmark-source",
      startTerminalCp: starts.u32(count * 4),
      endTerminalCp: ends.u32(count * 4),
      entries
    };
  }
  function readCommentAuthors(table, header, limits) {
    const range = header.records[36];
    const data = new ByteView(new ByteView(table, "invalid-comment-data").slice(range.offset, range.length), "invalid-comment-data");
    const authors = [], seen = /* @__PURE__ */ new Set();
    let offset = 0;
    while (offset < data.bytes.length) {
      requireDoc(authors.length < limits.maxCommentAuthors, "limit-exceeded", "Comment author count limit exceeded");
      const size = data.u16(offset);
      requireDoc(size < 56, "invalid-comment-data", "Invalid source comment author length");
      const name = readUtf16Units(data, offset + 2, size);
      requireDoc(!seen.has(name), "invalid-comment-data", "Duplicate source comment author");
      authors.push(name);
      seen.add(name);
      offset += 2 + size * 2;
    }
    return authors;
  }
  function readCommentBookmarks(table, header, limits) {
    const tagsRange = header.records[37], startsRange = header.records[42], endsRange = header.records[43];
    if (!tagsRange.length && !startsRange.length && !endsRange.length) return [];
    const count = (startsRange.length - 4) / 8;
    requireDoc(Number.isInteger(count) && count >= 0 && count <= 16380 && endsRange.length === 4 + count * 4 && tagsRange.length === 6 + count * 12, "invalid-comment-data", "Inconsistent annotation bookmark tables");
    requireDoc(count <= limits.maxComments, "limit-exceeded", "Annotation bookmark count limit exceeded");
    const stream = new ByteView(table, "invalid-comment-data");
    const tags = new ByteView(stream.slice(tagsRange.offset, tagsRange.length), "invalid-comment-data");
    requireDoc(tags.u16(0) === 65535 && tags.u16(2) === count && tags.u16(4) === 10, "invalid-comment-data", "Invalid annotation tag table header");
    const pairs = readBookmarkPairs(new ByteView(stream.slice(startsRange.offset, startsRange.length), "invalid-comment-data"), new ByteView(stream.slice(endsRange.offset, endsRange.length), "invalid-comment-data"), count, header.stories[0].end, { errorCode: "invalid-comment-data" });
    const seen = /* @__PURE__ */ new Set();
    return pairs.map((pair) => {
      const offset = 6 + pair.index * 12, tag = tags.u32(offset + 4);
      requireDoc(tags.u16(offset) === 0 && tags.u16(offset + 2) === 256 && !seen.has(tag) && pair.columns === null, "invalid-comment-data", "Invalid annotation bookmark tag, class or column state");
      seen.add(tag);
      return {
        index: pair.index,
        tag,
        start: pair.start,
        end: pair.end,
        endIndex: pair.endIndex,
        rawFlags: pair.rawFlags
      };
    });
  }
  function readCommentExtras(table, header, count, limits) {
    const range = header.version >= 257 ? header.records[112] : void 0;
    if (!range?.length) return Array(count).fill(null);
    requireDoc(range.length === count * 18, "invalid-comment-data", "Comment extension and reference counts disagree");
    const data = new ByteView(new ByteView(table, "invalid-comment-data").slice(range.offset, range.length), "invalid-comment-data"), entries = [];
    for (let index = 0; index < count; index++) {
      const offset = index * 18, depth = data.u32(offset + 6), parentDelta = data.u32(offset + 10) | 0;
      requireDoc(depth < limits.maxCommentDepth, "limit-exceeded", "Comment thread depth limit exceeded");
      const parentIndex = depth === 0 ? null : index + parentDelta;
      requireDoc(parentIndex === null ? parentDelta === 0 : parentDelta !== 0 && parentIndex >= 0 && parentIndex < count, "invalid-comment-data", "Invalid source comment parent");
      const rawFlags = data.u32(offset + 14);
      entries.push({
        rawTimestamp: data.u32(offset),
        depth,
        parentDelta,
        parentIndex,
        rawFlags,
        ink: !!(rawFlags & 2)
      });
    }
    for (const entry of entries) requireDoc(entry.parentIndex === null || entries[entry.parentIndex].depth + 1 === entry.depth, "invalid-comment-data", "Invalid source comment thread depth");
    return entries;
  }
  function readCommentRecords(table, header, storage, limits) {
    const referenceRange = header.records[4], textRange = header.records[5], story = header.stories[3];
    const count = referenceRange.length ? (referenceRange.length - 4) / 34 : 0;
    requireDoc(Number.isInteger(count) && count >= 0, "invalid-comment-data", "Invalid comment reference PLC length");
    requireDoc(count <= limits.maxComments, "limit-exceeded", "Comment count limit exceeded");
    const length = story.end - story.start;
    if (!length) {
      requireDoc(count === 0 && textRange.length === 0, "invalid-comment-data", "Empty comment story has active references or body indexes");
      return {
        scope: "comment-source",
        authors: [],
        bookmarks: [],
        entries: []
      };
    }
    requireDoc(textRange.length === (count + 2) * 4, "invalid-comment-data", "Comment reference and body counts disagree");
    const stream = new ByteView(table, "invalid-comment-data");
    const content = new ByteView(stream.slice(textRange.offset, textRange.length), "invalid-comment-data");
    requireDoc(content.u32(0) === 0 && content.u32(count * 4) === length - 1 && storage.text.charCodeAt(story.end - 1) === 13, "invalid-comment-data", "Comment directory does not cover its full story");
    if (!count) return {
      scope: "comment-source",
      authors: [],
      bookmarks: [],
      entries: []
    };
    const authors = readCommentAuthors(table, header, limits), bookmarks = readCommentBookmarks(table, header, limits);
    const byTag = new Map(bookmarks.map((bookmark) => [bookmark.tag, bookmark])), extras = readCommentExtras(table, header, count, limits);
    const references = new ByteView(stream.slice(referenceRange.offset, referenceRange.length), "invalid-comment-data");
    const entries = [];
    let previousAnchor = -1, localStart = 0;
    for (let index = 0; index < count; index++) {
      const anchor = references.u32(index * 4), descriptor = (count + 1) * 4 + index * 30;
      requireDoc(anchor > previousAnchor && anchor < header.stories[0].end && storage.text.charCodeAt(anchor) === 5, "invalid-comment-data", "Invalid, duplicate or unordered source comment reference");
      const initialsSize = references.u16(descriptor), authorIndex = references.u16(descriptor + 20);
      requireDoc(initialsSize <= 9 && authorIndex < authors.length, "invalid-comment-data", "Invalid comment initials or author index");
      const bookmarkTag = references.u32(descriptor + 26), range = bookmarkTag === 4294967295 ? null : byTag.get(bookmarkTag);
      requireDoc(range !== void 0 && (!range || range.start < range.end), "invalid-comment-data", "Comment annotation tag has no nonempty source range");
      const localEnd = content.u32((index + 1) * 4);
      requireDoc(localEnd > localStart && localEnd < length && storage.text.charCodeAt(story.start + localEnd - 1) === 13, "invalid-comment-data", "Invalid comment body range or missing paragraph ending");
      entries.push({
        index,
        anchor,
        start: story.start + localStart,
        end: story.start + localEnd,
        authorIndex,
        author: authors[authorIndex],
        initials: readUtf16Units(references, descriptor + 2, initialsSize),
        bookmarkTag,
        range,
        extra: extras[index]
      });
      previousAnchor = anchor;
      localStart = localEnd;
    }
    return {
      scope: "comment-source",
      authors,
      bookmarks,
      entries
    };
  }
  function readRevisionAuthors(table, header, limits, diagnostics) {
    const range = header.records[51];
    if (!range.length) return {
      scope: "revision-author-source",
      present: false,
      authors: []
    };
    const data = new ByteView(new ByteView(table, "invalid-revision-data").slice(range.offset, range.length), "invalid-revision-data");
    if (data.bytes.length >= 6 && data.bytes.every((value) => value === 0)) {
      diagnostics.push({
        code: "revision-author-empty-directory",
        message: "The advertised revision-author directory is entirely zero-filled; it is retained as a present empty table without inventing an author."
      });
      return {
        scope: "revision-author-source",
        present: true,
        authors: []
      };
    }
    requireDoc(data.u16(0) === 65535 && data.u16(4) === 0, "invalid-revision-data", "Invalid extended revision-author table header");
    const count = data.u16(2);
    requireDoc(count < 65535, "invalid-revision-data", "Invalid two-byte revision-author count");
    requireDoc(count <= limits.maxRevisionAuthors, "limit-exceeded", "Revision author count limit exceeded");
    const authors = [];
    let offset = 6, units = 0;
    for (let index = 0; index < count; index++) {
      const size = data.u16(offset);
      units += size;
      requireDoc(units <= limits.maxRevisionAuthorCodeUnits, "limit-exceeded", "Revision author Unicode limit exceeded");
      authors.push(readUtf16Units(data, offset + 2, size));
      offset += 2 + size * 2;
    }
    requireDoc(offset === data.bytes.length, "invalid-revision-data", "Unexpected trailing revision-author data");
    if (authors[0] !== "Unknown") diagnostics.push({
      code: "revision-unknown-author-name-variant",
      message: "The revision-author table has no standard Unknown first slot; exact source names and indexes are retained without synthesizing an author."
    });
    return {
      scope: "revision-author-source",
      present: true,
      authors
    };
  }
  var revisionMetadataOpcodes = /* @__PURE__ */ new Set([
    18436,
    26629,
    18439,
    18531,
    26724,
    18535,
    26645,
    26646,
    26647
  ]);
  function actor() {
    return {
      authorIndex: 0,
      authorExplicit: false,
      rawTimestamp: null,
      reason: null
    };
  }
  function readRevisionRuns(runs, operations, reader) {
    requireDoc(runs.length === operations.length, "invalid-revision-data", "Revision metadata requires complete character-source layers");
    return runs.map((run, index) => {
      const result = {
        start: run.start,
        end: run.end,
        inserted: run.baseFormat.inserted,
        deleted: run.baseFormat.deleted,
        insertion: actor(),
        deletion: actor(),
        insertionSaveId: null,
        deletionSaveId: null,
        formattingSaveId: null
      };
      const layer = operations[index];
      reader.consume(layer.length);
      for (const operation of layer) {
        if (!revisionMetadataOpcodes.has(operation.opcode)) continue;
        const bytes = new ByteView(operation.operand, "invalid-revision-data");
        if (operation.opcode === 18436 || operation.opcode === 18531) {
          const target = operation.opcode === 18436 ? result.insertion : result.deletion;
          target.authorIndex = bytes.u16(0) << 16 >> 16;
          target.authorExplicit = true;
        } else if (operation.opcode === 26629 || operation.opcode === 26724) (operation.opcode === 26629 ? result.insertion : result.deletion).rawTimestamp = bytes.u32(0);
        else if (operation.opcode === 18439 || operation.opcode === 18535) (operation.opcode === 18439 ? result.insertion : result.deletion).reason = bytes.u16(0);
        else if (operation.opcode === 26645) result.formattingSaveId = bytes.u32(0);
        else if (operation.opcode === 26646) result.insertionSaveId = bytes.u32(0);
        else if (operation.opcode === 26647) result.deletionSaveId = bytes.u32(0);
      }
      return result;
    });
  }
  function readOfficeArtRecord(bytes, offset, context) {
    context.reader.consume(1);
    const view = new ByteView(bytes, context.errorCode);
    view.check(offset, 8);
    const options = view.u16(offset), length = view.u32(offset + 4);
    const data = view.slice(offset + 8, length);
    return {
      type: view.u16(offset + 2),
      version: options & 15,
      instance: options >>> 4,
      data,
      end: offset + 8 + length
    };
  }
  function readOfficeArtRecords(bytes, context) {
    const result = [];
    for (let offset = 0; offset < bytes.length; ) {
      const record = readOfficeArtRecord(bytes, offset, context);
      result.push(record);
      offset = record.end;
    }
    return result;
  }
  function readDrawingAnchors(table, range, story, context) {
    if (!range?.length) return {
      anchors: [],
      terminalCp: null
    };
    requireDoc(range.length >= 4 && (range.length - 4) % 30 === 0, "invalid-drawing-data", "Invalid shape-anchor PLC extent");
    const count = (range.length - 4) / 30;
    requireDoc(count <= context.limits.maxDrawings - context.anchorsRead, "limit-exceeded", "Drawing anchor count limit exceeded");
    context.reader.consume(count);
    context.anchorsRead += count;
    const view = new ByteView(new ByteView(table, "invalid-drawing-data").slice(range.offset, range.length), "invalid-drawing-data");
    const anchors = [];
    for (let index = 0; index < count; index++) {
      const cp = view.u32(index * 4), previous = index > 0 ? view.u32((index - 1) * 4) : -1;
      requireDoc(cp <= story.end - story.start && cp > previous, "invalid-drawing-data", "Invalid or repeated shape-anchor CP");
      const offset = (count + 1) * 4 + index * 26;
      anchors.push({
        position: story.start + cp,
        shapeId: view.u32(offset),
        bounds: [
          view.u32(offset + 4) | 0,
          view.u32(offset + 8) | 0,
          view.u32(offset + 12) | 0,
          view.u32(offset + 16) | 0
        ],
        flags: view.u16(offset + 20),
        textboxCount: view.u32(offset + 22)
      });
    }
    const terminalCp = view.u32(count * 4);
    requireDoc(count === 0 || terminalCp > view.u32((count - 1) * 4), "invalid-drawing-data", "Invalid terminal shape-anchor PLC operand");
    return {
      anchors,
      terminalCp
    };
  }
  function complexExtent(view, offset, id, declared) {
    if (declared === 0 || !officeArtArrayProperties.has(id)) return declared;
    view.check(offset, 6);
    const signed2 = view.u16(offset + 4) << 16 >> 16;
    const width2 = signed2 < 0 ? -signed2 >>> 2 : signed2;
    return view.u16(offset) * width2 === declared ? declared + 6 : declared;
  }
  function readOfficeArtProperties(record, context, inlineBlipRoles) {
    requireDoc(record.version === 3, context.errorCode, "Invalid OfficeArt property table version");
    context.reader.consume(record.instance);
    const view = new ByteView(record.data, context.errorCode), result = [];
    let offset = record.instance * 6;
    view.check(0, offset);
    for (let index = 0; index < record.instance; index++) {
      const flags = view.u16(index * 6), id = flags & 16383, value = view.u32(index * 6 + 2);
      const property = {
        id,
        flags,
        value
      };
      if (flags & 32768 && !inlineBlipRoles?.has(id)) {
        const length = complexExtent(view, offset, id, value);
        view.check(offset, length);
        requireDoc(length <= context.propertyBytes.remaining, "limit-exceeded", "OfficeArt complex property byte limit exceeded");
        context.propertyBytes.remaining -= length;
        property.complex = view.slice(offset, length).slice();
        offset += length;
      }
      result.push(property);
    }
    requireDoc(offset === record.data.length, context.errorCode, "OfficeArt property table has unclaimed bytes");
    return result;
  }
  function drawingPropertyTables(records, context) {
    return records.flatMap((record) => {
      const kind = record.type === 61451 ? "primary" : record.type === 61729 ? "secondary" : record.type === 61730 ? "tertiary" : null;
      return kind ? [{
        kind,
        properties: readOfficeArtProperties(record, context)
      }] : [];
    });
  }
  function rectangle(record) {
    if (!record) return null;
    requireDoc(record.data.length === 16, "invalid-drawing-data", "Invalid OfficeArt group or child rectangle size");
    const view = new ByteView(record.data, "invalid-drawing-data");
    return [
      view.u32(0) | 0,
      view.u32(4) | 0,
      view.u32(8) | 0,
      view.u32(12) | 0
    ];
  }
  function readShape(record, parentId, context) {
    requireDoc(record.version === 15 && record.instance === 0, "invalid-drawing-data", "Invalid OfficeArt shape container header");
    requireDoc(context.shapesRead < context.limits.maxDrawings, "limit-exceeded", "Drawing shape count limit exceeded");
    context.shapesRead++;
    const children = readOfficeArtRecords(record.data, context), sources = children.filter((child) => child.type === 61450);
    requireDoc(sources.length === 1 && sources[0].version === 2 && sources[0].data.length === 8, "invalid-drawing-data", "Drawing shape requires one complete FSP record");
    const source = sources[0], view = new ByteView(source.data, "invalid-drawing-data");
    const groups = children.filter((child) => child.type === 61449), anchors = children.filter((child) => child.type === 61455);
    requireDoc(groups.length <= 1 && anchors.length <= 1, "invalid-drawing-data", "Ambiguous drawing coordinate authority");
    const result = {
      id: view.u32(0),
      type: source.instance,
      flags: view.u32(4),
      parentId,
      groupBounds: rectangle(groups[0]),
      childBounds: rectangle(anchors[0]),
      propertyTables: drawingPropertyTables(children, context),
      unprojectedRecords: children.filter((child) => ![
        61450,
        61449,
        61455,
        61451,
        61729,
        61730
      ].includes(child.type)).map((child) => child.type)
    };
    context.shapeRecords?.set(result, record);
    return result;
  }
  function readDrawingShapes(record, context) {
    const shapes = [], unprojectedRecords = [];
    function walk(container, parentId, depth) {
      requireDoc(depth <= context.limits.maxDrawingDepth, "limit-exceeded", "Drawing container depth limit exceeded");
      requireDoc(container.version === 15 && container.instance === 0, "invalid-drawing-data", "Invalid drawing or group container header");
      const children = readOfficeArtRecords(container.data, context);
      requireDoc(container.type !== 61443 || children[0]?.type === 61444, "invalid-drawing-data", "Drawing group has no first group shape");
      let groupId = parentId, first = true;
      for (const child of children) if (child.type === 61444) {
        requireDoc(depth + 1 <= context.limits.maxDrawingDepth, "limit-exceeded", "Drawing shape container depth limit exceeded");
        const shape = readShape(child, groupId, context);
        shapes.push(shape);
        if (container.type === 61443 && first) {
          requireDoc(shape.flags & 1, "invalid-drawing-data", "First group shape is missing its group flag");
          groupId = shape.id;
          first = false;
        }
      } else if (child.type === 61443) walk(child, groupId, depth + 1);
      else unprojectedRecords.push(child.type);
    }
    walk(record, null, 1);
    return {
      shapes,
      unprojectedRecords
    };
  }
  function readDrawingRecords(source, reader, diagnostics) {
    return readDrawingData(source, reader, diagnostics).source;
  }
  function readDrawingData(source, reader, diagnostics, propertyBytes) {
    const { table, header, limits } = source;
    const shapeRecords = /* @__PURE__ */ new Map();
    const context = {
      limits,
      reader: reader ?? createPropertyReader(void 0, limits),
      errorCode: "invalid-drawing-data",
      propertyBytes: propertyBytes ?? { remaining: limits.maxDrawingPropertyBytes },
      shapesRead: 0,
      anchorsRead: 0,
      shapeRecords
    };
    const parts = [0, 1].map((index) => ({
      kind: index === 0 ? "main" : "header",
      sourceOrder: null,
      ...readDrawingAnchors(table, header.records[40 + index], header.stories[index === 0 ? 0 : 2], context),
      shapes: [],
      unprojectedRecords: []
    }));
    const range = header.records[50];
    if (!range?.length) {
      requireDoc(parts.every((part) => part.anchors.length === 0), "invalid-drawing-data", "Shape anchors reference a missing OfficeArt group");
      return {
        source: {
          scope: "floating-drawing-source",
          present: false,
          defaults: [],
          mediaCount: 0,
          mediaDeclaredCount: null,
          parts,
          unprojectedRecords: []
        },
        media: [],
        shapeRecords
      };
    }
    const bytes = new ByteView(table, "invalid-drawing-data").slice(range.offset, range.length);
    const global = readOfficeArtRecord(bytes, 0, context);
    requireDoc(global.type === 61440 && global.version === 15 && global.instance === 0, "invalid-drawing-data", "Invalid OfficeArt drawing-group container");
    const children = readOfficeArtRecords(global.data, context), stores = children.filter((child) => child.type === 61441);
    requireDoc(stores.length <= 1, "invalid-drawing-data", "Ambiguous global image-store authority");
    let media = [], mediaDeclaredCount = null;
    if (stores[0]) {
      requireDoc(stores[0].version === 15, "invalid-drawing-data", "Invalid global image-store container");
      media = readOfficeArtRecords(stores[0].data, context);
      mediaDeclaredCount = stores[0].instance;
      if (media.length !== mediaDeclaredCount) diagnostics?.push({
        code: "drawing-media-count-variant",
        message: "The original image-store instance count differs from its complete physical record sequence; both counts are retained without truncating or fabricating source slots."
      });
    }
    const defaults3 = drawingPropertyTables(children, context), view = new ByteView(bytes, "invalid-drawing-data");
    let offset = global.end, order2 = 0;
    while (offset < bytes.length) {
      requireDoc(order2 < 2, "invalid-drawing-data", "Too many labelled OfficeArt document drawings");
      const tag = view.u8(offset++), part = parts[tag];
      requireDoc(tag <= 1 && part?.sourceOrder === null, "invalid-drawing-data", "Invalid or repeated drawing document label");
      const record = readOfficeArtRecord(bytes, offset, context);
      requireDoc(record.type === 61442, "invalid-drawing-data", "Labelled document drawing is not a drawing container");
      Object.assign(part, readDrawingShapes(record, context), { sourceOrder: order2++ });
      offset = record.end;
    }
    requireDoc(parts.every((part) => part.anchors.length === 0 || part.sourceOrder !== null), "invalid-drawing-data", "Shape anchors reference a missing labelled document drawing");
    return {
      source: {
        scope: "floating-drawing-source",
        present: true,
        defaults: defaults3,
        mediaCount: media.length,
        mediaDeclaredCount,
        parts,
        unprojectedRecords: children.filter((child) => ![
          61441,
          61451,
          61729,
          61730
        ].includes(child.type)).map((child) => child.type)
      },
      media,
      shapeRecords
    };
  }
  function readTextboxRecords(source, reader) {
    const table = new ByteView(source.table, "invalid-story-data");
    let remaining = source.limits.maxTextboxEntries;
    function plc(range, width2) {
      if (!range.length) return {
        view: null,
        count: 0,
        terminalCp: null
      };
      const count = (range.length - 4) / (width2 + 4);
      requireDoc(Number.isInteger(count) && count >= 0, "invalid-story-data", "Invalid textbox PLC record extent");
      requireDoc(count <= remaining, "limit-exceeded", "Combined textbox metadata entry limit exceeded");
      remaining -= count;
      reader.consume(count);
      const view = new ByteView(table.slice(range.offset, range.length), "invalid-story-data");
      return {
        view,
        count,
        terminalCp: view.u32(count * 4)
      };
    }
    return {
      scope: "textbox-source",
      parts: [[
        "textbox",
        5,
        56,
        75
      ], [
        "headerTextbox",
        6,
        58,
        76
      ]].map(([kind, storyIndex, textIndex, breakIndex]) => {
        const story = source.header.stories[storyIndex], length = story.end - story.start;
        const text = plc(source.header.records[textIndex], 22), display = plc(source.header.records[breakIndex], 6);
        requireDoc(!length || text.count > 0, "invalid-story-data", "Textbox subdocument has no descriptor table");
        const entries = [], breaks = [];
        for (let index = 0; index < text.count; index++) {
          const view = text.view, at = (text.count + 1) * 4 + index * 22;
          const reuseFlags = view.u16(at + 8), start = view.u32(index * 4), end = view.u32((index + 1) * 4);
          const reusable = index === text.count - 1 || reuseFlags !== 0;
          if (length) {
            requireDoc(index !== 0 || start === 0, "invalid-story-data", "Textbox descriptor coverage does not start at zero");
            if (index === text.count - 1) requireDoc(start === length - 1, "invalid-story-data", "Textbox final spare does not follow its source content");
            else requireDoc(end > start && end < length && (reusable ? end - start === 1 : end - start > 1) && source.storage.text.charCodeAt(story.start + end - 1) === 13, "invalid-story-data", "Invalid textbox content interval or missing source separator");
          } else requireDoc(reusable, "invalid-story-data", "Empty textbox subdocument has an active descriptor");
          entries.push({
            index,
            start,
            end,
            reuseFlags,
            reusable,
            data: [view.u32(at), view.u32(at + 4)],
            destination: view.u32(at + 10),
            shapeId: view.u32(at + 14),
            undoTextId: view.u32(at + 18)
          });
        }
        for (let index = 0; index < display.count; index++) {
          const view = display.view, at = (display.count + 1) * 4 + index * 6;
          breaks.push({
            index,
            start: view.u32(index * 4),
            end: view.u32((index + 1) * 4),
            textboxIndex: view.u16(at),
            dependency: view.u16(at + 2) << 16 >> 16,
            flags: view.u16(at + 4)
          });
        }
        return {
          kind,
          entries,
          breaks,
          textTerminalCp: text.terminalCp,
          breakTerminalCp: display.terminalCp
        };
      })
    };
  }

  // node_modules/@quirekit/lit-doc/dist/errors-DHdi9UE1.mjs
  init_limits_CKhYcXrZ();
  var wordNamespace = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";
  var defaults2 = {
    maxXmlNodes: 5e5,
    maxXmlCodeUnits: 16 * 1024 * 1024,
    maxDiagnostics: 1e3
  };
  var hard = {
    maxXmlNodes: 2e6,
    maxXmlCodeUnits: 64 * 1024 * 1024,
    maxDiagnostics: 1e4
  };
  function createProjectionContext(options, source) {
    requireDoc(options.lossPolicy === void 0 || options.lossPolicy === "strict" || options.lossPolicy === "best-effort", "invalid-input", "Invalid DOC loss policy");
    const limits = {
      ...defaults2,
      ...options.outputLimits
    };
    for (const key of Object.keys(defaults2)) requireDoc(Number.isSafeInteger(limits[key]) && limits[key] >= 1 && limits[key] <= hard[key], "invalid-input", `Invalid DOC output limit ${key}`);
    const report = {
      route: "doc-ooxml-docx",
      lossPolicy: options.lossPolicy ?? "best-effort",
      lossy: false,
      diagnostics: [],
      source,
      output: {
        xmlNodes: 0,
        xmlCodeUnits: 0
      }
    };
    const diagnostics = report.diagnostics;
    const repeated = /* @__PURE__ */ new Map();
    const context = {
      report,
      diagnose(diagnostic) {
        const key = JSON.stringify([
          diagnostic.code,
          diagnostic.kind,
          diagnostic.source,
          diagnostic.message
        ]);
        const prior = repeated.get(key);
        if (prior) {
          prior.occurrences = (prior.occurrences ?? 1) + 1;
          return;
        }
        requireDoc(diagnostics.length < limits.maxDiagnostics, "limit-exceeded", "DOC conversion diagnostic limit exceeded");
        diagnostics.push(diagnostic);
        repeated.set(key, diagnostic);
        if (diagnostic.kind === "loss" || diagnostic.kind === "approximation") report.lossy = true;
      },
      element(name, attributes = {}, children = []) {
        const preserveSpace = name === "t" || name === "instrText" || name === "delText" || name === "delInstrText";
        if (preserveSpace) report.output.xmlNodes++;
        const result = context.xml({
          namespaceUri: wordNamespace,
          localName: name,
          prefix: "w",
          attributes: Object.entries(attributes).map(([localName, value]) => ({
            namespaceUri: wordNamespace,
            localName,
            prefix: "w",
            value
          })),
          children
        });
        return preserveSpace ? {
          ...result,
          attributes: [...result.attributes, {
            namespaceUri: "http://www.w3.org/XML/1998/namespace",
            localName: "space",
            prefix: "xml",
            value: "preserve"
          }]
        } : result;
      },
      xml(element) {
        report.output.xmlNodes += 1 + element.attributes.length;
        requireDoc(report.output.xmlNodes <= limits.maxXmlNodes, "limit-exceeded", "DOC conversion XML node limit exceeded");
        function clean3(value) {
          report.output.xmlCodeUnits += value.length;
          requireDoc(report.output.xmlCodeUnits <= limits.maxXmlCodeUnits, "limit-exceeded", "DOC conversion XML text limit exceeded");
          const invalid = /[^\u0009\u000a\u000d\u0020-\ud7ff\ue000-\ufffd\u{10000}-\u{10ffff}]/gu;
          if (!invalid.test(value)) return value;
          context.diagnose({
            code: "invalid-xml-character-replaced",
            kind: "loss",
            source: `xml:${element.localName}`,
            message: "Forbidden XML controls or lone surrogates are replaced with U+FFFD."
          });
          return value.replace(invalid, "\uFFFD");
        }
        return {
          ...element,
          attributes: element.attributes.map((attribute2) => ({
            ...attribute2,
            value: typeof attribute2.value === "object" ? attribute2.value : clean3(String(attribute2.value))
          })),
          children: element.children.map((child) => typeof child === "string" ? clean3(child) : child)
        };
      }
    };
    return context;
  }
  var DocConversionError = class extends Error {
    /** Stable conversion failure category. */
    code = "conversion-loss";
    /** Complete decisions collected before strict admission. */
    report;
    /**
    * Creates an explicit loss rejection without retaining input or generated package bytes.
    * @param report - Source projection decisions and original denominators.
    */
    constructor(report) {
      super("DOC conversion would lose or approximate unsupported source semantics");
      this.name = "DocConversionError";
      this.report = report;
    }
  };

  // node_modules/@quirekit/lit-doc/dist/api-C4RcGCBs.mjs
  var import_saxes = __toESM(require_saxes(), 1);
  function readStoryFormatting(source, story, limits = source.limits) {
    const { word, table, header, storage, context, paragraphStyles } = source;
    const paragraphs = readParagraphRecords(word, table, header, storage, limits, story, source.allocations.paragraphs, context.recoverProperties ? context.diagnostics : void 0);
    const paragraphFields = paragraphs.map(() => /* @__PURE__ */ new Set());
    const paragraphNumbering = [];
    const paragraphFormats = readParagraphFormats(storage, paragraphs, context, limits, paragraphFields, paragraphNumbering, paragraphStyles);
    const sources = readCharacterSources(word, table, header, storage, paragraphs, limits, source.allocations.characterRuns, context.diagnostics);
    const runFields = sources.map(() => /* @__PURE__ */ new Set());
    const runToggleModes = sources.map(() => /* @__PURE__ */ new Map());
    const runOperations = [];
    const runs = resolveCharacterFormats(sources, storage, paragraphs, context, limits, runFields, runToggleModes, runOperations, paragraphFormats);
    const runRevisions = readRevisionRuns(runs, runOperations, context.reader);
    return {
      ...source,
      paragraphs,
      paragraphFormats,
      paragraphFields,
      paragraphNumbering,
      runs,
      runFields,
      runToggleModes,
      runOperations,
      runRevisions
    };
  }
  function readStorySource(source, story, limits = source.limits) {
    const content = readStoryFormatting(source, story, limits);
    const { table, header, storage, context, paragraphs } = content;
    const tableRowOperations = /* @__PURE__ */ new Map();
    const { tables, diagnostics } = readTables(table, header, storage, paragraphs, context.reader, limits, tableRowOperations, 0, source.allocations.tables, context.recoverProperties);
    context.diagnostics.push(...diagnostics.filter((diagnostic) => [
      "implicit-table-depth",
      "redundant-nested-table-frame",
      "table-extension-omitted"
    ].includes(diagnostic.code)));
    return {
      ...content,
      tables,
      tableRowOperations,
      topTables: tables.flatMap((value, index) => value.parent ? [] : [{
        index,
        start: value.start,
        end: value.end
      }])
    };
  }
  function createFieldState(limits) {
    return {
      indexes: /* @__PURE__ */ new Map(),
      indexed: { remaining: limits.maxFields },
      projected: { remaining: limits.maxFields },
      cells: /* @__PURE__ */ new WeakMap()
    };
  }
  function conversionFieldIndex(source, start, end) {
    const story = source.header.stories.find((story2) => story2.start <= start && start < story2.end && end <= story2.end);
    requireDoc(story, "invalid-field-data", "Field scope has no owning source document part");
    const state = source.fieldState;
    let value = state.indexes.get(story.kind);
    if (!value) {
      try {
        const index = readFieldIndex(source.table, source.header, source.storage, story, source.limits, state.indexed);
        value = {
          source: index,
          begins: new Map(index.entries.map((entry) => [entry.start, entry])),
          separators: new Map(index.entries.flatMap((entry) => entry.separator === null ? [] : [[entry.separator, entry]])),
          ends: new Map(index.entries.map((entry) => [entry.end - 1, entry]))
        };
      } catch (error) {
        if (!(error instanceof DocReadError) || error.code !== "invalid-field-data") throw error;
        value = error;
      }
      state.indexes.set(story.kind, value);
    }
    if (value instanceof DocReadError) throw value;
    return value;
  }
  function fieldParagraphCells(source) {
    let cells = source.fieldState.cells.get(source);
    if (!cells) {
      const result = /* @__PURE__ */ new Map();
      for (const table of source.tables) for (const row of table.rows) for (const cell of row.cells) for (const block of cell.blocks) if (block.kind === "paragraph") result.set(block.index, cell);
      cells = result;
      source.fieldState.cells.set(source, cells);
    }
    return cells;
  }
  function createConversionSource(source, recover = false) {
    const { container, word, table, header, storage, limits } = source;
    const data = container.readRootStream("Data");
    const context = createFormattingContext(table, data, header, limits, true, recover);
    const range = header.records[15];
    const fonts2 = readFontRecords(new ByteView(table, "invalid-formatting-data").slice(range.offset, range.length));
    const paragraphStyles = createParagraphStyles(context, limits, true);
    const allocations = {
      paragraphs: { remaining: limits.maxParagraphs },
      characterRuns: { remaining: limits.maxCharacterRuns },
      tables: { remaining: limits.maxTables }
    };
    return readStorySource({
      ...source,
      data,
      context,
      fonts: fonts2,
      paragraphStyles,
      allocations,
      revisionState: { nextId: 0 },
      fieldState: createFieldState(limits),
      bookmarkState: {
        source: readBookmarkRecords(table, header, limits, context.diagnostics),
        attempted: /* @__PURE__ */ new Set()
      }
    }, header.stories[0]);
  }
  function projectSourceDiagnostics(diagnostics, context) {
    for (const diagnostic of diagnostics) context.diagnose({
      ...diagnostic,
      kind: [
        "cfb-stream-truncated",
        "cfb-directory-recovered",
        "cfb-flat-directory-recovered"
      ].includes(diagnostic.code) ? "loss" : "compatibility",
      source: "container"
    });
  }
  function finishDocumentBookmarks(source, context) {
    for (const entry of source.bookmarkState.source.entries) if (!source.bookmarkState.attempted.has(entry.index)) context.diagnose({
      code: "bookmark-story-unprojected",
      kind: "loss",
      source: "bookmark",
      start: entry.start,
      end: entry.end,
      message: "This complete bookmark belongs to an unconverted Story or a source endpoint without a projected paragraph carrier; both markers are omitted."
    });
  }
  var sourceRefusals$2 = /* @__PURE__ */ new Set([
    "invalid-story-data",
    "invalid-paragraph-data",
    "invalid-formatting-data",
    "unsupported-formatting",
    "invalid-table-data",
    "unsupported-table",
    "invalid-field-data",
    "unsupported-field",
    "invalid-comment-data"
  ]);
  function recoverStorySource(error, context) {
    return error instanceof DocReadError && sourceRefusals$2.has(error.code) && context.report.lossPolicy === "best-effort";
  }
  function findSourceInterval(records, position2) {
    let lower = 0;
    let upper = records.length;
    while (lower < upper) {
      const middle = Math.floor((lower + upper) / 2);
      if (records[middle].end <= position2) lower = middle + 1;
      else upper = middle;
    }
    return lower;
  }
  function readStoryTables(source, stories, refusals, context) {
    const tables = [];
    const tableRowOperations = /* @__PURE__ */ new Map();
    for (const story of stories) {
      if (story.start === story.end) continue;
      try {
        const start = findSourceInterval(source.paragraphs, story.start);
        const end = findSourceInterval(source.paragraphs, story.end);
        requireDoc(source.paragraphs[start]?.start === story.start && source.paragraphs[end - 1]?.end === story.end, "invalid-story-data", "Story boundaries split canonical paragraphs");
        const rows = /* @__PURE__ */ new Map();
        const topology = readTables(source.table, source.header, source.storage, source.paragraphs.slice(start, end), source.context.reader, source.limits, rows, start, source.allocations.tables, source.context.recoverProperties);
        source.context.diagnostics.push(...topology.diagnostics.filter((diagnostic) => ["implicit-table-depth", "table-extension-omitted"].includes(diagnostic.code)));
        const offset = tables.length;
        for (const table of topology.tables) {
          if (table.parent) table.parent.tableIndex += offset;
          for (const row of table.rows) for (const cell of row.cells) for (const block of cell.blocks) if (block.kind === "table") block.index += offset;
        }
        tables.push(...topology.tables);
        for (const [start2, operations] of rows) tableRowOperations.set(start2, operations);
      } catch (error) {
        if (!recoverStorySource(error, context)) throw error;
        refusals.set(story.start, error);
      }
    }
    return {
      ...source,
      tables,
      tableRowOperations,
      topTables: tables.flatMap((value, index) => value.parent ? [] : [{
        index,
        start: value.start,
        end: value.end
      }])
    };
  }
  function readHeaderFooterInput(source, context) {
    const aggregate = source.header.stories[2];
    const refusals = /* @__PURE__ */ new Map();
    const diagnostics = [];
    let directory;
    try {
      directory = readHeaderFooterRecords(source.table, source.header, source.storage, source.limits, diagnostics);
    } catch (error) {
      if (!recoverStorySource(error, context)) throw error;
      context.diagnose({
        code: "header-footer-directory-unprojected",
        kind: "loss",
        source: "story:header",
        start: aggregate.start,
        end: aggregate.end,
        message: `Header/footer directory is omitted (${error.code}: ${error.message}).`
      });
      return {
        directory: null,
        content: null,
        refusals
      };
    }
    for (const diagnostic of diagnostics) context.diagnose({
      ...diagnostic,
      kind: "compatibility",
      source: "story:header"
    });
    if (directory.separators.some((range) => range.start < range.contentEnd)) context.diagnose({
      code: "note-separators-unprojected",
      kind: "loss",
      source: "story:header",
      start: aggregate.start,
      end: directory.stories[0].start,
      message: "Footnote and endnote separator stories require their note owners and are not yet projected."
    });
    if (!directory.stories.some((range) => range.start < range.contentEnd)) return {
      directory,
      content: null,
      refusals
    };
    try {
      const formatting = readStoryFormatting(source, aggregate);
      return {
        directory,
        content: readStoryTables(formatting, directory.stories, refusals, context),
        refusals
      };
    } catch (error) {
      if (!recoverStorySource(error, context)) throw error;
      context.diagnose({
        code: "header-footer-source-unprojected",
        kind: "loss",
        source: "story:header",
        start: aggregate.start,
        end: aggregate.end,
        message: `Header/footer source formatting could not be resolved (${error.code}: ${error.message}).`
      });
      return {
        directory,
        content: null,
        refusals
      };
    }
  }
  function tablePositionProperties(table, context) {
    const position2 = table.identity.position;
    if (!position2) return [];
    const attributes = {
      horzAnchor: position2.horizontalAnchor === "column" ? "text" : position2.horizontalAnchor,
      vertAnchor: position2.verticalAnchor === "paragraph" ? "text" : position2.verticalAnchor,
      leftFromText: position2.leftFromText,
      rightFromText: position2.rightFromText,
      topFromText: position2.topFromText,
      bottomFromText: position2.bottomFromText
    };
    if ("offset" in position2.horizontal) attributes.tblpX = position2.horizontal.offset + 1;
    else attributes.tblpXSpec = position2.horizontal.alignment;
    if ("offset" in position2.vertical) attributes.tblpY = position2.vertical.offset + 1;
    else attributes.tblpYSpec = position2.vertical.alignment;
    if ("offset" in position2.horizontal || "offset" in position2.vertical) context.diagnose({
      code: "table-position-offset-compatibility",
      kind: "compatibility",
      source: "table",
      start: table.start,
      end: table.end,
      message: "Numeric table offsets retain their stored integer to match native Word DOCX output, one twip above the specified plus-one decoded distance."
    });
    if (table.parent || "alignment" in position2.vertical && position2.vertical.alignment === "inline") context.diagnose({
      code: "table-floating-position-host-limit",
      kind: "host-limit",
      source: "table",
      start: table.start,
      end: table.end,
      message: "Nested floating tables and the inline vertical sentinel retain their complete OOXML tuple; Classic placement requires separate admission."
    });
    return [context.element("tblpPr", attributes), context.element("tblOverlap", { val: position2.allowOverlap ? "overlap" : "never" })];
  }
  function effectiveRowBorders(operations) {
    let oldBorder, newBorder;
    for (const op of operations) {
      if (op.opcode === 54803) newBorder = op;
      if (op.opcode === 54789) oldBorder = op;
    }
    return newBorder ?? oldBorder;
  }
  function applyRowAppearance(operation, effective, table) {
    const { opcode, operand } = operation;
    if (opcode === 54789 || opcode === 54803) {
      if (operation !== effective) return true;
      const modern = opcode === 54803, size = modern ? 8 : 4;
      if (operand.length !== 1 + 6 * size || operand[0] !== 6 * size) return false;
      try {
        table.borders = Array.from({ length: 6 }, (_, index) => readLineBorder(operand.subarray(1 + index * size, 1 + (index + 1) * size), modern));
      } catch (error) {
        if (error instanceof DocReadError) return false;
        throw error;
      }
      return true;
    }
    if (opcode !== 54836 || operand.length !== 7 || operand[0] !== 6 || operand[1] !== 0 || operand[2] !== 1) return false;
    const mask = operand[3], unit = operand[4], value = new ByteView(operand, "invalid-table-data").u16(5);
    if (mask > 15 || unit !== 0 && unit !== 3 || value > 31680) return false;
    for (let side = 0; side < 4; side++) {
      if (!(mask & 1 << side)) continue;
      table.margins ??= [];
      table.margins[side] = unit === 0 ? {
        type: "nil",
        value: 0
      } : {
        type: "dxa",
        value
      };
    }
    return true;
  }
  function cellBorder(bytes, modern) {
    if (bytes.subarray(modern ? 4 : 0).every((byte) => byte === 255)) return { val: "nil" };
    try {
      return readLineBorder(bytes, modern);
    } catch (error) {
      if (error instanceof DocReadError) return void 0;
      throw error;
    }
  }
  function readInitialCellBorders(bytes, cell) {
    for (let side = 0; side < 4; side++) {
      const raw = bytes.subarray(4 + side * 4, 8 + side * 4);
      if (raw.every((byte) => byte === 0)) continue;
      const line = cellBorder(raw, false);
      if (line) (cell.borders ??= [])[side] = line;
      else cell.unprojectedBorderMask |= 1 << side;
    }
  }
  function applyCellBorders(operation, cells, reader) {
    const { opcode, operand } = operation;
    const view = new ByteView(operand, "invalid-table-data");
    if (opcode >= 54810 && opcode <= 54813) {
      if (operand[0] !== cells.length * 4 || operand.length !== 1 + cells.length * 4) return false;
      const side = opcode - 54810;
      reader.consume(cells.length);
      for (let i2 = 4; i2 < operand.length; i2 += 4) if (operand[i2] !== 0 && operand[i2] !== 255) return false;
      cells.forEach((cell, index) => {
        if ((cell.modernBorderMask ?? 0) & 1 << side) return;
        const raw = view.u32(1 + index * 4);
        const border = cell.borders?.[side];
        if (raw === 4294967295) {
          (cell.borders ??= [])[side] = { val: "nil" };
          cell.unprojectedBorderMask &= ~(1 << side);
        } else if (border && border.val !== "nil" && border.val !== "none") border.color = colorRefValue(raw);
        else if (!border && raw >>> 24 === 0) cell.unprojectedBorderMask |= 1 << side;
      });
      return true;
    }
    const modern = opcode === 54831;
    if (!modern && opcode !== 54816) return false;
    const length = modern ? 11 : 7;
    if (operand[0] !== length || operand.length !== length + 1) return false;
    const first = operand[1], end = operand[2], mask = operand[3];
    if (first > end || end > cells.length || mask > 63 || !modern && mask > 15) return false;
    const line = cellBorder(operand.subarray(4), modern);
    if (!line) return false;
    reader.consume((end - first) * 6);
    for (let i2 = first; i2 < end; i2++) {
      const cell = cells[i2];
      const applicable = modern ? mask : mask & ~(cell.modernBorderMask ?? 0);
      cell.unprojectedBorderMask &= ~applicable;
      for (let side = 0; side < 6; side++) if (applicable & 1 << side) (cell.borders ??= [])[side] = { ...line };
      if (modern) cell.modernBorderMask = (cell.modernBorderMask ?? 0) | mask;
    }
    return true;
  }
  var directions = /* @__PURE__ */ new Map([
    [0, "lrTb"],
    [1, "tbRl"],
    [3, "btLr"],
    [4, "lrTbV"],
    [5, "tbRlV"]
  ]);
  function direction(code) {
    const value = directions.get(code);
    requireDoc(value, "invalid-table-data", "Invalid table cell text flow");
    return value;
  }
  function vertical(code) {
    requireDoc(code === 0 || code === 1 || code === 3, "invalid-table-data", "Invalid source vertical merge role");
    return code === 0 ? "none" : code === 1 ? "continue" : "restart";
  }
  function alignment(code) {
    requireDoc(code <= 2, "invalid-table-data", "Invalid table cell vertical alignment");
    return [
      "top",
      "center",
      "bottom"
    ][code];
  }
  function defaultSourceCell() {
    return {
      horizontal: "none",
      vertical: "none",
      width: null,
      textDirection: "lrTb",
      verticalAlign: "top",
      fitText: false,
      noWrap: false,
      hideMark: false,
      fields: /* @__PURE__ */ new Set(),
      unprojectedBorderMask: 0
    };
  }
  function readInitialCell(bytes) {
    const source = new ByteView(bytes ?? /* @__PURE__ */ new Uint8Array(20), "invalid-table-data");
    const flags = source.u16(0);
    const cell = {
      horizontal: (flags & 3) === 0 ? "none" : (flags & 3) === 1 ? "continue" : "restart",
      vertical: vertical(flags >>> 5 & 3),
      width: tableWidth(flags >>> 9 & 7, source.u16(2)),
      textDirection: direction(flags >>> 2 & 7),
      verticalAlign: alignment(flags >>> 7 & 3),
      fitText: !!(flags & 4096),
      noWrap: !!(flags & 8192),
      hideMark: !!(flags & 16384),
      fields: /* @__PURE__ */ new Set([
        "width",
        "textDirection",
        "verticalAlign",
        "fitText",
        "noWrap",
        "hideMark"
      ]),
      unprojectedBorderMask: 0
    };
    if (bytes) readInitialCellBorders(bytes, cell);
    return cell;
  }
  function applyCellFormat(operation, row, reader) {
    const { opcode, operand } = operation;
    const source = new ByteView(operand, "invalid-table-data");
    if (opcode === 54827) {
      requireDoc(source.u8(0) === 2 && source.u8(1) < row.cells.length, "invalid-table-data", "Invalid vertical merge operand");
      row.cells[source.u8(1)].vertical = vertical(source.u8(2));
      return true;
    }
    if (![
      22052,
      22053,
      30249,
      54828,
      54837,
      63030,
      54841,
      54850
    ].includes(opcode)) return false;
    const [first, end] = tableCellRange(source, opcode >>> 13 === 6 ? 1 : 0, row.cells.length);
    reader.consume(end - first);
    for (let index = first; index < end; index++) {
      const cell = row.cells[index];
      if (opcode === 22052) cell.horizontal = index === first ? "restart" : "continue";
      else if (opcode === 22053) cell.horizontal = "none";
      else if (opcode === 30249) {
        cell.textDirection = direction(source.u16(2));
        cell.fields.add("textDirection");
      } else if (opcode === 54828) {
        cell.verticalAlign = alignment(source.u8(3));
        cell.fields.add("verticalAlign");
      } else if (opcode === 54837) {
        cell.width = tableWidth(source.u8(3), source.u16(4));
        cell.fields.add("width");
      } else if (opcode === 63030) {
        cell.fitText = tableBoolean(source.u8(2));
        cell.fields.add("fitText");
      } else if (opcode === 54841) {
        cell.noWrap = tableBoolean(source.u8(3));
        cell.fields.add("noWrap");
      } else {
        cell.hideMark = tableBoolean(source.u8(3));
        cell.fields.add("hideMark");
      }
    }
    return true;
  }
  var patterns = {
    0: "clear",
    1: "solid",
    2: "pct5",
    3: "pct10",
    4: "pct20",
    5: "pct25",
    6: "pct30",
    7: "pct40",
    8: "pct50",
    9: "pct60",
    10: "pct70",
    11: "pct75",
    12: "pct80",
    13: "pct90",
    14: "horzStripe",
    15: "vertStripe",
    16: "reverseDiagStripe",
    17: "diagStripe",
    18: "horzCross",
    19: "diagCross",
    20: "thinHorzStripe",
    21: "thinVertStripe",
    22: "thinReverseDiagStripe",
    23: "thinDiagStripe",
    24: "thinHorzCross",
    25: "thinDiagCross",
    37: "pct12",
    38: "pct15",
    43: "pct35",
    44: "pct37",
    46: "pct45",
    49: "pct55",
    51: "pct62",
    52: "pct65",
    57: "pct85",
    58: "pct87",
    60: "pct95",
    65535: "nil"
  };
  function shadingPattern(pattern) {
    return patterns[pattern];
  }
  function applyRawCellShading(operation, cells, reader) {
    const { opcode, operand } = operation;
    if (opcode < 54896 || opcode > 54898) return false;
    const first = (opcode - 54896) * 22, count = (operand.length - 1) / 10;
    if (operand[0] !== operand.length - 1 || !Number.isInteger(count) || count > Math.min(22, 63 - first) || count > 0 && first + count > cells.length) return false;
    reader.consume(count);
    const view = new ByteView(operand, "invalid-table-data");
    let complete = true;
    for (let i2 = 0; i2 < count; i2++) {
      const offset = 1 + i2 * 10;
      const foreground = view.u32(offset), background = view.u32(offset + 4);
      const val = shadingPattern(view.u16(offset + 8));
      const cell = cells[first + i2];
      if (val === "nil" && foreground === 4294967295 && background === 4294967295) delete cell.shading;
      else if (val && [0, 255].includes(foreground >>> 24) && [0, 255].includes(background >>> 24)) cell.shading = {
        val,
        color: colorRefValue(foreground),
        fill: colorRefValue(background)
      };
      else {
        delete cell.shading;
        complete = false;
      }
    }
    return complete;
  }
  function applyRowDefinition(change, row, reader) {
    reader.consume(change.count * 8 + 1);
    if (change.kind === "initial") {
      row.edges = [...change.edges];
      row.cells = Array.from({ length: change.count }, (_, index) => readInitialCell(change.cells[index]));
    } else if (change.kind === "insert") {
      const origin = row.edges[change.at];
      const added = change.inserted * change.width;
      row.edges = [
        ...row.edges.slice(0, change.at),
        ...Array.from({ length: change.inserted }, (_, index) => origin + index * change.width),
        ...row.edges.slice(change.at).map((value) => value + added)
      ];
      row.cells.splice(change.at, 0, ...Array.from({ length: change.inserted }, defaultSourceCell));
    } else {
      row.edges.splice(change.first, change.end - change.first);
      row.cells.splice(change.first, change.end - change.first);
    }
  }
  function readRowFormat(operations, reader) {
    hasTablePropertyRevision(operations);
    const row = {
      edges: [0],
      cells: [],
      table: {
        width: null,
        indent: null,
        alignment: "start",
        layout: "fixed"
      },
      height: null,
      cantSplit: null,
      header: null,
      before: null,
      after: null,
      left: null,
      gapHalf: 0,
      unsupportedOpcodes: []
    };
    const modernSplit = operations.some((operation) => operation.opcode === 13414);
    reader.consume(operations.length);
    const borders = effectiveRowBorders(operations);
    for (const operation of operations) {
      const change = readRowDefinitionChange(operation, row.cells.length);
      if (change) {
        applyRowDefinition(change, row, reader);
        continue;
      }
      const { opcode, operand } = operation;
      if ((opcode >>> 10 & 7) !== 5) continue;
      const source = new ByteView(operand, "invalid-table-data");
      if (applyRowAppearance(operation, borders, row.table) || applyCellFormat(operation, row, reader) || applyCellBorders(operation, row.cells, reader) || applyRawCellShading(operation, row.cells, reader)) continue;
      if (opcode === 30243) {
        const [first, end] = tableCellRange(source, 0, row.cells.length);
        const width2 = tableDistance(source.u16(2));
        requireDoc(width2 >= 0, "invalid-table-data", "Negative physical column width");
        const edges = [...row.edges];
        let delta = 0;
        for (let index = first; index < end; index++) {
          delta += width2 - (row.edges[index + 1] - row.edges[index]);
          edges[index + 1] = row.edges[index + 1] + delta;
        }
        for (let index = end + 1; index < edges.length; index++) edges[index] = row.edges[index] + delta;
        reader.consume(edges.length);
        row.edges = edges;
      } else if (opcode === 38401) row.left = tableDistance(source.u16(0));
      else if (opcode === 38402) {
        row.gapHalf = tableDistance(source.u16(0));
        requireDoc(row.gapHalf >= 0, "invalid-table-data", "Negative source gap-half offset");
      } else if (opcode === 13315 || opcode === 13414) {
        const value = tableBoolean(source.u8(0));
        if (opcode === 13414 || !modernSplit) row.cantSplit = value;
      } else if (opcode === 13316) row.header = tableBoolean(source.u8(0));
      else if (opcode === 37895) {
        const value = tableDistance(source.u16(0));
        row.height = {
          value: Math.abs(value),
          rule: value === 0 ? "auto" : value < 0 ? "exact" : "atLeast"
        };
      } else if (opcode === 62996) row.table.width = tableWidth(source.u8(0), source.u16(1));
      else if (opcode === 63073) row.table.indent = tableWidth(source.u8(0), source.u16(1), true);
      else if (opcode === 62999) row.before = tableWidth(source.u8(0), source.u16(1));
      else if (opcode === 63e3) row.after = tableWidth(source.u8(0), source.u16(1));
      else if (opcode === 13845) row.table.layout = tableBoolean(source.u8(0)) ? "autofit" : "fixed";
      else if (opcode === 21504 || opcode === 21642) {
        const value = source.u16(0);
        requireDoc(value <= 2, "invalid-table-data", "Invalid table justification");
        row.table.alignment = (opcode === 21504 ? [
          "left",
          "center",
          "right"
        ] : [
          "start",
          "center",
          "end"
        ])[value];
      } else if (![
        22027,
        22116,
        29801,
        54887,
        13928
      ].includes(opcode) && !tablePositionOpcodes.has(opcode)) row.unsupportedOpcodes.push(opcode);
    }
    if (row.left !== null) {
      const shift = row.left - row.gapHalf - row.edges[0];
      row.edges = row.edges.map((value) => value + shift);
    }
    row.unsupportedOpcodes = [...new Set(row.unsupportedOpcodes)].sort((left, right) => left - right);
    return row;
  }
  function compileTableGeometry(table, source) {
    return unifyTableGeometry(table.rows.map((row) => {
      const operations = source.tableRowOperations.get(row.markerStart);
      if (!operations) throw new Error("Missing captured source table-row authority");
      const format = readRowFormat(operations, source.context.reader);
      requireDoc(format.cells.length === row.cells.length && format.edges.length === row.cells.length + 1, "invalid-table-data", "Source formatting and table membership disagree");
      return format;
    }), source.context.reader);
  }
  function unifyTableGeometry(rows, reader) {
    requireDoc(rows.length > 0, "invalid-table-data", "Table geometry requires a nonempty row collection");
    reader.consume(rows.reduce((sum, row) => sum + row.edges.length, 0));
    for (const row of rows) {
      requireDoc(row.cells.length > 0 && row.edges.length === row.cells.length + 1, "invalid-table-data", "Invalid row geometry shape");
      requireDoc(row.edges.every((value, index) => Number.isSafeInteger(value) && Math.abs(value) <= 31680 && (index === 0 || value > row.edges[index - 1])), "unsupported-table", "Zero-width or out-of-range table grid intervals require a dedicated projection");
      requireDoc(!row.table.indent || row.table.indent.type === "nil" || row.table.indent.type === "dxa", "unsupported-table", "Preferred table indent has no admitted OOXML interpretation");
    }
    const coordinates = [...new Set(rows.flatMap((row) => row.edges))].sort((left, right) => left - right);
    const indexes = new Map(coordinates.map((value, index) => [value, index]));
    const grid = coordinates.slice(1).map((value, index) => value - coordinates[index]);
    let headerPrefix = true;
    let previousVertical = /* @__PURE__ */ new Set();
    const compiled = [];
    for (const row of rows) {
      const spans = row.cells.map((_, index) => indexes.get(row.edges[index + 1]) - indexes.get(row.edges[index]));
      let horizontal = false;
      const vertical2 = /* @__PURE__ */ new Set();
      row.cells.forEach((cell, index) => {
        const key = `${indexes.get(row.edges[index])}:${spans[index]}`;
        requireDoc(cell.horizontal !== "continue" || horizontal, "invalid-table-data", "Horizontal continuation has no preceding source owner");
        horizontal = cell.horizontal !== "none";
        if (cell.vertical === "continue") requireDoc(previousVertical.has(key), "invalid-table-data", "Vertical continuation has no matching adjacent source owner");
        if (cell.vertical !== "none") vertical2.add(key);
      });
      previousVertical = vertical2;
      const header = row.header === null ? null : headerPrefix && row.header;
      headerPrefix = header === true;
      compiled.push({
        source: row,
        spans,
        header,
        before: indexes.get(row.edges[0]),
        after: grid.length - indexes.get(row.edges[row.edges.length - 1])
      });
    }
    return {
      origin: coordinates[0],
      end: coordinates[coordinates.length - 1],
      grid,
      rows: compiled
    };
  }
  var sides$1 = [
    "top",
    "left",
    "bottom",
    "right",
    "insideH",
    "insideV"
  ];
  function tableDefaults(rows) {
    const first = rows[0]?.source.table;
    if (!first) return void 0;
    const { borders, margins, ...base } = first;
    const sharedBorders = borders && rows.every((row) => row.source.table.borders !== void 0);
    const sharedMargins = margins?.map((margin, side) => rows.every((row) => row.source.table.margins?.[side]) ? margin : void 0);
    return {
      ...base,
      ...sharedBorders ? { borders } : {},
      ...sharedMargins?.some(Boolean) ? { margins: sharedMargins } : {}
    };
  }
  function tablePropertySignature(format) {
    const margins = sides$1.slice(0, 4).map((_, side) => format.margins?.[side]);
    return JSON.stringify([
      format.width,
      format.indent,
      format.alignment,
      format.layout,
      format.borders,
      margins
    ]);
  }
  function width(name, value, context) {
    return context.element(name, {
      w: value.value,
      type: value.type
    });
  }
  function tableProperties(format, origin, context) {
    const children = [];
    if (format.width) children.push(width("tblW", format.width, context));
    children.push(context.element("jc", { val: format.alignment }));
    const indent = format.indent && format.indent.type !== "nil" ? format.indent : {
      type: "dxa",
      value: origin
    };
    children.push(width("tblInd", indent, context));
    if (format.borders) children.push(context.element("tblBorders", {}, format.borders.map((line, index) => context.element(sides$1[index], line))));
    children.push(context.element("tblLayout", { type: format.layout }));
    if (format.margins) children.push(context.element("tblCellMar", {}, format.margins.flatMap((margin, index) => margin ? [width(sides$1[index], margin, context)] : [])));
    return children;
  }
  function rowProperties(row, geometry, context) {
    const e = context.element, source = row.source;
    const children = [];
    if (row.before) children.push(e("gridBefore", { val: row.before }));
    if (row.after) children.push(e("gridAfter", { val: row.after }));
    if (source.before && source.before.type !== "nil") children.push(width("wBefore", source.before, context));
    else if (row.before) children.push(width("wBefore", {
      type: "dxa",
      value: source.edges[0] - geometry.origin
    }, context));
    if (source.after && source.after.type !== "nil") children.push(width("wAfter", source.after, context));
    else if (row.after) children.push(width("wAfter", {
      type: "dxa",
      value: geometry.end - source.edges[source.edges.length - 1]
    }, context));
    if (source.cantSplit !== null) children.push(e("cantSplit", { val: source.cantSplit ? "1" : "0" }));
    if (source.height) children.push(e("trHeight", {
      val: source.height.value,
      hRule: source.height.rule
    }));
    if (row.header !== null) children.push(e("tblHeader", { val: row.header ? "1" : "0" }));
    return children;
  }
  function cellProperties(cell, span, context) {
    const e = context.element, children = [];
    if (cell.fields.has("width") && cell.width) children.push(width("tcW", cell.width, context));
    if (span > 1) children.push(e("gridSpan", { val: span }));
    if (cell.horizontal !== "none") children.push(e("hMerge", { val: cell.horizontal }));
    if (cell.vertical !== "none") children.push(e("vMerge", { val: cell.vertical }));
    if (cell.borders?.some(Boolean)) {
      const cellSides = [
        "top",
        "left",
        "bottom",
        "right",
        "tl2br",
        "tr2bl"
      ];
      children.push(e("tcBorders", {}, cell.borders.flatMap((line, index) => line ? [e(cellSides[index], line)] : [])));
    }
    if (cell.shading) children.push(e("shd", { ...cell.shading }));
    if (cell.fields.has("noWrap")) children.push(e("noWrap", { val: cell.noWrap ? "1" : "0" }));
    if (cell.fields.has("textDirection")) children.push(e("textDirection", { val: cell.textDirection }));
    if (cell.fields.has("fitText")) children.push(e("tcFitText", { val: cell.fitText ? "1" : "0" }));
    if (cell.fields.has("verticalAlign")) children.push(e("vAlign", { val: cell.verticalAlign }));
    if (cell.fields.has("hideMark")) children.push(e("hideMark", { val: cell.hideMark ? "1" : "0" }));
    return children;
  }
  var sourceRefusals$1 = /* @__PURE__ */ new Set([
    "invalid-table-data",
    "unsupported-table",
    "invalid-formatting-data",
    "unsupported-formatting"
  ]);
  function projectSourceTable(source, index, blocks, context) {
    const table = source.tables[index], e = context.element;
    let geometry;
    try {
      geometry = compileTableGeometry(table, source);
    } catch (error) {
      if (!(error instanceof DocReadError) || !sourceRefusals$1.has(error.code) || context.report.lossPolicy !== "best-effort") throw error;
      geometry = null;
      context.diagnose({
        code: "table-geometry-unprojected",
        kind: "loss",
        source: "table",
        start: table.start,
        end: table.end,
        message: `Optional table geometry and merge properties are omitted (${error.code}: ${error.message}); verified source rows and cells are retained.`
      });
    }
    const base = geometry && tableDefaults(geometry.rows);
    const baseSignature = base && tablePropertySignature(base);
    const children = [e("tblPr", {}, [
      ...tablePositionProperties(table, context),
      e("bidiVisual", { val: table.identity.bidi ? "1" : "0" }),
      ...base ? tableProperties(base, geometry.origin, context) : []
    ]), e("tblGrid", {}, geometry?.grid.map((value) => e("gridCol", { w: value })) ?? [])];
    table.rows.forEach((row, rowIndex) => {
      if (hasTablePropertyRevision(source.tableRowOperations.get(row.markerStart))) context.diagnose({
        code: "table-property-revision-unprojected",
        kind: "loss",
        source: "table",
        start: row.start,
        end: row.end,
        message: "Current table properties are retained; prior property checkpoints and their revision author/date are not yet projected into review history."
      });
      const compiled = geometry?.rows[rowIndex];
      const content = [];
      if (compiled && tablePropertySignature(compiled.source.table) !== baseSignature) {
        content.push(e("tblPrEx", {}, tableProperties(compiled.source.table, geometry.origin, context)));
        context.diagnose({
          code: "table-row-exceptions-host-limit",
          kind: "host-limit",
          source: "table",
          start: row.start,
          end: row.end,
          message: "Row-specific table preferences are retained in OOXML exceptions; complete LitAST/Classic interpretation of these exceptions requires separate field coverage."
        });
      }
      if (compiled) {
        const properties2 = rowProperties(compiled, geometry, context);
        if (properties2.length) content.push(e("trPr", {}, properties2));
        if (compiled.source.unsupportedOpcodes.length) context.diagnose({
          code: "table-formatting-unprojected",
          kind: "loss",
          source: "table",
          start: row.start,
          end: row.end,
          message: `Source row operations ${compiled.source.unsupportedOpcodes.map((code) => `0x${code.toString(16)}`).join(", ")} require additional table styling or metadata projection.`
        });
        if (compiled.source.cells.some((cell) => cell.unprojectedBorderMask)) context.diagnose({
          code: "table-cell-borders-unprojected",
          kind: "loss",
          source: "table",
          start: row.start,
          end: row.end,
          message: "A source cell edge has an unsupported line or a direct color whose line style is inherited."
        });
        if (compiled.source.cells.some((cell) => cell.shading && ![
          "clear",
          "solid",
          "nil"
        ].includes(cell.shading.val))) context.diagnose({
          code: "table-cell-shading-pattern-host-limit",
          kind: "host-limit",
          source: "table",
          start: row.start,
          end: row.end,
          message: "The cell shading pattern and both colors are retained. Classic paints resolved percentage colors without individual pattern dots."
        });
        const presentation = [
          compiled.source.cells.some((cell) => cell.textDirection !== "lrTb") ? "textDirection" : null,
          compiled.source.cells.some((cell) => cell.fitText) ? "fitText" : null,
          compiled.source.cells.some((cell) => cell.hideMark) ? "hideMark" : null
        ].filter(Boolean);
        if (presentation.length) context.diagnose({
          code: "table-cell-presentation-host-limit",
          kind: "host-limit",
          source: "table",
          start: row.start,
          end: row.end,
          message: `Cell ${presentation.join(", ")} values are retained in OOXML and canonical attrs; the current Classic table layout does not consume them.`
        });
        if (["start", "end"].includes(compiled.source.table.alignment)) context.diagnose({
          code: "table-logical-alignment-host-limit",
          kind: "host-limit",
          source: "table",
          start: row.start,
          end: row.end,
          message: "Logical table alignment is retained in OOXML; the current Classic table alignment consumer covers physical left/center/right."
        });
        if (compiled.source.header === true && compiled.header === false) context.diagnose({
          code: "table-noncontiguous-header-ignored",
          kind: "compatibility",
          source: "table",
          start: row.start,
          end: row.end,
          message: "A repeating-header flag after the contiguous header prefix is ignored under the source rule."
        });
        for (const [side, count, preferred] of [[
          "before",
          compiled.before,
          compiled.source.before
        ], [
          "after",
          compiled.after,
          compiled.source.after
        ]]) if (preferred && preferred.type !== "nil" && preferred.value !== 0) {
          context.diagnose({
            code: "table-preferred-offset-host-limit",
            kind: "host-limit",
            source: "table",
            start: row.start,
            end: row.end,
            message: `Preferred ${side} width is retained in OOXML; the current Classic row consumer retains the omitted grid count without using this separate width preference.`
          });
          if (count === 0) context.diagnose({
            code: "table-preferred-offset-approximated",
            kind: "approximation",
            source: "table",
            start: row.start,
            end: row.end,
            message: `Preferred ${side} width has no omitted physical grid columns; its source preference is retained without inventing columns.`
          });
        }
      }
      row.cells.forEach((cell, cellIndex) => {
        const properties2 = compiled ? cellProperties(compiled.source.cells[cellIndex], compiled.spans[cellIndex], context) : [];
        const body = blocks(cell.blocks);
        if (body[body.length - 1]?.localName !== "p") body.push(e("p"));
        content.push(e("tc", {}, [...properties2.length ? [e("tcPr", {}, properties2)] : [], ...body]));
      });
      children.push(e("tr", {}, content));
    });
    return e("tbl", {}, children);
  }
  var underlines2 = /* @__PURE__ */ new Map([
    [0, "none"],
    [1, "single"],
    [2, "words"],
    [3, "double"],
    [4, "dotted"],
    [6, "thick"],
    [7, "dash"],
    [9, "dotDash"],
    [10, "dotDotDash"],
    [11, "wave"],
    [20, "dottedHeavy"],
    [23, "dashedHeavy"],
    [25, "dashDotHeavy"],
    [26, "dashDotDotHeavy"],
    [27, "wavyHeavy"],
    [39, "dashLong"],
    [43, "wavyDouble"],
    [55, "dashLongHeavy"]
  ]);
  var languages2 = /* @__PURE__ */ new Map([
    [1025, "ar-SA"],
    [1026, "bg-BG"],
    [1027, "ca-ES"],
    [1028, "zh-TW"],
    [1029, "cs-CZ"],
    [1030, "da-DK"],
    [1031, "de-DE"],
    [1032, "el-GR"],
    [1033, "en-US"],
    [1034, "es-ES"],
    [1035, "fi-FI"],
    [1036, "fr-FR"],
    [1037, "he-IL"],
    [1038, "hu-HU"],
    [1039, "is-IS"],
    [1040, "it-IT"],
    [1041, "ja-JP"],
    [1042, "ko-KR"],
    [1043, "nl-NL"],
    [1044, "nb-NO"],
    [1045, "pl-PL"],
    [1046, "pt-BR"],
    [1048, "ro-RO"],
    [1049, "ru-RU"],
    [1050, "hr-HR"],
    [1051, "sk-SK"],
    [1052, "sq-AL"],
    [1053, "sv-SE"],
    [1054, "th-TH"],
    [1055, "tr-TR"],
    [1056, "ur-PK"],
    [1057, "id-ID"],
    [1058, "uk-UA"],
    [1059, "be-BY"],
    [1060, "sl-SI"],
    [1061, "et-EE"],
    [1062, "lv-LV"],
    [1063, "lt-LT"],
    [1065, "fa-IR"],
    [1066, "vi-VN"],
    [1081, "hi-IN"],
    [2049, "ar-IQ"],
    [2052, "zh-CN"],
    [2055, "de-CH"],
    [2057, "en-GB"],
    [2058, "es-MX"],
    [2060, "fr-BE"],
    [2064, "it-CH"],
    [2070, "pt-PT"],
    [3076, "zh-HK"],
    [3081, "en-AU"],
    [3082, "es-ES"],
    [3084, "fr-CA"],
    [4100, "zh-SG"],
    [4105, "en-CA"],
    [5124, "zh-MO"]
  ]);
  var styleToggles = /* @__PURE__ */ new Map([
    ["bold", "b"],
    ["boldComplex", "bCs"],
    ["italic", "i"],
    ["italicComplex", "iCs"],
    ["caps", "caps"],
    ["smallCaps", "smallCaps"],
    ["strike", "strike"],
    ["doubleStrike", "dstrike"],
    ["outline", "outline"],
    ["shadow", "shadow"],
    ["emboss", "emboss"],
    ["imprint", "imprint"],
    ["hidden", "vanish"]
  ]);
  var literalBooleans = /* @__PURE__ */ new Map([
    ["noProof", "noProof"],
    ["webHidden", "webHidden"],
    ["rightToLeft", "rtl"],
    ["complexScript", "cs"]
  ]);
  var scalarElements = /* @__PURE__ */ new Map([
    ["spacingTwips", "spacing"],
    ["scalePercent", "w"],
    ["kerningHalfPoints", "kern"],
    ["positionHalfPoints", "position"],
    ["fontSizeHalfPoints", "sz"],
    ["fontSizeComplexHalfPoints", "szCs"]
  ]);
  var order = [
    "rStyle",
    "rFonts",
    "b",
    "bCs",
    "i",
    "iCs",
    "caps",
    "smallCaps",
    "strike",
    "dstrike",
    "outline",
    "shadow",
    "emboss",
    "imprint",
    "noProof",
    "vanish",
    "webHidden",
    "color",
    "spacing",
    "w",
    "kern",
    "position",
    "sz",
    "szCs",
    "highlight",
    "u",
    "shd",
    "vertAlign",
    "rtl",
    "cs",
    "em",
    "lang"
  ];
  function characterProperties(format, fields2, fonts2, context, source, parent) {
    const e = context.element;
    const result = [];
    const fontAttributes = {};
    for (const [slot, name] of [
      ["ascii", "ascii"],
      ["other", "hAnsi"],
      ["eastAsia", "eastAsia"],
      ["complex", "cs"]
    ]) {
      if (!fields2.has(`font:${slot}`)) continue;
      const index = format.fontIndexes[slot];
      if (index === null) continue;
      requireDoc(fonts2[index], "invalid-formatting-data", "Character font slot points outside the source font table");
      fontAttributes[name] = fonts2[index].name;
    }
    if (fields2.has("scriptHint") && format.scriptHint !== 255) fontAttributes.hint = [
      "default",
      "eastAsia",
      "cs"
    ][format.scriptHint];
    if (fields2.has("scriptHint") && format.scriptHint === 255) context.diagnose({
      code: "font-script-hint-unprojected",
      kind: "loss",
      source,
      message: "The source explicitly provides no script hint guidance, which has no OOXML hint equivalent; the hint is omitted."
    });
    if (Object.keys(fontAttributes).length) result.push(e("rFonts", fontAttributes));
    if ((fields2.has("font:ascii") || fields2.has("font:other")) && format.fontIndexes.ascii !== format.fontIndexes.other) context.diagnose({
      code: "direct-high-ansi-font-host-limit",
      kind: "host-limit",
      source,
      message: "Distinct direct ASCII/hAnsi font slots are retained in OOXML; the current LitAST/Classic direct text-style model merges their native presentation."
    });
    for (const [field, name] of styleToggles) {
      if (!fields2.has(field)) continue;
      if (parent && format[field] === parent[field]) continue;
      result.push(e(name, { val: parent || format[field] ? "1" : "0" }));
    }
    for (const [field, name] of literalBooleans) if (fields2.has(field) && format[field] !== null) result.push(e(name, { val: format[field] ? "1" : "0" }));
    for (const [field, name] of scalarElements) if (fields2.has(field) && format[field] !== null) result.push(e(name, { val: String(format[field]) }));
    if (fields2.has("fontSizeHalfPoints") && format.fontSizeHalfPoints === 0) {
      context.diagnose({
        code: "zero-font-size-unportable",
        kind: "loss",
        source,
        message: "The explicit zero size is retained as producer XML; its portable Word-compatible font-size effect is not admitted."
      });
      context.diagnose({
        code: "zero-font-size-host-limit",
        kind: "host-limit",
        source,
        message: "Zero size is preserved through the run-property envelope; the current Classic model and authoring controls do not interpret it as an editable or rendered zero font size."
      });
    }
    if (fields2.has("color")) result.push(e("color", { val: colorValue(format.color) }));
    if (fields2.has("underline") || fields2.has("underlineColorRef")) result.push(e("u", {
      val: underlines2.get(format.underline),
      ...fields2.has("underlineColorRef") ? { color: colorRefValue(format.underlineColorRef) } : {}
    }));
    if (fields2.has("underlineColorRef") && !fields2.has("underline")) context.diagnose({
      code: "underline-color-coupling-approximated",
      kind: "approximation",
      source,
      message: "OOXML underline color shares one element with underline kind; the current kind is retained with the color."
    });
    if (fields2.has("highlight")) result.push(e("highlight", { val: [
      "none",
      "black",
      "blue",
      "cyan",
      "green",
      "magenta",
      "red",
      "yellow",
      "white",
      "darkBlue",
      "darkCyan",
      "darkGreen",
      "darkMagenta",
      "darkRed",
      "darkYellow",
      "darkGray",
      "lightGray"
    ][format.highlight] }));
    const shading = fields2.has("shading") && format.shading ? format.shading : void 0;
    const pattern = shading && shadingPattern(shading.pattern);
    if (shading && pattern) result.push(e("shd", {
      val: pattern,
      color: pattern === "nil" ? "auto" : shading.foreground,
      fill: pattern === "nil" ? "auto" : shading.background
    }));
    if (fields2.has("verticalAlign")) result.push(e("vertAlign", { val: [
      "baseline",
      "superscript",
      "subscript"
    ][format.verticalAlign] }));
    if (fields2.has("emphasis")) result.push(e("em", { val: [
      "none",
      "dot",
      "comma",
      "circle",
      "underDot"
    ][format.emphasis] }));
    const languageAttributes = {};
    for (const [field, name] of [
      ["language", "val"],
      ["languageEastAsia", "eastAsia"],
      ["languageComplex", "bidi"]
    ]) {
      if (!fields2.has(field)) continue;
      const value = format[field];
      if (value === 0 && source === "defaults:character") continue;
      const tag = languages2.get(value);
      if (tag) languageAttributes[name] = tag;
      else context.diagnose({
        code: "language-unprojected",
        kind: "loss",
        source,
        message: `LCID ${value} has no admitted OOXML language mapping; the field is omitted.`
      });
    }
    if (Object.keys(languageAttributes).length) result.push(e("lang", languageAttributes));
    if (fields2.has("colorComplex") && format.colorComplex !== null && palette[format.colorComplex] !== colorValue(format.color)) context.diagnose({
      code: "complex-script-color-unprojected",
      kind: "loss",
      source,
      message: "Independent complex-script color cannot be represented by one OOXML run color; the ordinary color is retained."
    });
    for (const field of [
      "special",
      "inserted",
      "deleted",
      "fieldHidden"
    ]) if (fields2.has(field) && format[field]) context.diagnose({
      code: `${field}-unprojected`,
      kind: "loss",
      source,
      message: `Source ${field} state requires its object/revision authority and is not recreated by base formatting.`
    });
    return result.sort((left, right) => order.indexOf(left.localName) - order.indexOf(right.localName));
  }
  var alignmentNames = /* @__PURE__ */ new Map([
    [0, "left"],
    [1, "center"],
    [2, "right"],
    [3, "decimal"],
    [4, "bar"],
    [6, "num"]
  ]);
  var leaderNames = /* @__PURE__ */ new Map([
    [0, "none"],
    [1, "dot"],
    [2, "hyphen"],
    [3, "underscore"],
    [4, "underscore"],
    [5, "middleDot"],
    [7, "none"]
  ]);
  function paragraphTabs(tabs, context, source) {
    if (!tabs.changes.length) return [];
    if (tabs.rangeDeletion) context.diagnose({
      code: "tab-deletion-range-approximated",
      kind: "approximation",
      source,
      message: "Source tab deletion ranges are projected to exact clear positions; future inherited stops inside those ranges require re-evaluation."
    });
    if (tabs.changes.some((change) => change.position < 0 || change.value && (![
      0,
      1,
      2
    ].includes(change.value.alignment) || change.value.leader === 5))) context.diagnose({
      code: "tab-format-host-limit",
      kind: "host-limit",
      source,
      message: "Tab positions and descriptors are retained in OOXML; Classic native tab layout does not cover every imported negative, decimal, bar, list or middle-dot stop."
    });
    return [context.element("tabs", {}, tabs.changes.map(({ position: position2, value }) => context.element("tab", value ? {
      pos: position2,
      val: alignmentNames.get(value.alignment),
      leader: leaderNames.get(value.leader)
    } : {
      pos: position2,
      val: "clear"
    })))];
  }
  function paragraphShading(shading, context, source) {
    if (!shading) return [];
    const pattern = shadingPattern(shading.pattern);
    if (pattern === void 0) {
      context.diagnose({
        code: "paragraph-shading-pattern-unprojected",
        kind: "loss",
        source,
        message: `Source paragraph shading pattern ${shading.pattern} has no exact admitted OOXML mapping; this shading is omitted.`
      });
      return [];
    }
    if (pattern !== "clear" && pattern !== "nil") context.diagnose({
      code: "paragraph-shading-pattern-host-limit",
      kind: "host-limit",
      source,
      message: "The standard paragraph shading pattern and colors are retained; current Classic native paint uses only the background fill."
    });
    return [context.element("shd", {
      val: pattern,
      color: pattern === "nil" ? "auto" : shading.foreground,
      fill: pattern === "nil" ? "auto" : shading.background
    })];
  }
  function paragraphProperties(format, fields2, context, source, numbering = []) {
    const e = context.element;
    const result = [];
    for (const name of [
      "keepNext",
      "keepLines",
      "pageBreakBefore",
      "widowControl"
    ]) if (fields2.has(name)) result.push(e(name, { val: format[name] ? "1" : "0" }));
    result.push(...numbering);
    if (fields2.has("borders")) {
      const sides3 = [
        "top",
        "left",
        "bottom",
        "right",
        "between",
        "bar"
      ].filter((side) => side in format.borders);
      if (sides3.length) result.push(e("pBdr", {}, sides3.map((side) => e(side, format.borders[side] ?? { val: "nil" }))));
    }
    if (fields2.has("shading")) result.push(...paragraphShading(format.shading, context, source));
    if (fields2.has("tabs")) result.push(...paragraphTabs(format.tabs, context, source));
    for (const [field, name] of [["autoSpaceLatin", "autoSpaceDE"], ["autoSpaceNumber", "autoSpaceDN"]]) if (fields2.has(field)) result.push(e(name, { val: format[field] ? "1" : "0" }));
    if (fields2.has("bidi")) result.push(e("bidi", { val: format.bidi ? "1" : "0" }));
    const spacing = {};
    if (fields2.has("spacingBeforeTwips")) spacing.before = format.spacingBeforeTwips;
    if (fields2.has("spacingAfterTwips")) spacing.after = format.spacingAfterTwips;
    if (fields2.has("lineSpacing")) {
      const { value, multiple } = format.lineSpacing;
      spacing.line = Math.abs(value);
      spacing.lineRule = value < 0 ? "exact" : multiple ? "auto" : "atLeast";
    }
    if (Object.keys(spacing).length) result.push(e("spacing", spacing));
    const indents = {};
    if (fields2.has("leftIndent")) indents[format.leftIndent.logical ? "start" : "left"] = format.leftIndent.twips;
    if (fields2.has("rightIndent")) indents[format.rightIndent.logical ? "end" : "right"] = format.rightIndent.twips;
    if (fields2.has("firstLineIndentTwips")) indents[format.firstLineIndentTwips < 0 ? "hanging" : "firstLine"] = Math.abs(format.firstLineIndentTwips);
    if (Object.keys(indents).length) result.push(e("ind", indents));
    if (fields2.has("alignment")) {
      const { logical, value } = format.alignment;
      const values = logical ? [
        "start",
        "center",
        "end",
        "both",
        "distribute",
        "mediumKashida",
        "start",
        "highKashida",
        "lowKashida",
        "thaiDistribute"
      ] : [
        "left",
        "center",
        "right",
        "both",
        "mediumKashida",
        "highKashida"
      ];
      if (!logical && value >= 4) context.diagnose({
        code: "physical-compression-alignment-approximated",
        kind: "approximation",
        source,
        message: "Legacy physical compression justification uses the corresponding OOXML Kashida/compression level; Arabic behavior requires separate validation."
      });
      if (logical && value === 6) context.diagnose({
        code: "indented-justification-approximated",
        kind: "approximation",
        source,
        message: "The source indented justification has no direct OOXML equivalent; best-effort uses logical start alignment."
      });
      result.push(e("jc", { val: values[value] }));
    }
    if (fields2.has("alignment") && format.alignment.logical && [0, 2].includes(format.alignment.value)) context.diagnose({
      code: "logical-paragraph-format-host-limit",
      kind: "host-limit",
      source,
      message: "Logical start/end alignment is preserved in OOXML; host alignment support varies."
    });
    if (fields2.has("outlineLevel")) result.push(e("outlineLvl", { val: format.outlineLevel }));
    return result;
  }
  function styleId(index) {
    return index === 0 ? "Normal" : index === 10 ? "DefaultParagraphFont" : `LegacyStyle${index}`;
  }
  function projectStyles(source, context, numbering) {
    const e = context.element;
    const { styles, reader } = source.context;
    const text = createCharacterStyles(source.context, source.limits);
    const paragraph = source.paragraphStyles;
    const defaults3 = defaultCharacterFormat(0, source.context.fonts);
    const characterFields = new Set(Object.keys(defaults3).filter((key) => ![
      "scope",
      "paragraphStyleIndex",
      "characterStyleIndex",
      "fontIndexes",
      "unsupportedOpcodes"
    ].includes(key)));
    for (const slot of [
      "ascii",
      "other",
      "eastAsia",
      "complex"
    ]) characterFields.add(`font:${slot}`);
    const paragraphDefaults = defaultParagraphFormat(0);
    const paragraphFields = new Set(Object.keys(paragraphDefaults).filter((key) => ![
      "scope",
      "styleIndex",
      "unsupportedOpcodes"
    ].includes(key)));
    const roots = [e("docDefaults", {}, [e("rPrDefault", {}, [e("rPr", {}, characterProperties(defaults3, characterFields, source.fonts, context, "defaults:character"))]), e("pPrDefault", {}, [e("pPr", {}, paragraphProperties(paragraphDefaults, paragraphFields, context, "defaults:paragraph"))])])];
    const result = {
      root: e("styles"),
      normal: text.paragraph(0),
      paragraphs: /* @__PURE__ */ new Map(),
      characters: /* @__PURE__ */ new Map()
    };
    const paragraphSnapshots = result.paragraphs;
    const characterSnapshots = result.characters;
    for (let index = 0; index < styles.length; index++) {
      const style = styles[index];
      if (!style) continue;
      validateLinks(source, index);
      const authority = `style:${index}`;
      if (style.metadataBytes.some((byte) => byte !== 0)) context.diagnose({
        code: "style-control-metadata-unprojected",
        kind: "loss",
        source: authority,
        message: "Style control metadata, including links, visibility, priority and revision identities, is not yet projected."
      });
      const children = [e("name", { val: readUtf16Units(new ByteView(style.nameBytes, "invalid-formatting-data"), 0, style.nameBytes.length / 2) })];
      if (style.parent !== 4095) children.push(e("basedOn", { val: styleId(style.parent) }));
      if (style.kind === 1 && style.next !== 4095) children.push(e("next", { val: styleId(style.next) }));
      if (style.kind === 1 || style.kind === 2) {
        const parent = style.kind === 1 ? style.parent === 4095 ? defaults3 : text.paragraph(style.parent) : style.parent === 4095 ? result.normal : text.character(result.normal, style.parent);
        const format = copyCharacterFormat(parent);
        const fields2 = /* @__PURE__ */ new Set();
        const toggles = /* @__PURE__ */ new Map();
        const operations = reader.read(style.character, style.kind === 1 ? "paragraph-character" : "character");
        reader.consume(operations.length);
        for (const operation of operations) {
          const field = applyCharacterValue(format, parent, operation, source.context.diagnostics);
          if (field) fields2.add(field);
          const toggle = characterToggleField(operation.opcode);
          if (toggle) toggles.set(toggle, operation.operand[0]);
        }
        for (const [field, mode] of toggles) {
          if (styleToggles.has(field) && mode < 128) context.diagnose({
            code: "literal-style-toggle-approximated",
            kind: "approximation",
            source: authority,
            message: `Absolute source ${field} is encoded relative to its current style parent; future parent edits follow OOXML toggle semantics.`
          });
          if (!styleToggles.has(field)) {
            if (mode === 128) fields2.delete(field);
            else if (mode === 129) context.diagnose({
              code: "relative-literal-style-toggle-approximated",
              kind: "approximation",
              source: authority,
              message: `Source inverse-style ${field} uses an explicit current OOXML value; future parent edits cannot retain inverse inheritance.`
            });
          }
        }
        if (style.kind === 1) {
          const ownParagraph = style.parent === 4095 ? defaultParagraphFormat(index) : copyParagraphFormat(paragraph.resolve(style.parent));
          const ownFields = /* @__PURE__ */ new Set();
          applyParagraphProperties(ownParagraph, reader.read(style.paragraph, "paragraph"), reader, ownFields);
          const pPr = paragraphProperties(ownParagraph, ownFields, context, authority, numbering?.style(index));
          if (pPr.length) children.push(e("pPr", {}, pPr));
          diagnoseUnsupported(ownParagraph.unsupportedOpcodes.filter((code) => !numbering?.handled || code !== 17931 && code !== 9738), authority, context);
          paragraphSnapshots.set(index, text.paragraph(index));
        } else characterSnapshots.set(index, text.character(result.normal, index));
        const rPr = characterProperties(format, fields2, source.fonts, context, authority, parent);
        if (rPr.length) children.push(e("rPr", {}, rPr));
        diagnoseUnsupported(format.unsupportedOpcodes, authority, context);
        if (style.propertySets.length > (style.kind === 1 ? 2 : 1)) context.diagnose({
          code: "style-revision-unprojected",
          kind: "loss",
          source: authority,
          message: "Style revision metadata is omitted; current admitted properties remain projected."
        });
      } else if (style.propertySets.some((bytes) => bytes.length > 0)) context.diagnose({
        code: "table-or-list-style-unprojected",
        kind: "loss",
        source: authority,
        message: "Table/numbering style identity is retained; its kind-specific property sets require a later projection."
      });
      roots.push(e("style", {
        type: [
          "paragraph",
          "character",
          "table",
          "numbering"
        ][style.kind - 1],
        styleId: styleId(index),
        ...index === 0 || index === 10 || index === 11 ? { default: "1" } : {},
        ...style.builtinId === 4094 ? { customStyle: "1" } : {}
      }, children));
    }
    if (!styles[10]) roots.push(e("style", {
      type: "character",
      styleId: styleId(10),
      default: "1"
    }, [e("name", { val: "Default Paragraph Font" })]));
    return {
      ...result,
      root: e("styles", {}, roots)
    };
  }
  function validateLinks(source, index) {
    const styles = source.context.styles;
    const initial = styles[index];
    const seen = /* @__PURE__ */ new Set();
    for (let slot = index; slot !== 4095; ) {
      requireDoc(!seen.has(slot), "invalid-formatting-data", "Cyclic style projection links");
      requireDoc(seen.size < source.limits.maxFormattingDepth, "limit-exceeded", "Style projection depth exceeded");
      if (slot === 10 && initial.kind === 2 && !styles[slot]) break;
      const current = styles[slot];
      requireDoc(current?.kind === initial.kind, "invalid-formatting-data", "Style projection parent has an invalid kind or slot");
      seen.add(slot);
      slot = current.parent;
    }
    if (initial.kind === 1 && initial.next !== 4095) requireDoc(styles[initial.next]?.kind === 1, "invalid-formatting-data", "Invalid next paragraph style");
  }
  function diagnoseUnsupported(codes, source, context) {
    if (codes.length) context.diagnose({
      code: "source-properties-unprojected",
      kind: "loss",
      source,
      message: `Source operations ${codes.map((code) => `0x${code.toString(16)}`).join(", ")} are outside the admitted OOXML projection.`
    });
  }
  function withSourceRange(context, start, end) {
    return {
      ...context,
      diagnose(diagnostic) {
        context.diagnose({
          ...diagnostic,
          start: diagnostic.start ?? start,
          end: diagnostic.end ?? end
        });
      }
    };
  }
  function projectInline(text, start, end, paragraphEnd, fields2, context, picture, note, comment, floating) {
    const children = [];
    let buffer = "";
    let position2 = start;
    function flush() {
      if (buffer) {
        children.push(context.element(fields2?.inInstruction ? "instrText" : "t", {}, [buffer]));
        buffer = "";
      }
    }
    while (position2 < end && position2 < paragraphEnd) {
      const cp = position2;
      const code = text.codePointAt(position2);
      const width2 = code > 65535 ? 2 : 1;
      position2 += width2;
      if (width2 === 2 && position2 > end) context.diagnose({
        code: "surrogate-format-boundary-approximated",
        kind: "approximation",
        source: "character",
        start: cp,
        end: position2,
        message: "A source format cut bisects a surrogate pair; the complete scalar uses the first code unit format."
      });
      if (code === 19 || code === 20 || code === 21) {
        flush();
        requireDoc(fields2, "invalid-field-data", "Source field controls require their Story owner");
        const marker = fields2.project(cp, code);
        if (marker) children.push(marker);
        continue;
      }
      if (fields2?.inInstruction) {
        if ([
          1,
          2,
          5,
          8,
          11,
          12,
          14
        ].includes(code)) {
          flush();
          context.diagnose({
            code: "field-instruction-control-unprojected",
            kind: "loss",
            source: "field",
            start: cp,
            end: cp + 1,
            message: `Instruction control 0x${code.toString(16)} requires a dedicated field resource/control contract and is omitted.`
          });
        } else if (!fields2.omitInstruction) buffer += code === 30 ? "\u2011" : code === 31 ? "\xAD" : String.fromCodePoint(code);
        continue;
      }
      if ([
        9,
        11,
        12,
        14
      ].includes(code)) {
        flush();
        children.push(code === 9 ? context.element("tab") : context.element("br", { type: code === 11 ? "textWrapping" : code === 12 ? "page" : "column" }));
      } else if (code === 1 && picture) {
        flush();
        const drawing = picture(cp);
        if (drawing) children.push(drawing);
      } else if (code === 8 && floating) {
        flush();
        const drawing = floating(cp);
        if (drawing) children.push(drawing);
      } else if (code === 2 && note) {
        flush();
        const reference = note(cp);
        if (reference) children.push(reference);
        else context.diagnose({
          code: "object-anchor-unprojected",
          kind: "loss",
          source: "object",
          start: cp,
          end: cp + 1,
          message: "The source note control has no admitted reference or self-marker authority."
        });
      } else if (code === 5 && comment) {
        flush();
        const reference = comment(cp, fields2?.inField ?? false);
        if (reference) children.push(reference);
        else if (reference === void 0) context.diagnose({
          code: "comment-control-unprojected",
          kind: "loss",
          source: "comment",
          start: cp,
          end: cp + 1,
          message: "The source comment control has no admitted displayed message or self-marker authority."
        });
      } else if ([
        1,
        2,
        5,
        8
      ].includes(code)) {
        flush();
        context.diagnose({
          code: "object-anchor-unprojected",
          kind: "loss",
          source: "object",
          start: cp,
          end: cp + 1,
          message: `Source anchor 0x${code.toString(16)} is omitted until its image, note, comment or drawing authority is projected.`
        });
      } else if (code === 30 || code === 31) buffer += code === 30 ? "\u2011" : "\xAD";
      else buffer += String.fromCodePoint(code);
    }
    flush();
    return {
      children,
      next: position2
    };
  }
  function resourceFieldType(text, start, end) {
    let position2 = start + 1;
    while (position2 < end && /\s/u.test(text[position2])) position2++;
    const prefix = text.slice(position2, Math.min(end, position2 + 13));
    const type = /^([A-Za-z]+)(?=[\s\u0001\u0013-\u0015]|$)/u.exec(prefix)?.[1]?.toUpperCase();
    return type && [
      "FORMTEXT",
      "FORMCHECKBOX",
      "FORMDROPDOWN",
      "EMBED",
      "LINK",
      "SHAPE"
    ].includes(type) ? type : void 0;
  }
  function createFieldProjection(source, range, context) {
    const index = conversionFieldIndex(source, range.start, range.end);
    const cells = fieldParagraphCells(source);
    const frames = [], handledRuns = /* @__PURE__ */ new Set();
    let instructionDepth = 0;
    let omittedInstructionDepth = 0;
    let paragraph = -1;
    let cell;
    function project(position2, code) {
      const runIndex = findSourceInterval(source.runs, position2);
      const run = source.runs[runIndex];
      requireDoc(run?.start <= position2 && position2 < run.end, "invalid-field-data", "Field control has no source character authority");
      if (!run.baseFormat.special) context.diagnose({
        code: "field-control-flag-missing",
        kind: "compatibility",
        source: "field",
        start: position2,
        end: position2 + 1,
        message: "A source field control lacks CFSpec; its explicit control and balanced field structure identify the marker."
      });
      handledRuns.add(runIndex);
      if (code === 19) {
        requireDoc(source.fieldState.projected.remaining > 0 && frames.length < source.limits.maxFieldDepth, "limit-exceeded", "Field count or nesting limit exceeded");
        source.fieldState.projected.remaining--;
        const entry = index.begins.get(position2);
        requireDoc(!entry || entry.end <= range.end, "unsupported-field", "Indexed field crosses an independently owned Story");
        requireDoc(!entry?.flags.privateResult || entry.separator === null || entry.separator + 1 === entry.end - 1, "unsupported-field", "Private field results require hidden-content preservation");
        if (entry) {
          const flags = entry.flags;
          if (flags.privateResult) context.diagnose({
            code: "field-private-state-unprojected",
            kind: "loss",
            source: "field",
            start: position2,
            end: entry.end,
            message: "This private field has no cached data; its empty result shape is retained but the private state requires a dedicated field-data owner."
          });
          if (flags.differ || flags.zombieEmbed || flags.resultsDirty || flags.resultsEdited) context.diagnose({
            code: "field-state-unprojected",
            kind: "loss",
            source: "field",
            start: position2,
            end: entry.end,
            message: `DOC field display/OLE/edit flags 0x${(flags.raw & 15).toString(16)} have no admitted OOXML mapping; they are not interpreted as dirty.`
          });
          if (flags.nested !== frames.length > 0) context.diagnose({
            code: "field-nesting-flag-mismatch",
            kind: "compatibility",
            source: "field",
            start: position2,
            end: entry.end,
            message: "Source fNested disagrees with observed text nesting; actual paired controls define the output hierarchy."
          });
        } else context.diagnose({
          code: "field-index-absent",
          kind: "compatibility",
          source: "field",
          start: position2,
          end: position2 + 1,
          message: "Source field controls have no indexed state record; text structure is retained without synthesizing source flags."
        });
        const resource = resourceFieldType(source.storage.text, position2, entry?.separator ?? range.end);
        const preserveStructure = resource === void 0 && omittedInstructionDepth === 0;
        const omitWholeField = !preserveStructure && instructionDepth > 0;
        if (resource) context.diagnose({
          code: resource === "SHAPE" ? "legacy-shape-field-normalized" : "field-resource-unprojected",
          kind: "loss",
          source: "field",
          start: position2,
          end: entry?.end ?? position2 + 1,
          message: resource === "SHAPE" ? "Legacy SHAPE field markers and instruction are omitted; displayed drawings retain their independently editable object and text owners." : `${resource} requires a binary field-data/object owner; its markers and instruction are omitted while displayed results retain their ordinary content/resource admission.`
        });
        frames.push({
          start: position2,
          separator: null,
          entry,
          cell,
          preserveStructure,
          omitWholeField
        });
        instructionDepth++;
        if (!preserveStructure) omittedInstructionDepth++;
        return preserveStructure ? context.element("fldChar", {
          fldCharType: "begin",
          ...entry ? { fldLock: entry.flags.locked ? "1" : "0" } : {}
        }) : void 0;
      }
      const frame = frames[frames.length - 1];
      requireDoc(frame && (code !== 20 || frame.separator === null), "invalid-field-data", "Invalid source field-token order");
      requireDoc(frame.cell === cell, "unsupported-field", "Field controls cannot pair across cell ownership boundaries");
      if (code === 20) {
        requireDoc((!frame.entry || frame.entry.separator === position2) && (!index.separators.has(position2) || index.separators.get(position2) === frame.entry), "invalid-field-data", "Observed field separator disagrees with its indexed begin");
        frame.separator = position2;
        instructionDepth--;
        if (!frame.preserveStructure && !frame.omitWholeField) omittedInstructionDepth--;
      } else {
        requireDoc((!frame.entry || frame.entry.end === position2 + 1) && (!index.ends.has(position2) || index.ends.get(position2) === frame.entry), "invalid-field-data", "Observed field end disagrees with its indexed begin");
        if (frame.entry && frame.entry.flags.hasSeparator !== (frame.separator !== null)) context.diagnose({
          code: "field-separator-flag-mismatch",
          kind: "compatibility",
          source: "field",
          start: frame.start,
          end: position2 + 1,
          message: "Source fHasSep disagrees with actual paired controls; the observed separator defines result presence."
        });
        frames.pop();
        if (frame.separator === null) instructionDepth--;
        if (!frame.preserveStructure && (frame.separator === null || frame.omitWholeField)) omittedInstructionDepth--;
      }
      return frame.preserveStructure ? context.element("fldChar", { fldCharType: code === 20 ? "separate" : "end" }) : void 0;
    }
    function enterParagraph(index2) {
      requireDoc(paragraph === index2 || instructionDepth === 0, "unsupported-field", "Source field instructions cross paragraph boundaries");
      paragraph = index2;
      cell = cells.get(index2);
    }
    function finish() {
      requireDoc(frames.length === 0 && instructionDepth === 0 && omittedInstructionDepth === 0, "invalid-field-data", "Unclosed source complex field");
    }
    return {
      handledRuns,
      /** @returns Whether an open field owns this source boundary. */
      get inField() {
        return frames.length > 0;
      },
      /** @returns Whether any active ancestor still owns an instruction region. */
      get inInstruction() {
        return instructionDepth > 0;
      },
      /** @returns Whether a resource owner suppresses the current instruction region. */
      get omitInstruction() {
        return omittedInstructionDepth > 0;
      },
      project,
      enterParagraph,
      finish
    };
  }
  function firstBookmark(entries, position2) {
    let lower = 0, upper = entries.length;
    while (lower < upper) {
      const middle = Math.floor((lower + upper) / 2);
      if (entries[middle].start < position2) lower = middle + 1;
      else upper = middle;
    }
    return lower;
  }
  function bookmarkEvents(entries) {
    const groups = /* @__PURE__ */ new Map();
    function group(cp) {
      let value = groups.get(cp);
      if (!value) {
        value = {
          starts: [],
          ends: []
        };
        groups.set(cp, value);
      }
      return value;
    }
    for (const entry of entries) {
      group(entry.start).starts.push(entry);
      if (entry.end !== entry.start) group(entry.end).ends.push(entry);
    }
    return [...groups].sort(([left], [right]) => left - right).flatMap(([position2, value]) => [...value.ends.map((entry) => ({
      position: position2,
      entry,
      start: false
    })), ...value.starts.flatMap((entry) => [{
      position: position2,
      entry,
      start: true
    }, ...entry.end === entry.start ? [{
      position: position2,
      entry,
      start: false
    }] : []])]);
  }
  function omitBookmarkPairs(nodes, omitted) {
    return nodes.flatMap((node) => {
      if ((node.localName === "bookmarkStart" || node.localName === "bookmarkEnd") && omitted.has(String(node.attributes.find((attribute2) => attribute2.localName === "id")?.value))) return [];
      return [{
        ...node,
        children: node.children.flatMap((child) => typeof child === "string" ? [child] : omitBookmarkPairs([child], omitted))
      }];
    });
  }
  function createBookmarkProjection(source, range, context) {
    const state = source.bookmarkState, entries = [];
    const omitted = /* @__PURE__ */ new Map(), counts = /* @__PURE__ */ new Map();
    const cachedTargets = /* @__PURE__ */ new Set();
    const text = source.storage.text;
    function splitsScalar(cp) {
      return cp > 0 && text.charCodeAt(cp - 1) >= 55296 && text.charCodeAt(cp - 1) <= 56319 && text.charCodeAt(cp) >= 56320 && text.charCodeAt(cp) <= 57343;
    }
    function diagnose(entry, code, message, kind = "loss") {
      context.diagnose({
        code,
        kind,
        source: "bookmark",
        start: entry.start,
        end: entry.end,
        message
      });
    }
    for (let index = firstBookmark(state.source.entries, range.start); index < state.source.entries.length; index++) {
      const entry = state.source.entries[index];
      if (entry.start >= range.end) break;
      state.attempted.add(entry.index);
      if (entry.end > range.end) diagnose(entry, "bookmark-story-boundary-unprojected", "The complete bookmark crosses an independently owned Story; both markers are omitted.");
      else if (entry.name === "_GoBack") diagnose(entry, "bookmark-navigation-marker-omitted", "The source application navigation bookmark is omitted under the existing temporary-navigation policy.", "compatibility");
      else if (splitsScalar(entry.start) || splitsScalar(entry.end)) diagnose(entry, "bookmark-surrogate-boundary-unprojected", "A bookmark endpoint bisects a Unicode scalar; the complete pair is omitted without splitting or changing the text.");
      else {
        entries.push(entry);
        counts.set(entry.index, 0);
        if (!entry.native) diagnose(entry, "bookmark-export-hint-unprojected", "The source disposable/export hint has no OOXML counterpart; the named target is retained to preserve references.");
        if (entry.columns) context.diagnose({
          code: "bookmark-column-navigation-unverified",
          kind: "host-limit",
          source: "bookmark",
          start: entry.start,
          end: entry.end,
          message: "Source table-column bounds are retained as colFirst/colLast; rectangular column navigation and reference evaluation require separate host admission."
        });
      }
    }
    const events = bookmarkEvents(entries);
    let cursor = 0;
    function at(position2, inInstruction, inField) {
      const result = [];
      while (events[cursor] && events[cursor].position < position2) cursor++;
      while (events[cursor]?.position === position2) {
        const event = events[cursor++], entry = event.entry;
        counts.set(entry.index, counts.get(entry.index) + 1);
        if (inInstruction) {
          omitted.set(entry.index, "bookmark-instruction-unprojected");
          continue;
        }
        if (inField && !cachedTargets.has(entry.index)) {
          cachedTargets.add(entry.index);
          context.diagnose({
            code: "bookmark-field-cache-navigation-unverified",
            kind: "host-limit",
            source: "bookmark",
            start: entry.start,
            end: entry.end,
            message: "Bookmark markers in a field cache are retained by the rich-result codec; native global navigation and reference evaluation inside opaque caches require separate host admission."
          });
        }
        result.push(event.start ? context.element("bookmarkStart", {
          id: entry.index,
          name: entry.name,
          ...entry.columns ? {
            colFirst: entry.columns.first,
            colLast: entry.columns.limit - 1
          } : {}
        }) : context.element("bookmarkEnd", { id: entry.index }));
      }
      return result;
    }
    function finish(blocks) {
      for (const entry of entries) {
        if (counts.get(entry.index) !== 2 && !omitted.has(entry.index)) omitted.set(entry.index, "bookmark-boundary-unprojected");
        const code = omitted.get(entry.index);
        if (code) diagnose(entry, code, code === "bookmark-instruction-unprojected" ? "A bookmark boundary belongs to field instruction data without an admitted bookmark carrier; both markers are omitted." : "A bookmark boundary has no projected paragraph carrier at its source CP; both markers are omitted without moving the range.");
      }
      return omitted.size ? omitBookmarkPairs(blocks, new Set([...omitted.keys()].map(String))) : blocks;
    }
    return {
      at,
      /** @param end - Current run or paragraph limit. @returns Next event cut or the unchanged limit. */
      next: (end) => Math.min(end, events[cursor]?.position ?? end),
      finish
    };
  }
  function readFloatingDttm(raw) {
    const minute = raw & 63, hour = raw >>> 6 & 31, day = raw >>> 11 & 31;
    const month = raw >>> 16 & 15, year = (raw >>> 20 & 511) + 1900, weekday = raw >>> 29;
    if (!day || !month) return void 0;
    const days = [
      31,
      year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0) ? 29 : 28,
      31,
      30,
      31,
      30,
      31,
      31,
      30,
      31,
      30,
      31
    ];
    if (minute > 59 || hour > 23 || month > 12 || day > days[month - 1] || weekday > 6) return null;
    function two(value) {
      return String(value).padStart(2, "0");
    }
    return `${year}-${two(month)}-${two(day)}T${two(hour)}:${two(minute)}:00`;
  }
  function revisionAttributes(source, run, kind, context) {
    const state = source.revisionState;
    state.authors ??= readRevisionAuthors(source.table, source.header, source.limits, source.context.diagnostics);
    const actor2 = run[kind], author = state.authors.authors[actor2.authorIndex];
    requireDoc(state.authors.present && actor2.authorIndex >= 0 && author !== void 0, "invalid-revision-data", "Active revision references a missing original author slot");
    const attributes = {
      id: String(state.nextId++),
      author
    };
    const date = actor2.rawTimestamp === null ? void 0 : readFloatingDttm(actor2.rawTimestamp);
    if (date === null) context.diagnose({
      code: "revision-date-unprojected",
      kind: "loss",
      source: "revision",
      start: run.start,
      end: run.end,
      message: "An invalid active revision DTTM is omitted; no current time, normalized date or UTC offset is invented."
    });
    else if (date !== void 0) attributes.date = date;
    if (actor2.reason !== null && actor2.reason !== 0) context.diagnose({
      code: "revision-reason-unprojected",
      kind: "loss",
      source: "revision",
      start: run.start,
      end: run.end,
      message: "The non-default source edit reason has no admitted native OOXML content-revision field; source inspection retains its original value."
    });
    return attributes;
  }
  function revisionRunAttributes(run, context) {
    const attributes = {};
    for (const [field, name] of [
      ["insertionSaveId", "rsidR"],
      ["deletionSaveId", "rsidDel"],
      ["formattingSaveId", "rsidRPr"]
    ]) if (run[field] !== null) attributes[name] = run[field].toString(16).padStart(8, "0").toUpperCase();
    if (Object.keys(attributes).length) context.diagnose({
      code: "revision-save-session-host-limit",
      kind: "host-limit",
      source: "revision",
      start: run.start,
      end: run.end,
      message: "Source save-session attributes are retained on the initial OOXML run; LitAST/Classic do not model their native edited-export persistence or business-event grouping."
    });
    if ([...run.inserted ? [] : [run.insertion], ...run.deleted ? [] : [run.deletion]].some((actor2) => actor2.authorExplicit || actor2.rawTimestamp !== null || actor2.reason !== null)) context.diagnose({
      code: "inactive-revision-metadata-unprojected",
      kind: "loss",
      source: "revision",
      start: run.start,
      end: run.end,
      message: "Inactive source actor/date/reason operands are not emitted as a fabricated tracked change; their original values remain inspectable."
    });
    return attributes;
  }
  function projectInlineRevision(source, index, start, end, inField, context) {
    const run = source.runRevisions[index], attributes = revisionRunAttributes(run, context);
    const unchanged = {
      handled: false,
      attributes,
      wrap: (value) => value
    };
    if (!run.inserted && !run.deleted) return {
      ...unchanged,
      handled: true
    };
    if (start >= source.header.stories[0].end || run.inserted && run.deleted || inField || /[\u0001\u0002\u0005\u0008\u000c\u000e\u0013-\u0015]/u.test(source.storage.text.slice(start, end))) {
      context.diagnose({
        code: "revision-content-unprojected",
        kind: "loss",
        source: "revision",
        start,
        end,
        message: "Auxiliary Stories, dual review states, field-owned content and resource/structural controls require their own revision lifecycle; stored content keeps its existing owner without an opaque wrapper."
      });
      return unchanged;
    }
    const identity = revisionAttributes(source, run, run.deleted ? "deletion" : "insertion", context);
    return {
      handled: true,
      attributes,
      /** @param value - Complete admitted text run. @returns Native source revision and its original text payload. */
      wrap(value) {
        const child = run.deleted ? {
          ...value,
          children: value.children.map((item) => typeof item !== "string" && item.localName === "t" ? {
            ...item,
            localName: "delText"
          } : item)
        } : value;
        return context.element(run.deleted ? "del" : "ins", identity, [child]);
      }
    };
  }
  function projectParagraphRevision(source, paragraphIndex, runIndex, storyEnd, sectionEnd, context) {
    const run = source.runRevisions[runIndex], paragraph = source.paragraphs[paragraphIndex];
    const sessions = revisionRunAttributes(run, context);
    if (Object.keys(sessions).length) context.diagnose({
      code: "revision-marker-save-session-unprojected",
      kind: "loss",
      source: "revision",
      start: paragraph.end - 1,
      end: paragraph.end,
      message: "Paragraph-mark save sessions require their own paragraph attribute mapping and are not serialized as an inline text run."
    });
    if (!run.inserted && !run.deleted) return {
      children: [],
      handled: true
    };
    const table = source.topTables[findSourceInterval(source.topTables, paragraph.start)];
    const next = source.paragraphs[paragraphIndex + 1];
    const boundary = !table || table.start > paragraph.end;
    if (paragraph.start >= source.header.stories[0].end || run.inserted && run.deleted || paragraph.ending !== "paragraph" || sectionEnd || paragraph.end >= storyEnd || !boundary || next?.start !== paragraph.end) {
      context.diagnose({
        code: "revision-paragraph-boundary-unprojected",
        kind: "loss",
        source: "revision",
        start: paragraph.end - 1,
        end: paragraph.end,
        message: "This reviewed ending is a table/section/final/dual boundary outside the ordinary paragraph-mark lifecycle; no visible newline or inline review is fabricated."
      });
      return {
        children: [],
        handled: false
      };
    }
    return {
      handled: true,
      children: [context.element(run.deleted ? "del" : "ins", revisionAttributes(source, run, run.deleted ? "deletion" : "insertion", context))]
    };
  }
  function createBodyProjection(source, styles, context, numbering, pictures, range = {
    start: 0,
    end: source.header.stories[0].end
  }, notes, comments) {
    const e = context.element;
    const fields2 = createFieldProjection(source, range, context);
    const bookmarks = createBookmarkProjection(source, range, context);
    let runIndex = findSourceInterval(source.runs, range.start);
    let previousEnd = range.start;
    const structureCodes = /* @__PURE__ */ new Set([
      9238,
      9239,
      26185,
      26186,
      9291,
      9292
    ]);
    function runProperties(index, reviewHandled) {
      const run = source.runs[index];
      const format = run.baseFormat;
      const direct = new Set(source.runFields[index]);
      if (reviewHandled) {
        direct.delete("inserted");
        direct.delete("deleted");
      }
      for (const [field, mode] of source.runToggleModes[index]) {
        if (reviewHandled && (field === "inserted" || field === "deleted")) continue;
        if (mode === 128) direct.delete(field);
        else if (mode === 129) context.diagnose({
          code: "direct-inverse-toggle-approximated",
          kind: "approximation",
          source: "character",
          start: run.start,
          end: run.end,
          message: `Source inverse-style ${field} uses an explicit current value; future style edits follow OOXML direct formatting.`
        });
      }
      const paragraph2 = styles.paragraphs.get(format.paragraphStyleIndex);
      const character = styles.characters.get(format.characterStyleIndex);
      if (character) for (const [field] of styleToggles) {
        if (direct.has(field)) continue;
        if (Boolean(paragraph2[field]) !== (Boolean(character[field]) !== Boolean(styles.normal[field])) !== format[field]) {
          direct.add(field);
          context.diagnose({
            code: "character-style-context-compensated",
            kind: "approximation",
            source: `style:${format.characterStyleIndex}`,
            start: run.start,
            end: run.end,
            message: `The source absolute ${field} value requires a targeted direct override in this paragraph context.`
          });
        }
      }
      const located = withSourceRange(context, run.start, run.end);
      if (pictures?.handledRuns.has(index) && /^[\u0001\u0008]+$/u.test(source.storage.text.slice(run.start, run.end))) direct.delete("special");
      if (notes?.handledRuns.has(index) && /^\u0002+$/u.test(source.storage.text.slice(run.start, run.end))) direct.delete("special");
      if (comments?.handledRuns.has(index) && /^\u0005+$/u.test(source.storage.text.slice(run.start, run.end))) direct.delete("special");
      if (fields2.handledRuns.has(index) && /^[\u0013-\u0015]+$/u.test(source.storage.text.slice(run.start, run.end))) direct.delete("special");
      const result = characterProperties(format, direct, source.fonts, located, "character");
      if (format.characterStyleIndex !== 10) {
        requireDoc(character, "invalid-formatting-data", "Run character style was not projected");
        result.unshift(e("rStyle", { val: styleId(format.characterStyleIndex) }));
      }
      diagnoseUnsupported(format.unsupportedOpcodes.filter((code) => !revisionMetadataOpcodes.has(code) && (!pictures?.handledRuns.has(index) || ![
        27139,
        2054,
        2134,
        2058
      ].includes(code))), "character", located);
      return result;
    }
    function paragraph(index, section, tablePositioned = false) {
      const record = source.paragraphs[index];
      requireDoc(record.start >= previousEnd, "invalid-paragraph-data", "Body projection must follow source order");
      previousEnd = record.end;
      fields2.enterParagraph(index);
      const located = withSourceRange(context, record.start, record.end);
      const textEnd = record.end - 1;
      while (source.runs[runIndex] && source.runs[runIndex].end <= record.start) runIndex++;
      const children = [];
      let position2 = record.start;
      while (position2 < textEnd) {
        children.push(...bookmarks.at(position2, fields2.inInstruction, fields2.inField));
        children.push(...comments?.boundaries?.at(position2, fields2.inField) ?? []);
        while (source.runs[runIndex] && source.runs[runIndex].end <= position2) runIndex++;
        const run = source.runs[runIndex];
        requireDoc(run && run.start <= position2 && run.end > position2, "invalid-formatting-data", "Run coverage does not cover source text");
        const cut = bookmarks.next(Math.min(run.end, textEnd));
        const end = comments?.boundaries?.next(cut) ?? cut;
        const review = projectInlineRevision(source, runIndex, position2, end, fields2.inField, located);
        const inline = projectInline(source.storage.text, position2, end, textEnd, fields2, context, pictures ? (cp) => pictures.project(cp, runIndex) : void 0, notes ? (cp) => notes.project(cp, runIndex) : void 0, comments ? (cp, inField) => comments.project(cp, runIndex, inField) : void 0, pictures ? (cp) => pictures.projectFloating(cp, runIndex) : void 0);
        if (inline.children.length) {
          const properties2 = runProperties(runIndex, review.handled);
          children.push(review.wrap(e("r", review.attributes, [...properties2.length ? [e("rPr", {}, properties2)] : [], ...inline.children])));
        }
        position2 = inline.next;
      }
      children.push(...bookmarks.at(textEnd, fields2.inInstruction, fields2.inField));
      children.push(...comments?.boundaries?.at(textEnd, fields2.inField) ?? []);
      while (source.runs[runIndex] && source.runs[runIndex].end <= textEnd) runIndex++;
      requireDoc(source.runs[runIndex] && source.runs[runIndex].start <= textEnd && source.runs[runIndex].end >= record.end, "invalid-formatting-data", "Paragraph marker has no complete run authority");
      const pPr = [e("pStyle", { val: styleId(source.paragraphFormats[index].styleIndex) }), ...paragraphProperties(source.paragraphFormats[index], source.paragraphFields[index], located, "paragraph", numbering?.paragraph(index, source))];
      const markRevision = projectParagraphRevision(source, index, runIndex, range.end, !!section, located);
      const marker = [...runProperties(runIndex, markRevision.handled), ...markRevision.children];
      if (marker.length) pPr.push(e("rPr", {}, marker));
      if (section) pPr.push(section);
      const unsupported = source.paragraphFormats[index].unsupportedOpcodes;
      if (tablePositioned && unsupported.some((code) => paragraphFrameOpcodes.has(code))) located.diagnose({
        code: "table-frame-position-overridden",
        kind: "compatibility",
        source: "paragraph",
        message: "Independent table positioning overrides redundant paragraph-frame properties inside this table."
      });
      diagnoseUnsupported(unsupported.filter((code) => (!tablePositioned || !paragraphFrameOpcodes.has(code)) && !structureCodes.has(code) && (code >>> 10 & 7) !== 5 && (!numbering?.handled || code !== 17931 && code !== 9738)), "paragraph", located);
      return e("p", {}, [e("pPr", {}, pPr), ...children]);
    }
    return {
      paragraph,
      /** @param blocks - Complete typed Story. @returns Atomically admitted field and bookmark output. */
      finish(blocks) {
        fields2.finish();
        return bookmarks.finish(blocks);
      }
    };
  }
  function projectStoryBlocks(source, styles, context, range, numbering, pictures, notes, comments) {
    const body = createBodyProjection(source, styles, context, numbering, pictures, range, notes, comments);
    const sections = range.sections ?? [];
    const sectionEnds = new Map(sections.slice(0, -1).map((section) => [section.end, section.properties]));
    const children = [];
    let index = findSourceInterval(source.paragraphs, range.start);
    let tableIndex = findSourceInterval(source.topTables, range.start);
    const firstTable = source.topTables[tableIndex];
    requireDoc(!firstTable || firstTable.start >= range.start, "invalid-story-data", "Story starts inside another table");
    requireDoc(source.paragraphs[index]?.start === range.start, "invalid-story-data", "Story starts inside a source paragraph");
    function paragraph(index2, positioned = false) {
      return body.paragraph(index2, sectionEnds.get(source.paragraphs[index2].end), positioned);
    }
    function blocks(blocks2, positioned) {
      return blocks2.map((block) => block.kind === "paragraph" ? paragraph(block.index, positioned) : table(block.index));
    }
    function table(index2) {
      const value = source.tables[index2];
      requireDoc(value.start >= range.start && value.end <= range.end, "invalid-story-data", "Table crosses a story boundary");
      requireDoc(!sections.some((section) => section.end > value.start && section.end < value.end), "unsupported-table", "Section boundaries inside a table require a dedicated projection");
      return projectSourceTable(source, index2, (children2) => blocks(children2, !!value.identity.position), context);
    }
    let end = range.start;
    while (index < source.paragraphs.length && source.paragraphs[index].start < range.end) {
      const current = source.paragraphs[index];
      requireDoc(current.end <= range.end, "invalid-story-data", "Story ends inside a source paragraph");
      const top = source.topTables[tableIndex];
      if (top?.start === current.start) {
        children.push(table(top.index));
        end = top.end;
        while (index < source.paragraphs.length && source.paragraphs[index].end <= end) index++;
        tableIndex++;
      } else {
        children.push(paragraph(index));
        end = current.end;
        index++;
      }
    }
    requireDoc(end === range.end, "invalid-story-data", "Story content has incomplete paragraph coverage");
    return body.finish(children);
  }
  var officeRelationships = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/";
  function wordPart(name, type, root) {
    return {
      name,
      contentType: `application/vnd.openxmlformats-officedocument.wordprocessingml.${type}+xml`,
      root
    };
  }
  function projectHeaderFooters(input, styles, numbering, pictures, context) {
    const references = /* @__PURE__ */ new Map();
    const result = {
      parts: [],
      relationships: [],
      resources: [],
      references
    };
    if (!input.directory) return result;
    const { directory, content } = input;
    const e = context.element;
    for (const [index, story] of directory.stories.entries()) {
      if (story.start === story.end) continue;
      const key = `doc-${story.kind}-${index}`;
      const name = `/word/${story.kind}${index + 1}.xml`;
      const media = content ? pictures.forStory(content, name) : null;
      let children;
      try {
        const refusal = input.refusals.get(story.start);
        if (refusal) throw refusal;
        requireDoc(content && media, "invalid-story-data", "Source story formatting is unavailable");
        children = projectStoryBlocks(content, styles, context, {
          start: story.start,
          end: story.contentEnd
        }, numbering, media);
        result.resources.push(...media.resources);
        result.relationships.push(...media.relationships);
      } catch (error) {
        if (!recoverStorySource(error, context)) throw error;
        context.diagnose({
          code: "header-footer-content-unprojected",
          kind: "loss",
          source: `section:${story.section}:${story.kind}:${story.variant}`,
          start: story.start,
          end: story.end,
          message: `An explicit blank story replaces unprojectable content (${error.code}: ${error.message}); section inheritance is preserved.`
        });
        children = [e("p")];
      }
      result.parts.push(wordPart(name, story.kind, e(story.kind === "header" ? "hdr" : "ftr", {}, children)));
      result.relationships.push({
        key,
        sourcePart: "/word/document.xml",
        relationshipType: `${officeRelationships}${story.kind}`,
        target: name,
        targetMode: "internal"
      });
      const reference = context.xml({
        namespaceUri: wordNamespace,
        prefix: "w",
        localName: `${story.kind}Reference`,
        attributes: [{
          namespaceUri: wordNamespace,
          prefix: "w",
          localName: "type",
          value: story.variant
        }, {
          namespaceUri: officeRelationships.slice(0, -1),
          prefix: "r",
          localName: "id",
          value: {
            kind: "relationship-reference",
            key
          }
        }],
        children: []
      });
      const section = references.get(story.section) ?? [];
      section.push(reference);
      references.set(story.section, section);
    }
    for (const section of references.values()) section.sort((left, right) => Number(left.localName === "footerReference") - Number(right.localName === "footerReference"));
    return result;
  }
  function readNoteInput(source, context) {
    const contents = /* @__PURE__ */ new Map();
    const refusals = /* @__PURE__ */ new Map();
    let entries;
    try {
      entries = readNoteRecords(source.table, source.header, source.storage, source.limits).entries;
    } catch (error) {
      if (!recoverStorySource(error, context)) throw error;
      context.diagnose({
        code: "note-directory-unprojected",
        kind: "loss",
        source: "notes",
        message: `Note membership is omitted (${error.code}: ${error.message}); no unverified references are installed.`
      });
      return {
        entries: [],
        contents,
        refusals
      };
    }
    for (const [kind, index] of [["footnote", 1], ["endnote", 4]]) {
      const notes = entries.filter((note) => note.kind === kind);
      if (!notes.length) continue;
      const story = source.header.stories[index];
      try {
        const formatting = readStoryFormatting(source, story);
        contents.set(kind, readStoryTables(formatting, notes, refusals, context));
      } catch (error) {
        if (!recoverStorySource(error, context)) throw error;
        context.diagnose({
          code: "note-source-unprojected",
          kind: "loss",
          source: `story:${kind}`,
          start: story.start,
          end: story.end,
          message: `Note source formatting is unavailable (${error.code}: ${error.message}).`
        });
      }
    }
    return {
      entries,
      contents,
      refusals
    };
  }
  function projectNoteContent(source, note, styles, numbering, pictures, context) {
    const marker = source.storage.text.indexOf("\x02", note.start);
    const next = marker < 0 ? -1 : source.storage.text.indexOf("\x02", marker + 1);
    requireDoc(marker >= note.start && marker < note.end && (next < 0 || next >= note.end), "invalid-story-data", "Automatic note requires one unambiguous source self marker");
    const runIndex = findSourceInterval(source.runs, marker);
    requireDoc(source.runs[runIndex]?.baseFormat.special, "invalid-story-data", "Note self marker is missing CFSpec");
    if (marker !== note.start) context.diagnose({
      code: "note-self-marker-position-host-limit",
      kind: "host-limit",
      source: `note:${note.kind}:${note.index}`,
      start: marker,
      end: marker + 1,
      message: "The DOCX retains the source self-marker position; LitAST and Classic derive the marker before the first paragraph."
    });
    let seen = false;
    const handledRuns = /* @__PURE__ */ new Set();
    const children = projectStoryBlocks(source, styles, context, note, numbering, pictures, {
      handledRuns,
      project(position2, index) {
        if (position2 !== marker) return void 0;
        seen = true;
        handledRuns.add(index);
        return context.element(`${note.kind}Ref`);
      }
    });
    requireDoc(seen, "invalid-story-data", "Note self marker was hidden inside an omitted field instruction");
    return children;
  }
  function projectNotes(source, input, styles, numbering, pictures, context) {
    const pending = /* @__PURE__ */ new Map();
    const e = context.element;
    for (const note of input.entries) {
      const location = {
        source: `note:${note.kind}:${note.index}`,
        start: note.anchor,
        end: note.anchor + 1
      };
      if (!note.autoNumbered) {
        context.diagnose({
          ...location,
          code: "note-custom-marker-unprojected",
          kind: "loss",
          message: "Custom note references require their own marker contract; the source main-story character remains author text."
        });
        continue;
      }
      if (!source.runs[findSourceInterval(source.runs, note.anchor)]?.baseFormat.special) {
        context.diagnose({
          ...location,
          code: "note-reference-unprojected",
          kind: "loss",
          message: "The automatic reference lacks CFSpec and cannot establish an editable note identity."
        });
        continue;
      }
      const content = input.contents.get(note.kind);
      const media = content ? pictures.forStory(content, `/word/${note.kind}s.xml`) : void 0;
      let children;
      let successful = false;
      try {
        const refusal = input.refusals.get(note.start);
        if (refusal) throw refusal;
        requireDoc(content && media, "invalid-story-data", "Note content source is unavailable");
        children = projectNoteContent(content, note, styles, numbering, media, context);
        successful = true;
      } catch (error) {
        if (!recoverStorySource(error, context)) throw error;
        context.diagnose({
          code: "note-content-unprojected",
          kind: "loss",
          source: location.source,
          start: note.start,
          end: note.end,
          message: `An explicit blank note replaces refused content (${error.code}: ${error.message}); its verified reference remains connected.`
        });
        children = [e("p", {}, [e("r", {}, [e(`${note.kind}Ref`)])])];
      }
      pending.set(note.anchor, {
        source: note,
        referenced: false,
        element: e(note.kind, { id: note.index + 1 }, children),
        ...successful && media ? { media } : {}
      });
    }
    const result = {
      parts: [],
      relationships: [],
      resources: [],
      handledRuns: /* @__PURE__ */ new Set(),
      project(position2, runIndex) {
        const output = pending.get(position2);
        if (!output) return void 0;
        requireDoc(!output.referenced, "invalid-story-data", "A note reference was projected twice");
        output.referenced = true;
        result.handledRuns.add(runIndex);
        return e(`${output.source.kind}Reference`, { id: output.source.index + 1 });
      },
      finish() {
        for (const output of pending.values()) if (!output.referenced) context.diagnose({
          code: "note-reference-unprojected",
          kind: "loss",
          source: `note:${output.source.kind}:${output.source.index}`,
          start: output.source.anchor,
          end: output.source.anchor + 1,
          message: "The source reference belongs to omitted main-story content; its note part entry is omitted as well."
        });
        for (const kind of ["footnote", "endnote"]) {
          const notes = [...pending.values()].filter((output) => output.referenced && output.source.kind === kind);
          if (!notes.length) continue;
          const name = `/word/${kind}s.xml`;
          const separators = ["separator", "continuationSeparator"].map((type, index) => e(kind, {
            id: index - 1,
            type
          }, [e("p", {}, [e("r", {}, [e(type)])])]));
          result.parts.push(wordPart(name, `${kind}s`, e(`${kind}s`, {}, [...separators, ...notes.map((note) => note.element)])));
          result.relationships.push({
            key: `${kind}s`,
            sourcePart: "/word/document.xml",
            relationshipType: `${officeRelationships}${kind}s`,
            target: name,
            targetMode: "internal"
          });
          for (const note of notes) if (note.media) {
            result.relationships.push(...note.media.relationships);
            result.resources.push(...note.media.resources);
            if (note.media.relationships.length) context.diagnose({
              code: "note-resources-host-limit",
              kind: "host-limit",
              source: `note:${kind}:${note.source.index}`,
              start: note.source.start,
              end: note.source.end,
              message: "The DOCX contains part-local note media; regenerating edited LitAST note resources requires further writer support."
            });
          }
          context.diagnose({
            code: "note-separators-approximated",
            kind: "approximation",
            source: `story:${kind}`,
            message: "Source separator stories require further projection; this output uses standard note separators."
          });
        }
      }
    };
    return result;
  }
  function readCommentInput(source, context) {
    const refusals = /* @__PURE__ */ new Map();
    let entries;
    try {
      entries = readCommentRecords(source.table, source.header, source.storage, source.limits).entries;
    } catch (error) {
      if (!recoverStorySource(error, context)) throw error;
      context.diagnose({
        code: "comment-directory-unprojected",
        kind: "loss",
        source: "comments",
        message: `Comment membership is omitted (${error.code}: ${error.message}); no unverified references or entries are installed.`
      });
      return {
        entries: [],
        refusals
      };
    }
    if (!entries.length) return {
      entries,
      refusals
    };
    const story = source.header.stories[3];
    try {
      const formatting = readStoryFormatting(source, story);
      return {
        entries,
        refusals,
        content: readStoryTables(formatting, entries, refusals, context)
      };
    } catch (error) {
      if (!recoverStorySource(error, context)) throw error;
      context.diagnose({
        code: "comment-source-unprojected",
        kind: "loss",
        source: "story:comment",
        start: story.start,
        end: story.end,
        message: `Comment source formatting is unavailable (${error.code}: ${error.message}); its message threads are omitted.`
      });
      return {
        entries,
        refusals
      };
    }
  }
  function projectCommentContent(source, entry, styles, numbering, pictures, context) {
    const marker = source.storage.text.indexOf("\x05", entry.start);
    const hasMarker = marker >= entry.start && marker < entry.end;
    const next = hasMarker ? source.storage.text.indexOf("\x05", marker + 1) : -1;
    requireDoc(next < 0 || next >= entry.end, "invalid-story-data", "Comment body has ambiguous multiple self markers");
    if (!hasMarker) context.diagnose({
      code: "comment-self-marker-absent",
      kind: "compatibility",
      source: `comment:${entry.index}`,
      start: entry.start,
      end: entry.end,
      message: "The source message omits its optional producer self-marker; complete author text is retained without inventing a control."
    });
    else if (!source.runs[findSourceInterval(source.runs, marker)]?.baseFormat.special) context.diagnose({
      code: "comment-control-flag-missing",
      kind: "compatibility",
      source: `comment:${entry.index}`,
      start: marker,
      end: marker + 1,
      message: "The original comment self-marker lacks CFSpec; its validated message scope and unique control establish ownership."
    });
    let seen = false;
    const children = projectStoryBlocks(source, styles, context, entry, numbering, pictures, void 0, {
      handledRuns: /* @__PURE__ */ new Set(),
      project(position2, runIndex) {
        if (!hasMarker || position2 !== marker) return void 0;
        seen = true;
        this.handledRuns.add(runIndex);
        return context.element("annotationRef");
      }
    });
    requireDoc(!hasMarker || seen, "invalid-story-data", "Comment self-marker belongs to omitted field instruction data");
    if (hasMarker) context.diagnose({
      code: "comment-self-marker-presentation-host-limit",
      kind: "host-limit",
      source: `comment:${entry.index}`,
      start: marker,
      end: marker + 1,
      message: "The initial DOCX retains the exact annotationRef position; LitAST and Classic keep the complete author body but do not model legacy comment ordinal presentation in regenerated messages."
    });
    if (children[children.length - 1]?.localName !== "p") children.push(context.element("p"));
    const last = children.length - 1, paragraph = children[last];
    children[last] = context.xml({
      ...paragraph,
      attributes: [...paragraph.attributes, {
        namespaceUri: "http://schemas.microsoft.com/office/word/2010/wordml",
        localName: "paraId",
        prefix: "w14",
        value: commentParagraphId(entry.index)
      }]
    });
    return children;
  }
  function commentParagraphId(index) {
    return (index + 1).toString(16).padStart(8, "0").toUpperCase();
  }
  function commentDate(entry, context) {
    const raw = entry.extra?.rawTimestamp;
    if (raw === void 0) return void 0;
    const date = readFloatingDttm(raw);
    if (date === null) {
      context.diagnose({
        code: "comment-date-unprojected",
        kind: "loss",
        source: `comment:${entry.index}`,
        start: entry.start,
        end: entry.end,
        message: `Invalid source DTTM 0x${raw.toString(16)} is omitted; the message and its original raw timestamp remain independently inspectable.`
      });
      return;
    }
    return date;
  }
  function installCommentParts(outputs, result, context) {
    if (!outputs.length) return;
    result.parts.push(wordPart("/word/comments.xml", "comments", context.element("comments", {}, outputs.map((output) => output.element))));
    result.relationships.push({
      key: "comments",
      sourcePart: "/word/document.xml",
      relationshipType: `${officeRelationships}comments`,
      target: "/word/comments.xml",
      targetMode: "internal"
    });
    for (const output of outputs) {
      result.relationships.push(...output.media.relationships);
      result.resources.push(...output.media.resources);
    }
    if (!outputs.some((output) => output.source.extra?.parentIndex !== null && output.source.extra?.parentIndex !== void 0)) return;
    const namespaceUri = "http://schemas.microsoft.com/office/word/2012/wordml";
    const root = context.xml({
      namespaceUri,
      prefix: "w15",
      localName: "commentsEx",
      attributes: [],
      children: outputs.map((output) => {
        const parent = output.source.extra?.parentIndex;
        return context.xml({
          namespaceUri,
          prefix: "w15",
          localName: "commentEx",
          children: [],
          attributes: [
            {
              namespaceUri,
              prefix: "w15",
              localName: "paraId",
              value: commentParagraphId(output.source.index)
            },
            ...parent === null || parent === void 0 ? [] : [{
              namespaceUri,
              prefix: "w15",
              localName: "paraIdParent",
              value: commentParagraphId(parent)
            }],
            {
              namespaceUri,
              prefix: "w15",
              localName: "done",
              value: "0"
            }
          ]
        });
      })
    });
    result.parts.push(wordPart("/word/commentsExtended.xml", "commentsExtended", root));
    result.relationships.push({
      key: "commentsExtended",
      sourcePart: "/word/document.xml",
      relationshipType: "http://schemas.microsoft.com/office/2011/relationships/commentsExtended",
      target: "/word/commentsExtended.xml",
      targetMode: "internal"
    });
  }
  function commentRanges(entries, pending, failed, text, context) {
    const events = [];
    function splitsScalar(cp) {
      return cp > 0 && text.charCodeAt(cp - 1) >= 55296 && text.charCodeAt(cp - 1) <= 56319 && text.charCodeAt(cp) >= 56320 && text.charCodeAt(cp) <= 57343;
    }
    for (const entry of entries) {
      if (!entry.range || !pending.has(entry.index)) continue;
      if (splitsScalar(entry.range.start) || splitsScalar(entry.range.end)) {
        failed.add(entry.index);
        context.diagnose({
          code: "comment-surrogate-boundary-unprojected",
          kind: "loss",
          source: `comment:${entry.index}`,
          start: entry.range.start,
          end: entry.range.end,
          message: "A source annotation range divides a Unicode scalar; its complete thread is omitted without moving the range."
        });
        continue;
      }
      if (!(entry.range.rawFlags & 16384)) context.diagnose({
        code: "comment-range-export-hint-unprojected",
        kind: "loss",
        source: `comment:${entry.index}`,
        start: entry.range.start,
        end: entry.range.end,
        message: "The annotation bookmark disposable/export hint has no standard comment-range counterpart; the original named message target is retained."
      });
      if (entry.range.end === entry.range.start + 1 && [1, 8].includes(text.charCodeAt(entry.range.start))) context.diagnose({
        code: "comment-object-target-unverified",
        kind: "host-limit",
        source: `comment:${entry.index}`,
        start: entry.range.start,
        end: entry.range.end,
        message: "The original annotation targets one source object; object import and native object-range selection have independent admission and are not inferred from the retained comment markers."
      });
      events.push({
        position: entry.range.start,
        index: entry.index,
        start: true
      }, {
        position: entry.range.end,
        index: entry.index,
        start: false
      });
    }
    events.sort((a, b) => a.position - b.position || Number(a.start) - Number(b.start) || a.index - b.index);
    let cursor = 0;
    return {
      /** @param position - Exact next source CP. @param inField - Any open field ownership. @returns Paragraph-level range events at this boundary. */
      at(position2, inField) {
        const result = [];
        while (events[cursor] && events[cursor].position < position2) cursor++;
        while (events[cursor]?.position === position2) {
          const event = events[cursor++], output = pending.get(event.index);
          if (inField) {
            failed.add(event.index);
            continue;
          }
          output.boundaries++;
          if (output.source.extra?.parentIndex !== null && output.source.extra?.parentIndex !== void 0) continue;
          result.push(context.element(event.start ? "commentRangeStart" : "commentRangeEnd", { id: event.index }));
        }
        return result;
      },
      /** @param end - Current format/paragraph cut. @returns Earlier range event or unchanged cut. */
      next: (end) => Math.min(end, events[cursor]?.position ?? end)
    };
  }
  function omitCommentThreads(root, omitted) {
    return {
      ...root,
      children: root.children.flatMap((child) => {
        if (typeof child === "string") return [child];
        if ([
          "commentRangeStart",
          "commentRangeEnd",
          "commentReference"
        ].includes(child.localName) && omitted.has(String(child.attributes.find((attribute2) => attribute2.localName === "id")?.value))) return [];
        return [omitCommentThreads(child, omitted)];
      })
    };
  }
  function commentThreadRoots(entries) {
    const roots = Array(entries.length).fill(-1);
    for (const entry of entries) {
      const path = [];
      let cursor = entry.index;
      while (roots[cursor] === -1) {
        path.push(cursor);
        const parent = entries[cursor].extra?.parentIndex;
        if (parent === null || parent === void 0) {
          roots[cursor] = cursor;
          break;
        }
        cursor = parent;
      }
      const root = roots[cursor];
      for (const index of path) roots[index] = root;
    }
    return roots;
  }
  function projectComments(source, input, styles, numbering, pictures, context) {
    const pending = /* @__PURE__ */ new Map(), failed = /* @__PURE__ */ new Set(), roots = commentThreadRoots(input.entries);
    const e = context.element;
    for (const entry of input.entries) {
      const content = input.content, media = content ? pictures.forStory(content, "/word/comments.xml") : void 0;
      try {
        const refusal = input.refusals.get(entry.start);
        if (refusal) throw refusal;
        requireDoc(content && media, "invalid-story-data", "Comment body source is unavailable");
        const children = projectCommentContent(content, entry, styles, numbering, media, context);
        const date = commentDate(entry, context);
        pending.set(entry.index, {
          source: entry,
          media,
          referenced: false,
          boundaries: 0,
          element: e("comment", {
            id: entry.index,
            author: entry.author,
            initials: entry.initials,
            ...date ? { date } : {}
          }, children)
        });
        if (entry.extra?.ink) context.diagnose({
          code: "comment-ink-unprojected",
          kind: "loss",
          source: `comment:${entry.index}`,
          start: entry.start,
          end: entry.end,
          message: "The original message is an ink annotation; ordinary message content is retained, while ink-specific data and editing require their own owner."
        });
      } catch (error) {
        if (!recoverStorySource(error, context)) throw error;
        failed.add(entry.index);
        context.diagnose({
          code: "comment-content-unprojected",
          kind: "loss",
          source: `comment:${entry.index}`,
          start: entry.start,
          end: entry.end,
          message: `The complete thread is omitted after a message-body refusal (${error.code}: ${error.message}); no partial message or resources are installed.`
        });
      }
    }
    const byAnchor = new Map([...pending.values()].map((output) => [output.source.anchor, output]));
    const result = {
      parts: [],
      relationships: [],
      resources: [],
      handledRuns: /* @__PURE__ */ new Set(),
      boundaries: commentRanges(input.entries, pending, failed, source.storage.text, context),
      project(position2, runIndex, inField) {
        const output = byAnchor.get(position2);
        if (!output) return void 0;
        if (inField) {
          failed.add(output.source.index);
          return;
        }
        requireDoc(!output.referenced, "invalid-story-data", "A comment reference was projected twice");
        if (!source.runs[findSourceInterval(source.runs, position2)]?.baseFormat.special) context.diagnose({
          code: "comment-control-flag-missing",
          kind: "compatibility",
          source: `comment:${output.source.index}`,
          start: position2,
          end: position2 + 1,
          message: "The source reference lacks CFSpec; its validated directory and actual U+0005 establish comment ownership."
        });
        output.referenced = true;
        result.handledRuns.add(runIndex);
        if (output.source.extra?.parentIndex !== null && output.source.extra?.parentIndex !== void 0) {
          context.diagnose({
            code: "comment-reply-target-unprojected",
            kind: "loss",
            source: `comment:${output.source.index}`,
            start: output.source.range?.start ?? position2,
            end: output.source.range?.end ?? position2 + 1,
            message: "The reply body and original parent are retained; its separate legacy quotation/reference is omitted because the native comment owner anchors the whole thread at its root."
          });
          return null;
        }
        return e("commentReference", { id: output.source.index });
      },
      finish(document) {
        for (const output of pending.values()) if (!output.referenced || output.boundaries !== (output.source.range ? 2 : 0)) failed.add(output.source.index);
        const omittedRoots = new Set([...failed].map((index) => roots[index]));
        const omitted = new Set(input.entries.filter((entry) => omittedRoots.has(roots[entry.index])).map((entry) => String(entry.index)));
        for (const index of omittedRoots) {
          const entry = input.entries[index];
          context.diagnose({
            code: "comment-thread-unprojected",
            kind: "loss",
            source: `comment:${index}`,
            start: entry.anchor,
            end: entry.anchor + 1,
            message: "A message body, main reference or range endpoint has no admitted displayed carrier, including field-owned or row-only content; all entries, markers and resources of this thread are omitted."
          });
        }
        installCommentParts([...pending.values()].filter((output) => !omitted.has(String(output.source.index))), result, context);
        return omitted.size ? omitCommentThreads(document, omitted) : document;
      }
    };
    return result;
  }
  var formats = [
    "decimal",
    "upperRoman",
    "lowerRoman",
    "upperLetter",
    "lowerLetter",
    "ordinal",
    "cardinalText",
    "ordinalText",
    "hex",
    "chicago",
    "ideographDigital",
    "japaneseCounting",
    "aiueo",
    "iroha",
    "decimalFullWidth",
    "decimalHalfWidth",
    "japaneseLegal",
    "japaneseDigitalTenThousand",
    "decimalEnclosedCircle",
    "decimalFullWidth2",
    "aiueoFullWidth",
    "irohaFullWidth",
    "decimalZero",
    "bullet",
    "ganada",
    "chosung",
    "decimalEnclosedFullstop",
    "decimalEnclosedParen",
    "decimalEnclosedCircleChinese",
    "ideographEnclosedCircle",
    "ideographTraditional",
    "ideographZodiac",
    "ideographZodiacTraditional",
    "taiwaneseCounting",
    "ideographLegalTraditional",
    "taiwaneseCountingThousand",
    "taiwaneseDigital",
    "chineseCounting",
    "chineseLegalSimplified",
    "chineseCountingThousand",
    "decimal",
    "koreanDigital",
    "koreanCounting",
    "koreanLegal",
    "koreanDigital2",
    "hebrew1",
    "arabicAlpha",
    "hebrew2",
    "arabicAbjad",
    "hindiVowels",
    "hindiConsonants",
    "hindiNumbers",
    "hindiCounting",
    "thaiLetters",
    "thaiNumbers",
    "thaiCounting",
    "vietnameseCounting",
    "numberInDash",
    "russianLower",
    "russianUpper"
  ];
  function numberingFormat(code, domain = "list") {
    requireDoc(domain !== "list" || ![
      8,
      9,
      15,
      19
    ].includes(code), "unsupported-numbering", `Numbering format ${code} is reserved for DOC list levels`);
    if (code === 255) return "none";
    const format = formats[code];
    requireDoc(format, "unsupported-numbering", `Numbering format ${code} has no admitted OOXML mapping`);
    return format;
  }
  var restarts = [
    "continuous",
    "eachSect",
    "eachPage"
  ];
  var footnotePositions = [
    "sectEnd",
    "pageBottom",
    "beneathText"
  ];
  function documentNoteValues(kind, rule, endnotePosition) {
    return {
      pos: kind === "footnote" ? footnotePositions[rule?.position ?? 1] : endnotePosition === 0 ? "sectEnd" : "docEnd",
      numFmt: numberingFormat(rule?.format ?? (kind === "footnote" ? 0 : 2), "note"),
      numStart: rule?.start ?? 1,
      numRestart: restarts[rule?.restart ?? 0]
    };
  }
  function sectionNoteValues(rule, source, context) {
    const result = {};
    for (const field of rule.explicit) if (field === "format") result.numFmt = numberingFormat(rule.format, "note");
    else if (field === "position") result.pos = footnotePositions[rule.position];
    else if (field === "restart") result.numRestart = restarts[rule.restart];
    else if (rule.restart === 0) result.numStart = rule.offset;
    else context.diagnose({
      code: "ignored-note-offset",
      kind: "compatibility",
      source,
      message: "The source continuous-numbering offset is ignored because this section restarts its note numbering."
    });
    return result;
  }
  function projectNoteSettings(source, sectionRecords, entries, context) {
    const sections = /* @__PURE__ */ new Map();
    const result = {
      documentProperties: [],
      sections
    };
    const kinds = ["footnote", "endnote"].filter((kind) => entries.some((note) => note.kind === kind && note.autoNumbered));
    if (!kinds.length) return result;
    let document;
    try {
      document = readNoteDocumentSettings(source.table, source.header);
    } catch (error) {
      refuse(error, "document:notes", context);
      return result;
    }
    if (!document) context.diagnose({
      code: "note-document-settings-missing",
      kind: "approximation",
      source: "document:notes",
      message: "The source has no DOP note settings; output uses explicit Word defaults until document settings are available."
    });
    for (const kind of kinds) try {
      const values = documentNoteValues(kind, document?.legacyNumbering?.[kind], document?.endnotePosition ?? 3);
      const property = notePropertyXml(kind, values, context);
      result.documentProperties.push({
        ...property,
        children: [
          ...property.children,
          context.element(kind, { id: -1 }),
          context.element(kind, { id: 0 })
        ]
      });
      reportHostLimit(kind, values, `document:${kind}`, context);
    } catch (error) {
      refuse(error, `document:${kind}`, context);
    }
    for (const [index, record] of sectionRecords.entries()) {
      let settings;
      try {
        settings = readNoteSectionSettings(record);
      } catch (error) {
        refuse(error, `section:${index}:notes`, context);
        continue;
      }
      const projected = {
        elements: [],
        handled: /* @__PURE__ */ new Set()
      };
      if (kinds.includes("endnote") && settings.suppressEndnotes !== void 0) {
        projected.suppressEndnotes = settings.suppressEndnotes;
        projected.handled.add(12306);
        if (settings.suppressEndnotes) context.diagnose({
          code: "note-settings-host-limit",
          kind: "host-limit",
          source: `section:${index}:endnote`,
          message: "Section-end endnote suppression is preserved in OOXML; native Classic note placement requires further support."
        });
      }
      if (source.header.version > 217) for (const kind of kinds) {
        const location = `section:${index}:${kind}`;
        try {
          const values = sectionNoteValues(settings[kind], location, context);
          if (Object.keys(values).length) {
            projected.elements.push(notePropertyXml(kind, values, context));
            reportHostLimit(kind, values, location, context);
          }
          const opcodes = kind === "footnote" ? [
            12347,
            12348,
            20543,
            20544
          ] : [
            12350,
            20545,
            20546
          ];
          for (const operation of record.operations) if (opcodes.includes(operation.opcode)) projected.handled.add(operation.opcode);
        } catch (error) {
          refuse(error, location, context);
        }
      }
      sections.set(index, projected);
    }
    return result;
  }
  function notePropertyXml(kind, values, context) {
    return context.element(`${kind}Pr`, {}, [
      "pos",
      "numFmt",
      "numStart",
      "numRestart"
    ].flatMap((name) => values[name] === void 0 ? [] : [context.element(name, { val: values[name] })]));
  }
  function reportHostLimit(kind, values, source, context) {
    const defaults3 = {
      numFmt: kind === "footnote" ? "decimal" : "lowerRoman",
      numStart: 1,
      numRestart: "continuous",
      pos: kind === "footnote" ? "pageBottom" : "docEnd"
    };
    if (Object.entries(values).some(([field, value]) => value !== defaults3[field])) context.diagnose({
      code: "note-settings-host-limit",
      kind: "host-limit",
      source,
      message: "Source note numbering or placement is preserved in OOXML; native Classic display currently uses default continuous markers and placement."
    });
  }
  function refuse(error, source, context) {
    if (!recoverStorySource(error, context) && !(error instanceof DocReadError && error.code === "unsupported-numbering" && context.report.lossPolicy === "best-effort")) throw error;
    context.diagnose({
      code: "note-settings-unprojected",
      kind: "loss",
      source,
      message: `Note settings are omitted (${error.code}: ${error.message}); validated note content remains independently connected.`
    });
  }
  function projectDocument(source, styles, sections, context, numbering, pictures, notes, comments) {
    const children = projectStoryBlocks(source, styles, context, {
      start: 0,
      end: source.header.stories[0].end,
      sections
    }, numbering, pictures, notes, comments);
    children.push(sections[sections.length - 1].properties);
    return context.element("document", {}, [context.element("body", {}, children)]);
  }
  function numberingProperties(values, authority, context) {
    const { source, xml } = context;
    const { paragraph, paragraphFields, character, toggles } = values;
    const characterFields = new Set(values.characterFields);
    for (const [field, mode] of toggles) if (mode >= 128) {
      characterFields.delete(field);
      if (mode === 129) xml.diagnose({
        code: "numbering-inverse-toggle-unprojected",
        kind: "loss",
        source: authority,
        message: `Inverse-style marker ${field} cannot be represented across all paragraph contexts and is omitted.`
      });
    }
    const pPr = paragraphProperties(paragraph, paragraphFields, xml, authority);
    const rPr = characterProperties(character, characterFields, source.fonts, xml, authority);
    if (character.characterStyleIndex !== 10) {
      rPr.unshift(xml.element("rStyle", { val: styleId(character.characterStyleIndex) }));
      xml.diagnose({
        code: "numbering-character-style-host-limit",
        kind: "host-limit",
        source: authority,
        message: "The marker character-style reference is retained in OOXML; current Classic marker editing does not cover it."
      });
    }
    const codes = [.../* @__PURE__ */ new Set([...paragraph.unsupportedOpcodes, ...character.unsupportedOpcodes])];
    if (codes.length) xml.diagnose({
      code: "source-properties-unprojected",
      kind: "loss",
      source: authority,
      message: `Source operations ${codes.map((code) => `0x${code.toString(16)}`).join(", ")} are outside the admitted OOXML projection.`
    });
    if (pPr.some((value) => value.localName !== "ind") || rPr.length) xml.diagnose({
      code: "numbering-properties-host-limit",
      kind: "host-limit",
      source: authority,
      message: "Source level properties are retained in OOXML; complete marker and paragraph presentation requires separate LitAST/Classic field coverage."
    });
    return {
      pPr,
      rPr
    };
  }
  function projectNumberingLevel(level, definition, authority, context) {
    const e = context.xml.element;
    const linkedStyle = definition.styleIndexes[level.index];
    const compiled = context.levels.get(level);
    const { pPr, rPr } = numberingProperties(compiled.properties, authority, context);
    const children = [];
    if (level.startAt !== null) children.push(e("start", { val: level.startAt }));
    children.push(e("numFmt", { val: compiled.format }));
    if (level.restartLimit !== null) children.push(e("lvlRestart", { val: level.restartLimit }));
    if (linkedStyle !== 4095) children.push(e("pStyle", { val: styleId(linkedStyle) }));
    if (level.legal) children.push(e("isLgl"));
    children.push(e("suff", { val: [
      "tab",
      "space",
      "nothing"
    ][level.suffix] }), e("lvlText", { val: compiled.text }), e("lvlJc", { val: [
      "left",
      "center",
      "right"
    ][level.alignment] }));
    if (pPr.length) children.push(e("pPr", {}, pPr));
    if (rPr.length) children.push(e("rPr", {}, rPr));
    if (level.savedIndentTwips !== null || level.converted || level.htmlFlags) context.xml.diagnose({
      code: "numbering-level-metadata-unprojected",
      kind: "loss",
      source: authority,
      message: "Legacy removal indentation, converted-bidi and HTML metadata have no admitted equivalent in this projection."
    });
    return e("lvl", {
      ilvl: level.index,
      ...level.tentative ? { tentative: "1" } : {}
    }, children);
  }
  function projectNumberingOverride(override, definition, authority, context) {
    const e = context.xml.element;
    const level = override.formatting ?? definition.levels[override.level];
    const children = [];
    if (override.hasStartOverride && level.startAt !== null) children.push(e("startOverride", { val: override.formatting ? override.formatting.startAt : override.startOverride }));
    if (override.formatting) children.push(projectNumberingLevel(override.formatting, definition, authority, context));
    if (override.htmlFlags) context.xml.diagnose({
      code: "numbering-override-metadata-unprojected",
      kind: "loss",
      source: authority,
      message: "Legacy override HTML metadata is not projected."
    });
    return children.length ? e("lvlOverride", { ilvl: override.level }, children) : null;
  }
  function readNumberingPropertyValues(level, styleIndex, context) {
    const { source, characters } = context;
    const { reader } = source.context;
    const paragraph = copyParagraphFormat(source.paragraphStyles.resolve(styleIndex));
    paragraph.unsupportedOpcodes = [];
    const paragraphFields = /* @__PURE__ */ new Set();
    const pOperations = reader.read(level.paragraphProperties);
    requireDoc(pOperations.every((operation) => (operation.opcode >>> 10 & 7) === 1), "invalid-formatting-data", "Numbering paragraph payload contains a non-paragraph operation");
    requireDoc(!pOperations.some((operation) => operation.opcode === 17931 || operation.opcode === 9738), "unsupported-numbering", "Numbering level properties cannot introduce recursive list references");
    applyParagraphProperties(paragraph, pOperations, reader, paragraphFields);
    const characterFields = /* @__PURE__ */ new Set();
    const toggles = /* @__PURE__ */ new Map();
    const baseline = copyCharacterFormat(characters.paragraph(styleIndex));
    baseline.unsupportedOpcodes = [];
    const cOperations = reader.read(level.characterProperties);
    requireDoc(cOperations.every((operation) => (operation.opcode >>> 10 & 7) === 2), "invalid-formatting-data", "Numbering marker payload contains a non-character operation");
    const character = applyCharacterLayers(baseline, [cOperations], characters, reader, characterFields, toggles);
    validateCharacterFormat(character);
    for (const slot of [
      "ascii",
      "other",
      "eastAsia",
      "complex"
    ]) {
      const index = character.fontIndexes[slot];
      requireDoc(!characterFields.has(`font:${slot}`) || index === null || source.fonts[index], "invalid-formatting-data", "Numbering marker font slot points outside the source font table");
    }
    return {
      paragraph,
      paragraphFields,
      character,
      characterFields,
      toggles
    };
  }
  function numberingTemplate(level) {
    if (level.numberFormat === 255) return "";
    requireDoc(!/%[1-9]/u.test(level.template), "unsupported-numbering", "Literal percent-number text requires an unambiguous numbering template representation");
    const offsets = new Set(level.placeholderOffsets.map((value) => value - 1));
    let result = "";
    for (let unit = 0; unit < level.template.length; unit++) result += offsets.has(unit) ? `%${level.template.charCodeAt(unit) + 1}` : level.template[unit];
    return result;
  }
  function prepareNumberingLevels(records, instances, context) {
    const levels = /* @__PURE__ */ new Map();
    for (const index of instances) {
      const instance = records.instances[index - 1];
      const selected = levels.get(instance.definitionIndex) ?? [...records.definitions[instance.definitionIndex].levels];
      for (const override of instance.overrides) if (override.formatting) selected.push(override.formatting);
      levels.set(instance.definitionIndex, selected);
    }
    for (const [definitionIndex, selected] of levels) {
      const definition = records.definitions[definitionIndex];
      for (const level of selected) {
        const linked = definition.styleIndexes[level.index];
        const styleIndex = linked === 4095 ? 0 : linked;
        requireDoc(context.source.context.styles[styleIndex]?.kind === 1, "invalid-numbering-data", "Numbering level links to an invalid paragraph style");
        context.levels.set(level, {
          format: numberingFormat(level.numberFormat),
          text: numberingTemplate(level),
          properties: readNumberingPropertyValues(level, styleIndex, context)
        });
      }
    }
  }
  function referencedInstances(states, records) {
    return states.flatMap((state) => {
      const reference = resolveParagraphNumbering(state, records);
      requireDoc(!reference.keepLogicalIndentation, "unsupported-numbering", "Negative list references require a separate logical-indentation projection");
      return reference.instanceIndex !== null && reference.level !== 12 ? [reference.instanceIndex] : [];
    });
  }
  function styleNumberingReference(state, index, context) {
    if (state.rawIndex !== 2047) return numberingReference(state, context);
    context.diagnose({
      code: "legacy-style-numbering-unprojected",
      kind: "loss",
      source: `style:${index}`,
      message: "The old ANLD style reference is not a modern list instance. Its numbering is explicitly cancelled while the independent modern graph is retained."
    });
    return [context.element("numPr", {}, [context.element("numId", { val: 0 })])];
  }
  function numberingReference(state, context) {
    if (!state.referenceChanged && !state.levelChanged) return [];
    const e = context.element;
    const children = [];
    if (state.levelChanged && state.rawLevel <= 8) children.push(e("ilvl", { val: state.rawLevel }));
    if (state.rawLevel === 12) children.push(e("numId", { val: 0 }));
    else if (state.referenceChanged) children.push(e("numId", { val: state.rawIndex === 63489 ? 0 : state.rawIndex }));
    return children.length ? [e("numPr", {}, children)] : [];
  }
  var sourceRefusals = /* @__PURE__ */ new Set([
    "invalid-numbering-data",
    "unsupported-numbering",
    "unsupported-formatting",
    "invalid-formatting-data"
  ]);
  function projectNumbering(source, context, stories = []) {
    try {
      return compileNumbering(source, context, [source, ...stories]);
    } catch (error) {
      if (!(error instanceof DocReadError) || !sourceRefusals.has(error.code) || context.report.lossPolicy !== "best-effort") throw error;
      context.diagnose({
        code: "numbering-graph-unprojected",
        kind: "loss",
        source: "numbering",
        message: `The complete optional numbering graph is omitted (${error.code}: ${error.message}); no numbering part or references are installed.`
      });
      return {
        root: null,
        handled: false,
        paragraph: () => [],
        style: () => []
      };
    }
  }
  function compileNumbering(source, context, stories) {
    const records = readNumberingRecords(source.table, source.header, source.limits);
    const styleStates = /* @__PURE__ */ new Map();
    source.context.styles.forEach((style, index) => {
      if (style?.kind === 1) styleStates.set(index, source.paragraphStyles.resolveNumbering(index));
    });
    const modernStyles = [...styleStates.values()].filter((state) => state.rawIndex !== 2047);
    const needed = new Set(referencedInstances([...stories.flatMap((story) => story.paragraphNumbering), ...modernStyles], records));
    const definitions = new Set([...needed].map((index) => records.instances[index - 1].definitionIndex));
    const e = context.element;
    const levelContext = {
      source,
      xml: context,
      characters: createCharacterStyles(source.context, source.limits),
      levels: /* @__PURE__ */ new Map()
    };
    prepareNumberingLevels(records, needed, levelContext);
    const children = [];
    for (const index of definitions) {
      const definition = records.definitions[index];
      const authority = `numbering:definition:${index}`;
      const levels = definition.levels.map((level) => projectNumberingLevel(level, definition, `${authority}:level:${level.index}`, levelContext));
      children.push(e("abstractNum", { abstractNumId: index }, [
        e("nsid", { val: (definition.sourceId >>> 0).toString(16).padStart(8, "0").toUpperCase() }),
        e("multiLevelType", { val: definition.simple ? "singleLevel" : definition.hybrid ? "hybridMultilevel" : "multilevel" }),
        ...levels
      ]));
      if (definition.autoNumbered || definition.htmlFlags || !definition.hybrid && definition.templateCode) context.diagnose({
        code: "numbering-definition-metadata-unprojected",
        kind: "loss",
        source: authority,
        message: "Automatic LISTNUM field behavior, HTML flags and legacy template UI metadata are not projected."
      });
    }
    const users = /* @__PURE__ */ new Map();
    for (const index of needed) {
      const instance = records.instances[index - 1];
      users.set(instance.definitionIndex, (users.get(instance.definitionIndex) ?? 0) + 1);
      const definition = records.definitions[instance.definitionIndex];
      const overrides = instance.overrides.flatMap((override) => projectNumberingOverride(override, definition, `numbering:instance:${index}:level:${override.level}`, levelContext) ?? []);
      children.push(e("num", { numId: index }, [e("abstractNumId", { val: instance.definitionIndex }), ...overrides]));
      if (instance.htmlFlags) context.diagnose({
        code: "numbering-instance-metadata-unprojected",
        kind: "loss",
        source: `numbering:instance:${index}`,
        message: "Legacy instance HTML metadata is not projected."
      });
    }
    if ([...users.values()].some((count) => count > 1)) context.diagnose({
      code: "numbering-shared-counter-host-limit",
      kind: "host-limit",
      source: "numbering",
      message: "Shared abstract-list identity is retained in OOXML; Classic does not yet reproduce every shared-instance counter and override sequence."
    });
    for (const story of stories) story.paragraphNumbering.forEach((state, index) => {
      if (!state.rawIndex || state.rawIndex === 63489 || state.rawLevel === 12) return;
      const instance = records.instances[state.rawIndex - 1];
      const definition = records.definitions[instance.definitionIndex];
      const level = instance.overrides.find((override) => override.level === state.rawLevel)?.formatting ?? definition.levels[state.rawLevel];
      const levelFields = levelContext.levels.get(level).properties.paragraphFields;
      if ([...story.paragraphFields[index]].some((field) => levelFields.has(field))) context.diagnose({
        code: "numbering-paragraph-precedence-unverified",
        kind: "approximation",
        source: "paragraph",
        start: story.paragraphs[index].start,
        end: story.paragraphs[index].end,
        message: "List-level and direct paragraph fields overlap. Their separate OOXML layers are retained; legacy producer precedence requires independent verification."
      });
      const linkedStyle = definition.styleIndexes[state.rawLevel];
      if (linkedStyle !== 4095 && linkedStyle !== story.paragraphFormats[index].styleIndex) context.diagnose({
        code: "numbering-style-association-unverified",
        kind: "approximation",
        source: "paragraph",
        start: story.paragraphs[index].start,
        end: story.paragraphs[index].end,
        message: "The list-level style association differs from the paragraph style; both source identities are retained without applying a heading preset."
      });
    });
    if (definitions.size < records.definitions.length || needed.size < records.instances.length) context.diagnose({
      code: "numbering-unused-records-omitted",
      kind: "compatibility",
      source: "numbering",
      message: "Unused source list definitions and instances are omitted; all active paragraph and paragraph-style references retain their original graph identities."
    });
    return {
      root: children.length ? e("numbering", {}, children) : null,
      handled: true,
      paragraph: (index, story = source) => numberingReference(story.paragraphNumbering[index], context),
      style: (index) => styleNumberingReference(styleStates.get(index), index, context)
    };
  }
  var u8 = Uint8Array;
  var u16 = Uint16Array;
  var i32 = Int32Array;
  var fleb = new u8([
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    1,
    1,
    1,
    1,
    2,
    2,
    2,
    2,
    3,
    3,
    3,
    3,
    4,
    4,
    4,
    4,
    5,
    5,
    5,
    5,
    0,
    0,
    0,
    0
  ]);
  var fdeb = new u8([
    0,
    0,
    0,
    0,
    1,
    1,
    2,
    2,
    3,
    3,
    4,
    4,
    5,
    5,
    6,
    6,
    7,
    7,
    8,
    8,
    9,
    9,
    10,
    10,
    11,
    11,
    12,
    12,
    13,
    13,
    0,
    0
  ]);
  var clim = new u8([
    16,
    17,
    18,
    0,
    8,
    7,
    9,
    6,
    10,
    5,
    11,
    4,
    12,
    3,
    13,
    2,
    14,
    1,
    15
  ]);
  var freb = function(eb, start) {
    var b = new u16(31);
    for (var i2 = 0; i2 < 31; ++i2) b[i2] = start += 1 << eb[i2 - 1];
    var r = new i32(b[30]);
    for (var i2 = 1; i2 < 30; ++i2) for (var j = b[i2]; j < b[i2 + 1]; ++j) r[j] = j - b[i2] << 5 | i2;
    return {
      b,
      r
    };
  };
  var _a = freb(fleb, 2);
  var fl = _a.b;
  var revfl = _a.r;
  fl[28] = 258, revfl[258] = 28;
  var _b = freb(fdeb, 0);
  var fd = _b.b;
  var revfd = _b.r;
  var rev = new u16(32768);
  for (i = 0; i < 32768; ++i) {
    x = (i & 43690) >> 1 | (i & 21845) << 1;
    x = (x & 52428) >> 2 | (x & 13107) << 2;
    x = (x & 61680) >> 4 | (x & 3855) << 4;
    rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
  }
  var x;
  var i;
  var hMap = (function(cd, mb, r) {
    var s = cd.length;
    var i2 = 0;
    var l = new u16(mb);
    for (; i2 < s; ++i2) if (cd[i2]) ++l[cd[i2] - 1];
    var le = new u16(mb);
    for (i2 = 1; i2 < mb; ++i2) le[i2] = le[i2 - 1] + l[i2 - 1] << 1;
    var co;
    if (r) {
      co = new u16(1 << mb);
      var rvb = 15 - mb;
      for (i2 = 0; i2 < s; ++i2) if (cd[i2]) {
        var sv = i2 << 4 | cd[i2];
        var r_1 = mb - cd[i2];
        var v = le[cd[i2] - 1]++ << r_1;
        for (var m = v | (1 << r_1) - 1; v <= m; ++v) co[rev[v] >> rvb] = sv;
      }
    } else {
      co = new u16(s);
      for (i2 = 0; i2 < s; ++i2) if (cd[i2]) co[i2] = rev[le[cd[i2] - 1]++] >> 15 - cd[i2];
    }
    return co;
  });
  var flt = new u8(288);
  for (i = 0; i < 144; ++i) flt[i] = 8;
  var i;
  for (i = 144; i < 256; ++i) flt[i] = 9;
  var i;
  for (i = 256; i < 280; ++i) flt[i] = 7;
  var i;
  for (i = 280; i < 288; ++i) flt[i] = 8;
  var i;
  var fdt = new u8(32);
  for (i = 0; i < 32; ++i) fdt[i] = 5;
  var i;
  var flm = /* @__PURE__ */ hMap(flt, 9, 0);
  var flrm = /* @__PURE__ */ hMap(flt, 9, 1);
  var fdm = /* @__PURE__ */ hMap(fdt, 5, 0);
  var fdrm = /* @__PURE__ */ hMap(fdt, 5, 1);
  var max = function(a) {
    var m = a[0];
    for (var i2 = 1; i2 < a.length; ++i2) if (a[i2] > m) m = a[i2];
    return m;
  };
  var bits = function(d, p, m) {
    var o = p / 8 | 0;
    return (d[o] | d[o + 1] << 8) >> (p & 7) & m;
  };
  var bits16 = function(d, p) {
    var o = p / 8 | 0;
    return (d[o] | d[o + 1] << 8 | d[o + 2] << 16) >> (p & 7);
  };
  var shft = function(p) {
    return (p + 7) / 8 | 0;
  };
  var slc = function(v, s, e) {
    if (s == null || s < 0) s = 0;
    if (e == null || e > v.length) e = v.length;
    return new u8(v.subarray(s, e));
  };
  var ec = [
    "unexpected EOF",
    "invalid block type",
    "invalid length/literal",
    "invalid distance",
    "stream finished",
    "no stream handler",
    ,
    "no callback",
    "invalid UTF-8 data",
    "extra field too long",
    "date not in range 1980-2099",
    "filename too long",
    "stream finishing",
    "invalid zip data"
  ];
  var err = function(ind, msg, nt) {
    var e = new Error(msg || ec[ind]);
    e.code = ind;
    if (Error.captureStackTrace) Error.captureStackTrace(e, err);
    if (!nt) throw e;
    return e;
  };
  var inflt = function(dat, st, buf, dict) {
    var sl = dat.length, dl = dict ? dict.length : 0;
    if (!sl || st.f && !st.l) return buf || new u8(0);
    var noBuf = !buf;
    var resize = noBuf || st.i != 2;
    var noSt = st.i;
    if (noBuf) buf = new u8(sl * 3);
    var cbuf = function(l2) {
      var bl = buf.length;
      if (l2 > bl) {
        var nbuf = new u8(Math.max(bl * 2, l2));
        nbuf.set(buf);
        buf = nbuf;
      }
    };
    var final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm = st.d, lbt = st.m, dbt = st.n;
    var tbts = sl * 8;
    do {
      if (!lm) {
        final = bits(dat, pos, 1);
        var type = bits(dat, pos + 1, 3);
        pos += 3;
        if (!type) {
          var s = shft(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t = s + l;
          if (t > sl) {
            if (noSt) err(0);
            break;
          }
          if (resize) cbuf(bt + l);
          buf.set(dat.subarray(s, t), bt);
          st.b = bt += l, st.p = pos = t * 8, st.f = final;
          continue;
        } else if (type == 1) lm = flrm, dm = fdrm, lbt = 9, dbt = 5;
        else if (type == 2) {
          var hLit = bits(dat, pos, 31) + 257, hcLen = bits(dat, pos + 10, 15) + 4;
          var tl = hLit + bits(dat, pos + 5, 31) + 1;
          pos += 14;
          var ldt = new u8(tl);
          var clt = new u8(19);
          for (var i2 = 0; i2 < hcLen; ++i2) clt[clim[i2]] = bits(dat, pos + i2 * 3, 7);
          pos += hcLen * 3;
          var clb = max(clt), clbmsk = (1 << clb) - 1;
          var clm = hMap(clt, clb, 1);
          for (var i2 = 0; i2 < tl; ) {
            var r = clm[bits(dat, pos, clbmsk)];
            pos += r & 15;
            var s = r >> 4;
            if (s < 16) ldt[i2++] = s;
            else {
              var c = 0, n = 0;
              if (s == 16) n = 3 + bits(dat, pos, 3), pos += 2, c = ldt[i2 - 1];
              else if (s == 17) n = 3 + bits(dat, pos, 7), pos += 3;
              else if (s == 18) n = 11 + bits(dat, pos, 127), pos += 7;
              while (n--) ldt[i2++] = c;
            }
          }
          var lt = ldt.subarray(0, hLit), dt = ldt.subarray(hLit);
          lbt = max(lt);
          dbt = max(dt);
          lm = hMap(lt, lbt, 1);
          dm = hMap(dt, dbt, 1);
        } else err(1);
        if (pos > tbts) {
          if (noSt) err(0);
          break;
        }
      }
      if (resize) cbuf(bt + 131072);
      var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1;
      var lpos = pos;
      for (; ; lpos = pos) {
        var c = lm[bits16(dat, pos) & lms], sym = c >> 4;
        pos += c & 15;
        if (pos > tbts) {
          if (noSt) err(0);
          break;
        }
        if (!c) err(2);
        if (sym < 256) buf[bt++] = sym;
        else if (sym == 256) {
          lpos = pos, lm = null;
          break;
        } else {
          var add2 = sym - 254;
          if (sym > 264) {
            var i2 = sym - 257, b = fleb[i2];
            add2 = bits(dat, pos, (1 << b) - 1) + fl[i2];
            pos += b;
          }
          var d = dm[bits16(dat, pos) & dms], dsym = d >> 4;
          if (!d) err(3);
          pos += d & 15;
          var dt = fd[dsym];
          if (dsym > 3) {
            var b = fdeb[dsym];
            dt += bits16(dat, pos) & (1 << b) - 1, pos += b;
          }
          if (pos > tbts) {
            if (noSt) err(0);
            break;
          }
          if (resize) cbuf(bt + 131072);
          var end = bt + add2;
          if (bt < dt) {
            var shift = dl - dt, dend = Math.min(dt, end);
            if (shift + bt < 0) err(3);
            for (; bt < dend; ++bt) buf[bt] = dict[shift + bt];
          }
          for (; bt < end; ++bt) buf[bt] = buf[bt - dt];
        }
      }
      st.l = lm, st.p = lpos, st.b = bt, st.f = final;
      if (lm) final = 1, st.m = lbt, st.d = dm, st.n = dbt;
    } while (!final);
    return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
  };
  var wbits = function(d, p, v) {
    v <<= p & 7;
    var o = p / 8 | 0;
    d[o] |= v;
    d[o + 1] |= v >> 8;
  };
  var wbits16 = function(d, p, v) {
    v <<= p & 7;
    var o = p / 8 | 0;
    d[o] |= v;
    d[o + 1] |= v >> 8;
    d[o + 2] |= v >> 16;
  };
  var hTree = function(d, mb) {
    var t = [];
    for (var i2 = 0; i2 < d.length; ++i2) if (d[i2]) t.push({
      s: i2,
      f: d[i2]
    });
    var s = t.length;
    var t2 = t.slice();
    if (!s) return {
      t: et,
      l: 0
    };
    if (s == 1) {
      var v = new u8(t[0].s + 1);
      v[t[0].s] = 1;
      return {
        t: v,
        l: 1
      };
    }
    t.sort(function(a, b) {
      return a.f - b.f;
    });
    t.push({
      s: -1,
      f: 25001
    });
    var l = t[0], r = t[1], i0 = 0, i1 = 1, i22 = 2;
    t[0] = {
      s: -1,
      f: l.f + r.f,
      l,
      r
    };
    while (i1 != s - 1) {
      l = t[t[i0].f < t[i22].f ? i0++ : i22++];
      r = t[i0 != i1 && t[i0].f < t[i22].f ? i0++ : i22++];
      t[i1++] = {
        s: -1,
        f: l.f + r.f,
        l,
        r
      };
    }
    var maxSym = t2[0].s;
    for (var i2 = 1; i2 < s; ++i2) if (t2[i2].s > maxSym) maxSym = t2[i2].s;
    var tr = new u16(maxSym + 1);
    var mbt = ln(t[i1 - 1], tr, 0);
    if (mbt > mb) {
      var i2 = 0, dt = 0;
      var lft = mbt - mb, cst = 1 << lft;
      t2.sort(function(a, b) {
        return tr[b.s] - tr[a.s] || a.f - b.f;
      });
      for (; i2 < s; ++i2) {
        var i2_1 = t2[i2].s;
        if (tr[i2_1] > mb) {
          dt += cst - (1 << mbt - tr[i2_1]);
          tr[i2_1] = mb;
        } else break;
      }
      dt >>= lft;
      while (dt > 0) {
        var i2_2 = t2[i2].s;
        if (tr[i2_2] < mb) dt -= 1 << mb - tr[i2_2]++ - 1;
        else ++i2;
      }
      for (; i2 >= 0 && dt; --i2) {
        var i2_3 = t2[i2].s;
        if (tr[i2_3] == mb) {
          --tr[i2_3];
          ++dt;
        }
      }
      mbt = mb;
    }
    return {
      t: new u8(tr),
      l: mbt
    };
  };
  var ln = function(n, l, d) {
    return n.s == -1 ? Math.max(ln(n.l, l, d + 1), ln(n.r, l, d + 1)) : l[n.s] = d;
  };
  var lc = function(c) {
    var s = c.length;
    while (s && !c[--s]) ;
    var cl = new u16(++s);
    var cli = 0, cln = c[0], cls = 1;
    var w = function(v) {
      cl[cli++] = v;
    };
    for (var i2 = 1; i2 <= s; ++i2) if (c[i2] == cln && i2 != s) ++cls;
    else {
      if (!cln && cls > 2) {
        for (; cls > 138; cls -= 138) w(32754);
        if (cls > 2) {
          w(cls > 10 ? cls - 11 << 5 | 28690 : cls - 3 << 5 | 12305);
          cls = 0;
        }
      } else if (cls > 3) {
        w(cln), --cls;
        for (; cls > 6; cls -= 6) w(8304);
        if (cls > 2) w(cls - 3 << 5 | 8208), cls = 0;
      }
      while (cls--) w(cln);
      cls = 1;
      cln = c[i2];
    }
    return {
      c: cl.subarray(0, cli),
      n: s
    };
  };
  var clen = function(cf, cl) {
    var l = 0;
    for (var i2 = 0; i2 < cl.length; ++i2) l += cf[i2] * cl[i2];
    return l;
  };
  var wfblk = function(out, pos, dat) {
    var s = dat.length;
    var o = shft(pos + 2);
    out[o] = s & 255;
    out[o + 1] = s >> 8;
    out[o + 2] = out[o] ^ 255;
    out[o + 3] = out[o + 1] ^ 255;
    for (var i2 = 0; i2 < s; ++i2) out[o + i2 + 4] = dat[i2];
    return (o + 4 + s) * 8;
  };
  var wblk = function(dat, out, final, syms, lf, df, eb, li, bs, bl, p) {
    wbits(out, p++, final);
    ++lf[256];
    var _a2 = hTree(lf, 15), dlt = _a2.t, mlb = _a2.l;
    var _b2 = hTree(df, 15), ddt = _b2.t, mdb = _b2.l;
    var _c = lc(dlt), lclt = _c.c, nlc = _c.n;
    var _d = lc(ddt), lcdt = _d.c, ndc = _d.n;
    var lcfreq = new u16(19);
    for (var i2 = 0; i2 < lclt.length; ++i2) ++lcfreq[lclt[i2] & 31];
    for (var i2 = 0; i2 < lcdt.length; ++i2) ++lcfreq[lcdt[i2] & 31];
    var _e = hTree(lcfreq, 7), lct = _e.t, mlcb = _e.l;
    var nlcc = 19;
    for (; nlcc > 4 && !lct[clim[nlcc - 1]]; --nlcc) ;
    var flen = bl + 5 << 3;
    var ftlen = clen(lf, flt) + clen(df, fdt) + eb;
    var dtlen = clen(lf, dlt) + clen(df, ddt) + eb + 14 + 3 * nlcc + clen(lcfreq, lct) + 2 * lcfreq[16] + 3 * lcfreq[17] + 7 * lcfreq[18];
    if (bs >= 0 && flen <= ftlen && flen <= dtlen) return wfblk(out, p, dat.subarray(bs, bs + bl));
    var lm, ll, dm, dl;
    wbits(out, p, 1 + (dtlen < ftlen)), p += 2;
    if (dtlen < ftlen) {
      lm = hMap(dlt, mlb, 0), ll = dlt, dm = hMap(ddt, mdb, 0), dl = ddt;
      var llm = hMap(lct, mlcb, 0);
      wbits(out, p, nlc - 257);
      wbits(out, p + 5, ndc - 1);
      wbits(out, p + 10, nlcc - 4);
      p += 14;
      for (var i2 = 0; i2 < nlcc; ++i2) wbits(out, p + 3 * i2, lct[clim[i2]]);
      p += 3 * nlcc;
      var lcts = [lclt, lcdt];
      for (var it = 0; it < 2; ++it) {
        var clct = lcts[it];
        for (var i2 = 0; i2 < clct.length; ++i2) {
          var len = clct[i2] & 31;
          wbits(out, p, llm[len]), p += lct[len];
          if (len > 15) wbits(out, p, clct[i2] >> 5 & 127), p += clct[i2] >> 12;
        }
      }
    } else lm = flm, ll = flt, dm = fdm, dl = fdt;
    for (var i2 = 0; i2 < li; ++i2) {
      var sym = syms[i2];
      if (sym > 255) {
        var len = sym >> 18 & 31;
        wbits16(out, p, lm[len + 257]), p += ll[len + 257];
        if (len > 7) wbits(out, p, sym >> 23 & 31), p += fleb[len];
        var dst = sym & 31;
        wbits16(out, p, dm[dst]), p += dl[dst];
        if (dst > 3) wbits16(out, p, sym >> 5 & 8191), p += fdeb[dst];
      } else wbits16(out, p, lm[sym]), p += ll[sym];
    }
    wbits16(out, p, lm[256]);
    return p + ll[256];
  };
  var deo = /* @__PURE__ */ new i32([
    65540,
    131080,
    131088,
    131104,
    262176,
    1048704,
    1048832,
    2114560,
    2117632
  ]);
  var et = /* @__PURE__ */ new u8(0);
  var dflt = function(dat, lvl, plvl, pre, post, st) {
    var s = st.z || dat.length;
    var o = new u8(pre + s + 5 * (1 + Math.ceil(s / 7e3)) + post);
    var w = o.subarray(pre, o.length - post);
    var lst = st.l;
    var pos = (st.r || 0) & 7;
    if (lvl) {
      if (pos) w[0] = st.r >> 3;
      var opt = deo[lvl - 1];
      var n = opt >> 13, c = opt & 8191;
      var msk_1 = (1 << plvl) - 1;
      var prev = st.p || new u16(32768), head = st.h || new u16(msk_1 + 1);
      var bs1_1 = Math.ceil(plvl / 3), bs2_1 = 2 * bs1_1;
      var hsh = function(i3) {
        return (dat[i3] ^ dat[i3 + 1] << bs1_1 ^ dat[i3 + 2] << bs2_1) & msk_1;
      };
      var syms = new i32(25e3);
      var lf = new u16(288), df = new u16(32);
      var lc_1 = 0, eb = 0, i2 = st.i || 0, li = 0, wi = st.w || 0, bs = 0;
      for (; i2 + 2 < s; ++i2) {
        var hv = hsh(i2);
        var imod = i2 & 32767, pimod = head[hv];
        prev[imod] = pimod;
        head[hv] = imod;
        if (wi <= i2) {
          var rem = s - i2;
          if ((lc_1 > 7e3 || li > 24576) && (rem > 423 || !lst)) {
            pos = wblk(dat, w, 0, syms, lf, df, eb, li, bs, i2 - bs, pos);
            li = lc_1 = eb = 0, bs = i2;
            for (var j = 0; j < 286; ++j) lf[j] = 0;
            for (var j = 0; j < 30; ++j) df[j] = 0;
          }
          var l = 2, d = 0, ch_1 = c, dif = imod - pimod & 32767;
          if (rem > 2 && hv == hsh(i2 - dif)) {
            var maxn = Math.min(n, rem) - 1;
            var maxd = Math.min(32767, i2);
            var ml = Math.min(258, rem);
            while (dif <= maxd && --ch_1 && imod != pimod) {
              if (dat[i2 + l] == dat[i2 + l - dif]) {
                var nl = 0;
                for (; nl < ml && dat[i2 + nl] == dat[i2 + nl - dif]; ++nl) ;
                if (nl > l) {
                  l = nl, d = dif;
                  if (nl > maxn) break;
                  var mmd = Math.min(dif, nl - 2);
                  var md = 0;
                  for (var j = 0; j < mmd; ++j) {
                    var ti = i2 - dif + j & 32767;
                    var cd = ti - prev[ti] & 32767;
                    if (cd > md) md = cd, pimod = ti;
                  }
                }
              }
              imod = pimod, pimod = prev[imod];
              dif += imod - pimod & 32767;
            }
          }
          if (d) {
            syms[li++] = 268435456 | revfl[l] << 18 | revfd[d];
            var lin = revfl[l] & 31, din = revfd[d] & 31;
            eb += fleb[lin] + fdeb[din];
            ++lf[257 + lin];
            ++df[din];
            wi = i2 + l;
            ++lc_1;
          } else {
            syms[li++] = dat[i2];
            ++lf[dat[i2]];
          }
        }
      }
      for (i2 = Math.max(i2, wi); i2 < s; ++i2) {
        syms[li++] = dat[i2];
        ++lf[dat[i2]];
      }
      pos = wblk(dat, w, lst, syms, lf, df, eb, li, bs, i2 - bs, pos);
      if (!lst) {
        st.r = pos & 7 | w[pos / 8 | 0] << 3;
        pos -= 7;
        st.h = head, st.p = prev, st.i = i2, st.w = wi;
      }
    } else {
      for (var i2 = st.w || 0; i2 < s + lst; i2 += 65535) {
        var e = i2 + 65535;
        if (e >= s) {
          w[pos / 8 | 0] = lst;
          e = s;
        }
        pos = wfblk(w, pos + 1, dat.subarray(i2, e));
      }
      st.i = s;
    }
    return slc(o, 0, pre + shft(pos) + post);
  };
  var crct = /* @__PURE__ */ (function() {
    var t = /* @__PURE__ */ new Int32Array(256);
    for (var i2 = 0; i2 < 256; ++i2) {
      var c = i2, k = 9;
      while (--k) c = (c & 1 && -306674912) ^ c >>> 1;
      t[i2] = c;
    }
    return t;
  })();
  var crc = function() {
    var c = -1;
    return {
      p: function(d) {
        var cr = c;
        for (var i2 = 0; i2 < d.length; ++i2) cr = crct[cr & 255 ^ d[i2]] ^ cr >>> 8;
        c = cr;
      },
      d: function() {
        return ~c;
      }
    };
  };
  var dopt = function(dat, opt, pre, post, st) {
    if (!st) {
      st = { l: 1 };
      if (opt.dictionary) {
        var dict = opt.dictionary.subarray(-32768);
        var newDat = new u8(dict.length + dat.length);
        newDat.set(dict);
        newDat.set(dat, dict.length);
        dat = newDat;
        st.w = dict.length;
      }
    }
    return dflt(dat, opt.level == null ? 6 : opt.level, opt.mem == null ? st.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(dat.length))) * 1.5) : 20 : 12 + opt.mem, pre, post, st);
  };
  var mrg = function(a, b) {
    var o = {};
    for (var k in a) o[k] = a[k];
    for (var k in b) o[k] = b[k];
    return o;
  };
  var wbytes = function(d, b, v) {
    for (; v; ++b) d[b] = v, v >>>= 8;
  };
  var zls = function(d, dict) {
    if ((d[0] & 15) != 8 || d[0] >> 4 > 7 || (d[0] << 8 | d[1]) % 31) err(6, "invalid zlib data");
    if ((d[1] >> 5 & 1) == +!dict) err(6, "invalid zlib data: " + (d[1] & 32 ? "need" : "unexpected") + " dictionary");
    return (d[1] >> 3 & 4) + 2;
  };
  function deflateSync(data, opts) {
    return dopt(data, opts || {}, 0, 0);
  }
  var Inflate = /* @__PURE__ */ (function() {
    function Inflate2(opts, cb) {
      if (typeof opts == "function") cb = opts, opts = {};
      this.ondata = cb;
      var dict = opts && opts.dictionary && opts.dictionary.subarray(-32768);
      this.s = {
        i: 0,
        b: dict ? dict.length : 0
      };
      this.o = new u8(32768);
      this.p = new u8(0);
      if (dict) this.o.set(dict);
    }
    Inflate2.prototype.e = function(c) {
      if (!this.ondata) err(5);
      if (this.d) err(4);
      if (!this.p.length) this.p = c;
      else if (c.length) {
        var n = new u8(this.p.length + c.length);
        n.set(this.p), n.set(c, this.p.length), this.p = n;
      }
    };
    Inflate2.prototype.c = function(final) {
      this.s.i = +(this.d = final || false);
      var bts = this.s.b;
      var dt = inflt(this.p, this.s, this.o);
      this.ondata(slc(dt, bts, this.s.b), this.d);
      this.o = slc(dt, this.s.b - 32768), this.s.b = this.o.length;
      this.p = slc(this.p, this.s.p / 8 | 0), this.s.p &= 7;
    };
    Inflate2.prototype.push = function(chunk, final) {
      this.e(chunk), this.c(final);
    };
    return Inflate2;
  })();
  var Unzlib = /* @__PURE__ */ (function() {
    function Unzlib2(opts, cb) {
      Inflate.call(this, opts, cb);
      this.v = opts && opts.dictionary ? 2 : 1;
    }
    Unzlib2.prototype.push = function(chunk, final) {
      Inflate.prototype.e.call(this, chunk);
      if (this.v) {
        if (this.p.length < 6 && !final) return;
        this.p = this.p.subarray(zls(this.p, this.v - 1)), this.v = 0;
      }
      if (final) {
        if (this.p.length < 4) err(6, "invalid zlib data");
        this.p = this.p.subarray(0, -4);
      }
      Inflate.prototype.c.call(this, final);
    };
    return Unzlib2;
  })();
  var fltn = function(d, p, t, o) {
    for (var k in d) {
      var val = d[k], n = p + k, op = o;
      if (Array.isArray(val)) op = mrg(o, val[1]), val = val[0];
      if (ArrayBuffer.isView(val)) t[n] = [val, op];
      else {
        t[n += "/"] = [new u8(0), op];
        fltn(val, n, t, o);
      }
    }
  };
  var te = typeof TextEncoder != "undefined" && /* @__PURE__ */ new TextEncoder();
  var td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
  try {
    td.decode(et, { stream: true });
  } catch (e) {
  }
  function strToU8(str, latin1) {
    if (latin1) {
      var ar_1 = new u8(str.length);
      for (var i2 = 0; i2 < str.length; ++i2) ar_1[i2] = str.charCodeAt(i2);
      return ar_1;
    }
    if (te) return te.encode(str);
    var l = str.length;
    var ar = new u8(str.length + (str.length >> 1));
    var ai = 0;
    var w = function(v) {
      ar[ai++] = v;
    };
    for (var i2 = 0; i2 < l; ++i2) {
      if (ai + 5 > ar.length) {
        var n = new u8(ai + 8 + (l - i2 << 1));
        n.set(ar);
        ar = n;
      }
      var c = str.charCodeAt(i2);
      if (c < 128 || latin1) w(c);
      else if (c < 2048) w(192 | c >> 6), w(128 | c & 63);
      else if (c > 55295 && c < 57344) c = 65536 + (c & 1047552) | str.charCodeAt(++i2) & 1023, w(240 | c >> 18), w(128 | c >> 12 & 63), w(128 | c >> 6 & 63), w(128 | c & 63);
      else w(224 | c >> 12), w(128 | c >> 6 & 63), w(128 | c & 63);
    }
    return slc(ar, 0, ai);
  }
  var exfl = function(ex) {
    var le = 0;
    if (ex) for (var k in ex) {
      var l = ex[k].length;
      if (l > 65535) err(9);
      le += l + 4;
    }
    return le;
  };
  var wzh = function(d, b, f, fn, u, c, ce, co) {
    var fl2 = fn.length, ex = f.extra, col = co && co.length;
    var exl = exfl(ex);
    wbytes(d, b, ce != null ? 33639248 : 67324752), b += 4;
    if (ce != null) d[b++] = 20, d[b++] = f.os;
    d[b] = 20, b += 2;
    d[b++] = f.flag << 1 | (c < 0 && 8), d[b++] = u && 8;
    d[b++] = f.compression & 255, d[b++] = f.compression >> 8;
    var dt = new Date(f.mtime == null ? Date.now() : f.mtime), y = dt.getFullYear() - 1980;
    if (y < 0 || y > 119) err(10);
    wbytes(d, b, y << 25 | dt.getMonth() + 1 << 21 | dt.getDate() << 16 | dt.getHours() << 11 | dt.getMinutes() << 5 | dt.getSeconds() >> 1), b += 4;
    if (c != -1) {
      wbytes(d, b, f.crc);
      wbytes(d, b + 4, c < 0 ? -c - 2 : c);
      wbytes(d, b + 8, f.size);
    }
    wbytes(d, b + 12, fl2);
    wbytes(d, b + 14, exl), b += 16;
    if (ce != null) {
      wbytes(d, b, col);
      wbytes(d, b + 6, f.attrs);
      wbytes(d, b + 10, ce), b += 14;
    }
    d.set(fn, b);
    b += fl2;
    if (exl) for (var k in ex) {
      var exf = ex[k], l = exf.length;
      wbytes(d, b, +k);
      wbytes(d, b + 2, l);
      d.set(exf, b + 4), b += 4 + l;
    }
    if (col) d.set(co, b), b += col;
    return b;
  };
  var wzf = function(o, b, c, d, e) {
    wbytes(o, b, 101010256);
    wbytes(o, b + 8, c);
    wbytes(o, b + 10, c);
    wbytes(o, b + 12, d);
    wbytes(o, b + 16, e);
  };
  function zipSync(data, opts) {
    if (!opts) opts = {};
    var r = {};
    var files = [];
    fltn(data, "", r, opts);
    var o = 0;
    var tot = 0;
    for (var fn in r) {
      var _a2 = r[fn], file = _a2[0], p = _a2[1];
      var compression = p.level == 0 ? 0 : 8;
      var f = strToU8(fn), s = f.length;
      var com = p.comment, m = com && strToU8(com), ms = m && m.length;
      var exl = exfl(p.extra);
      if (s > 65535) err(11);
      var d = compression ? deflateSync(file, p) : file, l = d.length;
      var c = crc();
      c.p(file);
      files.push(mrg(p, {
        size: file.length,
        crc: c.d(),
        c: d,
        f,
        m,
        u: s != fn.length || m && com.length != ms,
        o,
        compression
      }));
      o += 30 + s + exl + l;
      tot += 76 + 2 * (s + exl) + (ms || 0) + l;
    }
    var out = new u8(tot + 22), oe = o, cdl = tot - o;
    for (var i2 = 0; i2 < files.length; ++i2) {
      var f = files[i2];
      wzh(out, f.o, f, f.f, f.u, f.c.length);
      var badd = 30 + f.f.length + exfl(f.extra);
      out.set(f.c, f.o + badd);
      wzh(out, o, f, f.f, f.u, f.c.length, f.o, f.m), o += 16 + badd + (f.m ? f.m.length : 0);
    }
    wzf(out, o, files.length, cdl, oe);
    return out;
  }
  function inflatePicture(bytes, size) {
    requireDoc(bytes.length >= 6, "invalid-picture-data", "Truncated compressed picture");
    const output = new Uint8Array(size);
    let offset = 0;
    let first = 1;
    let second = 0;
    let completed = false;
    const inflater = new Unzlib((chunk, final) => {
      requireDoc(chunk.length <= size - offset, "limit-exceeded", "Picture expands beyond its declared decoded size");
      output.set(chunk, offset);
      offset += chunk.length;
      for (const byte of chunk) {
        first = (first + byte) % 65521;
        second = (second + first) % 65521;
      }
      completed = final;
    });
    try {
      for (let position2 = 0; position2 < bytes.length; position2 += 1024) inflater.push(bytes.subarray(position2, position2 + 1024), position2 + 1024 >= bytes.length);
    } catch (error) {
      if (error instanceof DocReadError) throw error;
      if (!(error instanceof Error) || !("code" in error) || ![
        0,
        1,
        2,
        3,
        6
      ].includes(error.code)) throw error;
      requireDoc(false, "invalid-picture-data", "Invalid compressed picture stream");
    }
    requireDoc(completed && offset === size, "invalid-picture-data", "Decoded picture length disagrees with its header");
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    requireDoc((second << 16 | first) >>> 0 === view.getUint32(bytes.length - 4), "invalid-picture-data", "Compressed picture checksum mismatch");
    return output;
  }
  function chargePictureBytes(context, count) {
    requireDoc(Number.isSafeInteger(count) && count > 0, "invalid-picture-data", "Picture payload is empty or has an invalid length");
    requireDoc(count <= context.limits.maxPictureBytes && count <= context.limits.maxTotalPictureBytes - context.decodedBytes, "limit-exceeded", "Decoded picture byte limit exceeded");
    context.decodedBytes += count;
  }
  var mediaTypes = /* @__PURE__ */ new Map([
    [61466, {
      instance: 980,
      mime: "image/x-emf",
      metafile: true
    }],
    [61467, {
      instance: 534,
      mime: "image/x-wmf",
      metafile: true
    }],
    [61468, {
      instance: 1346,
      mime: "image/x-pict",
      metafile: true
    }],
    [61469, {
      instance: 1130,
      mime: "image/jpeg",
      metafile: false
    }],
    [61470, {
      instance: 1760,
      mime: "image/png",
      metafile: false
    }],
    [61481, {
      instance: 1764,
      mime: "image/tiff",
      metafile: false
    }],
    [61482, {
      instance: 1762,
      mime: "image/jpeg",
      metafile: false
    }]
  ]);
  function resolveBlip(record, context) {
    if (record.type !== 61447) return record;
    const view = new ByteView(record.data, "invalid-picture-data");
    view.check(0, 36);
    requireDoc(record.version === 2 && (record.instance === view.u8(0) || record.instance === view.u8(1)), "invalid-picture-data", "Invalid picture storage record header");
    const nameSize = view.u8(33);
    requireDoc(nameSize % 2 === 0, "invalid-picture-data", "Invalid picture storage name length");
    view.check(36, nameSize);
    if (nameSize) requireDoc(view.u16(34 + nameSize) === 0, "invalid-picture-data", "Missing picture storage name terminator");
    const start = 36 + nameSize;
    const size = view.u32(20);
    const bytes = start < record.data.length ? view.slice(start, record.data.length - start) : new ByteView(context.word, "invalid-picture-data").slice(view.u32(28), size);
    const result = readOfficeArtRecord(bytes, 0, context);
    requireDoc(result.type !== 61447 && result.end === bytes.length && result.end === size, "invalid-picture-data", "Invalid stored BLIP extent or nested storage reference");
    return result;
  }
  function sniffBitmap(bytes) {
    if ([
      137,
      80,
      78,
      71,
      13,
      10,
      26,
      10
    ].every((byte, index) => bytes[index] === byte)) return "image/png";
    if (bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255) return "image/jpeg";
    if (bytes.length >= 4 && (bytes[0] === 73 && bytes[1] === 73 && bytes[2] === 42 && bytes[3] === 0 || bytes[0] === 77 && bytes[1] === 77 && bytes[2] === 0 && bytes[3] === 42)) return "image/tiff";
    if (bytes[0] === 71 && bytes[1] === 73 && bytes[2] === 70 && bytes[3] === 56) return "image/gif";
  }
  function resolveBitmapType(bytes, mime) {
    const actual = sniffBitmap(bytes);
    requireDoc(actual, "invalid-picture-data", "Picture signature disagrees with its BLIP type");
    return actual === mime ? mime : actual;
  }
  function readPictureMedia(record, context) {
    const blip = resolveBlip(record, context);
    const type = mediaTypes.get(blip.type);
    requireDoc(type, "unsupported-picture", `Unsupported picture BLIP type 0x${blip.type.toString(16)}`);
    const base = blip.type === 61469 && (blip.instance & -2) === 1762 ? 1762 : type.instance;
    requireDoc(blip.version === 0 && (blip.instance === base || blip.instance === base + 1), "invalid-picture-data", "Invalid picture BLIP version or UID instance");
    const uidSize = blip.instance === base ? 16 : 32;
    const view = new ByteView(blip.data, "invalid-picture-data");
    let bytes;
    if (type.metafile) {
      view.check(uidSize, 34);
      const size = view.u32(uidSize);
      const stored = view.u32(uidSize + 28);
      const compression = view.u8(uidSize + 32);
      requireDoc(view.u8(uidSize + 33) === 254 && (compression === 0 || compression === 254), "unsupported-picture", "Unsupported metafile compression or filter");
      requireDoc(blip.data.length - uidSize - 34 === stored, "invalid-picture-data", "Metafile stored length disagrees with its record");
      chargePictureBytes(context, size);
      const payload = view.slice(uidSize + 34, stored);
      requireDoc(compression !== 254 || size === stored, "invalid-picture-data", "Uncompressed metafile length mismatch");
      bytes = compression === 0 ? inflatePicture(payload, size) : payload.slice();
    } else {
      view.check(0, uidSize + 1);
      const payload = view.slice(uidSize + 1, blip.data.length - uidSize - 1);
      chargePictureBytes(context, payload.length);
      const mime = resolveBitmapType(payload, type.mime);
      return {
        bytes: payload.slice(),
        mime
      };
    }
    return {
      bytes,
      mime: type.mime
    };
  }
  function readPictureReference(operations, reader) {
    const result = {
      offset: null,
      binary: false,
      object: false,
      ole: false
    };
    reader.consume(operations.length);
    for (const operation of operations) {
      if (operation.opcode === 27139) {
        result.offset = new ByteView(operation.operand, "invalid-picture-data").u32(0);
        requireDoc(result.offset <= 2147483647, "invalid-picture-data", "Negative picture source offset");
      }
      const field = operation.opcode === 2054 ? "binary" : operation.opcode === 2134 ? "object" : operation.opcode === 2058 ? "ole" : void 0;
      if (field) {
        const value = new ByteView(operation.operand, "invalid-picture-data").u8(0);
        requireDoc(value === 0 || value === 1, "invalid-picture-data", "Invalid source object role flag");
        result[field] = value === 1;
      }
    }
    return result;
  }
  function compileOfficeArtProperties(properties2, reader) {
    reader.consume(properties2.length);
    const values = /* @__PURE__ */ new Map(), used = /* @__PURE__ */ new Set(), booleanBits = /* @__PURE__ */ new Map();
    for (const property of properties2) {
      const writes = values.get(property.id) ?? [];
      writes.push(property);
      values.set(property.id, writes);
    }
    return {
      property(id) {
        used.add(id);
        return values.get(id)?.at(-1);
      },
      scalar(id, fallback) {
        const property = this.property(id);
        requireDoc(!property?.complex, "invalid-picture-data", "Scalar drawing property contains complex data");
        return property ? property.value | 0 : fallback;
      },
      flag(id, bit, fallback) {
        used.add(id);
        const mask = 2 ** bit;
        booleanBits.set(id, (booleanBits.get(id) ?? 0) | mask);
        const writes = values.get(id) ?? [];
        reader.consume(writes.length);
        let value = fallback;
        for (const property of writes) {
          requireDoc(!property.complex, "invalid-picture-data", "Drawing boolean property contains complex data");
          if (property.value & mask * 65536) value = Boolean(property.value & mask);
        }
        return value;
      },
      unprojected() {
        return [...values.keys()].filter((id) => !used.has(id) || booleanBits.has(id) && values.get(id).some((property) => (property.value >>> 16 & ~booleanBits.get(id)) !== 0));
      }
    };
  }
  function readFloatingPictureAssociation(records, expectedIndex, anchorReferences) {
    const clients = records.filter((record) => record.type === 61456);
    requireDoc(clients.length <= 1, "invalid-drawing-data", "Floating shape has ambiguous client anchors");
    if (!clients[0]) return false;
    requireDoc(clients[0].data.length === 4, "invalid-drawing-data", "Floating ClientAnchor has an invalid original extent");
    const declaredIndex = new ByteView(clients[0].data, "invalid-drawing-data").u32(0);
    if (declaredIndex === expectedIndex) return false;
    requireDoc(declaredIndex === 0 && expectedIndex > 0 && anchorReferences === 1, "invalid-drawing-data", "Floating ClientAnchor disagrees with its original shape position");
    return true;
  }
  function axis(properties2, horizontal, flags, offset) {
    const sourceReference = horizontal ? flags >>> 1 & 3 : flags >>> 3 & 3;
    const referenceId = horizontal ? 912 : 914;
    const stored = properties2.property(referenceId) ? properties2.scalar(referenceId, -1) : void 0;
    const references = horizontal ? [
      "margin",
      "page",
      "column",
      "character"
    ] : [
      "margin",
      "page",
      "paragraph",
      "line"
    ];
    const reference = stored ?? (sourceReference < 3 ? sourceReference : 2);
    requireDoc(reference >= 0 && reference < references.length, "unsupported-picture", `Unsupported floating picture position reference ${horizontal ? "H" : "V"}=${stored ?? `fspa ${sourceReference}`}`);
    const align = properties2.scalar(horizontal ? 911 : 913, 0);
    const alignments = horizontal ? [
      "",
      "left",
      "center",
      "right",
      "inside",
      "outside"
    ] : [
      "",
      "top",
      "center",
      "bottom",
      "inside",
      "outside"
    ];
    requireDoc(align >= 0 && align < alignments.length, "unsupported-picture", "Unsupported floating picture alignment");
    return {
      reference: references[reference],
      alignment: align === 0 ? null : alignments[align],
      offset: offset * 635
    };
  }
  function readFloatingPicturePlacement(index, properties2) {
    const { anchor } = index, flags = anchor.flags, wrap = flags >>> 5 & 15, side = flags >>> 9 & 15;
    requireDoc(wrap <= 5 && !(flags & 8192) && ([1, 3].includes(wrap) || side <= 3), "unsupported-picture", "Unsupported floating picture wrapping or rectangle flags");
    const sourceBehind = wrap === 3 && Boolean(flags & 16384);
    const behind = properties2.flag(959, 5, sourceBehind);
    requireDoc(!properties2.flag(959, 1, false) && !properties2.flag(959, 7, false), "unsupported-picture", "Hidden shapes and script anchors require their own source lifecycle");
    const distances = [
      properties2.scalar(900, 114300),
      properties2.scalar(901, 0),
      properties2.scalar(902, 114300),
      properties2.scalar(903, 0)
    ];
    requireDoc(distances.every((value) => value >= 0), "unsupported-picture", "Negative picture wrap distances are outside the admitted host contract");
    return {
      horizontal: axis(properties2, true, flags, anchor.bounds[0]),
      vertical: axis(properties2, false, flags, anchor.bounds[1]),
      wrap: wrap === 1 ? "top-and-bottom" : wrap === 3 ? "none" : wrap === 4 ? "tight" : wrap === 5 ? "through" : "square",
      side: [
        "bothSides",
        "left",
        "right",
        "largest"
      ][side] ?? "bothSides",
      distances,
      behind,
      locked: Boolean(flags & 32768),
      layoutInCell: properties2.flag(959, 15, true),
      allowOverlap: properties2.flag(959, 9, true),
      rank: index.rank
    };
  }
  var blipRoles = /* @__PURE__ */ new Set([
    260,
    271,
    390,
    453,
    1349,
    1413,
    1477,
    1541
  ]);
  function readPictureShape$1(record, context) {
    requireDoc(record.type === 61444 && record.version === 15 && record.instance === 0, "invalid-picture-data", "Invalid inline picture shape container");
    const children = readOfficeArtRecords(record.data, context);
    const shapes = children.filter((child) => child.type === 61450);
    requireDoc(shapes.length === 1, "invalid-picture-data", "Inline picture requires one shape authority");
    const shape = shapes[0];
    requireDoc(shape.version === 2 && shape.data.length === 8, "invalid-picture-data", "Invalid picture shape record");
    requireDoc(shape.instance === 75, "unsupported-picture", `Inline shape type ${shape.instance} is outside the ordinary picture-frame path`);
    const flags = new ByteView(shape.data, "invalid-picture-data").u32(4);
    requireDoc((flags & -2769) === 0, "unsupported-picture", `Unsupported inline picture shape flags 0x${flags.toString(16)}`);
    const properties2 = children.flatMap((child) => child.type === 61451 || child.type === 61730 ? readOfficeArtProperties(child, context, blipRoles) : []);
    return {
      flags,
      properties: properties2,
      blipRoles: properties2.filter((property) => blipRoles.has(property.id)).map((property) => property.id),
      unprojectedRecords: children.filter((child) => ![
        61450,
        61451,
        61730
      ].includes(child.type)).map((child) => child.type)
    };
  }
  function pictureText(property) {
    if (!property) return null;
    const bytes = property.complex;
    requireDoc(bytes && bytes.length >= 2 && bytes.length % 2 === 0, "invalid-picture-data", "Invalid picture string extent");
    const view = new ByteView(bytes, "invalid-picture-data");
    requireDoc(view.u16(bytes.length - 2) === 0, "invalid-picture-data", "Missing picture string terminator");
    return readUtf16Units(view, 0, bytes.length / 2 - 1);
  }
  function readPictureShape(shape, data, context, media, width2, height) {
    requireDoc(shape.type === 75 && (shape.flags & -2771) === 0 && (shape.flags & 2560) === 2560, "unsupported-picture", "Floating anchor is outside the ordinary non-OLE picture-frame path");
    const record = data.shapeRecords.get(shape);
    requireDoc(record, "invalid-drawing-data", "Floating shape has no original record authority");
    const children = readOfficeArtRecords(record.data, {
      ...context,
      errorCode: "invalid-drawing-data"
    });
    requireDoc(children.filter((child) => child.type === 61457).every((child) => child.data.length === 4), "invalid-drawing-data", "Invalid Word drawing client data extent");
    requireDoc(!children.some((child) => child.type === 61453), "unsupported-picture", "Picture textbox content requires a separate owner");
    const properties2 = compileOfficeArtProperties([...data.source.defaults, ...shape.propertyTables].flatMap((table) => table.properties), context.reader);
    const display = properties2.property(260), mediaIndex = properties2.scalar(260, 0);
    requireDoc(display && (display.flags & 49152) === 16384 && mediaIndex > 0 && mediaIndex <= data.media.length, "unsupported-picture", "Floating picture requires one valid original global display-media slot");
    requireDoc(width2 > 0 && height > 0, "invalid-picture-data", "Floating picture has no positive creation rectangle");
    const crop = [
      properties2.scalar(258, 0),
      properties2.scalar(256, 0),
      properties2.scalar(259, 0),
      properties2.scalar(257, 0)
    ];
    requireDoc(crop[0] + crop[2] < 65536 && crop[1] + crop[3] < 65536, "invalid-picture-data", "Floating picture crop has no visible source area");
    return {
      mediaIndex,
      properties: properties2,
      children,
      /** @returns Original media and metadata, decoded only after actual caller placement admission. */
      load() {
        return {
          initialWidth: width2,
          initialHeight: height,
          scaleX: 1e3,
          scaleY: 1e3,
          crop,
          rotation: properties2.scalar(4, 0),
          flipX: Boolean(shape.flags & 64),
          flipY: Boolean(shape.flags & 128),
          lockAspect: properties2.flag(127, 7, false),
          name: pictureText(properties2.property(896)),
          description: pictureText(properties2.property(897)),
          ...media(mediaIndex),
          unprojected: properties2.unprojected(),
          unprojectedRecords: shape.unprojectedRecords.filter((type) => type !== 61456 && type !== 61457),
          hasBorders: false
        };
      }
    };
  }
  function readTextboxPaint(properties2, fill) {
    if (!properties2.flag(fill ? 447 : 511, fill ? 4 : 3, true)) return {
      color: null,
      opacity: 1
    };
    const approximated = properties2.scalar(fill ? 384 : 452, 0) !== 0;
    const color = properties2.scalar(fill ? 385 : 448, fill ? 16777215 : 0) >>> 0;
    requireDoc(color <= 16777215, "unsupported-picture", "Textbox palette or system color is outside direct RGB projection");
    const opacity = properties2.scalar(fill ? 386 : 449, 65536);
    requireDoc(opacity >= 0 && opacity <= 65536, "invalid-drawing-data", "Textbox paint opacity is outside its source range");
    return {
      color: [
        color & 255,
        color >>> 8 & 255,
        color >>> 16 & 255
      ].map((value) => value.toString(16).padStart(2, "0")).join("").toUpperCase(),
      opacity: opacity / 65536,
      ...approximated ? { approximated } : {}
    };
  }
  function readTextShapeIdentity(shape, data, context) {
    const record = data.shapeRecords.get(shape);
    requireDoc(record, "invalid-drawing-data", "Textbox has no original shape record");
    const children = readOfficeArtRecords(record.data, {
      ...context,
      errorCode: "invalid-drawing-data"
    });
    const clients = children.filter((child) => child.type === 61453);
    requireDoc(clients.length <= 1 && (!clients[0] || clients[0].data.length === 4), "invalid-drawing-data", "Ambiguous or truncated ClientTextbox record");
    requireDoc(children.filter((child) => child.type === 61457).every((child) => child.data.length === 4), "invalid-drawing-data", "Invalid textbox Word client data");
    const properties2 = compileOfficeArtProperties([...data.source.defaults, ...shape.propertyTables].flatMap((table) => table.properties), context.reader);
    const propertyId = properties2.property(128);
    requireDoc(!propertyId || propertyId.flags === 128, "invalid-drawing-data", "Textbox identifier is not an ordinary scalar");
    const localId = propertyId?.value ?? 0, clientId = clients[0] ? new ByteView(clients[0].data, "invalid-drawing-data").u32(0) : 0;
    requireDoc(!(localId && clientId && localId !== clientId), "invalid-drawing-data", "Textbox identifier authorities disagree");
    return {
      textId: localId || clientId,
      nextShapeId: properties2.scalar(138, 0) >>> 0,
      properties: properties2,
      children
    };
  }
  var presets = /* @__PURE__ */ new Map([
    [1, "rect"],
    [2, "roundRect"],
    [3, "ellipse"],
    [4, "diamond"],
    [5, "triangle"],
    [6, "rtTriangle"],
    [7, "parallelogram"],
    [8, "trapezoid"],
    [9, "hexagon"],
    [10, "octagon"],
    [11, "plus"],
    [12, "star5"],
    [13, "rightArrow"],
    [15, "homePlate"],
    [16, "cube"],
    [20, "line"],
    [21, "plaque"],
    [22, "can"],
    [23, "donut"],
    [32, "straightConnector1"],
    [33, "bentConnector2"],
    [34, "bentConnector3"],
    [35, "bentConnector4"],
    [36, "bentConnector5"],
    [37, "curvedConnector2"],
    [38, "curvedConnector3"],
    [39, "curvedConnector4"],
    [40, "curvedConnector5"],
    [41, "callout1"],
    [42, "callout2"],
    [43, "callout3"],
    [44, "accentCallout1"],
    [45, "accentCallout2"],
    [46, "accentCallout3"],
    [47, "borderCallout1"],
    [48, "borderCallout2"],
    [49, "borderCallout3"],
    [50, "accentBorderCallout1"],
    [51, "accentBorderCallout2"],
    [52, "accentBorderCallout3"],
    [53, "ribbon"],
    [54, "ribbon2"],
    [55, "chevron"],
    [56, "pentagon"],
    [57, "noSmoking"],
    [58, "star8"],
    [59, "star16"],
    [60, "star32"],
    [61, "wedgeRectCallout"],
    [62, "wedgeRoundRectCallout"],
    [63, "wedgeEllipseCallout"],
    [64, "wave"],
    [65, "foldedCorner"],
    [66, "leftArrow"],
    [67, "downArrow"],
    [68, "upArrow"],
    [69, "leftRightArrow"],
    [70, "upDownArrow"],
    [71, "irregularSeal1"],
    [72, "irregularSeal2"],
    [73, "lightningBolt"],
    [74, "heart"],
    [76, "quadArrow"],
    [77, "leftArrowCallout"],
    [78, "rightArrowCallout"],
    [79, "upArrowCallout"],
    [80, "downArrowCallout"],
    [81, "leftRightArrowCallout"],
    [82, "upDownArrowCallout"],
    [83, "quadArrowCallout"],
    [84, "bevel"],
    [85, "leftBracket"],
    [86, "rightBracket"],
    [87, "leftBrace"],
    [88, "rightBrace"],
    [89, "leftUpArrow"],
    [90, "bentUpArrow"],
    [91, "bentArrow"],
    [92, "star24"],
    [93, "stripedRightArrow"],
    [94, "notchedRightArrow"],
    [95, "blockArc"],
    [96, "smileyFace"],
    [97, "verticalScroll"],
    [98, "horizontalScroll"],
    [99, "circularArrow"],
    [101, "uturnArrow"],
    [102, "curvedRightArrow"],
    [103, "curvedLeftArrow"],
    [104, "curvedUpArrow"],
    [105, "curvedDownArrow"],
    [106, "cloudCallout"],
    [107, "ellipseRibbon"],
    [108, "ellipseRibbon2"],
    [109, "flowChartProcess"],
    [110, "flowChartDecision"],
    [111, "flowChartInputOutput"],
    [112, "flowChartPredefinedProcess"],
    [113, "flowChartInternalStorage"],
    [114, "flowChartDocument"],
    [115, "flowChartMultidocument"],
    [116, "flowChartTerminator"],
    [117, "flowChartPreparation"],
    [118, "flowChartManualInput"],
    [119, "flowChartManualOperation"],
    [120, "flowChartConnector"],
    [121, "flowChartPunchedCard"],
    [122, "flowChartPunchedTape"],
    [123, "flowChartSummingJunction"],
    [124, "flowChartOr"],
    [125, "flowChartCollate"],
    [126, "flowChartSort"],
    [127, "flowChartExtract"],
    [128, "flowChartMerge"],
    [129, "flowChartOfflineStorage"],
    [130, "flowChartOnlineStorage"],
    [131, "flowChartMagneticTape"],
    [132, "flowChartMagneticDisk"],
    [133, "flowChartMagneticDrum"],
    [134, "flowChartDisplay"],
    [135, "flowChartDelay"],
    [176, "flowChartAlternateProcess"],
    [177, "flowChartOffpageConnector"],
    [182, "leftRightUpArrow"],
    [183, "sun"],
    [184, "moon"],
    [185, "bracketPair"],
    [186, "bracePair"],
    [187, "star4"],
    [188, "doubleWave"],
    [189, "actionButtonBlank"],
    [190, "actionButtonHome"],
    [191, "actionButtonHelp"],
    [192, "actionButtonInformation"],
    [193, "actionButtonForwardNext"],
    [194, "actionButtonBackPrevious"],
    [195, "actionButtonEnd"],
    [196, "actionButtonBeginning"],
    [197, "actionButtonReturn"],
    [198, "actionButtonDocument"],
    [199, "actionButtonSound"],
    [200, "actionButtonMovie"],
    [202, "rect"]
  ]);
  var openPresets = /* @__PURE__ */ new Set([
    "line",
    "straightConnector1",
    "bentConnector2",
    "bentConnector3",
    "bentConnector4",
    "bentConnector5",
    "curvedConnector2",
    "curvedConnector3",
    "curvedConnector4",
    "curvedConnector5"
  ]);
  function readShapePreset(type) {
    return presets.get(type);
  }
  function isOpenShapePreset(preset) {
    return openPresets.has(preset);
  }
  function readShapeDash(value) {
    if (value === 2 || value === 5) return "dot";
    if (value === 1 || value === 6 || value === 7) return "dash";
    return value >= 3 && value <= 10 ? "dashDot" : "solid";
  }
  function readShapeLineEnd(type, width2, length) {
    const kind = [
      "triangle",
      "stealth",
      "diamond",
      "oval",
      "arrow"
    ][type - 1];
    const size = (value) => [
      "sm",
      "med",
      "lg"
    ][value] ?? "med";
    return kind && {
      type: kind,
      width: size(width2),
      length: size(length)
    };
  }
  function joinFreeformSubpaths(subpaths) {
    const paths = [];
    let cut = false;
    for (const subpath of subpaths) {
      const last = paths.at(-1);
      if (last && last.fill === subpath.fill && last.stroke === subpath.stroke && last.commands.length + subpath.commands.length <= 1e4) {
        last.commands.push(...subpath.commands);
        continue;
      }
      if (last && last.fill === subpath.fill && last.stroke === subpath.stroke) cut = true;
      paths.push({
        ...subpath,
        commands: [...subpath.commands]
      });
    }
    return {
      paths,
      cut
    };
  }
  var editingEscapes = /* @__PURE__ */ new Set([
    0,
    12,
    13,
    14,
    15,
    16,
    17,
    18,
    19,
    20
  ]);
  function readArray(bytes, point) {
    const view = new ByteView(bytes, "invalid-drawing-data");
    const count = view.u16(0), size = view.u16(4);
    const element = size === 65520 ? 4 : size;
    requireDoc(point ? element === 4 || element === 8 : element === 2, "unsupported-picture", "Freeform array element size is outside the supported encodings");
    requireDoc(6 + count * element <= bytes.length, "invalid-drawing-data", "Freeform array is truncated");
    const values = [];
    for (let index = 0; index < count; index++) {
      const offset = 6 + index * element;
      if (!point) values.push(view.u16(offset));
      else if (element === 4) values.push(view.u16(offset) << 16 >> 16, view.u16(offset + 2) << 16 >> 16);
      else values.push(view.u32(offset) | 0, view.u32(offset + 4) | 0);
    }
    return values;
  }
  function readFreeformPath(properties2) {
    const vertices = properties2.property(325)?.complex;
    if (!vertices) return void 0;
    const left = properties2.scalar(320, 0), top = properties2.scalar(321, 0);
    const right = properties2.scalar(322, 21600), bottom = properties2.scalar(323, 21600);
    const coordinates = readArray(vertices, true), pointCount = coordinates.length / 2;
    const segmentBytes = properties2.property(326)?.complex;
    const mode = properties2.scalar(324, 1);
    requireDoc(segmentBytes || mode <= 3, "unsupported-picture", "A complex freeform needs its segment information");
    const segments = segmentBytes ? readArray(segmentBytes, false) : [
      16384,
      ...mode >= 2 ? [8192 | (pointCount - 1) / 3] : [pointCount - 1],
      ...mode % 2 ? [24577] : [],
      32768
    ];
    let next = 0;
    const take = () => {
      requireDoc(next < pointCount, "invalid-drawing-data", "Freeform segments consume more vertices than stored");
      const point = [coordinates[next * 2] - left, coordinates[next * 2 + 1] - top];
      next++;
      return point;
    };
    const subpaths = [];
    let current;
    const open = () => current ??= (() => {
      const value = {
        commands: [],
        fill: true,
        stroke: true
      };
      subpaths.push(value);
      return value;
    })();
    for (const segment of segments) {
      const type = segment >>> 13, count = segment & 8191;
      if (type === 4) break;
      if (type === 2) {
        current = void 0;
        open().commands.push({
          kind: "move",
          point: take()
        });
        continue;
      }
      if (type === 3) {
        for (let index = 0; index < Math.max(1, count); index++) open().commands.push({ kind: "close" });
        continue;
      }
      if (type === 0) {
        for (let index = 0; index < Math.max(1, count); index++) open().commands.push({
          kind: "line",
          point: take()
        });
        continue;
      }
      if (type === 1) {
        for (let index = 0; index < Math.max(1, count); index++) open().commands.push({
          kind: "curve",
          points: [
            take(),
            take(),
            take()
          ]
        });
        continue;
      }
      requireDoc(type === 5, "unsupported-picture", `Freeform segment type ${type} is outside the supported path vocabulary`);
      const escape = segment >>> 8 & 31, consumed = segment & 255;
      if (escape === 10) open().fill = false;
      else if (escape === 11) open().stroke = false;
      else requireDoc(editingEscapes.has(escape) && consumed === 0, "unsupported-picture", `Freeform escape ${escape} draws geometry outside the supported path vocabulary`);
    }
    requireDoc(subpaths.length > 0 && subpaths.every((path) => path.commands[0]?.kind === "move"), "invalid-drawing-data", "Freeform path does not start with a move");
    requireDoc(subpaths.every((path) => path.commands.length <= 1e4) && joinFreeformSubpaths(subpaths).paths.length <= 256, "unsupported-picture", "Freeform exceeds the shared custom-geometry path bounds");
    return {
      width: Math.max(1, right - left),
      height: Math.max(1, bottom - top),
      subpaths
    };
  }
  function readTextShape(shape, data, context, validateIdentity, identity) {
    requireDoc((readShapePreset(shape.type) || shape.type === 0) && (shape.flags & -3011) === 0 && (shape.flags & 2560) === 2560, "unsupported-picture", `Shape type ${shape.type} is outside the ordinary non-OLE preset path`);
    const { textId, nextShapeId, properties: properties2, children } = identity ?? readTextShapeIdentity(shape, data, context);
    const path = shape.type === 0 ? readFreeformPath(properties2) : void 0;
    requireDoc(shape.type !== 0 || path, "unsupported-picture", "A type 0 shape without vertices has no geometry");
    const geometry = path ? "custom" : readShapePreset(shape.type);
    validateIdentity?.(textId, nextShapeId);
    requireDoc(properties2.scalar(136, 0) === 0 && properties2.scalar(137, 0) === 0 && properties2.scalar(139, 0) === 0, "unsupported-picture", "Non-horizontal textbox text requires its own lifecycle");
    const insets = [
      properties2.scalar(129, 91440),
      properties2.scalar(130, 45720),
      properties2.scalar(131, 91440),
      properties2.scalar(132, 45720)
    ];
    requireDoc(insets.every((value) => value >= 0 && value <= 20116800), "invalid-drawing-data", "Textbox inset is outside its original range");
    const anchor = properties2.scalar(135, 0), wrap = properties2.scalar(133, 0);
    requireDoc(anchor >= 0 && anchor <= 2 && [
      0,
      1,
      2
    ].includes(wrap) && !properties2.flag(191, 3, false), "unsupported-picture", "Textbox needs unsupported text anchoring, wrapping or automatic margins");
    const lineWidth = properties2.scalar(459, 9525);
    requireDoc(lineWidth >= 0, "invalid-drawing-data", "Textbox line width is negative");
    properties2.scalar(461, 0);
    const open = isOpenShapePreset(geometry);
    return {
      shape: {
        shapeId: shape.id,
        textId,
        nextShapeId,
        textbox: shape.type === 202,
        rotation: properties2.scalar(4, 0),
        flipX: Boolean(shape.flags & 64),
        flipY: Boolean(shape.flags & 128),
        lockAspect: properties2.flag(127, 7, false),
        insets,
        verticalAlignment: [
          "t",
          "ctr",
          "b"
        ][anchor],
        wrapInside: wrap !== 2,
        fitShape: properties2.flag(191, 1, false),
        fill: open ? {
          color: null,
          opacity: 1
        } : readTextboxPaint(properties2, true),
        stroke: readTextboxPaint(properties2, false),
        lineWidth,
        geometry,
        ...path ? { path } : {},
        dash: readShapeDash(properties2.scalar(462, 0)),
        lineEnds: [readShapeLineEnd(properties2.scalar(464, 0), properties2.scalar(466, 1), properties2.scalar(467, 1)), readShapeLineEnd(properties2.scalar(465, 0), properties2.scalar(468, 1), properties2.scalar(469, 1))],
        unprojectedRecords: shape.unprojectedRecords.filter((type) => ![
          61453,
          61456,
          61457
        ].includes(type)),
        unprojected: properties2.unprojected()
      },
      properties: properties2,
      children
    };
  }
  function sourceGroupFrame(bounds, flat = false) {
    requireDoc(bounds?.length === 4, "unsupported-picture", "Group has no complete original coordinate rectangle");
    const frame = {
      x: bounds[0],
      y: bounds[1],
      width: bounds[2] - bounds[0],
      height: bounds[3] - bounds[1]
    };
    requireDoc(Object.values(frame).every(Number.isFinite) && frame.width >= 0 && frame.height >= 0 && (flat ? frame.width + frame.height > 0 : frame.width > 0 && frame.height > 0), "unsupported-picture", "Group coordinate axes must have positive extents");
    return frame;
  }
  function mapGroupFrame(bounds, source, target) {
    const child = sourceGroupFrame(bounds, true), scaleX = target.width / source.width, scaleY = target.height / source.height;
    const frame = {
      x: (child.x - source.x) * scaleX,
      y: (child.y - source.y) * scaleY,
      width: Math.max(1, child.width * scaleX),
      height: Math.max(1, child.height * scaleY)
    };
    requireDoc(Object.values(frame).every((value) => Number.isFinite(value) && Number.isSafeInteger(Math.round(value)) && Math.abs(value) <= 2147483647 * 635) && Math.round(frame.width) >= 1 && Math.round(frame.height) >= 1, "unsupported-picture", "Group child physical coordinates exceed the admitted source range");
    return frame;
  }
  function groupProperties(shape, data, context) {
    requireDoc(Boolean(shape.flags & 1) && (shape.flags & -516) === 0 && Boolean(shape.flags & 512), "unsupported-picture", "Group reflection, OLE or unsupported role flags require another geometry path");
    const properties2 = compileOfficeArtProperties([...data.source.defaults, ...shape.propertyTables].flatMap((table) => table.properties), context.reader);
    requireDoc(properties2.scalar(4, 0) === 0, "unsupported-picture", "Rotated group coordinates require a full affine projection");
    requireDoc(properties2.scalar(128, 0) === 0, "unsupported-picture", "A group-owned author text story requires an independent text owner");
    requireDoc(!properties2.flag(959, 1, false) && !properties2.flag(959, 7, false), "unsupported-picture", "Hidden or script-bearing groups require their own lifecycle");
    return properties2;
  }
  function isEmptyCanvasFrame(shape, data, context) {
    if (shape.type !== 75 || shape.unprojectedRecords.includes(61453)) return false;
    const properties2 = compileOfficeArtProperties([...data.source.defaults, ...shape.propertyTables].flatMap((table) => table.properties), context.reader);
    return !properties2.property(260) && !properties2.flag(447, 4, true) && !properties2.flag(511, 3, true);
  }
  function readFloatingGroup(index, data, context, media, lookup) {
    const shape = index.shape, parent = index.parent;
    requireDoc(shape && parent && parent.parentId === null && Boolean(parent.flags & 1) && !shape.childBounds && index.anchorReferences === 1, "unsupported-picture", "Group needs one unique physical FSPA under the structural drawing root");
    const properties2 = groupProperties(shape, data, context), placement = readFloatingPicturePlacement(index, properties2);
    requireDoc(placement.allowOverlap && placement.horizontal.alignment === null && placement.vertical.alignment === null, "unsupported-picture", "Only offset-positioned overlapping groups fit the existing native host contract");
    const record = data.shapeRecords.get(shape);
    requireDoc(record, "invalid-drawing-data", "Group has no original physical record");
    const records = readOfficeArtRecords(record.data, {
      ...context,
      errorCode: "invalid-drawing-data"
    });
    requireDoc(!records.some((value) => value.type === 61453), "unsupported-picture", "Group ClientTextbox is outside independent child text ownership");
    requireDoc(records.filter((value) => value.type === 61457).every((value) => value.data.length === 4), "invalid-drawing-data", "Invalid group Word client data");
    const staleClientAnchor = readFloatingPictureAssociation(records, index.anchorIndex, index.anchorReferences);
    const width2 = (index.anchor.bounds[2] - index.anchor.bounds[0]) * 635, height = (index.anchor.bounds[3] - index.anchor.bounds[1]) * 635;
    requireDoc(width2 > 0 && height > 0, "unsupported-picture", "Group creation rectangle must have positive extents");
    const seen = /* @__PURE__ */ new Set();
    function visit(current, frame, depth, supplied) {
      requireDoc(depth <= context.limits.maxDrawingDepth, "limit-exceeded", "Group projection depth exceeded");
      requireDoc(depth <= 17, "unsupported-picture", "Group depth exceeds the native simple-group host contract");
      requireDoc(lookup.shapes.get(current.id) === current && !seen.has(current.id), "unsupported-picture", "Group identities are cyclic or ambiguous");
      seen.add(current.id);
      context.reader.consume(1);
      const currentRecord = data.shapeRecords.get(current);
      requireDoc(currentRecord, "invalid-drawing-data", "Group has no original physical record");
      const currentRecords = current === shape ? records : readOfficeArtRecords(currentRecord.data, {
        ...context,
        errorCode: "invalid-drawing-data"
      });
      requireDoc(!currentRecords.some((value) => value.type === 61453), "unsupported-picture", "Group-owned ClientTextbox requires an independent text owner");
      requireDoc(currentRecords.filter((value) => value.type === 61457).every((value) => value.data.length === 4), "invalid-drawing-data", "Invalid group Word client data");
      const local = supplied ?? groupProperties(current, data, context), source = sourceGroupFrame(current.groupBounds);
      const children = [], shapes = lookup.children.get(current.id) ?? [];
      requireDoc(shapes.length > 0, "unsupported-picture", "Group has no original children");
      for (const child of shapes) {
        context.reader.consume(1);
        requireDoc(lookup.shapes.get(child.id) === child && !seen.has(child.id) && Boolean(child.flags & 2) && !lookup.anchors.has(child.id), "unsupported-picture", "Group child has ambiguous identity, ownership or an independent physical anchor");
        const target = mapGroupFrame(child.childBounds, source, frame);
        if (child.flags & 1) {
          sourceGroupFrame(child.childBounds);
          children.push(visit(child, target, depth + 1));
          continue;
        }
        seen.add(child.id);
        const anisotropic = Math.abs(frame.width / source.width - frame.height / source.height) > 1e-9;
        if (isEmptyCanvasFrame(child, data, context)) continue;
        if (child.type === 75) {
          const value = readPictureShape(child, data, context, media, target.width / 635, target.height / 635);
          const picture = value.load();
          requireDoc(!anisotropic || picture.rotation === 0, "unsupported-picture", "Rotated picture under anisotropic group scale requires shear");
          children.push({
            kind: "picture",
            shapeId: child.id,
            frame: target,
            mediaIndex: value.mediaIndex,
            picture
          });
        } else {
          const value = readTextShape(child, data, context);
          requireDoc((value.shape.textId & 65535) === 0 && (value.shape.textId > 0 || !value.shape.textbox), "unsupported-picture", "Group textbox needs an exact ordinary single-frame text identity");
          requireDoc(!anisotropic || value.shape.rotation === 0, "unsupported-picture", "Rotated text shape under anisotropic group scale requires shear");
          children.push({
            kind: "textbox",
            frame: target,
            box: {
              ...value.shape,
              position: index.anchor.position,
              kind: index.part.kind === "main" ? "textbox" : "headerTextbox",
              extent: [target.width, target.height],
              placement,
              staleClientAnchor: false
            }
          });
        }
      }
      requireDoc(children.length > 0, "unsupported-picture", "Group has no visible children");
      const lockAspect = local.flag(127, 7, false);
      return {
        kind: "group",
        shapeId: current.id,
        frame,
        children,
        lockAspect,
        unprojected: local.unprojected(),
        unprojectedRecords: current.unprojectedRecords.filter((type) => ![61456, 61457].includes(type))
      };
    }
    return {
      kind: index.part.kind,
      position: index.anchor.position,
      placement,
      group: visit(shape, {
        x: 0,
        y: 0,
        width: width2,
        height
      }, 1, properties2),
      staleClientAnchor
    };
  }
  function readFloatingPicture(index, data, context, media) {
    const shape = index.shape;
    requireDoc(shape && shape.type === 75 && (shape.flags & -2769) === 0 && (shape.flags & 2560) === 2560, "unsupported-picture", `Floating anchor is outside the ordinary non-OLE picture-frame path (shape type ${shape?.type}, flags 0x${shape?.flags.toString(16)})`);
    const parent = index.parent;
    requireDoc(parent && parent.parentId === null && Boolean(parent.flags & 1) && !shape.childBounds, "unsupported-picture", "Nested/group-transformed pictures require their own geometry lifecycle");
    const source = readPictureShape(shape, data, context, media, index.anchor.bounds[2] - index.anchor.bounds[0], index.anchor.bounds[3] - index.anchor.bounds[1]);
    const staleClientAnchor = readFloatingPictureAssociation(source.children, index.anchorIndex, index.anchorReferences);
    const placement = readFloatingPicturePlacement(index, source.properties);
    return {
      mediaIndex: source.mediaIndex,
      picture: source.load(),
      placement,
      staleClientAnchor,
      ole: Boolean(shape.flags & 16)
    };
  }
  function readFloatingTextbox(index, data, context, linked = false, identity, plain = false) {
    const shape = index.shape, parent = index.parent;
    requireDoc(shape && (readShapePreset(shape.type) || shape.type === 0) && (shape.flags & -3009) === 0 && (shape.flags & 2560) === 2560, "unsupported-picture", `Shape type ${shape?.type} is outside the ordinary non-OLE preset path`);
    requireDoc(parent && parent.parentId === null && Boolean(parent.flags & 1) && !shape.childBounds, "unsupported-picture", "Grouped textboxes require their own coordinate projection");
    const source = readTextShape(shape, data, context, plain ? (textId) => {
      requireDoc(textId === 0, "unsupported-picture", "A plain shape must not own author text");
    } : (textId, nextShapeId) => {
      requireDoc(textId >>> 16 > 0 && (linked || (textId & 65535) === 0), "unsupported-picture", "Linked or missing textbox identity requires its own chain projection");
      requireDoc(nextShapeId !== shape.id || index.anchorReferences === 1, "unsupported-picture", "A self-linked textbox requires one unique original FSPA reference");
    }, identity), properties2 = source.properties;
    const extent = [(index.anchor.bounds[2] - index.anchor.bounds[0]) * 635, (index.anchor.bounds[3] - index.anchor.bounds[1]) * 635];
    requireDoc((isOpenShapePreset(source.shape.geometry) || source.shape.geometry === "custom") && extent.every((value) => value >= 0) && extent.some((value) => value > 0) || extent.every((value) => value > 0), "invalid-drawing-data", "Textbox has no positive creation extent");
    const placement = readFloatingPicturePlacement(index, properties2);
    return {
      ...source.shape,
      kind: index.part.kind === "main" ? "textbox" : "headerTextbox",
      position: index.anchor.position,
      extent,
      placement,
      staleClientAnchor: readFloatingPictureAssociation(source.children, index.anchorIndex, index.anchorReferences),
      unprojected: properties2.unprojected()
    };
  }
  var fittingBits = [
    6,
    7,
    8,
    9,
    10,
    11,
    12,
    14
  ];
  function utf16(bytes) {
    return bytes ? new TextDecoder("utf-16le").decode(bytes).replace(/\0[\s\S]*$/u, "") : "";
  }
  function readWordArtWatermark(index, data, context) {
    const shape = index.shape, parent = index.parent;
    requireDoc(shape && shape.type === 136 && (shape.flags & -2753) === 0 && (shape.flags & 2560) === 2560, "unsupported-picture", "WordArt is outside the ordinary non-OLE preset path");
    requireDoc(parent && parent.parentId === null && Boolean(parent.flags & 1) && !shape.childBounds, "unsupported-picture", "Grouped WordArt requires its own coordinate projection");
    requireDoc(index.part.kind === "header", "unsupported-picture", "Body WordArt has no editable text-art projection");
    const { textId, properties: properties2 } = readTextShapeIdentity(shape, data, context);
    requireDoc(textId === 0, "unsupported-picture", "WordArt must not own textbox author text");
    const text = utf16(properties2.property(192)?.complex).replace(/\r\n?/gu, "\n");
    requireDoc(text.trim().length > 0, "unsupported-picture", "WordArt has no text");
    const placement = readFloatingPicturePlacement(index, properties2);
    requireDoc(placement.behind, "unsupported-picture", "WordArt in front of text is not a watermark");
    requireDoc([placement.horizontal, placement.vertical].every((axis2) => axis2.reference === "margin" || axis2.reference === "page"), "unsupported-picture", "Watermark WordArt must be positioned relative to the margin or page");
    requireDoc(properties2.scalar(327, 10800) === 10800, "unsupported-picture", "Adjusted WordArt text paths have no watermark projection");
    const extent = [(index.anchor.bounds[2] - index.anchor.bounds[0]) * 635, (index.anchor.bounds[3] - index.anchor.bounds[1]) * 635];
    requireDoc(extent.every((value) => value > 0), "invalid-drawing-data", "WordArt has no positive creation extent");
    for (const bit of fittingBits) properties2.flag(255, bit, false);
    const bold = properties2.flag(255, 5, false), italic = properties2.flag(255, 4, false);
    const size = properties2.scalar(195, 36 * 65536) / 65536;
    requireDoc(size > 0 && size <= 4e3, "invalid-drawing-data", "WordArt font size is outside its source range");
    properties2.property(896);
    properties2.property(383);
    const fill = readTextboxPaint(properties2, true), stroke = readTextboxPaint(properties2, false);
    const outlineFill = (fill.color === null || fill.color === "FFFFFF") && stroke.color !== null && stroke.color !== "FFFFFF";
    requireDoc((outlineFill ? stroke : fill).color !== null, "unsupported-picture", "WordArt has neither a fill nor an outline");
    return {
      shapeId: shape.id,
      text,
      font: utf16(properties2.property(197)?.complex) || "Arial",
      size,
      bold,
      italic,
      fill: outlineFill ? stroke : fill,
      outlineFill,
      rotation: (properties2.scalar(4, 0) / 65536 % 360 + 360) % 360,
      flips: [Boolean(shape.flags & 64), Boolean(shape.flags & 128)],
      extent,
      placement,
      unprojected: properties2.unprojected()
    };
  }
  function createTextboxChainReader(data, context) {
    const indices = /* @__PURE__ */ new WeakMap();
    function index(part) {
      const cached = indices.get(part);
      if (cached) return cached;
      const identities = /* @__PURE__ */ new Map(), slots = /* @__PURE__ */ new Map(), incoming = /* @__PURE__ */ new Map();
      const shapes = /* @__PURE__ */ new Map(), ranks = /* @__PURE__ */ new Map(), anchors = /* @__PURE__ */ new Map();
      let uncertain = false;
      context.reader.consume(part.shapes.length + part.anchors.length);
      part.shapes.forEach((shape, rank) => {
        shapes.set(shape.id, shapes.has(shape.id) ? null : shape);
        ranks.set(shape, rank);
      });
      for (const shape of part.shapes) {
        if (shape.type !== 202 && !shape.unprojectedRecords.includes(61453) && !shape.propertyTables.some((table) => table.properties.some((property) => property.id === 128 && property.value !== 0))) continue;
        let identity;
        try {
          identity = readTextShapeIdentity(shape, data, context);
        } catch (error) {
          if (!(error instanceof DocReadError) || !["invalid-drawing-data", "unsupported-picture"].includes(error.code)) throw error;
          uncertain = true;
          continue;
        }
        identities.set(shape, identity);
        if (identity.textId >>> 16) {
          const slot = identity.textId >>> 16, entries = slots.get(slot) ?? [];
          entries.push(shape);
          slots.set(slot, entries);
        }
        if (identity.nextShapeId) incoming.set(identity.nextShapeId, (incoming.get(identity.nextShapeId) ?? 0) + 1);
      }
      part.anchors.forEach((anchor, anchorIndex) => {
        const shape = shapes.get(anchor.shapeId) ?? null, parent = shape?.parentId == null ? null : shapes.get(shape.parentId) ?? null;
        anchors.set(anchor.shapeId, anchors.has(anchor.shapeId) ? null : {
          part,
          anchor,
          anchorIndex,
          anchorReferences: 1,
          shape,
          parent,
          rank: shape ? ranks.get(shape) : 0
        });
      });
      const result = {
        identities,
        slots,
        incoming,
        anchors,
        uncertain,
        chains: /* @__PURE__ */ new Map()
      };
      indices.set(part, result);
      return result;
    }
    return { read(frame) {
      const part = data.source.parts[frame.kind === "textbox" ? 0 : 1], source = index(part), slot = frame.textId >>> 16;
      const candidates = source.slots.get(slot) ?? [];
      if (candidates.length === 1 && (frame.textId & 65535) === 0 && [0, frame.shapeId].includes(frame.nextShapeId) && (source.incoming.get(frame.shapeId) ?? 0) === (frame.nextShapeId === 0 ? 0 : 1)) return void 0;
      let chain = source.chains.get(slot);
      if (!chain) {
        try {
          requireDoc(!source.uncertain && candidates.length >= 2, "unsupported-picture", "Textbox chain has no complete unambiguous original shape identity graph");
          const ordered = [...candidates].sort((a, b) => (source.identities.get(a).textId & 65535) - (source.identities.get(b).textId & 65535));
          chain = { frames: ordered.map((shape, sequence) => {
            const identity = source.identities.get(shape), anchor = source.anchors.get(shape.id);
            requireDoc((identity.textId & 65535) === sequence && identity.nextShapeId === (ordered[sequence + 1]?.id ?? 0) && (source.incoming.get(shape.id) ?? 0) === (sequence === 0 ? 0 : 1), "unsupported-picture", "Textbox chain has a missing, duplicate, cyclic or branching original sequence");
            requireDoc(anchor?.shape === shape, "unsupported-picture", "Textbox chain requires one unique original same-part shape and FSPA per frame");
            return readFloatingTextbox(anchor, data, context, true, identity);
          }) };
        } catch (error) {
          if (!(error instanceof DocReadError)) throw error;
          chain = error;
        }
        source.chains.set(slot, chain);
      }
      if (chain instanceof DocReadError) throw chain;
      const member = chain.frames[frame.textId & 65535];
      requireDoc(member?.shapeId === frame.shapeId && member.position === frame.position, "unsupported-picture", "Textbox occurrence is not a unique member of its original chain");
      return chain;
    } };
  }
  function createFloatingPictureReader(source, context, diagnostics) {
    let data;
    const positions = /* @__PURE__ */ new Map(), decoded = /* @__PURE__ */ new Map();
    const textboxShapes = /* @__PURE__ */ new Set();
    const groupIndices = /* @__PURE__ */ new WeakMap();
    let textChains;
    function graph() {
      if (!data) try {
        data = readDrawingData(source, context.reader, diagnostics, context.propertyBytes);
        for (const part of data.source.parts) {
          context.reader.consume(part.anchors.length * 2 + part.shapes.length);
          const shapes = /* @__PURE__ */ new Map(), ranks = /* @__PURE__ */ new Map();
          const references = /* @__PURE__ */ new Map();
          const children = /* @__PURE__ */ new Map();
          for (const anchor of part.anchors) references.set(anchor.shapeId, (references.get(anchor.shapeId) ?? 0) + 1);
          part.shapes.forEach((shape, index2) => {
            shapes.set(shape.id, shapes.has(shape.id) ? null : shape);
            ranks.set(shape, index2);
            if (shape.parentId !== null) {
              const siblings = children.get(shape.parentId) ?? [];
              siblings.push(shape);
              children.set(shape.parentId, siblings);
            }
            if (shape.type === 202 || shape.unprojectedRecords.includes(61453) || shape.propertyTables.some((table) => table.properties.some((property) => property.id === 128 && property.value !== 0))) textboxShapes.add(shape);
          });
          groupIndices.set(part, {
            shapes,
            children,
            anchors: references
          });
          part.anchors.forEach((anchor, anchorIndex) => {
            const shape = shapes.get(anchor.shapeId) ?? null;
            const parent = shape?.parentId === null || !shape ? null : shapes.get(shape.parentId) ?? null;
            positions.set(anchor.position, {
              part,
              anchor,
              anchorIndex,
              anchorReferences: references.get(anchor.shapeId),
              shape,
              parent,
              rank: shape ? ranks.get(shape) : 0
            });
          });
        }
      } catch (error) {
        if (!(error instanceof DocReadError)) throw error;
        data = error;
      }
      if (data instanceof DocReadError) throw data;
      return data;
    }
    function media(index2) {
      let value = decoded.get(index2);
      if (!value) {
        try {
          value = readPictureMedia(graph().media[index2 - 1], context);
        } catch (error) {
          if (!(error instanceof DocReadError)) throw error;
          value = error;
        }
        decoded.set(index2, value);
      }
      if (value instanceof DocReadError) throw value;
      return value;
    }
    function index(position2, special, operations) {
      const role = readPictureReference(operations, context.reader);
      requireDoc(special && !role.binary && !role.object && !role.ole, "unsupported-picture", "Floating picture character lacks ordinary special-character ownership");
      graph();
      const index2 = positions.get(position2);
      requireDoc(index2, "unsupported-picture", "Floating source character has no original main/header shape anchor");
      const story = source.header.stories[index2.part.kind === "main" ? 0 : 2];
      requireDoc(position2 >= story.start && position2 < story.end, "unsupported-picture", "Floating anchor is not an actual character in its original document part");
      return index2;
    }
    return {
      isGroup(position2) {
        graph();
        return Boolean((positions.get(position2)?.shape?.flags ?? 0) & 1);
      },
      readGroup(position2, special, operations) {
        const selected = index(position2, special, operations);
        return readFloatingGroup(selected, graph(), context, media, groupIndices.get(selected.part));
      },
      isTextbox(position2) {
        graph();
        const shape = positions.get(position2)?.shape;
        return Boolean(shape && textboxShapes.has(shape));
      },
      readTextbox(position2, special, operations) {
        return readFloatingTextbox(index(position2, special, operations), graph(), context, true);
      },
      isShape(position2) {
        graph();
        const shape = positions.get(position2)?.shape;
        return Boolean(shape && shape.type !== 75 && !(shape.flags & 1) && !textboxShapes.has(shape) && (readShapePreset(shape.type) || shape.type === 0 && shape.propertyTables.some((table) => table.properties.some((property) => property.id === 325))));
      },
      readShape(position2, special, operations) {
        return readFloatingTextbox(index(position2, special, operations), graph(), context, false, void 0, true);
      },
      isWordArt(position2) {
        graph();
        const shape = positions.get(position2)?.shape;
        return Boolean(shape && shape.type === 136 && !(shape.flags & 1));
      },
      readWordArt(position2, special, operations) {
        return readWordArtWatermark(index(position2, special, operations), graph(), context);
      },
      readTextboxChain(box) {
        textChains ??= createTextboxChainReader(graph(), context);
        return textChains.read(box);
      },
      read(position2, special, operations) {
        return readFloatingPicture(index(position2, special, operations), graph(), context, media);
      }
    };
  }
  function readInlinePicture(offset, context) {
    requireDoc(context.data, "invalid-picture-data", "Inline picture requires a Data stream");
    const data = new ByteView(context.data, "invalid-picture-data");
    const length = data.u32(offset);
    requireDoc(length >= 68 && length <= 2147483647, "invalid-picture-data", "Invalid PICF record length");
    const view = new ByteView(data.slice(offset, length), "invalid-picture-data");
    requireDoc(view.u16(4) === 68, "invalid-picture-data", "Invalid PICF header size");
    const mode = view.u16(6);
    requireDoc(mode === 100 || mode === 102, "unsupported-picture", "Unsupported legacy picture mapping mode");
    const start = mode === 102 ? 69 + view.u8(68) : 68;
    const records = readOfficeArtRecords(view.slice(start, length - start), context);
    requireDoc(records.length > 0, "invalid-picture-data", "Missing inline picture shape");
    const shape = readPictureShape$1(records[0], context);
    const display = shape.blipRoles.indexOf(260);
    requireDoc(display >= 0 && shape.blipRoles.lastIndexOf(260) === display, "unsupported-picture", `Inline picture requires one display BLIP authority (roles ${shape.blipRoles.join(", ") || "none"}, ${records.length - 1} records)`);
    requireDoc(records.length - 1 === shape.blipRoles.length, "invalid-picture-data", "Inline picture BLIP record count disagrees with properties");
    requireDoc(records.slice(1).every((record) => record.type === 61447 || record.type >= 61464 && record.type <= 61719), "invalid-picture-data", "Invalid inline picture file block");
    const initialWidth = view.u16(28);
    const initialHeight = view.u16(30);
    const scaleX = view.u16(32);
    const scaleY = view.u16(34);
    requireDoc(initialWidth > 0 && initialWidth <= 32767 && initialHeight > 0 && initialHeight <= 32767, "invalid-picture-data", "Invalid initial picture dimensions");
    for (const dimension of [initialWidth * scaleX / 1e3, initialHeight * scaleY / 1e3]) requireDoc(dimension >= 15 && dimension <= 31680, "invalid-picture-data", "Scaled picture dimensions are outside the source range");
    const properties2 = new Map(shape.properties.map((property) => [property.id, property]));
    function scalar(id) {
      const property = properties2.get(id);
      requireDoc(!property?.complex, "invalid-picture-data", "Scalar picture property has complex data");
      return (property?.value ?? 0) | 0;
    }
    const crop = [
      scalar(258),
      scalar(256),
      scalar(259),
      scalar(257)
    ];
    requireDoc(crop[0] + crop[2] < 65536 && crop[1] + crop[3] < 65536, "invalid-picture-data", "Picture crop has no positive visible source area");
    const name = pictureText(properties2.get(896));
    const description = pictureText(properties2.get(897));
    const projected = /* @__PURE__ */ new Set([
      4,
      256,
      257,
      258,
      259,
      260,
      896,
      897
    ]);
    let lockAspect = false;
    let otherLocks = false;
    for (const property of shape.properties) if (property.id === 127) {
      requireDoc(!property.complex, "invalid-picture-data", "Picture protection flags have complex data");
      if (property.value & 8388608) lockAspect = Boolean(property.value & 128);
      if ((property.value >>> 16 & 895) !== 0) otherLocks = true;
    }
    if (!otherLocks) projected.add(127);
    return {
      offset,
      ole: Boolean(shape.flags & 16),
      ...readPictureMedia(records[display + 1], context),
      initialWidth,
      initialHeight,
      scaleX,
      scaleY,
      crop,
      rotation: scalar(4),
      flipX: Boolean(shape.flags & 64),
      flipY: Boolean(shape.flags & 128),
      lockAspect,
      name,
      description,
      unprojected: [...properties2.keys()].filter((id) => !projected.has(id)),
      unprojectedRecords: shape.unprojectedRecords,
      hasBorders: [
        46,
        50,
        54,
        58
      ].some((position2) => view.u32(position2) !== 0 && view.u32(position2) !== 4294967295)
    };
  }
  var drawingNamespaces = {
    wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
    a: "http://schemas.openxmlformats.org/drawingml/2006/main",
    wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
    pic: "http://schemas.openxmlformats.org/drawingml/2006/picture",
    wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
    r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
  };
  function createDrawingXml(context) {
    return (prefix, name, attributes = {}, children = []) => context.xml({
      prefix,
      namespaceUri: drawingNamespaces[prefix],
      localName: name,
      attributes: Object.entries(attributes).map(([localName, value]) => localName === "r:embed" ? {
        namespaceUri: drawingNamespaces.r,
        prefix: "r",
        localName: "embed",
        value
      } : {
        namespaceUri: "",
        localName,
        value
      }),
      children
    });
  }
  function floatingDrawingAnchor(plan, context) {
    const e = createDrawingXml(context), placement = plan.placement;
    function position2(name, source) {
      return e("wp", name, { relativeFrom: source.reference }, [source.alignment === null ? e("wp", "posOffset", {}, [String(source.offset)]) : e("wp", "align", {}, [source.alignment])]);
    }
    const wrap = placement.wrap === "none" ? "wrapNone" : placement.wrap === "top-and-bottom" ? "wrapTopAndBottom" : "wrapSquare";
    return context.element("drawing", {}, [e("wp", "anchor", {
      distL: placement.distances[0],
      distT: placement.distances[1],
      distR: placement.distances[2],
      distB: placement.distances[3],
      simplePos: "0",
      relativeHeight: placement.rank,
      behindDoc: placement.behind ? "1" : "0",
      locked: placement.locked ? "1" : "0",
      layoutInCell: placement.layoutInCell ? "1" : "0",
      allowOverlap: placement.allowOverlap ? "1" : "0"
    }, [
      e("wp", "simplePos", {
        x: 0,
        y: 0
      }),
      position2("positionH", placement.horizontal),
      position2("positionV", placement.vertical),
      e("wp", "extent", {
        cx: Math.round(plan.extent[0]),
        cy: Math.round(plan.extent[1])
      }),
      e("wp", "effectExtent", {
        l: 0,
        t: 0,
        r: 0,
        b: 0
      }),
      e("wp", wrap, wrap === "wrapSquare" ? { wrapText: placement.side } : {}),
      e("wp", "docPr", {
        id: plan.id,
        name: plan.name,
        ...plan.description == null ? {} : { descr: plan.description }
      }),
      e("wp", "cNvGraphicFramePr", {}, [e("a", "graphicFrameLocks", { noChangeAspect: plan.lockAspect ? "1" : "0" })]),
      e("a", "graphic", {}, [e("a", "graphicData", { uri: plan.graphicNamespace }, plan.children)])
    ])]);
  }
  function pictureShape(picture, geometry, key, id, context, offset = [0, 0]) {
    const e = createDrawingXml(context);
    const identity = {
      id,
      name: picture.name ?? `Picture ${id}`,
      ...picture.description === null ? {} : { descr: picture.description }
    };
    const crop = Object.fromEntries([
      "l",
      "t",
      "r",
      "b"
    ].map((name, index) => [name, geometry.crop[index]]));
    return e("pic", "pic", {}, [
      e("pic", "nvPicPr", {}, [e("pic", "cNvPr", identity), e("pic", "cNvPicPr", {}, [e("a", "picLocks", { noChangeAspect: picture.lockAspect ? "1" : "0" })])]),
      e("pic", "blipFill", {}, [
        e("a", "blip", { "r:embed": {
          kind: "relationship-reference",
          key
        } }),
        e("a", "srcRect", crop),
        e("a", "stretch", {}, [e("a", "fillRect")])
      ]),
      e("pic", "spPr", {}, [e("a", "xfrm", {
        rot: geometry.rotation,
        flipH: picture.flipX ? "1" : "0",
        flipV: picture.flipY ? "1" : "0"
      }, [e("a", "off", {
        x: Math.round(offset[0]),
        y: Math.round(offset[1])
      }), e("a", "ext", {
        cx: geometry.width,
        cy: geometry.height
      })]), e("a", "prstGeom", { prst: "rect" }, [e("a", "avLst")])])
    ]);
  }
  function pictureGeometry(picture, context) {
    const values = [
      picture.initialWidth * picture.scaleX * 635 / 1e3,
      picture.initialHeight * picture.scaleY * 635 / 1e3,
      ...picture.crop.map((value) => value * 1e5 / 65536),
      picture.rotation * 6e4 / 65536
    ];
    if (values.some((value) => !Number.isInteger(value))) context.diagnose({
      code: "picture-units-rounded",
      kind: "approximation",
      source: "picture",
      message: "Source fixed-point dimensions, crop or rotation require rounding to the nearest DrawingML unit."
    });
    const rounded = values.map(Math.round);
    return {
      width: rounded[0],
      height: rounded[1],
      crop: rounded.slice(2, 6),
      rotation: rounded[6]
    };
  }
  function pictureDrawing(picture, geometry, key, id, context, placement) {
    const element = createDrawingXml(context);
    const extent = {
      cx: geometry.width,
      cy: geometry.height
    };
    const identity = {
      id,
      name: picture.name ?? `Picture ${id}`,
      ...picture.description === null ? {} : { descr: picture.description }
    };
    const lock = { noChangeAspect: picture.lockAspect ? "1" : "0" };
    const pictureNode = pictureShape(picture, geometry, key, id, context);
    if (placement) return floatingDrawingAnchor({
      id,
      name: identity.name,
      description: picture.description,
      extent: [geometry.width, geometry.height],
      placement,
      lockAspect: picture.lockAspect,
      graphicNamespace: drawingNamespaces.pic,
      children: [pictureNode]
    }, context);
    const content = [
      element("wp", "extent", extent),
      element("wp", "docPr", identity),
      element("wp", "cNvGraphicFramePr", {}, [element("a", "graphicFrameLocks", lock)]),
      element("a", "graphic", {}, [element("a", "graphicData", { uri: drawingNamespaces.pic }, [pictureNode])])
    ];
    return context.element("drawing", {}, [element("wp", "inline", {
      distT: 0,
      distB: 0,
      distL: 0,
      distR: 0
    }, content)]);
  }
  function preparePictureMedia(owner, picture, resourceKey, sourcePart, context) {
    owner.referencedBytes += picture.bytes.length;
    requireDoc(owner.referencedBytes <= owner.reader.limits.maxTotalPictureBytes, "limit-exceeded", "Picture occurrence byte limit exceeded");
    const geometry = pictureGeometry(picture, context);
    const key = sourcePart === "/word/document.xml" ? resourceKey : `${sourcePart}:${resourceKey}`;
    if (picture.unprojected.length) context.diagnose({
      code: "picture-properties-unprojected",
      kind: "loss",
      source: "picture",
      message: `Source picture properties ${picture.unprojected.join(", ")} require additional interpretation.`
    });
    if (picture.unprojectedRecords.length) context.diagnose({
      code: "picture-records-unprojected",
      kind: "loss",
      source: "picture",
      message: `Source picture records ${picture.unprojectedRecords.map((value) => `0x${value.toString(16)}`).join(", ")} require additional interpretation.`
    });
    if (picture.hasBorders) context.diagnose({
      code: "picture-borders-unprojected",
      kind: "loss",
      source: "picture",
      message: "Source PICF picture borders require additional projection."
    });
    if (!["image/png", "image/jpeg"].includes(picture.mime)) context.diagnose({
      code: "picture-media-host-limit",
      kind: "host-limit",
      source: "picture",
      message: `${picture.mime} bytes are retained in the package; browser rendering requires a compatible media decoder.`
    });
    return {
      geometry,
      resource: {
        key: resourceKey,
        kind: "image",
        mediaType: picture.mime,
        data: picture.bytes
      },
      relationship: {
        key,
        sourcePart,
        relationshipType: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image",
        target: resourceKey,
        targetMode: "internal"
      }
    };
  }
  function nextGroupDrawingId(owner) {
    const limits = owner.reader.limits;
    requireDoc(++owner.groupCount <= limits.maxDrawings, "limit-exceeded", "Grouped drawing occurrence limit exceeded");
    return limits.maxPictures + limits.maxDrawings + owner.groupCount;
  }
  function shapeGeometry(element, geometry, path, context) {
    if (geometry !== "custom" || !path) return element("a", "prstGeom", { prst: geometry }, [element("a", "avLst")]);
    const pt = (point) => element("a", "pt", {
      x: point[0],
      y: point[1]
    });
    const command = (command2) => command2.kind === "close" ? element("a", "close") : command2.kind === "curve" ? element("a", "cubicBezTo", {}, command2.points.map(pt)) : element("a", command2.kind === "move" ? "moveTo" : "lnTo", {}, [pt(command2.point)]);
    const joined = joinFreeformSubpaths(path.subpaths);
    if (joined.cut) context.diagnose({
      code: "freeform-fill-split",
      kind: "approximation",
      source: "textbox",
      message: "A freeform longer than one DrawingML path is split at subpath boundaries; contours on different sides of a split fill separately."
    });
    return element("a", "custGeom", {}, [
      element("a", "avLst"),
      element("a", "gdLst"),
      element("a", "ahLst"),
      element("a", "cxnLst"),
      element("a", "rect", {
        l: "l",
        t: "t",
        r: "r",
        b: "b"
      }),
      element("a", "pathLst", {}, joined.paths.map((subpath) => element("a", "path", {
        w: path.width,
        h: path.height,
        ...subpath.fill ? {} : { fill: "none" },
        ...subpath.stroke ? {} : { stroke: "0" }
      }, subpath.commands.map(command))))
    ]);
  }
  function textboxShape(box, blocks, context, offset = [0, 0], identity, link) {
    const element = createDrawingXml(context);
    function paint(source) {
      return source.color === null ? element("a", "noFill") : element("a", "solidFill", {}, [element("a", "srgbClr", { val: source.color }, [element("a", "alpha", { val: Math.round(source.opacity * 1e5) })])]);
    }
    if (box.fill.approximated || box.stroke.approximated) context.diagnose({
      code: "shape-paint-approximated",
      kind: "approximation",
      source: "textbox",
      message: "A gradient, pattern, texture or picture paint is drawn with its primary color."
    });
    const extent = {
      cx: Math.round(box.extent[0]),
      cy: Math.round(box.extent[1])
    }, rotation = box.rotation * 6e4 / 65536;
    if (!Number.isInteger(rotation) || [box.fill, box.stroke].some((value) => !Number.isInteger(value.opacity * 1e5))) context.diagnose({
      code: "textbox-units-rounded",
      kind: "approximation",
      source: "textbox",
      message: "Textbox fixed-point rotation or opacity requires nearest-unit DrawingML rounding."
    });
    return element("wps", "wsp", {}, [
      ...identity ? [element("wps", "cNvPr", identity)] : [],
      element("wps", "cNvSpPr", box.textbox ? { txBox: "1" } : {}, identity ? [element("a", "spLocks", { noChangeAspect: box.lockAspect ? "1" : "0" })] : []),
      element("wps", "spPr", {}, [
        element("a", "xfrm", {
          rot: Math.round(rotation),
          flipH: box.flipX ? "1" : "0",
          flipV: box.flipY ? "1" : "0"
        }, [element("a", "off", {
          x: Math.round(offset[0]),
          y: Math.round(offset[1])
        }), element("a", "ext", extent)]),
        shapeGeometry(element, box.geometry, box.path, context),
        paint(box.fill),
        element("a", "ln", { w: box.lineWidth }, [
          paint(box.stroke),
          element("a", "prstDash", { val: box.dash }),
          ...box.lineEnds.flatMap((end, index) => end === void 0 ? [] : [element("a", index ? "tailEnd" : "headEnd", {
            type: end.type,
            w: end.width,
            len: end.length
          })])
        ])
      ]),
      ...link && link.sequence > 0 ? [element("wps", "linkedTxbx", {
        id: link.id,
        seq: link.sequence
      })] : blocks === void 0 ? [] : [element("wps", "txbx", link ? { id: link.id } : {}, [context.element("txbxContent", {}, blocks)])],
      element("wps", "bodyPr", {
        lIns: box.insets[0],
        tIns: box.insets[1],
        rIns: box.insets[2],
        bIns: box.insets[3],
        anchor: box.verticalAlignment,
        wrap: box.wrapInside ? "square" : "none",
        rot: 0,
        upright: "0"
      }, [element("a", box.fitShape ? "spAutoFit" : "noAutofit")])
    ]);
  }
  function projectDrawingGroup(source, owner, sourcePart, pictures, context) {
    const e = createDrawingXml(context), resources = /* @__PURE__ */ new Map(), relationships = /* @__PURE__ */ new Map();
    const drafts = [], claims = /* @__PURE__ */ new Set(), rootId = nextGroupDrawingId(owner);
    let leaves = 0;
    function stage(content) {
      for (const resource of content.resources) resources.set(resource.key, resource);
      for (const relationship of content.relationships) relationships.set(relationship.key, relationship);
    }
    function project(node, root = false) {
      const id = root ? rootId : nextGroupDrawingId(owner), frame = node.frame;
      if (Object.values(frame).some((value) => !Number.isInteger(value))) context.diagnose({
        code: "group-coordinates-rounded",
        kind: "approximation",
        source: "drawing-group",
        message: "Original group scaling requires nearest-EMU rounding only at final XML projection."
      });
      if (node.kind === "group") return group(node, id, root);
      requireDoc(++leaves <= 256, "unsupported-picture", "Group leaf count exceeds the native simple-group host contract");
      if (node.kind === "picture") {
        requireDoc(++owner.pictureAttempts <= owner.reader.limits.maxPictures, "limit-exceeded", "Picture occurrence limit exceeded");
        const media = preparePictureMedia(owner, node.picture, `doc-floating-picture-${node.mediaIndex}`, sourcePart, context);
        const result = pictureShape(node.picture, media.geometry, media.relationship.key, id, context, [frame.x, frame.y]);
        stage({
          resources: [media.resource],
          relationships: [media.relationship]
        });
        return result;
      }
      let blocks;
      if (node.box.textId > 0) {
        requireDoc(++owner.textboxAttempts <= owner.reader.limits.maxDrawings, "limit-exceeded", "Textbox occurrence limit exceeded");
        requireDoc(owner.textboxes, "unsupported-picture", "Textbox rich content owner is unavailable");
        const draft = owner.textboxes.prepare(node.box, pictures);
        requireDoc(!claims.has(draft.key), "unsupported-picture", "Group repeats an original author text owner");
        claims.add(draft.key);
        drafts.push(draft);
        blocks = draft.blocks;
        stage(draft);
      } else if (node.box.unprojected.length || node.box.unprojectedRecords.length) context.diagnose({
        code: "textbox-properties-unprojected",
        kind: "loss",
        source: "textbox",
        message: "An empty grouped rectangle retains uninterpreted source appearance properties or records."
      });
      return textboxShape(node.box, blocks, context, [frame.x, frame.y], {
        id,
        name: `doc-${node.box.kind}-${node.box.shapeId}`
      });
    }
    function group(node, id, root) {
      const frame = node.frame, extent = {
        cx: Math.round(frame.width),
        cy: Math.round(frame.height)
      };
      const children = node.children.map((child) => project(child));
      if (node.unprojected.length || node.unprojectedRecords.length) context.diagnose({
        code: "group-properties-unprojected",
        kind: "loss",
        source: "drawing-group",
        message: `Group ${node.shapeId} properties ${node.unprojected.join(", ")} and records ${node.unprojectedRecords.map((value) => `0x${value.toString(16)}`).join(", ")} require additional interpretation.`
      });
      if (!root && node.lockAspect) context.diagnose({
        code: "nested-group-protection-host-limit",
        kind: "host-limit",
        source: "drawing-group",
        message: "Independent editable leaves do not retain an inner group aspect-lock relationship."
      });
      return e("wpg", root ? "wgp" : "grpSp", {}, [
        e("wpg", "cNvPr", {
          id,
          name: `doc-group-${node.shapeId}`
        }),
        e("wpg", "cNvGrpSpPr"),
        e("wpg", "grpSpPr", {}, [e("a", "xfrm", {}, [
          e("a", "off", {
            x: Math.round(frame.x),
            y: Math.round(frame.y)
          }),
          e("a", "ext", extent),
          e("a", "chOff", {
            x: 0,
            y: 0
          }),
          e("a", "chExt", extent)
        ])]),
        ...children
      ]);
    }
    const graphic = project(source.group, true);
    const drawing = floatingDrawingAnchor({
      id: rootId,
      name: `doc-group-${source.group.shapeId}`,
      extent: [source.group.frame.width, source.group.frame.height],
      placement: source.placement,
      lockAspect: source.group.lockAspect,
      graphicNamespace: drawingNamespaces.wpg,
      children: [graphic]
    }, context);
    context.diagnose({
      code: "drawing-group-host-limit",
      kind: "host-limit",
      source: "drawing-group",
      message: "The initial DOCX retains the group; LitAST and Classic import its leaves as independently editable objects and fresh export omits the grouping relationship."
    });
    if (source.placement.wrap === "tight" || source.placement.wrap === "through") context.diagnose({
      code: "floating-group-wrap-approximated",
      kind: "approximation",
      source: "drawing-group",
      message: "Group contour wrapping is approximated as square wrapping around the group rectangle."
    });
    if (source.staleClientAnchor) context.diagnose({
      code: "drawing-client-anchor-variant",
      kind: "compatibility",
      source: "drawing-group",
      message: "A later group retains a zero ClientAnchor; its unique same-part CP/FSPA-to-shape association supplies the original position."
    });
    for (const draft of drafts) draft.commit();
    return {
      drawing,
      resources: [...resources.values()],
      relationships: [...relationships.values()]
    };
  }
  function textboxDrawing(box, id, blocks, context, link) {
    const shape = textboxShape(box, blocks, context, [0, 0], void 0, link);
    return floatingDrawingAnchor({
      id,
      name: "doc-" + box.kind + "-" + box.shapeId,
      extent: box.extent,
      placement: box.placement,
      lockAspect: box.lockAspect,
      graphicNamespace: drawingNamespaces.wps,
      children: [shape]
    }, context);
  }
  function validateTextboxChainControls(chain, source) {
    const first = chain.frames[0], paragraph = source.paragraphs[findSourceInterval(source.paragraphs, first.position)];
    requireDoc(paragraph && first.position >= paragraph.start && first.position < paragraph.end, "unsupported-picture", "Textbox chain has no complete paragraph in the current source Story");
    requireDoc(!/[\u0013\u0014\u0015]/u.test(source.storage.text.slice(paragraph.start, paragraph.end)), "unsupported-picture", "Textbox chains in source fields require separate displayed-control ownership");
    source.context.reader.consume(chain.frames.length);
    return chain.frames.map((frame) => {
      requireDoc(frame.position >= paragraph.start && frame.position < paragraph.end && source.storage.text.charCodeAt(frame.position) === 8, "unsupported-picture", "Textbox chain frames must have actual controls in the same complete source paragraph");
      const index = findSourceInterval(source.runs, frame.position), run = source.runs[index];
      requireDoc(run && run.start <= frame.position && frame.position < run.end && run.baseFormat.special, "unsupported-picture", "Textbox chain frame lacks original special-character ownership");
      const role = readPictureReference(source.runOperations[index], source.context.reader);
      requireDoc(!role.binary && !role.object && !role.ole, "unsupported-picture", "Textbox chain frame is binary data or an embedded object");
      return index;
    });
  }
  function projectTextboxChain(chain, source, owner, pictures) {
    const runs = validateTextboxChainControls(chain, source), root = chain.frames[0];
    owner.textboxAttempts += chain.frames.length - 1;
    requireDoc(owner.textboxAttempts <= source.limits.maxDrawings, "limit-exceeded", "Textbox occurrence limit exceeded");
    requireDoc(owner.textboxes, "unsupported-picture", "Textbox rich content owner is unavailable");
    const content = owner.textboxes.prepareChain(chain, pictures), drawings = /* @__PURE__ */ new Map();
    const firstOrdinal = owner.textboxCount;
    chain.frames.forEach((frame, sequence) => {
      const located = withSourceRange(owner.context, frame.position, frame.position + 1);
      const drawing = textboxDrawing(frame, source.limits.maxPictures + (sequence === 0 ? firstOrdinal : ++owner.textboxCount), sequence === 0 ? content.blocks : void 0, located, {
        id: root.textId >>> 16,
        sequence
      });
      drawings.set(frame.position, drawing);
    });
    content.commit();
    for (const frame of chain.frames) if (frame.staleClientAnchor) withSourceRange(owner.context, frame.position, frame.position + 1).diagnose({
      code: "drawing-client-anchor-variant",
      kind: "compatibility",
      source: "textbox",
      message: "A later textbox retains a zero ClientAnchor; its unique same-part CP/FSPA-to-shape association supplies the original position."
    });
    return {
      drawings,
      runs,
      resources: content.resources,
      relationships: content.relationships
    };
  }
  var namespaces = {
    v: "urn:schemas-microsoft-com:vml",
    o: "urn:schemas-microsoft-com:office:office",
    w10: "urn:schemas-microsoft-com:office:word"
  };
  var formulas = [
    "sum #0 0 10800",
    "prod #0 2 1",
    "sum 21600 0 @1",
    "sum 0 0 @2",
    "sum 21600 0 @3",
    "if @0 @3 0",
    "if @0 21600 @1",
    "if @0 0 @2",
    "if @0 @4 21600",
    "mid @5 @6",
    "mid @8 @5",
    "mid @7 @8",
    "mid @6 @7",
    "sum @6 0 @5"
  ];
  var points = (value) => `${Math.round(value / 127) / 100}pt`;
  function position(axis2, horizontal) {
    const name = horizontal ? "horizontal" : "vertical";
    return [
      ...axis2.alignment ? [] : [`margin-${horizontal ? "left" : "top"}:${points(axis2.offset)}`],
      `mso-position-${name}:${axis2.alignment ?? "absolute"}`,
      `mso-position-${name}-relative:${axis2.reference}`
    ];
  }
  function wordArtWatermark(art, ordinal, context) {
    const element = (prefix, name, attributes = {}, children = []) => context.xml({
      prefix,
      namespaceUri: namespaces[prefix],
      localName: name,
      children,
      attributes: Object.entries(attributes).map(([key, value]) => {
        const [space, local] = key.includes(":") ? key.split(":") : [void 0, key];
        return space ? {
          prefix: space,
          namespaceUri: namespaces[space],
          localName: local,
          value: String(value)
        } : {
          namespaceUri: "",
          localName: local,
          value: String(value)
        };
      })
    });
    if (art.outlineFill) context.diagnose({
      code: "wordart-outline-approximated",
      kind: "approximation",
      source: "textbox",
      message: "Outline-only WordArt is drawn filled with its line color."
    });
    if (art.unprojected.length) context.diagnose({
      code: "wordart-properties-unprojected",
      kind: "loss",
      source: "textbox",
      message: `WordArt properties ${art.unprojected.join(", ")} require further interpretation.`
    });
    const style = [
      "position:absolute",
      ...position(art.placement.horizontal, true),
      ...position(art.placement.vertical, false),
      `width:${points(art.extent[0])}`,
      `height:${points(art.extent[1])}`,
      `rotation:${Math.round(art.rotation * 100) / 100}`,
      "z-index:-251656704",
      "mso-wrap-edited:f",
      ...art.flips.some(Boolean) ? [`flip:${art.flips[0] ? "x" : ""}${art.flips[1] ? "y" : ""}`] : []
    ].join(";");
    const font = [
      `font-family:"${art.font.replaceAll('"', "")}"`,
      `font-size:${art.size}pt`,
      ...art.bold ? ["font-weight:bold"] : [],
      ...art.italic ? ["font-style:italic"] : []
    ].join(";");
    const shapeType = element("v", "shapetype", {
      id: "_x0000_t136",
      coordsize: "21600,21600",
      "o:spt": 136,
      adj: 10800,
      path: "m@7,l@8,m@5,21600l@6,21600e"
    }, [
      element("v", "formulas", {}, formulas.map((eqn) => element("v", "f", { eqn }))),
      element("v", "path", {
        textpathok: "t",
        "o:connecttype": "custom",
        "o:connectlocs": "@9,0;@10,10800;@11,21600;@12,10800",
        "o:connectangles": "270,180,90,0"
      }),
      element("v", "textpath", {
        on: "t",
        fitshape: "t"
      }),
      element("o", "lock", {
        "v:ext": "edit",
        text: "t",
        shapetype: "t"
      })
    ]);
    const shape = element("v", "shape", {
      id: `PowerPlusWaterMarkObject${ordinal}`,
      "o:spid": `_x0000_s${2048 + ordinal}`,
      type: "#_x0000_t136",
      style,
      "o:allowincell": "f",
      fillcolor: `#${art.fill.color}`,
      stroked: "f"
    }, [
      element("v", "fill", { opacity: Math.round(art.fill.opacity * 1e3) / 1e3 }),
      element("v", "textpath", {
        style: font,
        string: art.text.replace(/\n/gu, "\r\n")
      }),
      element("w10", "wrap", {
        anchorx: art.placement.horizontal.reference,
        anchory: art.placement.vertical.reference
      })
    ]);
    return context.element("pict", {}, [shapeType, shape]);
  }
  function createPictureScope(owner, source, sourcePart, grouped = false) {
    const resources = [], relationships = [], registered = /* @__PURE__ */ new Set(), handledRuns = /* @__PURE__ */ new Set();
    const registeredRelationships = /* @__PURE__ */ new Set();
    const linkedFrames = /* @__PURE__ */ new Map();
    const { context } = owner;
    function install(result) {
      for (const resource of result.resources) if (!registered.has(resource.key)) {
        resources.push(resource);
        registered.add(resource.key);
      }
      for (const relationship of result.relationships) if (!registeredRelationships.has(relationship.key)) {
        relationships.push(relationship);
        registeredRelationships.add(relationship.key);
      }
    }
    function project(position2, runIndex, floating) {
      if (floating && linkedFrames.has(position2)) return linkedFrames.get(position2);
      const located = withSourceRange(context, position2, position2 + 1);
      let picture, resourceKey, placement;
      let textbox = false, group = false, plain = false, id = 0;
      try {
        if (floating && owner.floating.isGroup(position2)) {
          group = true;
          owner.count++;
          const result = projectDrawingGroup(owner.floating.readGroup(position2, source.runs[runIndex].baseFormat.special, source.runOperations[runIndex]), owner, sourcePart, (content) => createPictureScope(owner, content, sourcePart, true), located);
          install(result);
          handledRuns.add(runIndex);
          return result.drawing;
        }
        if (floating && owner.floating.isTextbox(position2)) {
          textbox = true;
          requireDoc(++owner.textboxAttempts <= source.limits.maxDrawings, "limit-exceeded", "Textbox occurrence limit exceeded");
          owner.textboxCount++;
          requireDoc(owner.textboxes, "unsupported-picture", "Textbox rich content owner is unavailable");
          const frame = owner.floating.readTextbox(position2, source.runs[runIndex].baseFormat.special, source.runOperations[runIndex]);
          const chain = owner.floating.readTextboxChain(frame);
          if (chain) {
            const result2 = projectTextboxChain(chain, source, owner, (content) => createPictureScope(owner, content, sourcePart));
            for (const [cp, drawing2] of result2.drawings) linkedFrames.set(cp, drawing2);
            for (const index of result2.runs) handledRuns.add(index);
            install(result2);
            return linkedFrames.get(position2);
          }
          const result = owner.textboxes.project(frame, source.limits.maxPictures + owner.textboxCount, (content) => createPictureScope(owner, content, sourcePart));
          install(result);
          handledRuns.add(runIndex);
          if (frame.staleClientAnchor) located.diagnose({
            code: "drawing-client-anchor-variant",
            kind: "compatibility",
            source: "textbox",
            message: "A later textbox retains a zero ClientAnchor; its unique same-part CP/FSPA-to-shape association supplies the original position."
          });
          return result.drawing;
        }
        if (floating && owner.floating.isWordArt(position2)) {
          plain = true;
          requireDoc(++owner.textboxAttempts <= source.limits.maxDrawings, "limit-exceeded", "Textbox occurrence limit exceeded");
          const art = owner.floating.readWordArt(position2, source.runs[runIndex].baseFormat.special, source.runOperations[runIndex]);
          handledRuns.add(runIndex);
          return wordArtWatermark(art, ++owner.wordArtCount, located);
        }
        if (floating && owner.floating.isShape(position2)) {
          plain = true;
          requireDoc(++owner.textboxAttempts <= source.limits.maxDrawings, "limit-exceeded", "Textbox occurrence limit exceeded");
          const box = owner.floating.readShape(position2, source.runs[runIndex].baseFormat.special, source.runOperations[runIndex]);
          if (box.unprojected.length || box.unprojectedRecords.length) located.diagnose({
            code: "shape-properties-unprojected",
            kind: "loss",
            source: "textbox",
            message: `Shape properties ${box.unprojected.join(", ")} and records ${box.unprojectedRecords.map((value) => `0x${value.toString(16)}`).join(", ")} require further interpretation.`
          });
          handledRuns.add(runIndex);
          return textboxDrawing(box, source.limits.maxPictures + ++owner.textboxCount, void 0, located);
        }
        requireDoc(++owner.pictureAttempts <= source.limits.maxPictures, "limit-exceeded", "Picture occurrence limit exceeded");
        const ordinal = grouped ? 0 : ++owner.count;
        id = grouped || ordinal > source.limits.maxPictures ? nextGroupDrawingId(owner) : ordinal;
        if (floating) {
          const result = owner.floating.read(position2, source.runs[runIndex].baseFormat.special, source.runOperations[runIndex]);
          picture = result.picture;
          placement = result.placement;
          resourceKey = `doc-floating-picture-${result.mediaIndex}`;
          if (result.ole) located.diagnose({
            code: "ole-object-preview-only",
            kind: "loss",
            source: "picture",
            message: "An embedded OLE object is retained as its stored preview picture; the editable object data is omitted."
          });
          if (result.staleClientAnchor) located.diagnose({
            code: "drawing-client-anchor-variant",
            kind: "compatibility",
            source: "picture",
            message: "A later picture retains a zero ClientAnchor; its unique same-part CP/FSPA-to-shape association supplies the original position."
          });
        } else {
          const reference = readPictureReference(source.runOperations[runIndex], owner.reader.reader);
          requireDoc(source.runs[runIndex].baseFormat.special && reference.offset !== null, "unsupported-picture", "Picture anchor lacks a special-character locator");
          requireDoc(!reference.binary && !reference.object && !reference.ole, "unsupported-picture", "Binary field data and embedded object previews require separate owners");
          const inline = owner.inline(reference.offset);
          picture = inline;
          resourceKey = `doc-picture-${reference.offset}`;
          if (inline.ole) located.diagnose({
            code: "ole-object-preview-only",
            kind: "loss",
            source: "picture",
            message: "An embedded OLE object is retained as its stored preview picture; the editable object data is omitted."
          });
        }
      } catch (error) {
        if (!(error instanceof DocReadError) || !([
          "invalid-picture-data",
          "unsupported-picture",
          "invalid-drawing-data"
        ].includes(error.code) || (textbox || group || plain) && recoverStorySource(error, context)) || context.report.lossPolicy !== "best-effort") throw error;
        if (plain) {
          located.diagnose({
            code: "floating-shape-unprojected",
            kind: "loss",
            source: "textbox",
            message: `Floating shape is omitted (${error.code}: ${error.message}).`
          });
          return;
        }
        located.diagnose({
          code: group ? "floating-group-unprojected" : textbox ? "floating-textbox-unprojected" : floating ? "floating-picture-unprojected" : "picture-unprojected",
          kind: "loss",
          source: group ? "drawing-group" : textbox ? "textbox" : "picture",
          message: `${group ? "Floating group" : textbox ? "Floating textbox" : floating ? "Floating drawing" : "Inline picture"} is omitted (${error.code}: ${error.message}).`
        });
        return;
      } finally {
        for (; owner.emittedCompatibility < owner.compatibility.length; owner.emittedCompatibility++) context.diagnose({
          ...owner.compatibility[owner.emittedCompatibility],
          kind: "compatibility",
          source: "office-art"
        });
      }
      const media = preparePictureMedia(owner, picture, resourceKey, sourcePart, located);
      if (placement && ["tight", "through"].includes(placement.wrap)) located.diagnose({
        code: "floating-picture-wrap-approximated",
        kind: "approximation",
        source: "picture",
        message: "Source tight/through wrapping is explicitly approximated as square; the image codec does not yet retain the original contour through fresh LitAST and Classic export."
      });
      const drawing = pictureDrawing(picture, media.geometry, media.relationship.key, id, located, placement);
      install({
        resources: [media.resource],
        relationships: [media.relationship]
      });
      handledRuns.add(runIndex);
      return drawing;
    }
    return {
      resources,
      relationships,
      handledRuns,
      project: (position2, index) => project(position2, index, false),
      projectFloating: (position2, index) => project(position2, index, true)
    };
  }
  function createPictureProjection(source, context, textboxes) {
    const reader = {
      data: source.data,
      word: source.word,
      reader: source.context.reader,
      limits: source.limits,
      decodedBytes: 0,
      errorCode: "invalid-picture-data",
      propertyBytes: { remaining: source.limits.maxDrawingPropertyBytes }
    };
    const pictures = /* @__PURE__ */ new Map();
    const compatibility = [];
    const owner = {
      context,
      reader,
      count: 0,
      textboxCount: 0,
      wordArtCount: 0,
      textboxAttempts: 0,
      pictureAttempts: 0,
      groupCount: 0,
      ...textboxes ? { textboxes } : {},
      referencedBytes: 0,
      compatibility,
      emittedCompatibility: 0,
      inline: read,
      floating: createFloatingPictureReader(source, reader, compatibility)
    };
    function read(offset) {
      let picture = pictures.get(offset);
      if (!picture) {
        try {
          picture = readInlinePicture(offset, reader);
        } catch (error) {
          if (!(error instanceof DocReadError) || !["invalid-picture-data", "unsupported-picture"].includes(error.code)) throw error;
          picture = error;
        }
        pictures.set(offset, picture);
      }
      if (picture instanceof DocReadError) throw picture;
      return picture;
    }
    return {
      ...createPictureScope(owner, source, "/word/document.xml"),
      forStory: (story, part) => createPictureScope(owner, story, part)
    };
  }
  var sides2 = [
    "top",
    "left",
    "bottom",
    "right"
  ];
  function isSectionPageBorderOperation(opcode) {
    return opcode === 21039 || opcode >= 28715 && opcode <= 28718 || opcode >= 53812 && opcode <= 53815;
  }
  function projectSectionPageBorders(operations, context, source) {
    const older = /* @__PURE__ */ new Map(), newer = /* @__PURE__ */ new Map();
    let group = 0;
    for (const operation of operations) {
      if (!isSectionPageBorderOperation(operation.opcode)) continue;
      const view = new ByteView(operation.operand, "invalid-formatting-data");
      if (operation.opcode === 21039) {
        requireDoc(operation.operand.length === 2, "invalid-formatting-data", "Invalid page-border group length");
        group = view.u16(0);
        requireDoc((group & 7) <= 2 && (group >>> 3 & 3) <= 1 && (group >>> 5 & 7) <= 1 && group >>> 8 === 0, "invalid-formatting-data", "Invalid page-border group settings");
      } else if (operation.opcode < 53812) {
        requireDoc(operation.operand.length === 4, "invalid-formatting-data", "Invalid old page-border record length");
        older.set(operation.opcode - 28715, operation);
      } else {
        requireDoc(operation.operand.length === 9 && view.u8(0) === 8, "invalid-formatting-data", "Invalid page-border record length");
        newer.set(operation.opcode - 53812, operation);
      }
    }
    const children = [];
    for (const [index, side] of sides2.entries()) {
      const operation = newer.get(index) ?? older.get(index);
      if (!operation) continue;
      const modern = operation.opcode >= 53812;
      children.push(context.element(side, readLineBorder(modern ? operation.operand.subarray(1) : operation.operand, modern)));
    }
    if (!children.length) return void 0;
    context.diagnose({
      code: "page-borders-host-limit",
      kind: "host-limit",
      source,
      message: "Section page borders survive LitAST and Classic editing/export; Classic does not yet render or author them."
    });
    return context.element("pgBorders", {
      display: [
        "allPages",
        "firstPage",
        "notFirstPage"
      ][group & 7],
      zOrder: group & 8 ? "back" : "front",
      offsetFrom: group & 32 ? "page" : "text"
    }, children);
  }
  function recognizeLegacySectionOutline(operation, context, source) {
    const { opcode, operand } = operation;
    if (opcode !== 53762 && opcode !== 53816) return false;
    const view = new ByteView(operand, "invalid-formatting-data");
    if (opcode === 53762) {
      requireDoc(operand.length === 213 && view.u8(0) === 212, "invalid-formatting-data", "Invalid legacy section outline descriptor length");
      let characters = 0;
      for (let level = 0; level < 9; level++) characters += view.u8(1 + level * 16 + 1) + view.u8(1 + level * 16 + 2);
      requireDoc(characters <= 32, "invalid-formatting-data", "Legacy section outline text exceeds its shared storage");
    } else {
      requireDoc(operand.length === 37 && view.u8(0) === 36, "invalid-formatting-data", "Invalid legacy section outline colors length");
      for (let level = 0; level < 9; level++) requireDoc(view.u8(1 + level * 4 + 3) === 0 || view.u8(1 + level * 4 + 3) === 255, "invalid-formatting-data", "Invalid legacy section outline automatic color");
    }
    context.diagnose({
      code: "legacy-section-outline-unprojected",
      kind: "loss",
      source,
      message: opcode === 53762 ? "Legacy section outline definitions, prefix/suffix text and restart settings are not projected; no legacy numbering sequence is created." : "Legacy section outline colors are not projected; ordinary text and modern list colors remain independent."
    });
    return true;
  }
  function isSectionGridOperation(opcode) {
    return [
      20530,
      36913,
      28720
    ].includes(opcode);
  }
  function projectSectionGrid(operations, context, source) {
    const grid = { type: "default" }, invalid = [];
    for (const { opcode, operand } of operations) {
      if (!isSectionGridOperation(opcode)) continue;
      const value = new ByteView(operand, "invalid-formatting-data");
      if (opcode === 20530) {
        const mode = value.u16(0);
        requireDoc(mode <= 3, "invalid-formatting-data", "Invalid document-grid type");
        grid.type = [
          "default",
          "linesAndChars",
          "lines",
          "snapToChars"
        ][mode];
      } else if (opcode === 36913) {
        const pitch = value.u16(0);
        requireDoc(pitch >= 1 && pitch <= 31680, "invalid-formatting-data", "Invalid grid line pitch");
        grid.linePitch = pitch;
      } else {
        const raw = value.u32(0), spacing = raw > 2147483647 ? raw - 4294967296 : raw;
        if (spacing >= -670925 && spacing <= 6488064) grid.charSpace = spacing;
        else {
          invalid.push(spacing);
          delete grid.charSpace;
        }
      }
    }
    requireDoc(!invalid.length || context.report.lossPolicy === "best-effort" && grid.type === "default", "invalid-formatting-data", "Invalid grid character spacing");
    for (const spacing of invalid) context.diagnose({
      code: "inactive-grid-character-spacing-omitted",
      kind: "loss",
      source,
      message: `Out-of-range source character spacing ${spacing} is omitted from the disabled document grid.`
    });
    requireDoc(grid.type === "default" || grid.linePitch !== void 0, "invalid-formatting-data", "Enabled document grid requires line pitch");
    return grid;
  }
  function sectionProperties(operations, context, source, notes) {
    const e = context.element;
    const page = {
      w: 12240,
      h: 15840,
      orient: "portrait"
    };
    const margins = { gutter: 0 };
    const columns = {
      num: 1,
      equalWidth: "1",
      sep: "0"
    };
    const grid = projectSectionGrid(operations, context, source);
    const booleans2 = /* @__PURE__ */ new Map();
    let breakType = "nextPage";
    let vertical2 = "top";
    const unsupported = [];
    const borders = projectSectionPageBorders(operations, context, source);
    for (const { opcode, operand } of operations) {
      requireDoc((opcode >>> 10 & 7) === 4, "invalid-formatting-data", "Non-section operation in SEPX");
      if (isSectionPageBorderOperation(opcode) || isSectionGridOperation(opcode) || recognizeLegacySectionOutline({
        opcode,
        operand
      }, context, source)) continue;
      const value = new ByteView(operand, "invalid-formatting-data");
      const unsigned = () => value.u16(0);
      if (opcode === 45087 || opcode === 45088) {
        const size = unsigned();
        requireDoc(size >= 144 && size <= 31680, "invalid-formatting-data", "Invalid section page size");
        page[opcode === 45087 ? "w" : "h"] = size;
      } else if (opcode === 12317) {
        requireDoc(value.u8(0) === 1 || value.u8(0) === 2, "invalid-formatting-data", "Invalid section orientation");
        page.orient = value.u8(0) === 1 ? "portrait" : "landscape";
      } else if ([
        45089,
        45090,
        36899,
        36900,
        45079,
        45080,
        45093
      ].includes(opcode)) {
        const names = /* @__PURE__ */ new Map([
          [45089, "left"],
          [45090, "right"],
          [36899, "top"],
          [36900, "bottom"],
          [45079, "header"],
          [45080, "footer"],
          [45093, "gutter"]
        ]);
        const raw = unsigned();
        const distance = opcode === 36899 || opcode === 36900 ? signed16(raw) : raw;
        requireDoc(Math.abs(distance) <= (opcode === 36899 || opcode === 36900 ? 31665 : 31680), "invalid-formatting-data", "Invalid section margin");
        margins[names.get(opcode)] = distance;
      } else if (opcode === 12297) {
        requireDoc(value.u8(0) <= 4, "invalid-formatting-data", "Invalid section break kind");
        breakType = [
          "continuous",
          "nextColumn",
          "nextPage",
          "evenPage",
          "oddPage"
        ][value.u8(0)];
      } else if (opcode === 20491) {
        requireDoc(unsigned() <= 43, "invalid-formatting-data", "Invalid section column count");
        columns.num = unsigned() + 1;
      } else if (opcode === 36876) {
        requireDoc(unsigned() <= 31680, "invalid-formatting-data", "Invalid section column spacing");
        columns.space = unsigned();
      } else if ([
        12293,
        12313,
        12298,
        12840,
        12842
      ].includes(opcode)) {
        requireDoc(value.u8(0) <= 1, "invalid-formatting-data", "Invalid section Boolean");
        if (opcode === 12293 || opcode === 12313) columns[opcode === 12293 ? "equalWidth" : "sep"] = String(value.u8(0));
        else booleans2.set(opcode === 12298 ? "titlePg" : opcode === 12840 ? "bidi" : "rtlGutter", value.u8(0) === 1);
      } else if (opcode === 12314) {
        requireDoc(value.u8(0) <= 3, "invalid-formatting-data", "Invalid section vertical alignment");
        vertical2 = [
          "top",
          "center",
          "both",
          "bottom"
        ][value.u8(0)];
      } else {
        requireDoc(opcode >>> 13 !== 6 || context.report.lossPolicy === "best-effort" && outsideWordPropertyRange(opcode, 4), "unsupported-formatting", "Compound section properties require a dedicated projection");
        unsupported.push(opcode);
      }
    }
    for (const name of [
      "left",
      "right",
      "top",
      "bottom"
    ]) requireDoc(margins[name] !== void 0, "invalid-formatting-data", "Required section margin is absent");
    for (const name of ["header", "footer"]) if (margins[name] === void 0) {
      context.diagnose({
        code: "section-default-approximated",
        kind: "approximation",
        source,
        message: `Source ${name} distance depends on application installation language; best-effort uses the OOXML 720-twip default.`
      });
      margins[name] = 720;
    }
    if (columns.space === void 0) {
      context.diagnose({
        code: "column-spacing-default-approximated",
        kind: "approximation",
        source,
        message: "Source column spacing depends on installation language; best-effort uses 720 twips."
      });
      columns.space = 720;
    }
    if (columns.equalWidth === "0") context.diagnose({
      code: "unequal-columns-unprojected",
      kind: "loss",
      source,
      message: "Unequal column geometry is not projected; best-effort emits equal-width columns with the source count."
    });
    if (unsupported.length) context.diagnose({
      code: "section-properties-unprojected",
      kind: "loss",
      source,
      message: `Section operations ${unsupported.map((code) => `0x${code.toString(16)}`).join(", ")} are omitted.`
    });
    return e("sectPr", {}, [
      ...notes?.elements ?? [],
      e("type", { val: breakType }),
      e("pgSz", page),
      e("pgMar", margins),
      ...borders === void 0 ? [] : [borders],
      e("cols", {
        ...columns,
        ...columns.equalWidth === "0" ? { equalWidth: "1" } : {}
      }),
      e("vAlign", { val: vertical2 }),
      ...notes?.suppressEndnotes === void 0 ? [] : [e("noEndnote", { val: notes.suppressEndnotes ? "1" : "0" })],
      ...[...booleans2].map(([name, active]) => e(name, { val: active ? "1" : "0" })),
      e("docGrid", grid)
    ]);
  }
  function signed16(value) {
    return value > 32767 ? value - 65536 : value;
  }
  function projectSections(sections, context, notes) {
    context.report.source.sections = sections.length;
    return sections.map((section, index) => {
      const noteProperties = notes.sections.get(index);
      const operations = section.operations.filter((operation) => !noteProperties?.handled.has(operation.opcode));
      return {
        start: section.start,
        end: section.end,
        properties: sectionProperties(operations, context, `section:${index}`, noteProperties)
      };
    });
  }
  function projectFontTable(fonts2, context) {
    const e = context.element;
    return e("fonts", {}, fonts2.map((font, index) => {
      if (font.namePadding) context.diagnose({
        code: "font-name-zero-padding",
        kind: "compatibility",
        source: `font:${index}`,
        message: `The source font record retains ${font.namePadding} zero code units after its complete names; output preserves the named font and descriptors.`
      });
      const children = [
        ...font.alternateName === void 0 ? [] : [e("altName", { val: font.alternateName })],
        e("panose1", { val: font.panose.map((byte) => byte.toString(16).padStart(2, "0")).join("").toUpperCase() }),
        e("charset", { val: font.charset.toString(16).padStart(2, "0").toUpperCase() }),
        e("family", { val: [
          "auto",
          "roman",
          "swiss",
          "modern",
          "script",
          "decorative"
        ][font.family] }),
        e("notTrueType", { val: font.trueType ? "0" : "1" }),
        e("pitch", { val: [
          "default",
          "fixed",
          "variable"
        ][font.pitch] }),
        e("sig", Object.fromEntries([
          "usb0",
          "usb1",
          "usb2",
          "usb3",
          "csb0",
          "csb1"
        ].map((name, i2) => [name, font.signature[i2].toString(16).padStart(8, "0").toUpperCase()])))
      ];
      if (font.weight !== 400) context.diagnose({
        code: "font-weight-descriptor-unprojected",
        kind: "loss",
        source: `font:${index}`,
        message: `Font substitution weight ${font.weight} has no fontTable descriptor counterpart; run bold remains separately projected.`
      });
      return e("font", { name: font.name }, children);
    }));
  }
  function readTextboxInput(source, context) {
    const parts = /* @__PURE__ */ new Map();
    if (!source.header.stories.slice(5).some((story) => story.end > story.start) && ![
      56,
      58,
      75,
      76
    ].some((slot) => source.header.records[slot]?.length)) return { parts };
    try {
      const directory = readTextboxRecords(source, source.context.reader);
      for (const part of directory.parts) {
        const story = source.header.stories[part.kind === "textbox" ? 5 : 6];
        const owners = /* @__PURE__ */ new Map();
        source.context.reader.consume(part.entries.length);
        for (const record of part.entries) if (!record.reusable) owners.set(record.shapeId, owners.has(record.shapeId) ? null : record.index);
        const entry = {
          directory: part,
          owners,
          content: null
        };
        parts.set(part.kind, entry);
        if (!part.entries.some((value) => !value.reusable)) continue;
        try {
          entry.content = readStorySource(source, story);
        } catch (error) {
          if (!recoverStorySource(error, context)) throw error;
          context.diagnose({
            code: "textbox-source-unprojected",
            kind: "loss",
            source: `story:${part.kind}`,
            start: story.start,
            end: story.end,
            message: `Textbox formatting is unavailable (${error.code}: ${error.message}).`
          });
        }
      }
    } catch (error) {
      if (!recoverStorySource(error, context)) throw error;
      context.diagnose({
        code: "textbox-directory-unprojected",
        kind: "loss",
        source: "textbox",
        message: `Textbox source directory is unavailable (${error.code}: ${error.message}).`
      });
    }
    return { parts };
  }
  function createTextboxProjection(input, styles, numbering, context) {
    const claimed = /* @__PURE__ */ new Set();
    const prepare = (box, pictures, chain) => {
      const part = input.parts.get(box.kind), entry = part?.directory.entries[(box.textId >>> 16) - 1], content = part?.content;
      requireDoc(entry && !entry.reusable && entry.shapeId === box.shapeId && content && (box.textId & 65535) === 0 && (chain || entry.data[0] === 1), "unsupported-picture", chain ? "Textbox chain has no exact first-frame source text owner or usable formatting" : "Textbox has no exact single-frame source text owner or usable formatting");
      const selfLinked = box.nextShapeId !== 0 && box.nextShapeId === box.shapeId;
      if (chain) requireDoc(chain.frames.length >= 2 && chain.frames[0] === box && part?.owners.get(box.shapeId) === entry.index && (entry.data[0] === chain.frames.length || entry.data[0] === 1), "unsupported-picture", "Textbox chain count or original first-frame author owner is inconsistent");
      else requireDoc(box.nextShapeId === 0 || selfLinked && part?.owners.get(box.shapeId) === entry.index, "unsupported-picture", "Textbox next-shape operand has no unique single-frame text-chain authority");
      const key = `${box.kind}:${entry.index}`;
      requireDoc(!claimed.has(key), "unsupported-picture", "Textbox source chain was already claimed by another drawing");
      const story = content.header.stories[box.kind === "textbox" ? 5 : 6];
      const start = story.start + entry.start, end = story.start + entry.end - 1;
      requireDoc(end > start && content.storage.text.charCodeAt(end) === 13, "invalid-story-data", "Textbox author content has no independent trailing guard");
      requireDoc(!content.storage.text.slice(start, end).includes("\b"), "unsupported-picture", "Nested floating drawings require their own textbox resource lifecycle");
      const media = pictures(content), located = withSourceRange(context, box.position, box.position + 1);
      return {
        key,
        blocks: projectStoryBlocks(content, styles, context, {
          start,
          end
        }, numbering, media),
        resources: media.resources,
        relationships: media.relationships,
        /** Commits only after the caller has built every containing drawing branch. */
        commit() {
          requireDoc(!claimed.has(key), "unsupported-picture", "Textbox source chain was already claimed by another drawing");
          if (chain && entry.data[0] === 1) located.diagnose({
            code: "textbox-chain-count-variant",
            kind: "compatibility",
            source: "textbox",
            message: "The original textbox descriptor stores count one; a complete unique shape/FSPA graph, consecutive original text sequences and exact next-shape edges establish the actual multi-frame chain."
          });
          if (selfLinked && !chain) located.diagnose({
            code: "textbox-self-link-variant",
            kind: "compatibility",
            source: "textbox",
            message: "A self next-shape operand is terminal because the unique original text descriptor and FSPA establish one frame with sequence zero."
          });
          for (const frame of chain?.frames ?? [box]) {
            const frameContext = frame === box ? located : withSourceRange(context, frame.position, frame.position + 1);
            if (frame.placement.wrap === "tight" || frame.placement.wrap === "through") frameContext.diagnose({
              code: "floating-textbox-wrap-approximated",
              kind: "approximation",
              source: "textbox",
              message: "Textbox contour wrapping is explicitly approximated as square until its original contour has a native projection."
            });
            if (frame.unprojected.length || frame.unprojectedRecords.length) frameContext.diagnose({
              code: "textbox-properties-unprojected",
              kind: "loss",
              source: "textbox",
              message: `Textbox properties ${frame.unprojected.join(", ")} and records ${frame.unprojectedRecords.map((value) => `0x${value.toString(16)}`).join(", ")} require further interpretation.`
            });
          }
          claimed.add(key);
        }
      };
    };
    return {
      prepare,
      prepareChain(chain, pictures) {
        return prepare(chain.frames[0], pictures, chain);
      },
      project(box, id, pictures) {
        const content = prepare(box, pictures), located = withSourceRange(context, box.position, box.position + 1);
        const drawing = textboxDrawing(box, id, content.blocks, located);
        content.commit();
        return {
          drawing,
          resources: content.resources,
          relationships: content.relationships
        };
      },
      finish() {
        for (const [kind, part] of input.parts) for (const entry of part.directory.entries) {
          if (entry.reusable || claimed.has(`${kind}:${entry.index}`)) continue;
          context.diagnose({
            code: "textbox-content-unreferenced",
            kind: "loss",
            source: `story:${kind}`,
            message: "Original textbox author content has no admitted reachable single-frame drawing owner."
          });
        }
      }
    };
  }
  function readDefaultTabInterval(table, header) {
    const range = header.records[31];
    if (!range.length) return null;
    return new ByteView(new ByteView(table, "invalid-formatting-data").slice(range.offset, range.length), "invalid-formatting-data").u16(10) << 16 >> 16;
  }
  function projectDefaultTabInterval(source, context) {
    try {
      const interval = readDefaultTabInterval(source.table, source.header);
      if (interval === null) return void 0;
      requireDoc(interval > 0, "invalid-formatting-data", `Invalid default tab interval ${interval}; a positive twip distance is required`);
      return context.element("defaultTabStop", { val: interval });
    } catch (error) {
      if (!recoverStorySource(error, context)) throw error;
      context.diagnose({
        code: "default-tab-interval-unprojected",
        kind: "loss",
        source: "document:defaultTabStop",
        message: `Document default tab interval is omitted (${error.code}: ${error.message}); source paragraph stops remain independent.`
      });
      return;
    }
  }
  function projectRichDocxSource(source, context) {
    projectSourceDiagnostics([...source.container.diagnostics, ...source.header.diagnostics], context);
    for (const story of source.header.stories.slice(1)) if (![
      "header",
      "footnote",
      "endnote",
      "comment",
      "textbox",
      "headerTextbox"
    ].includes(story.kind) && story.end > story.start) context.diagnose({
      code: "story-unprojected",
      kind: "loss",
      source: `story:${story.kind}`,
      start: story.start,
      end: story.end,
      message: "This non-main story and its document references are not yet projected."
    });
    if (source.header.records[31]?.length) context.diagnose({
      code: "document-settings-unprojected",
      kind: "loss",
      source: "document",
      message: "DOP compatibility, editing and layout settings beyond implemented header, note and default-tab settings require further projection; source paragraph and section values remain independent."
    });
    if (source.header.records[50]?.length) context.diagnose({
      code: "drawing-globals-unprojected",
      kind: "loss",
      source: "document",
      message: "Global drawing records beyond admitted picture resources/defaults and ordinary placement require additional projection; inline pictures retain their local source properties."
    });
    for (const [field, name] of [[24, "command strings"]]) if (source.header.records[field]?.length) context.diagnose({
      code: "document-index-unprojected",
      kind: "loss",
      source: `fib:${field}`,
      message: `Source ${name} metadata is not yet projected.`
    });
    const headerInput = readHeaderFooterInput(source, context);
    const noteInput = readNoteInput(source, context);
    const commentInput = readCommentInput(source, context);
    const textboxInput = readTextboxInput(source, context);
    const fonts2 = projectFontTable(source.fonts, context);
    const numbering = projectNumbering(source, context, [
      ...headerInput.content ? [headerInput.content] : [],
      ...noteInput.contents.values(),
      ...commentInput.content ? [commentInput.content] : [],
      ...[...textboxInput.parts.values()].flatMap((part) => part.content ? [part.content] : [])
    ]);
    const styles = projectStyles(source, context, numbering);
    const textboxes = createTextboxProjection(textboxInput, styles, numbering, context);
    const pictures = createPictureProjection(source, context, textboxes);
    const headers = projectHeaderFooters(headerInput, styles, numbering, pictures, context);
    const notes = projectNotes(source, noteInput, styles, numbering, pictures, context);
    const comments = projectComments(source, commentInput, styles, numbering, pictures, context);
    const sectionRecords = readSectionRecords(source, source.context.reader);
    const noteSettings = projectNoteSettings(source, sectionRecords, noteInput.entries, context);
    const sections = projectSections(sectionRecords, context, noteSettings).map((section, index) => ({
      ...section,
      properties: {
        ...section.properties,
        children: [...headers.references.get(index) ?? [], ...section.properties.children]
      }
    }));
    const document = comments.finish(projectDocument(source, styles, sections, context, numbering, pictures, notes, comments));
    notes.finish();
    textboxes.finish();
    finishDocumentBookmarks(source, context);
    const parts = [
      wordPart("/word/document.xml", "document.main", document),
      wordPart("/word/styles.xml", "styles", styles.root),
      wordPart("/word/fontTable.xml", "fontTable", fonts2),
      ...headers.parts,
      ...notes.parts,
      ...comments.parts
    ];
    const plan = {
      resources: [...new Map([
        ...pictures.resources,
        ...headers.resources,
        ...notes.resources,
        ...comments.resources
      ].map((resource) => [resource.key, resource])).values()],
      parts,
      relationships: [
        {
          key: "document",
          sourcePart: "/",
          relationshipType: `${officeRelationships}officeDocument`,
          target: "/word/document.xml",
          targetMode: "internal"
        },
        ...["styles", "fontTable"].map((name) => ({
          key: name,
          sourcePart: "/word/document.xml",
          relationshipType: `${officeRelationships}${name}`,
          target: `/word/${name}.xml`,
          targetMode: "internal"
        })),
        ...pictures.relationships,
        ...headers.relationships,
        ...notes.relationships,
        ...comments.relationships
      ]
    };
    const parity = headerInput.directory?.evenAndOddHeaders;
    const activeNoteSettings = noteSettings.documentProperties.filter((properties2) => {
      const path = properties2.localName === "footnotePr" ? "/word/footnotes.xml" : "/word/endnotes.xml";
      return notes.parts.some((part) => part.name === path);
    });
    const settings = [
      ...parity === void 0 || parity === null ? [] : [context.element("evenAndOddHeaders", { val: parity ? "1" : "0" })],
      ...[projectDefaultTabInterval(source, context)].filter((value) => value !== void 0),
      ...activeNoteSettings
    ];
    if (settings.length) {
      parts.push(wordPart("/word/settings.xml", "settings", context.element("settings", {}, settings)));
      plan.relationships.push({
        key: "settings",
        sourcePart: "/word/document.xml",
        relationshipType: `${officeRelationships}settings`,
        target: "/word/settings.xml",
        targetMode: "internal"
      });
    }
    if (numbering.root) {
      parts.push(wordPart("/word/numbering.xml", "numbering", numbering.root));
      plan.relationships.push({
        key: "numbering",
        sourcePart: "/word/document.xml",
        relationshipType: `${officeRelationships}numbering`,
        target: "/word/numbering.xml",
        targetMode: "internal"
      });
    }
    for (const diagnostic of source.context.diagnostics) context.diagnose({
      ...diagnostic,
      kind: [
        "property-tail-omitted",
        "indirect-property-omitted",
        "paragraph-properties-defaulted",
        "table-extension-omitted"
      ].includes(diagnostic.code) ? "loss" : "compatibility",
      source: diagnostic.code.startsWith("cfb-") ? "container" : [
        "property-tail-omitted",
        "indirect-property-omitted",
        "indirect-property-compatibility",
        "paragraph-properties-defaulted",
        "table-definition-length-compatibility"
      ].includes(diagnostic.code) ? "properties" : diagnostic.code === "bookmark-equivalent-end-index" ? "bookmarks" : [
        "implicit-table-depth",
        "redundant-nested-table-frame",
        "table-extension-omitted"
      ].includes(diagnostic.code) ? "tables" : [
        "terminal-character-format-absent",
        "implicit-rtl-style-inversion",
        "legacy-zero-font-size"
      ].includes(diagnostic.code) ? "characters" : "styles"
    });
    if (context.report.lossPolicy === "strict" && context.report.lossy) throw new DocConversionError(context.report);
    return {
      plan,
      report: context.report
    };
  }
  function readRecoveryFieldIndex(source) {
    const story = source.storage.recoveredRange ?? source.header.stories[0];
    const index = readFieldIndex(source.table, source.header, source.storage, story, source.limits, { remaining: source.limits.maxFields });
    const entries = new Map(index.entries.map((entry) => [entry.start, entry]));
    const separators = new Map(index.entries.flatMap((entry) => entry.separator === null ? [] : [[entry.separator, entry]]));
    const ends = new Map(index.entries.map((entry) => [entry.end - 1, entry]));
    const frames = [];
    let count = 0;
    for (let position2 = story.start; position2 < story.end; position2++) {
      const code = source.storage.text.charCodeAt(position2 - (source.storage.recoveredRange?.start ?? 0));
      if (code === 19) {
        requireDoc(++count <= source.limits.maxFields && frames.length < source.limits.maxFieldDepth, "limit-exceeded", "Text recovery field count or nesting limit exceeded");
        frames.push({
          start: position2,
          separator: null
        });
      } else if (code === 20 || code === 21) {
        const frame = frames[frames.length - 1];
        requireDoc(frame, "invalid-field-data", "Recovered field control has no actual begin");
        const entry = entries.get(frame.start);
        if (code === 20) {
          requireDoc(frame.separator === null && (!entry || entry.separator === position2) && (!separators.has(position2) || separators.get(position2) === entry), "invalid-field-data", "Recovered field separator disagrees with actual indexed ownership");
          frame.separator = position2;
        } else {
          requireDoc((!entry || entry.end === position2 + 1) && (!ends.has(position2) || ends.get(position2) === entry), "invalid-field-data", "Recovered field end disagrees with actual indexed ownership");
          frames.pop();
        }
      }
    }
    requireDoc(frames.length === 0, "invalid-field-data", "Recovered source field remains unclosed");
    return entries;
  }
  function createTextRecoveryFields(source, context) {
    const story = source.storage.recoveredRange ?? source.header.stories[0];
    let indexed = /* @__PURE__ */ new Map();
    let trusted = true;
    try {
      indexed = readRecoveryFieldIndex(source);
    } catch (error) {
      if (!(error instanceof DocReadError) || error.code !== "invalid-field-data") throw error;
      trusted = false;
      context.diagnose({
        code: "text-recovery-field-state-unreadable",
        kind: "loss",
        source: "field",
        message: "Source field metadata could not be decoded. Field instructions and cached results are omitted during text recovery."
      });
    }
    const frames = [];
    let hidden = 0, count = 0, broken = false;
    function omitTail(position2) {
      broken = true;
      context.diagnose({
        code: "text-recovery-field-tail-omitted",
        kind: "loss",
        source: "field",
        start: position2,
        end: story.end,
        message: "Ambiguous field controls prevent identifying visible trailing content. The remaining main-story tail is omitted."
      });
    }
    return {
      /** @returns Whether every active field ancestor admits ordinary cached text. */
      get visible() {
        return !broken && hidden === 0;
      },
      /** @param position - Absolute source CP. @param code - Actual field control. */
      control(position2, code) {
        if (broken) return;
        if (code === 19) {
          requireDoc(++count <= source.limits.maxFields && frames.length < source.limits.maxFieldDepth, "limit-exceeded", "Text recovery field count or nesting limit exceeded");
          const entry = indexed.get(position2);
          frames.push({
            start: position2,
            instruction: true,
            suppressResult: !trusted || entry?.flags.privateResult === true
          });
          hidden++;
          if (entry?.flags.privateResult) context.diagnose({
            code: "text-recovery-private-result-omitted",
            kind: "loss",
            source: "field",
            start: position2,
            end: entry.end,
            message: "Private field instructions and cached results are omitted from the recovered visible body."
          });
          return;
        }
        const frame = frames[frames.length - 1];
        if (!frame || code === 20 && !frame.instruction) {
          omitTail(position2);
          return;
        }
        if (code === 20) {
          frame.instruction = false;
          if (!frame.suppressResult) hidden--;
        } else {
          if (frame.instruction || frame.suppressResult) hidden--;
          frames.pop();
        }
      },
      /** Records an incomplete field using the original main-story boundary. */
      finish() {
        if (frames.length && !broken) context.diagnose({
          code: "text-recovery-field-unclosed",
          kind: "loss",
          source: "field",
          start: frames[0].start,
          end: story.end,
          message: "A source field remains unclosed at the main-story boundary. Only already identified visible text is retained."
        });
      }
    };
  }
  function projectRecoveredText(source, context, error, rich) {
    const original = source.header.stories[0], story = source.storage.recoveredRange ?? original, raw = source.storage.text;
    const offset = source.storage.recoveredRange?.start ?? 0;
    context.report.source.sections = 0;
    context.report.recovery = {
      level: "text",
      cause: error.code,
      ...source.storage.recoveredRange ? { mainStoryRange: source.storage.recoveredRange } : {},
      unresolvedTextSemantics: rich ? [] : ["hidden-formatting", "tracked-changes"],
      unmeasuredSourceCounts: rich ? ["sections"] : [
        "paragraphs",
        "characterRuns",
        "tables",
        "styles",
        "fonts",
        "sections"
      ]
    };
    context.diagnose({
      code: "document-text-recovered",
      kind: "loss",
      source: "document",
      start: story.start,
      end: story.end,
      message: `Rich source interpretation failed with ${error.code}. ${error.message}. Validated main-story text is recovered as ordinary paragraphs with formatting, structure and objects omitted.`
    });
    if (story.start > original.start || story.end < original.end) context.diagnose({
      code: "text-recovery-main-story-incomplete",
      kind: "loss",
      source: "main",
      start: story.start,
      end: story.end,
      message: `The retained main-story range is [${story.start}, ${story.end}); the declared complete range is [${original.start}, ${original.end}). Missing source characters are omitted.`
    });
    for (const other of source.header.stories.slice(1)) if (other.end > other.start) context.diagnose({
      code: "story-unprojected",
      kind: "loss",
      source: `story:${other.kind}`,
      start: other.start,
      end: other.end,
      message: "This auxiliary Story is omitted during main-story text recovery."
    });
    if (!rich) context.diagnose({
      code: "text-recovery-visibility-unresolved",
      kind: "loss",
      source: "characters",
      message: "Recovered stored text has unresolved hidden formatting and tracked-change state because complete character runs could not be acquired."
    });
    else if (rich.runs.some((run) => run.baseFormat.inserted || run.baseFormat.deleted)) context.diagnose({
      code: "text-recovery-revisions-flattened",
      kind: "loss",
      source: "revision",
      message: "Text recovery retains insertion text and omits deleted text using resolved source runs. Revision objects and metadata are omitted."
    });
    const omitted = rich?.runs.filter((run) => run.baseFormat.hidden || run.baseFormat.deleted) ?? [];
    let omittedIndex = 0;
    const fields2 = createTextRecoveryFields(source, context);
    const paragraphs = [];
    let runs = [], start = story.start;
    function append(child) {
      runs.push(context.element("r", {}, [child]));
    }
    function flushText(end) {
      if (!fields2.visible || end <= start) return;
      let position2 = start;
      while (omittedIndex < omitted.length && omitted[omittedIndex].end <= position2) omittedIndex++;
      while (omittedIndex < omitted.length && omitted[omittedIndex].start < end) {
        const run = omitted[omittedIndex];
        if (position2 < run.start) append(context.element("t", {}, [raw.slice(position2 - offset, Math.min(run.start, end) - offset)]));
        context.diagnose({
          code: run.baseFormat.hidden ? "text-recovery-hidden-content-omitted" : "text-recovery-deleted-content-omitted",
          kind: "loss",
          source: "characters",
          start: Math.max(position2, run.start),
          end: Math.min(end, run.end),
          message: "Resolved hidden or deleted source characters are omitted from the recovered ordinary body."
        });
        position2 = Math.max(position2, run.end);
        if (run.end > end) break;
        omittedIndex++;
      }
      if (position2 < end) append(context.element("t", {}, [raw.slice(position2 - offset, end - offset)]));
    }
    function flushParagraph() {
      requireDoc(paragraphs.length < source.limits.maxParagraphs, "limit-exceeded", "Text recovery paragraph limit exceeded");
      paragraphs.push(context.element("p", {}, runs));
      runs = [];
    }
    for (let position2 = story.start; position2 < story.end; position2++) {
      const code = raw.charCodeAt(position2 - offset);
      if (code >= 32) continue;
      flushText(position2);
      start = position2 + 1;
      if (code === 19 || code === 20 || code === 21) {
        fields2.control(position2, code);
        continue;
      }
      if (!fields2.visible) continue;
      if (code === 13 || code === 7 || code === 12) flushParagraph();
      else if (code === 9 || code === 11) append(context.element(code === 9 ? "tab" : "br"));
      else if (code === 30 || code === 31) append(context.element("t", {}, [code === 30 ? "\u2011" : "\xAD"]));
      else if ([
        1,
        2,
        5,
        8
      ].includes(code)) context.diagnose({
        code: "text-recovery-object-omitted",
        kind: "loss",
        source: "main",
        start: position2,
        end: position2 + 1,
        message: "A source object or auxiliary reference is omitted during ordinary-text recovery."
      });
      else append(context.element("t", {}, [raw[position2 - offset]]));
    }
    flushText(story.end);
    fields2.finish();
    if (runs.length || !paragraphs.length) flushParagraph();
    return {
      plan: {
        resources: [],
        parts: [wordPart("/word/document.xml", "document.main", context.element("document", {}, [context.element("body", {}, paragraphs)]))],
        relationships: [{
          key: "document",
          sourcePart: "/",
          relationshipType: `${officeRelationships}officeDocument`,
          target: "/word/document.xml",
          targetMode: "internal"
        }]
      },
      report: context.report
    };
  }
  var recoverableSourceErrors = /* @__PURE__ */ new Set([
    "invalid-cfb",
    "invalid-paragraph-data",
    "invalid-formatting-data",
    "unsupported-formatting",
    "invalid-table-data",
    "unsupported-table",
    "invalid-numbering-data",
    "unsupported-numbering",
    "invalid-field-data",
    "unsupported-field",
    "invalid-bookmark-data",
    "invalid-comment-data",
    "invalid-revision-data",
    "invalid-drawing-data",
    "invalid-picture-data",
    "unsupported-picture"
  ]);
  function createDocxSourcePlan(input, options = {}) {
    requireDoc(options && typeof options === "object", "invalid-input", "Expected DOC conversion options");
    const context = createProjectionContext(options, {
      codeUnits: 0,
      paragraphs: 0,
      characterRuns: 0,
      tables: 0,
      styles: 0,
      fonts: 0,
      sections: 0
    });
    const document = readDocumentSource(input, options, context.report.lossPolicy === "strict" ? "all" : "requested");
    context.report.source.codeUnits = document.storage.text.length;
    let source;
    let result;
    try {
      requireDoc(!document.storage.recoveredRange, "invalid-text-map", "Core text mapping retained only an independently readable main-story interval");
      requireDoc(!document.header.diagnostics.some((item) => item.code === "fib-locator-prefix-recovered"), "invalid-fib", "The FIB exposes only an actual known locator prefix");
      source = createConversionSource(document, context.report.lossPolicy === "best-effort");
      context.report.source = {
        codeUnits: source.storage.text.length,
        paragraphs: source.paragraphs.length,
        characterRuns: source.runs.length,
        tables: source.tables.length,
        styles: source.context.styles.filter(Boolean).length,
        fonts: source.fonts.length,
        sections: 0
      };
      result = projectRichDocxSource(source, context);
    } catch (error) {
      if (context.report.lossPolicy === "strict" || !(error instanceof DocReadError) || !recoverableSourceErrors.has(error.code) && error.code !== "invalid-fib" && error.code !== "invalid-text-map") throw error;
      if (!source) projectSourceDiagnostics([...document.container.diagnostics, ...document.header.diagnostics], context);
      result = projectRecoveredText(document, context, error, source);
    }
    const acquiredDiagnostics = document.container.diagnostics.length;
    for (const diagnostic of document.container.auditUnrequestedStreams()) context.diagnose({
      ...diagnostic,
      kind: "loss",
      source: "container"
    });
    projectSourceDiagnostics(document.container.diagnostics.slice(acquiredDiagnostics), context);
    return result;
  }
  var mediaExtensions = {
    "image/png": "png",
    "image/jpeg": "jpeg",
    "image/jpg": "jpg",
    "image/gif": "gif",
    "image/bmp": "bmp",
    "image/webp": "webp",
    "image/svg+xml": "svg",
    "image/x-emf": "emf",
    "image/x-wmf": "wmf",
    "image/x-pict": "pict",
    "image/tiff": "tiff"
  };
  function imageExtension(mediaType) {
    return mediaExtensions[mediaType?.toLowerCase() ?? ""] ?? "bin";
  }
  function resolveDocxPackageSourcePlan(source) {
    assertUniqueStrings(source.parts.map((part) => part.name), "DOCX package part");
    assertUniqueStrings(source.resources.map((plan) => plan.key), "DOCX resource key");
    assertUniqueStrings(source.relationships.map((plan) => plan.key), "DOCX relationship key");
    const usedPartNames = new Set(source.parts.map((part) => part.name));
    let nextResource = 1;
    const resources = source.resources.map((plan) => {
      let id = `resource${nextResource}`;
      let partName = resourcePartName(id, plan.kind, plan.mediaType);
      while (usedPartNames.has(partName)) {
        nextResource += 1;
        id = `resource${nextResource}`;
        partName = resourcePartName(id, plan.kind, plan.mediaType);
      }
      usedPartNames.add(partName);
      nextResource += 1;
      return Object.freeze({
        id,
        partName,
        plan
      });
    });
    const usedRelationshipIds = /* @__PURE__ */ new Map();
    for (const plan of source.relationships) {
      if (plan.fixedId === void 0) continue;
      const used = usedRelationshipIds.get(plan.sourcePart) ?? /* @__PURE__ */ new Set();
      if (used.has(plan.fixedId)) throw new TypeError(`DOCX relationship "${plan.fixedId}" is already owned by "${plan.sourcePart}".`);
      used.add(plan.fixedId);
      usedRelationshipIds.set(plan.sourcePart, used);
    }
    const nextRelationshipId = /* @__PURE__ */ new Map();
    const relationships = source.relationships.map((plan) => {
      if (plan.fixedId !== void 0) return Object.freeze({
        id: plan.fixedId,
        plan
      });
      const used = usedRelationshipIds.get(plan.sourcePart) ?? /* @__PURE__ */ new Set();
      let next = nextRelationshipId.get(plan.sourcePart) ?? 1;
      while (used.has(`rId${next}`)) next += 1;
      const id = `rId${next}`;
      used.add(id);
      usedRelationshipIds.set(plan.sourcePart, used);
      nextRelationshipId.set(plan.sourcePart, next + 1);
      return Object.freeze({
        id,
        plan
      });
    });
    return Object.freeze({
      resources: Object.freeze(resources),
      relationships: Object.freeze(relationships),
      parts: Object.freeze([...source.parts])
    });
  }
  function resourcePartName(id, kind, mediaType) {
    return `/word/${kind === "image" ? "media" : "embeddings"}/${id}.${imageExtension(mediaType)}`;
  }
  function assertUniqueStrings(values, label) {
    const seen = /* @__PURE__ */ new Set();
    for (const value of values) {
      if (seen.has(value)) throw new TypeError(`${label} "${value}" is already owned.`);
      seen.add(value);
    }
  }
  var standardUris = /* @__PURE__ */ new Map([
    ["w", "http://schemas.openxmlformats.org/wordprocessingml/2006/main"],
    ["v", "urn:schemas-microsoft-com:vml"],
    ["o", "urn:schemas-microsoft-com:office:office"],
    ["w10", "urn:schemas-microsoft-com:office:word"],
    ["r", "http://schemas.openxmlformats.org/officeDocument/2006/relationships"],
    ["wp", "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"],
    ["wne", "http://schemas.microsoft.com/office/word/2006/wordml"],
    ["m", "http://schemas.openxmlformats.org/officeDocument/2006/math"],
    ["mc", "http://schemas.openxmlformats.org/markup-compatibility/2006"],
    ["w14", "http://schemas.microsoft.com/office/word/2010/wordml"],
    ["wps", "http://schemas.microsoft.com/office/word/2010/wordprocessingShape"],
    ["wp14", "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing"],
    ["wpg", "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup"],
    ["wpi", "http://schemas.microsoft.com/office/word/2010/wordprocessingInk"],
    ["wpc", "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas"],
    ["w15", "http://schemas.microsoft.com/office/word/2012/wordml"],
    ["a", "http://schemas.openxmlformats.org/drawingml/2006/main"],
    ["a14", "http://schemas.microsoft.com/office/drawing/2010/main"],
    ["a15", "http://schemas.microsoft.com/office/drawing/2012/main"],
    ["a16", "http://schemas.microsoft.com/office/drawing/2014/main"],
    ["pic", "http://schemas.openxmlformats.org/drawingml/2006/picture"],
    ["pic14", "http://schemas.microsoft.com/office/drawing/2010/picture"],
    ["c", "http://schemas.openxmlformats.org/drawingml/2006/chart"],
    ["dgm", "http://schemas.openxmlformats.org/drawingml/2006/diagram"],
    ["lc", "http://schemas.openxmlformats.org/drawingml/2006/lockedCanvas"],
    ["sl", "http://schemas.openxmlformats.org/schemaLibrary/2006/main"],
    ["w16", "http://schemas.microsoft.com/office/word/2018/wordml"],
    ["w16se", "http://schemas.microsoft.com/office/word/2015/wordml/symex"],
    ["w16cid", "http://schemas.microsoft.com/office/word/2016/wordml/cid"],
    ["w16cex", "http://schemas.microsoft.com/office/word/2018/wordml/cex"],
    ["w16sdtdh", "http://schemas.microsoft.com/office/word/2020/wordml/sdtdatahash"],
    ["w16du", "http://schemas.microsoft.com/office/word/2023/wordml/word16du"],
    ["w16sdtfl", "http://schemas.microsoft.com/office/word/2024/wordml/sdtformatlock"],
    ["w16cei", "http://schemas.microsoft.com/office/word/2026/wordml/cei"],
    ["wp15", "http://schemas.microsoft.com/office/word/2012/wordprocessingDrawing"],
    ["aink", "http://schemas.microsoft.com/office/drawing/2016/ink"],
    ["am3d", "http://schemas.microsoft.com/office/drawing/2017/model3d"],
    ["asvg", "http://schemas.microsoft.com/office/drawing/2016/SVG/main"],
    ["cx", "http://schemas.microsoft.com/office/drawing/2014/chartex"],
    ["cx1", "http://schemas.microsoft.com/office/drawing/2015/9/8/chartex"],
    ["cx2", "http://schemas.microsoft.com/office/drawing/2015/10/21/chartex"],
    ["cx3", "http://schemas.microsoft.com/office/drawing/2016/5/9/chartex"],
    ["cx4", "http://schemas.microsoft.com/office/drawing/2016/5/10/chartex"],
    ["cx5", "http://schemas.microsoft.com/office/drawing/2016/5/11/chartex"],
    ["cx6", "http://schemas.microsoft.com/office/drawing/2016/5/12/chartex"],
    ["cx7", "http://schemas.microsoft.com/office/drawing/2016/5/13/chartex"],
    ["cx8", "http://schemas.microsoft.com/office/drawing/2016/5/14/chartex"],
    ["ve", "http://schemas.openxmlformats.org/markup-compatibility/2006"],
    ["oel", "http://schemas.microsoft.com/office/2019/extlst"],
    ["xsi", "http://www.w3.org/2001/XMLSchema-instance"]
  ]);
  var tagPattern = /<(\/?)([A-Za-z_][\w.:-]*)((?:[^>"']|"[^"]*"|'[^']*')*?)(\/?)>/gu;
  var attributePattern = /\s([A-Za-z_][\w.-]*):([\w.-]+)\s*=/gu;
  function declareUsedStandardNamespaces(entries) {
    for (const [name, content] of entries) {
      if (typeof content !== "string" || !/^word\/.*\.xml$/u.test(name)) continue;
      const declared = declareMissingPrefixes(content);
      if (declared !== content) entries.set(name, declared);
    }
  }
  function declareMissingPrefixes(xml) {
    const missing = findUndeclaredPrefixes(xml);
    if (missing.size === 0) return xml;
    const root = /<(?![?!])[A-Za-z_][^>]*>/u.exec(xml);
    if (root === null) return xml;
    const insertAt = root.index + root[0].length - (root[0].endsWith("/>") ? 2 : 1);
    const declarations = [...missing].sort().map((prefix) => ` xmlns:${prefix}="${standardUris.get(prefix)}"`).join("");
    return xml.slice(0, insertAt) + declarations + xml.slice(insertAt);
  }
  function findUndeclaredPrefixes(xml) {
    const scopes = [/* @__PURE__ */ new Set(["xml", "xmlns"])];
    const missing = /* @__PURE__ */ new Set();
    for (const match of xml.matchAll(tagPattern)) {
      const [, closing, name, attributes, selfClosing] = match;
      if (closing) {
        if (scopes.length > 1) scopes.pop();
        continue;
      }
      let scope = scopes.at(-1);
      const used = [];
      for (const attribute2 of attributes.matchAll(attributePattern)) {
        if (attribute2[1] !== "xmlns") {
          used.push(attribute2[1]);
          continue;
        }
        if (scope === scopes.at(-1)) scope = new Set(scope);
        scope.add(attribute2[2]);
      }
      const colon = name.indexOf(":");
      if (colon > 0) used.push(name.slice(0, colon));
      for (const prefix of used) if (!scope.has(prefix) && standardUris.has(prefix)) missing.add(prefix);
      if (!selfClosing) scopes.push(scope);
    }
    return missing;
  }
  function serializeDocxXmlPlan(root, resolveRelationship) {
    const namespaces2 = /* @__PURE__ */ new Map();
    collectNamespaces(root, namespaces2);
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>${serializeElement(root, [...namespaces2.entries()].map(([prefix, uri]) => ` xmlns${prefix.length === 0 ? "" : `:${prefix}`}="${escapeXml(uri)}"`).join(""), resolveRelationship)}`;
  }
  function escapeXml(value) {
    return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;");
  }
  function serializeElement(element, rootDeclarations = "", resolveRelationship) {
    const name = qualifiedName(element.prefix, element.localName);
    const attributes = element.attributes.map((attribute2) => serializeAttribute(attribute2, resolveRelationship)).join("");
    if (element.children.length === 0) return `<${name}${rootDeclarations}${attributes}/>`;
    return `<${name}${rootDeclarations}${attributes}>` + element.children.map((child) => serializeChild(child, resolveRelationship)).join("") + `</${name}>`;
  }
  function serializeChild(child, resolveRelationship) {
    return typeof child === "string" ? escapeXml(child) : serializeElement(child, "", resolveRelationship);
  }
  function serializeAttribute(attribute2, resolveRelationship) {
    return ` ${qualifiedName(attribute2.prefix, attribute2.localName)}="${escapeXml(typeof attribute2.value === "object" ? resolveRelationshipValue(attribute2.value, resolveRelationship) : String(attribute2.value))}"`;
  }
  function resolveRelationshipValue(reference, resolveRelationship) {
    if (resolveRelationship === void 0) throw new TypeError(`DOCX relationship reference "${reference.key}" was not resolved.`);
    return resolveRelationship(reference);
  }
  function collectNamespaces(element, namespaces2) {
    registerNamespace(element.prefix ?? "", element.namespaceUri, namespaces2);
    for (const attribute2 of element.attributes) {
      if (attribute2.namespaceUri.length === 0) continue;
      registerNamespace(attribute2.prefix ?? "", attribute2.namespaceUri, namespaces2);
    }
    for (const child of element.children) if (typeof child !== "string") collectNamespaces(child, namespaces2);
  }
  function registerNamespace(prefix, uri, namespaces2) {
    const existing = namespaces2.get(prefix);
    if (existing !== void 0 && existing !== uri) throw new TypeError(`DOCX XML prefix "${prefix}" maps to both "${existing}" and "${uri}".`);
    namespaces2.set(prefix, uri);
  }
  function qualifiedName(prefix, localName) {
    return prefix === void 0 || prefix.length === 0 ? localName : `${prefix}:${localName}`;
  }
  var relationshipsNamespace$1 = "http://schemas.openxmlformats.org/package/2006/relationships";
  var contentTypesNamespace = "http://schemas.openxmlformats.org/package/2006/content-types";
  var hyperlinkRelationshipTypes = /* @__PURE__ */ new Set(["http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", "http://purl.oclc.org/ooxml/officeDocument/relationships/hyperlink"]);
  function contentTypesDocument() {
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="${contentTypesNamespace}"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/></Types>`;
  }
  function relationshipPartPath(sourcePart) {
    const normalized = sourcePart.replace(/^\/+/u, "");
    const slash = normalized.lastIndexOf("/");
    return `${slash < 0 ? "" : normalized.slice(0, slash + 1)}_rels/${slash < 0 ? normalized : normalized.slice(slash + 1)}.rels`;
  }
  function relativeRelationshipTarget(sourcePart, targetPart) {
    const source = sourcePart.replace(/^\/+/u, "").split("/");
    source.pop();
    const target = targetPart.replace(/^\/+/u, "").split("/");
    while (source.length > 0 && target.length > 0 && source[0] === target[0]) {
      source.shift();
      target.shift();
    }
    return `${"../".repeat(source.length)}${target.join("/")}`;
  }
  function isBookmarkRelationshipTarget(type, target) {
    return hyperlinkRelationshipTypes.has(type) && bookmarkFragment(target) !== void 0;
  }
  function appendRelationship(xml, relationship) {
    const source = xml ?? relationshipDocument();
    if (hasRelationshipId(source, relationship.id)) throw new TypeError(`DOCX relationship id "${relationship.id}" is already present.`);
    const entry = `<Relationship Id="${escapeXml(relationship.id)}" Type="${escapeXml(relationship.type)}" Target="${escapeXml(relationship.target)}"` + (relationship.external ? ' TargetMode="External"' : "") + "/>";
    if (!source.includes("</Relationships>")) throw new TypeError("Invalid OPC relationships part.");
    return source.replace("</Relationships>", `${entry}</Relationships>`);
  }
  function ensureContentTypeOverride(xml, partName, contentType) {
    const existing = readContentTypeAttribute(xml, "Override", "PartName", partName, "ContentType");
    if (existing === contentType) return xml;
    if (existing !== void 0) throw new TypeError(`DOCX content type for "${partName}" is already "${existing}".`);
    return insertBeforeTypesEnd(xml, `<Override PartName="${escapeXml(partName)}" ContentType="${escapeXml(contentType)}"/>`);
  }
  function ensureContentTypeDefault(xml, extension, contentType) {
    const existing = readContentTypeAttribute(xml, "Default", "Extension", extension, "ContentType");
    if (existing === contentType) return xml;
    if (existing !== void 0) throw new TypeError(`DOCX default content type for ".${extension}" is already "${existing}".`);
    return insertBeforeTypesEnd(xml, `<Default Extension="${escapeXml(extension)}" ContentType="${escapeXml(contentType)}"/>`);
  }
  function bookmarkFragment(target) {
    if (!/^#[^#\u0000-\u0020\u007f]+$/u.test(target)) return void 0;
    let bookmark = target.slice(1);
    try {
      bookmark = decodeURIComponent(bookmark);
    } catch {
    }
    return /^[^#\s\u0000-\u0020\u007f-\u009f]+$/u.test(bookmark) ? bookmark : void 0;
  }
  function relationshipDocument() {
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="${relationshipsNamespace$1}"></Relationships>`;
  }
  function hasRelationshipId(xml, id) {
    return new RegExp(`\\bId=(['"])${escapeRegExp(id)}\\1`, "u").test(xml);
  }
  function readContentTypeAttribute(xml, element, matchAttribute, matchValue, readAttribute) {
    const entryPattern = new RegExp(`<${element}\\b[^>]*>`, "gu");
    for (const match of xml.matchAll(entryPattern)) {
      const entry = match[0] ?? "";
      if (readXmlAttribute(entry, matchAttribute) !== matchValue) continue;
      return readXmlAttribute(entry, readAttribute);
    }
  }
  function readXmlAttribute(xml, name) {
    return new RegExp(`\\b${escapeRegExp(name)}=(['"])(.*?)\\1`, "u").exec(xml)?.[2];
  }
  function insertBeforeTypesEnd(xml, entry) {
    if (!xml.includes("</Types>")) throw new TypeError("Invalid OPC content-types part.");
    return xml.replace("</Types>", `${entry}</Types>`);
  }
  function escapeRegExp(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&");
  }
  function normalizeZipPath(partName) {
    return partName.replace(/^\/+/u, "");
  }
  function assertEntryAvailable(entries, partName, label) {
    if (entries.has(normalizeZipPath(partName))) throw new TypeError(`DOCX ${label} "${partName}" is already present.`);
  }
  function assertPartEntryMaterializable(entries, part) {
    if (!entries.has(normalizeZipPath(part.name)) || part.mergePolicy === "replace-base-fallback") return;
    throw new TypeError(`DOCX part "${part.name}" is already present.`);
  }
  function assertMaterializablePartName(partName) {
    const path = normalizeZipPath(partName);
    if (path === "[Content_Types].xml" || path === "_rels/.rels" || /(?:^|\/)_rels\/[^/]+\.rels$/u.test(path)) throw new TypeError(`DOCX package infrastructure part "${partName}" is graph-owned.`);
  }
  function serializePart(part, plan) {
    const relationshipIds = relationshipIdsForPart(plan, part.name);
    if (part.root !== void 0) return serializeDocxXmlPlan(part.root, (reference) => {
      const id = relationshipIds.get(reference.key);
      if (id === void 0) throw new TypeError(`DOCX part "${part.name}" references missing relationship "${reference.key}".`);
      return id;
    });
    if (part.generatedXml !== void 0) {
      let xml = part.generatedXml.xml;
      const placeholders = /* @__PURE__ */ new Set();
      for (const reference of part.generatedXml.relationships) {
        if (placeholders.has(reference.placeholder)) throw new TypeError(`DOCX part "${part.name}" repeats relationship placeholder "${reference.placeholder}".`);
        placeholders.add(reference.placeholder);
        const id = relationshipIds.get(reference.relationshipKey);
        if (id === void 0) throw new TypeError(`DOCX part "${part.name}" references missing relationship "${reference.relationshipKey}".`);
        const token = `="${reference.placeholder}"`;
        if (!xml.includes(token)) throw new TypeError(`DOCX part "${part.name}" is missing relationship attribute placeholder "${reference.placeholder}".`);
        xml = xml.replaceAll(token, `="${escapeXml(id)}"`);
      }
      return xml;
    }
    if (part.unsafeXml !== void 0) return part.unsafeXml.xml;
    if (part.data !== void 0) return part.data;
    throw new TypeError(`DOCX package part "${part.name}" has no payload.`);
  }
  function extensionOf(partName) {
    const file = partName.split("/").at(-1) ?? "";
    const dot = file.lastIndexOf(".");
    if (dot <= 0 || dot === file.length - 1) throw new TypeError(`DOCX resource "${partName}" has no extension.`);
    return file.slice(dot + 1).toLowerCase();
  }
  function relationshipIdsForPart(plan, sourcePart) {
    return new Map(plan.relationships.filter((relationship) => relationship.plan.sourcePart === sourcePart).map((relationship) => [relationship.plan.key, relationship.id]));
  }
  var relationshipsNamespace = "http://schemas.openxmlformats.org/package/2006/relationships";
  function materializeEmptyRelationshipParts(entries, plan) {
    const ownersWithEdges = new Set(plan.relationships.map((relationship) => relationship.plan.sourcePart));
    for (const part of plan.parts) {
      if (part.emptyRelationshipsXml === void 0) continue;
      assertEmptyRelationshipsXml(part.emptyRelationshipsXml);
      if (ownersWithEdges.has(part.name)) throw new TypeError(`opc-empty-relationships-conflicting-owner: ${part.name}`);
      writePreservedRelationships(entries, part.name, part.emptyRelationshipsXml);
    }
  }
  function materializePreservedRelationshipPart(entries, sourcePart, id, xml) {
    const escapedId = id.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&");
    if (!new RegExp(`\\bId=(['"])${escapedId}\\1`, "u").test(xml)) throw new TypeError(`Preserved DOCX relationships for "${sourcePart}" do not contain "${id}".`);
    writePreservedRelationships(entries, sourcePart, xml);
  }
  function writePreservedRelationships(entries, sourcePart, xml) {
    const path = relationshipPartPath(sourcePart);
    const existing = entries.get(path);
    if (existing !== void 0 && existing !== xml) throw new TypeError(`DOCX relationship part for "${sourcePart}" has conflicting preserved sources.`);
    entries.set(path, xml);
  }
  function assertEmptyRelationshipsXml(xml) {
    if (typeof xml !== "string" || /<!DOCTYPE\b/iu.test(xml)) throw new TypeError("opc-empty-relationships-invalid-xml");
    const parser = new import_saxes.SaxesParser({ xmlns: true });
    let roots = 0;
    let invalidDocument = false;
    parser.on("error", () => {
      throw new TypeError("opc-empty-relationships-invalid-xml");
    });
    parser.on("opentag", (tag) => {
      roots += 1;
      if (roots > 1 || tag.local !== "Relationships" || tag.uri !== relationshipsNamespace) invalidDocument = true;
    });
    parser.on("text", (text) => {
      if (text.trim().length > 0) invalidDocument = true;
    });
    parser.write(xml).close();
    if (roots !== 1 || invalidDocument) throw new TypeError("opc-empty-relationships-invalid-document");
  }
  var deterministicZipDate = new Date(1980, 0, 1, 0, 0, 0);
  async function materializeNewDocxPackagePlan(plan) {
    const entries = /* @__PURE__ */ new Map();
    const resourceTargets = /* @__PURE__ */ new Map();
    let contentTypes = contentTypesDocument();
    for (const resource of plan.resources) {
      if (resource.plan.data === void 0) continue;
      const target = resource.partName;
      assertEntryAvailable(entries, target, "resource");
      entries.set(normalizeZipPath(target), resource.plan.data);
      resourceTargets.set(resource.plan.key, target);
      if (resource.plan.mediaType !== void 0) {
        const extension = extensionOf(target);
        contentTypes = extension === "bin" ? ensureContentTypeOverride(contentTypes, target, resource.plan.mediaType) : ensureContentTypeDefault(contentTypes, extension, resource.plan.mediaType);
      }
    }
    for (const part of plan.parts) {
      assertMaterializablePartName(part.name);
      assertPartEntryMaterializable(entries, part);
      entries.set(normalizeZipPath(part.name), serializePart(part, plan));
      contentTypes = ensureContentTypeOverride(contentTypes, part.name, part.contentType);
    }
    materializeEmptyRelationshipParts(entries, plan);
    for (const relationship of plan.relationships) {
      const relationshipPlan = relationship.plan;
      if (relationshipPlan.preservedSourceXml !== void 0) {
        materializePreservedRelationshipPart(entries, relationshipPlan.sourcePart, relationship.id, relationshipPlan.preservedSourceXml);
        continue;
      }
      const resolvedResource = resourceTargets.get(relationshipPlan.target);
      const bookmark = relationshipPlan.sourcePart !== "/" && isBookmarkRelationshipTarget(relationshipPlan.relationshipType, relationshipPlan.target);
      const absoluteTarget = resolvedResource ?? (relationshipPlan.target.startsWith("/") ? relationshipPlan.target : void 0);
      if (!bookmark && relationshipPlan.targetMode === "internal" && absoluteTarget === void 0) throw new TypeError(`DOCX relationship "${relationshipPlan.key}" targets an unmaterialized resource "${relationshipPlan.target}".`);
      const target = bookmark || relationshipPlan.targetMode === "external" ? relationshipPlan.target : relativeRelationshipTarget(relationshipPlan.sourcePart, absoluteTarget);
      const relsPath = relationshipPartPath(relationshipPlan.sourcePart);
      const existing = entries.get(relsPath);
      const current = typeof existing === "string" ? existing : void 0;
      entries.set(relsPath, appendRelationship(current, {
        id: relationship.id,
        type: relationshipPlan.relationshipType,
        target,
        external: relationshipPlan.targetMode === "external"
      }));
    }
    entries.set("[Content_Types].xml", contentTypes);
    declareUsedStandardNamespaces(entries);
    const archive = {};
    for (const [path, content] of entries) archive[path] = [typeof content === "string" ? strToU8(content) : content, {
      level: 6,
      mtime: deterministicZipDate
    }];
    const output = zipSync(archive);
    return output.byteOffset === 0 && output.byteLength === output.buffer.byteLength ? output : output.slice();
  }
  function createDefaultDocxConversionRuntime() {
    return Object.freeze({
      resolveDocxPackageSourcePlan,
      materializeNewDocxPackagePlan
    });
  }
  var defaultDocxConversionRuntime = createDefaultDocxConversionRuntime();
  function isDocxConversionRuntime(value) {
    return typeof value === "object" && value !== null && typeof value.resolveDocxPackageSourcePlan === "function" && typeof value.materializeNewDocxPackagePlan === "function";
  }
  function resolveConversionArguments(runtimeOrOptions, explicitOptions) {
    if (explicitOptions !== void 0) {
      requireDoc(isDocxConversionRuntime(runtimeOrOptions), "invalid-input", "Expected a host-owned DOCX conversion runtime");
      return {
        runtime: runtimeOrOptions,
        options: explicitOptions
      };
    }
    if (runtimeOrOptions === void 0) return {
      runtime: defaultDocxConversionRuntime,
      options: {}
    };
    if (isDocxConversionRuntime(runtimeOrOptions)) return {
      runtime: runtimeOrOptions,
      options: {}
    };
    const isPartialRuntime = typeof runtimeOrOptions === "object" && runtimeOrOptions !== null && ("resolveDocxPackageSourcePlan" in runtimeOrOptions || "materializeNewDocxPackagePlan" in runtimeOrOptions);
    requireDoc(typeof runtimeOrOptions === "object" && runtimeOrOptions !== null && !isPartialRuntime, "invalid-input", "Expected a host-owned DOCX conversion runtime");
    return {
      runtime: defaultDocxConversionRuntime,
      options: runtimeOrOptions
    };
  }
  async function convertDocToDocx(input, runtimeOrOptions, options) {
    const resolved = resolveConversionArguments(runtimeOrOptions, options);
    const { plan, report } = createDocxSourcePlan(input, resolved.options);
    const docx = await resolved.runtime.materializeNewDocxPackagePlan(resolved.runtime.resolveDocxPackageSourcePlan(plan));
    requireDoc(docx instanceof Uint8Array, "invalid-input", "DOCX runtime returned invalid package bytes");
    return {
      docx,
      report
    };
  }

  // node_modules/@quirekit/lit-doc/dist/open.mjs
  init_open_C2znN46S();

  // node_modules/@quirekit/lit-doc/dist/inspection-DiE3hWWD.mjs
  function readNoteSettings(source, reader) {
    return {
      scope: "note-settings-source",
      document: readNoteDocumentSettings(source.table, source.header),
      sections: readSectionRecords(source, reader).map(readNoteSectionSettings)
    };
  }
  function inspectDoc(input, options = {}) {
    const source = readDocumentSource(input, options);
    const { container, word, header, table, storage, limits } = source;
    const headerDiagnostics = [];
    const headerFooters = options.includeHeaderFooters ? readHeaderFooterRecords(table, header, storage, limits, headerDiagnostics) : void 0;
    const notes = options.includeNotes ? readNoteRecords(table, header, storage, limits) : void 0;
    const fields2 = options.includeFields ? readFieldRecords(table, header, storage, limits) : void 0;
    const bookmarks = options.includeBookmarks ? readBookmarkRecords(table, header, limits, headerDiagnostics) : void 0;
    const comments = options.includeComments ? readCommentRecords(table, header, storage, limits) : void 0;
    const revisionAuthors = options.includeRevisionAuthors || options.includeRevisions ? readRevisionAuthors(table, header, limits, headerDiagnostics) : void 0;
    const includeCharacters = options.includeCharacterFormatting || options.includeRevisions;
    const numbering = options.includeNumbering ? {
      scope: "numbering-source",
      ...readNumberingRecords(table, header, limits)
    } : void 0;
    const numberingStates = numbering ? [] : void 0;
    const records = options.includeParagraphs || options.includeParagraphFormatting || includeCharacters || options.includeTables || options.includeNumbering ? readParagraphRecords(word, table, header, storage, limits) : void 0;
    const context = options.includeParagraphFormatting || includeCharacters || options.includeNumbering ? createFormattingContext(table, container.readRootStream("Data"), header, limits, includeCharacters === true) : void 0;
    const formats2 = context ? readParagraphFormats(storage, records, context, limits, void 0, numberingStates) : void 0;
    const revisionOperations = options.includeRevisions ? [] : void 0;
    const characterRuns = includeCharacters ? readCharacterFormats(word, table, header, storage, records, context, limits, revisionOperations, formats2) : void 0;
    const revisions = revisionOperations ? {
      scope: "main-story-revision-source",
      authors: revisionAuthors,
      runs: readRevisionRuns(characterRuns, revisionOperations, context.reader)
    } : void 0;
    const reader = context?.reader ?? (options.includeTables || options.includeNoteSettings ? createPropertyReader(container.readRootStream("Data"), limits) : options.includeTextboxes ? createPropertyReader(void 0, limits) : void 0);
    const tables = options.includeTables ? readTables(table, header, storage, records, reader, limits) : void 0;
    const drawings = options.includeDrawings ? readDrawingRecords(source, reader, headerDiagnostics) : void 0;
    const textboxes = options.includeTextboxes ? readTextboxRecords(source, reader) : void 0;
    if (context && tables) context.diagnostics.push(...tables.diagnostics.filter((diagnostic) => diagnostic.code === "implicit-table-depth"));
    const noteSettings = options.includeNoteSettings ? readNoteSettings(source, reader) : void 0;
    const paragraphs = records?.map(({ start, end, ending }, index) => ({
      start,
      end,
      ending,
      ...formats2 ? { baseFormat: formats2[index] } : {},
      ...numbering ? { numbering: resolveParagraphNumbering(numberingStates[index], numbering) } : {}
    }));
    return {
      scope: "text-storage",
      containerVersion: container.version,
      version: header.version,
      tableStream: header.tableStream,
      text: storage.text,
      stories: header.stories,
      ...tables ? { tables: tables.tables } : {},
      ...paragraphs ? { paragraphs } : {},
      ...characterRuns ? { characterRuns } : {},
      ...numbering ? { numbering } : {},
      ...headerFooters ? { headerFooters } : {},
      ...notes ? { notes } : {},
      ...noteSettings ? { noteSettings } : {},
      ...fields2 ? { fields: fields2 } : {},
      ...bookmarks ? { bookmarks } : {},
      ...comments ? { comments } : {},
      ...revisionAuthors ? { revisionAuthors } : {},
      ...revisions ? { revisions } : {},
      ...drawings ? { drawings } : {},
      ...textboxes ? { textboxes } : {},
      diagnostics: [
        ...container.diagnostics,
        ...header.diagnostics,
        ...headerDiagnostics,
        ...context?.diagnostics ?? tables?.diagnostics ?? [],
        ...paragraphs ? [{
          code: formats2 ? "paragraph-formatting-partial" : "paragraph-formatting-unresolved",
          message: formats2 ? "Paragraph base settings exclude list/table styles, character formatting and final layout; unhandled opcodes remain listed." : tables ? "Main-story paragraph boundaries and table membership are inspected; styles and character formatting remain unresolved." : "Main-story paragraph boundaries are inspected; styles, character formatting and table roles remain unresolved."
        }] : [],
        ...characterRuns ? [{
          code: "character-formatting-partial",
          message: "Character base settings exclude list/table styles, font/script selection, document objects and final layout; unhandled opcodes remain listed."
        }] : [],
        ...tables ? [{
          code: "table-formatting-unresolved",
          message: "Source table membership excludes effective geometry, merge semantics, styles and final layout; row operations remain listed."
        }] : [],
        ...numbering ? [{
          code: "numbering-formatting-unresolved",
          message: "Source numbering records and paragraph references exclude effective level properties, marker evaluation and persistent editor support."
        }] : [],
        ...notes ? [{
          code: "note-formatting-unresolved",
          message: "Note source indexes retain anchors and content ranges; character flags, numbering, rich content and persistent editor conversion require separate interpretation."
        }] : [],
        ...fields2 ? [{
          code: "field-formatting-unresolved",
          message: "Source field indexes preserve raw positions and end flags; character flags, instruction semantics and cached results require separate interpretation."
        }] : [],
        ...bookmarks ? [{
          code: "bookmark-projection-unresolved",
          message: "Bookmark source indexes retain names, absolute CPs and raw hints; actual Story ownership and editor projection require separate interpretation."
        }] : [],
        ...comments ? [{
          code: "comment-formatting-unresolved",
          message: "Source comment indexes retain authors, references, ranges and optional extensions; character flags, rich-body conversion and host support require separate interpretation."
        }] : [],
        ...revisionAuthors ? [{
          code: "revision-content-unresolved",
          message: revisions ? "Main-story source revision flags and raw operands are inspected; persistent revision objects, auxiliary Stories and editor decisions require their own interpretation." : "Revision-author source names and slots are inspected; content flags, timestamps, revision objects and editor decisions require their own interpretation."
        }] : [],
        ...drawings ? [{
          code: "drawing-formatting-unresolved",
          message: "Floating drawing anchors, shapes and raw property layers are inspected; effective defaults, character flags, media decoding and persistent editor conversion require their own interpretation."
        }] : [],
        ...textboxes ? [{
          code: "textbox-formatting-unresolved",
          message: "Original textbox chain descriptors and cached display fragments are inspected; shape association, effective formatting and persistent editor conversion require their own interpretation."
        }] : []
      ],
      pieces: storage.pieces.map(({ start, end, byteOffset, byteLength, unicode: unicode2 }) => ({
        start,
        end,
        byteOffset,
        byteLength,
        unicode: unicode2
      }))
    };
  }
  return __toCommonJS(doc_entry_exports);
})();
/*! Bundled license information:

xmlchars/xml/1.0/ed5.js:
  (**
   * Character classes and associated utilities for the 5th edition of XML 1.0.
   *
   * @author Louis-Dominique Dubeau
   * @license MIT
   * @copyright Louis-Dominique Dubeau
   *)

xmlchars/xml/1.1/ed2.js:
  (**
   * Character classes and associated utilities for the 2nd edition of XML 1.1.
   *
   * @author Louis-Dominique Dubeau
   * @license MIT
   * @copyright Louis-Dominique Dubeau
   *)

xmlchars/xmlns/1.0/ed3.js:
  (**
   * Character class utilities for XML NS 1.0 edition 3.
   *
   * @author Louis-Dominique Dubeau
   * @license MIT
   * @copyright Louis-Dominique Dubeau
   *)

@noble/ciphers/esm/utils.js:
  (*! noble-ciphers - MIT License (c) 2023 Paul Miller (paulmillr.com) *)

@noble/hashes/esm/utils.js:
  (*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

cfb/cfb.js:
  (*! crc32.js (C) 2014-present SheetJS -- http://sheetjs.com *)
*/
