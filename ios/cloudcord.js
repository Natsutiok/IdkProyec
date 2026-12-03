"use strict";
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __esm = (fn, res) => function __init() {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  };
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function")
      for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
        key = keys[i];
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: ((k) => from[k]).bind(null, key), enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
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

  // shims/asyncIteratorSymbol.js
  var asyncIteratorSymbol;
  var init_asyncIteratorSymbol = __esm({
    "shims/asyncIteratorSymbol.js"() {
      "use strict";
      asyncIteratorSymbol = Symbol("Symbol.asyncIterator");
    }
  });

  // shims/promiseAllSettled.js
  var allSettledFulfill, allSettledReject, mapAllSettled, allSettled;
  var init_promiseAllSettled = __esm({
    "shims/promiseAllSettled.js"() {
      "use strict";
      allSettledFulfill = (value) => ({
        status: "fulfilled",
        value
      });
      allSettledReject = (reason) => ({
        status: "rejected",
        reason
      });
      mapAllSettled = (item) => Promise.resolve(item).then(allSettledFulfill, allSettledReject);
      allSettled = Promise.allSettled ??= (iterator) => {
        return Promise.all(Array.from(iterator).map(mapAllSettled));
      };
    }
  });

  // node_modules/@swc/helpers/esm/_async_to_generator.js
  function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) {
    try {
      var info = gen[key](arg);
      var value = info.value;
    } catch (error) {
      reject(error);
      return;
    }
    if (info.done)
      resolve(value);
    else
      Promise.resolve(value).then(_next, _throw);
  }
  function _async_to_generator(fn) {
    return function() {
      var self = this, args = arguments;
      return new Promise(function(resolve, reject) {
        var gen = fn.apply(self, args);
        function _next(value) {
          asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value);
        }
        function _throw(err) {
          asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err);
        }
        _next(void 0);
      });
    };
  }
  var init_async_to_generator = __esm({
    "node_modules/@swc/helpers/esm/_async_to_generator.js"() {
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
    }
  });

  // node_modules/spitroast/dist/cjs.js
  var require_cjs = __commonJS({
    "node_modules/spitroast/dist/cjs.js"(exports, module) {
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      var __defProp2 = Object.defineProperty;
      var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
      var __getOwnPropNames2 = Object.getOwnPropertyNames;
      var __hasOwnProp2 = Object.prototype.hasOwnProperty;
      var __export2 = (target, all) => {
        for (var name in all)
          __defProp2(target, name, {
            get: all[name],
            enumerable: true
          });
      };
      var __copyProps2 = (to, from, except, desc) => {
        if (from && typeof from === "object" || typeof from === "function") {
          var _loop2 = function(key2) {
            if (!__hasOwnProp2.call(to, key2) && key2 !== except)
              __defProp2(to, key2, {
                get: () => from[key2],
                enumerable: !(desc = __getOwnPropDesc2(from, key2)) || desc.enumerable
              });
          };
          for (var key of __getOwnPropNames2(from))
            _loop2(key);
        }
        return to;
      };
      var __toCommonJS2 = (mod) => __copyProps2(__defProp2({}, "__esModule", {
        value: true
      }), mod);
      var src_exports2 = {};
      __export2(src_exports2, {
        after: () => after2,
        before: () => before3,
        instead: () => instead4,
        unpatchAll: () => unpatchAll
      });
      module.exports = __toCommonJS2(src_exports2);
      var patchTypes = [
        "a",
        "b",
        "i"
      ];
      var patchedObjects = /* @__PURE__ */ new Map();
      function hook_default(funcName, funcParent, funcArgs, ctxt, isConstruct) {
        var patch = patchedObjects.get(funcParent)?.[funcName];
        if (!patch)
          return isConstruct ? Reflect.construct(funcParent[funcName], funcArgs, ctxt) : funcParent[funcName].apply(ctxt, funcArgs);
        for (var hook of patch.b.values()) {
          var maybefuncArgs = hook.call(ctxt, funcArgs);
          if (Array.isArray(maybefuncArgs))
            funcArgs = maybefuncArgs;
        }
        var workingRetVal = [
          ...patch.i.values()
        ].reduce(
          (prev, current) => (...args) => current.call(ctxt, args, prev),
          // This calls the original function
          (...args) => isConstruct ? Reflect.construct(patch.o, args, ctxt) : patch.o.apply(ctxt, args)
        )(...funcArgs);
        for (var hook1 of patch.a.values())
          workingRetVal = hook1.call(ctxt, funcArgs, workingRetVal) ?? workingRetVal;
        return workingRetVal;
      }
      function unpatch(funcParent, funcName, hookId, type) {
        var patchedObject = patchedObjects.get(funcParent);
        var patch = patchedObject?.[funcName];
        if (!patch?.[type].has(hookId))
          return false;
        patch[type].delete(hookId);
        if (patchTypes.every((t) => patch[t].size === 0)) {
          var success = Reflect.defineProperty(funcParent, funcName, {
            value: patch.o,
            writable: true,
            configurable: true
          });
          if (!success)
            funcParent[funcName] = patch.o;
          delete patchedObject[funcName];
        }
        if (Object.keys(patchedObject).length == 0)
          patchedObjects.delete(funcParent);
        return true;
      }
      function unpatchAll() {
        for (var [parentObject, patchedObject] of patchedObjects.entries())
          for (var funcName in patchedObject)
            for (var hookType of patchTypes)
              for (var hookId of patchedObject[funcName]?.[hookType].keys() ?? [])
                unpatch(parentObject, funcName, hookId, hookType);
      }
      var getPatchFunc_default = (patchType) => (funcName, funcParent, callback, oneTime = false) => {
        if (typeof funcParent[funcName] !== "function")
          throw new Error(`${funcName} is not a function in ${funcParent.constructor.name}`);
        if (!patchedObjects.has(funcParent))
          patchedObjects.set(funcParent, /* @__PURE__ */ Object.create(null));
        var parentInjections = patchedObjects.get(funcParent);
        if (!parentInjections[funcName]) {
          var origFunc = funcParent[funcName];
          parentInjections[funcName] = {
            o: origFunc,
            b: /* @__PURE__ */ new Map(),
            i: /* @__PURE__ */ new Map(),
            a: /* @__PURE__ */ new Map()
          };
          var runHook = (ctxt, args, construct) => {
            var ret = hook_default(funcName, funcParent, args, ctxt, construct);
            if (oneTime)
              unpatchThisPatch();
            return ret;
          };
          var replaceProxy = new Proxy(origFunc, {
            apply: (_2, ctxt, args) => runHook(ctxt, args, false),
            construct: (_2, args) => runHook(origFunc, args, true),
            get: (target, prop, receiver) => prop == "toString" ? origFunc.toString.bind(origFunc) : Reflect.get(target, prop, receiver)
          });
          var success = Reflect.defineProperty(funcParent, funcName, {
            value: replaceProxy,
            configurable: true,
            writable: true
          });
          if (!success)
            funcParent[funcName] = replaceProxy;
        }
        var hookId = Symbol();
        var unpatchThisPatch = () => unpatch(funcParent, funcName, hookId, patchType);
        parentInjections[funcName][patchType].set(hookId, callback);
        return unpatchThisPatch;
      };
      var before3 = getPatchFunc_default("b");
      var instead4 = getPatchFunc_default("i");
      var after2 = getPatchFunc_default("a");
    }
  });

  // src/lib/api/native/modules/index.ts
  var modules_exports = {};
  __export(modules_exports, {
    BundleUpdaterManager: () => BundleUpdaterManager,
    ImageLoader: () => ImageLoader,
    NativeCacheModule: () => NativeCacheModule,
    NativeClientInfoModule: () => NativeClientInfoModule,
    NativeDeviceModule: () => NativeDeviceModule,
    NativeFileModule: () => NativeFileModule,
    NativeThemeModule: () => NativeThemeModule
  });
  function getNativeModule(...names) {
    for (var name of names) {
      if (globalThis.__turboModuleProxy) {
        var module = globalThis.__turboModuleProxy(name);
        if (module)
          return module;
      }
      if (nmp[name])
        return nmp[name];
    }
    return void 0;
  }
  var nmp, NativeCacheModule, NativeFileModule, NativeClientInfoModule, NativeDeviceModule, NativeThemeModule, BundleUpdaterManager, ImageLoader;
  var init_modules = __esm({
    "src/lib/api/native/modules/index.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      nmp = globalThis.nativeModuleProxy;
      NativeCacheModule = getNativeModule("NativeCacheModule", "MMKVManager");
      NativeFileModule = getNativeModule("NativeFileModule", "RTNFileManager", "DCDFileManager");
      NativeClientInfoModule = getNativeModule("NativeClientInfoModule", "RTNClientInfoManager", "InfoDictionaryManager");
      NativeDeviceModule = getNativeModule("NativeDeviceModule", "RTNDeviceManager", "DCDDeviceManager");
      NativeThemeModule = getNativeModule("NativeThemeModule", "RTNThemeManager", "DCDTheme");
      BundleUpdaterManager = getNativeModule("BundleUpdaterManager");
      ImageLoader = getNativeModule("ImageLoader");
    }
  });

  // src/lib/api/native/fs.ts
  var fs_exports = {};
  __export(fs_exports, {
    clearFolder: () => clearFolder,
    downloadFile: () => downloadFile,
    fileExists: () => fileExists,
    readFile: () => readFile,
    removeCacheFile: () => removeCacheFile,
    removeFile: () => removeFile,
    writeFile: () => writeFile
  });
  function clearFolder(_0) {
    return _async_to_generator(function* (path, { prefix = "pyoncord/" } = {}) {
      if (typeof NativeFileModule.clearFolder !== "function")
        throw new Error("'fs.clearFolder' is not supported");
      return void (yield NativeFileModule.clearFolder("documents", `${prefix}${path}`));
    }).apply(this, arguments);
  }
  function removeFile(_0) {
    return _async_to_generator(function* (path, { prefix = "pyoncord/" } = {}) {
      if (typeof NativeFileModule.removeFile !== "function")
        throw new Error("'fs.removeFile' is not supported");
      return void (yield NativeFileModule.removeFile("documents", `${prefix}${path}`));
    }).apply(this, arguments);
  }
  function removeCacheFile(path, prefix = "pyoncord/") {
    return _async_to_generator(function* () {
      if (typeof NativeFileModule.removeFile !== "function")
        throw new Error("'fs.removeFile' is not supported");
      return void (yield NativeFileModule.removeFile("cache", `${prefix}${path}`));
    })();
  }
  function fileExists(_0) {
    return _async_to_generator(function* (path, { prefix = "pyoncord/" } = {}) {
      return yield NativeFileModule.fileExists(`${NativeFileModule.getConstants().DocumentsDirPath}/${prefix}${path}`);
    }).apply(this, arguments);
  }
  function writeFile(_0, _1) {
    return _async_to_generator(function* (path, data, { prefix = "pyoncord/" } = {}) {
      if (typeof data !== "string")
        throw new Error("Argument 'data' must be a string");
      return void (yield NativeFileModule.writeFile("documents", `${prefix}${path}`, data, "utf8"));
    }).apply(this, arguments);
  }
  function readFile(_0) {
    return _async_to_generator(function* (path, { prefix = "pyoncord/" } = {}) {
      try {
        return yield NativeFileModule.readFile(`${NativeFileModule.getConstants().DocumentsDirPath}/${prefix}${path}`, "utf8");
      } catch (err) {
        throw new Error(`An error occured while writing to '${path}'`, {
          cause: err
        });
      }
    }).apply(this, arguments);
  }
  function downloadFile(_0, _1) {
    return _async_to_generator(function* (url2, path, { prefix = "pyoncord/" } = {}) {
      var response = yield fetch(url2);
      if (!response.ok) {
        throw new Error(`Failed to download file from ${url2}: ${response.status}`);
      }
      var arrayBuffer = yield response.arrayBuffer();
      var data = Buffer.from(arrayBuffer).toString("base64");
      yield NativeFileModule.writeFile("documents", `${prefix}${path}`, data, "base64");
    }).apply(this, arguments);
  }
  var init_fs = __esm({
    "src/lib/api/native/fs.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_async_to_generator();
      init_modules();
    }
  });

  // node_modules/@swc/helpers/esm/_get_prototype_of.js
  function _get_prototype_of(o) {
    _get_prototype_of = Object.setPrototypeOf ? Object.getPrototypeOf : function getPrototypeOf(o2) {
      return o2.__proto__ || Object.getPrototypeOf(o2);
    };
    return _get_prototype_of(o);
  }
  var init_get_prototype_of = __esm({
    "node_modules/@swc/helpers/esm/_get_prototype_of.js"() {
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
    }
  });

  // node_modules/@swc/helpers/esm/_is_native_reflect_construct.js
  function _is_native_reflect_construct() {
    try {
      var result = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      }));
    } catch (_2) {
    }
    return (_is_native_reflect_construct = function _is_native_reflect_construct2() {
      return !!result;
    })();
  }
  var init_is_native_reflect_construct = __esm({
    "node_modules/@swc/helpers/esm/_is_native_reflect_construct.js"() {
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
    }
  });

  // node_modules/@swc/helpers/esm/_assert_this_initialized.js
  function _assert_this_initialized(self) {
    if (self === void 0)
      throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return self;
  }
  var init_assert_this_initialized = __esm({
    "node_modules/@swc/helpers/esm/_assert_this_initialized.js"() {
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
    }
  });

  // node_modules/@swc/helpers/esm/_type_of.js
  function _type_of(obj) {
    "@swc/helpers - typeof";
    return obj && typeof Symbol !== "undefined" && obj.constructor === Symbol ? "symbol" : typeof obj;
  }
  var init_type_of = __esm({
    "node_modules/@swc/helpers/esm/_type_of.js"() {
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
    }
  });

  // node_modules/@swc/helpers/esm/_possible_constructor_return.js
  function _possible_constructor_return(self, call) {
    if (call && (_type_of(call) === "object" || typeof call === "function"))
      return call;
    return _assert_this_initialized(self);
  }
  var init_possible_constructor_return = __esm({
    "node_modules/@swc/helpers/esm/_possible_constructor_return.js"() {
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_assert_this_initialized();
      init_type_of();
    }
  });

  // node_modules/@swc/helpers/esm/_call_super.js
  function _call_super(_this, derived, args) {
    derived = _get_prototype_of(derived);
    return _possible_constructor_return(_this, _is_native_reflect_construct() ? Reflect.construct(derived, args || [], _get_prototype_of(_this).constructor) : derived.apply(_this, args));
  }
  var init_call_super = __esm({
    "node_modules/@swc/helpers/esm/_call_super.js"() {
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_get_prototype_of();
      init_is_native_reflect_construct();
      init_possible_constructor_return();
    }
  });

  // node_modules/@swc/helpers/esm/_class_call_check.js
  function _class_call_check(instance, Constructor) {
    if (!(instance instanceof Constructor))
      throw new TypeError("Cannot call a class as a function");
  }
  var init_class_call_check = __esm({
    "node_modules/@swc/helpers/esm/_class_call_check.js"() {
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
    }
  });

  // node_modules/@swc/helpers/esm/_set_prototype_of.js
  function _set_prototype_of(o, p) {
    _set_prototype_of = Object.setPrototypeOf || function setPrototypeOf(o2, p2) {
      o2.__proto__ = p2;
      return o2;
    };
    return _set_prototype_of(o, p);
  }
  var init_set_prototype_of = __esm({
    "node_modules/@swc/helpers/esm/_set_prototype_of.js"() {
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
    }
  });

  // node_modules/@swc/helpers/esm/_inherits.js
  function _inherits(subClass, superClass) {
    if (typeof superClass !== "function" && superClass !== null) {
      throw new TypeError("Super expression must either be null or a function");
    }
    subClass.prototype = Object.create(superClass && superClass.prototype, {
      constructor: {
        value: subClass,
        writable: true,
        configurable: true
      }
    });
    if (superClass)
      _set_prototype_of(subClass, superClass);
  }
  var init_inherits = __esm({
    "node_modules/@swc/helpers/esm/_inherits.js"() {
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_set_prototype_of();
    }
  });

  // node_modules/@swc/helpers/esm/_construct.js
  function _construct(Parent, args, Class) {
    if (_is_native_reflect_construct())
      _construct = Reflect.construct;
    else {
      _construct = function construct(Parent2, args2, Class2) {
        var a = [
          null
        ];
        a.push.apply(a, args2);
        var Constructor = Function.bind.apply(Parent2, a);
        var instance = new Constructor();
        if (Class2)
          _set_prototype_of(instance, Class2.prototype);
        return instance;
      };
    }
    return _construct.apply(null, arguments);
  }
  var init_construct = __esm({
    "node_modules/@swc/helpers/esm/_construct.js"() {
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_is_native_reflect_construct();
      init_set_prototype_of();
    }
  });

  // node_modules/@swc/helpers/esm/_is_native_function.js
  function _is_native_function(fn) {
    return Function.toString.call(fn).indexOf("[native code]") !== -1;
  }
  var init_is_native_function = __esm({
    "node_modules/@swc/helpers/esm/_is_native_function.js"() {
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
    }
  });

  // node_modules/@swc/helpers/esm/_wrap_native_super.js
  function _wrap_native_super(Class) {
    var _cache = typeof Map === "function" ? /* @__PURE__ */ new Map() : void 0;
    _wrap_native_super = function _wrap_native_super2(Class2) {
      if (Class2 === null || !_is_native_function(Class2))
        return Class2;
      if (typeof Class2 !== "function")
        throw new TypeError("Super expression must either be null or a function");
      if (typeof _cache !== "undefined") {
        if (_cache.has(Class2))
          return _cache.get(Class2);
        _cache.set(Class2, Wrapper);
      }
      function Wrapper() {
        return _construct(Class2, arguments, _get_prototype_of(this).constructor);
      }
      Wrapper.prototype = Object.create(Class2.prototype, {
        constructor: {
          value: Wrapper,
          enumerable: false,
          writable: true,
          configurable: true
        }
      });
      return _set_prototype_of(Wrapper, Class2);
    };
    return _wrap_native_super(Class);
  }
  var init_wrap_native_super = __esm({
    "node_modules/@swc/helpers/esm/_wrap_native_super.js"() {
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_construct();
      init_get_prototype_of();
      init_is_native_function();
      init_set_prototype_of();
    }
  });

  // node_modules/es-toolkit/dist/function/debounce.mjs
  function debounce(func, debounceMs, { signal, edges } = {}) {
    var pendingThis = void 0;
    var pendingArgs = null;
    var leading = edges != null && edges.includes("leading");
    var trailing = edges == null || edges.includes("trailing");
    var invoke = () => {
      if (pendingArgs !== null) {
        func.apply(pendingThis, pendingArgs);
        pendingThis = void 0;
        pendingArgs = null;
      }
    };
    var onTimerEnd = () => {
      if (trailing) {
        invoke();
      }
      cancel();
    };
    var timeoutId = null;
    var schedule = () => {
      if (timeoutId != null) {
        clearTimeout(timeoutId);
      }
      timeoutId = setTimeout(() => {
        timeoutId = null;
        onTimerEnd();
      }, debounceMs);
    };
    var cancelTimer = () => {
      if (timeoutId !== null) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
    };
    var cancel = () => {
      cancelTimer();
      pendingThis = void 0;
      pendingArgs = null;
    };
    var flush = () => {
      invoke();
    };
    var debounced = function debounced2(...args) {
      if (signal?.aborted) {
        return;
      }
      pendingThis = this;
      pendingArgs = args;
      var isFirstCall = timeoutId == null;
      schedule();
      if (leading && isFirstCall) {
        invoke();
      }
    };
    debounced.schedule = schedule;
    debounced.cancel = cancel;
    debounced.flush = flush;
    signal?.addEventListener("abort", cancel, {
      once: true
    });
    return debounced;
  }
  var init_debounce = __esm({
    "node_modules/es-toolkit/dist/function/debounce.mjs"() {
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
    }
  });

  // node_modules/es-toolkit/dist/object/omit.mjs
  function omit(obj, keys) {
    var result = {
      ...obj
    };
    for (var i = 0; i < keys.length; i++) {
      var key = keys[i];
      delete result[key];
    }
    return result;
  }
  var init_omit = __esm({
    "node_modules/es-toolkit/dist/object/omit.mjs"() {
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
    }
  });

  // node_modules/es-toolkit/dist/predicate/isNotNil.mjs
  function isNotNil(x2) {
    return x2 != null;
  }
  var init_isNotNil = __esm({
    "node_modules/es-toolkit/dist/predicate/isNotNil.mjs"() {
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
    }
  });

  // node_modules/@swc/helpers/esm/_create_class.js
  function _defineProperties(target, props) {
    for (var i = 0; i < props.length; i++) {
      var descriptor = props[i];
      descriptor.enumerable = descriptor.enumerable || false;
      descriptor.configurable = true;
      if ("value" in descriptor)
        descriptor.writable = true;
      Object.defineProperty(target, descriptor.key, descriptor);
    }
  }
  function _create_class(Constructor, protoProps, staticProps) {
    if (protoProps)
      _defineProperties(Constructor.prototype, protoProps);
    if (staticProps)
      _defineProperties(Constructor, staticProps);
    return Constructor;
  }
  var init_create_class = __esm({
    "node_modules/@swc/helpers/esm/_create_class.js"() {
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
    }
  });

  // node_modules/@swc/helpers/esm/_define_property.js
  function _define_property(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, {
        value,
        enumerable: true,
        configurable: true,
        writable: true
      });
    } else
      obj[key] = value;
    return obj;
  }
  var init_define_property = __esm({
    "node_modules/@swc/helpers/esm/_define_property.js"() {
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
    }
  });

  // node_modules/es-toolkit/dist/index.mjs
  var init_dist = __esm({
    "node_modules/es-toolkit/dist/index.mjs"() {
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_debounce();
      init_omit();
      init_isNotNil();
    }
  });

  // src/metro/internals/enums.ts
  var ModuleFlags, ModulesMapInternal;
  var init_enums = __esm({
    "src/metro/internals/enums.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      ModuleFlags = /* @__PURE__ */ function(ModuleFlags2) {
        ModuleFlags2[ModuleFlags2["EXISTS"] = 1] = "EXISTS";
        ModuleFlags2[ModuleFlags2["BLACKLISTED"] = 2] = "BLACKLISTED";
        ModuleFlags2[ModuleFlags2["ASSET"] = 4] = "ASSET";
        return ModuleFlags2;
      }({});
      ModulesMapInternal = /* @__PURE__ */ function(ModulesMapInternal2) {
        ModulesMapInternal2[ModulesMapInternal2["FULL_LOOKUP"] = 0] = "FULL_LOOKUP";
        ModulesMapInternal2[ModulesMapInternal2["NOT_FOUND"] = 1] = "NOT_FOUND";
        return ModulesMapInternal2;
      }({});
    }
  });

  // src/lib/api/patcher.ts
  var patcher_exports = {};
  __export(patcher_exports, {
    _patcherDelaySymbol: () => _patcherDelaySymbol,
    after: () => after,
    before: () => before,
    default: () => patcher_default,
    instead: () => instead
  });
  function create(fn) {
    function patchFn(...args) {
      if (typeof args[1][_patcherDelaySymbol] === "function") {
        var delayCallback = args[1][_patcherDelaySymbol];
        var cancel = false;
        var unpatch = () => cancel = true;
        delayCallback((target) => {
          if (cancel)
            return;
          args[1] = target;
          unpatch = fn.apply(this, args);
        });
        return () => unpatch();
      }
      return fn.apply(this, args);
    }
    function promisePatchFn(...args) {
      var thenable = args[1];
      if (!thenable || !("then" in thenable))
        throw new Error("target is not a then-able object");
      var cancel = false;
      var unpatch = () => cancel = true;
      thenable.then((target) => {
        if (cancel)
          return;
        args[1] = target;
        unpatch = patchFn.apply(this, args);
      });
      return () => unpatch();
    }
    return Object.assign(patchFn, {
      await: promisePatchFn
    });
  }
  var _after, _before, _instead, _patcherDelaySymbol, after, before, instead, patcher_default;
  var init_patcher = __esm({
    "src/lib/api/patcher.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      ({ after: _after, before: _before, instead: _instead } = require_cjs());
      _patcherDelaySymbol = Symbol.for("bunny.api.patcher.delay");
      after = create(_after);
      before = create(_before);
      instead = create(_instead);
      patcher_default = {
        after,
        before,
        instead
      };
    }
  });

  // src/lib/api/assets/patches.ts
  var patches_exports = {};
  __export(patches_exports, {
    assetsModule: () => assetsModule,
    patchAssets: () => patchAssets
  });
  function patchAssets(module) {
    if (assetsModule)
      return;
    assetsModule = module;
    var unpatch = after("registerAsset", assetsModule, () => {
      var moduleId = getImportingModuleId();
      if (moduleId !== -1)
        indexAssetModuleFlag(moduleId);
    });
    return unpatch;
  }
  var assetsModule;
  var init_patches = __esm({
    "src/lib/api/assets/patches.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_patcher();
      init_caches();
      init_modules2();
    }
  });

  // src/core/vendetta/Emitter.ts
  var Events, Emitter;
  var init_Emitter = __esm({
    "src/core/vendetta/Emitter.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_class_call_check();
      init_create_class();
      init_define_property();
      Events = /* @__PURE__ */ function(Events2) {
        Events2["GET"] = "GET";
        Events2["SET"] = "SET";
        Events2["DEL"] = "DEL";
        return Events2;
      }({});
      Emitter = /* @__PURE__ */ function() {
        "use strict";
        function Emitter2() {
          _class_call_check(this, Emitter2);
          _define_property(this, "listeners", Object.values(Events).reduce((acc, val) => (acc[val] = /* @__PURE__ */ new Set(), acc), {}));
        }
        _create_class(Emitter2, [
          {
            key: "on",
            value: function on(event, listener) {
              if (!this.listeners[event].has(listener))
                this.listeners[event].add(listener);
            }
          },
          {
            key: "off",
            value: function off(event, listener) {
              this.listeners[event].delete(listener);
            }
          },
          {
            key: "once",
            value: function once(event, listener) {
              var once2 = (event2, data) => {
                this.off(event2, once2);
                listener(event2, data);
              };
              this.on(event, once2);
            }
          },
          {
            key: "emit",
            value: function emit(event, data) {
              for (var listener of this.listeners[event])
                listener(event, data);
            }
          }
        ]);
        return Emitter2;
      }();
    }
  });

  // src/metro/factories.ts
  var factories_exports = {};
  __export(factories_exports, {
    createFilterDefinition: () => createFilterDefinition,
    createSimpleFilter: () => createSimpleFilter
  });
  function createFilterDefinition(fn, uniqMaker) {
    function createHolder(func, args, raw) {
      return Object.assign(func, {
        filter: fn,
        raw,
        uniq: [
          raw && "raw::",
          uniqMaker(args)
        ].filter(Boolean).join("")
      });
    }
    var curry = (raw) => (...args) => {
      return createHolder((m2, id, defaultCheck) => {
        return fn(args, m2, id, defaultCheck);
      }, args, raw);
    };
    return Object.assign(curry(false), {
      byRaw: curry(true),
      uniqMaker
    });
  }
  function createSimpleFilter(filter, uniq) {
    return createFilterDefinition((_2, m2) => filter(m2), () => `dynamic::${uniq}`)();
  }
  var init_factories = __esm({
    "src/metro/factories.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
    }
  });

  // src/metro/filters.ts
  var filters_exports = {};
  __export(filters_exports, {
    byDisplayName: () => byDisplayName,
    byFilePath: () => byFilePath,
    byMutableProp: () => byMutableProp,
    byName: () => byName,
    byProps: () => byProps,
    byStoreName: () => byStoreName,
    byTypeName: () => byTypeName
  });
  var byProps, byName, byDisplayName, byTypeName, byStoreName, byFilePath, byMutableProp;
  var init_filters = __esm({
    "src/metro/filters.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_factories();
      init_modules2();
      byProps = createFilterDefinition((props, m2) => props.length === 0 ? m2[props[0]] : props.every((p) => m2[p]), (props) => `bunny.metro.byProps(${props.join(",")})`);
      byName = createFilterDefinition(([name], m2) => m2.name === name, (name) => `bunny.metro.byName(${name})`);
      byDisplayName = createFilterDefinition(([displayName], m2) => m2.displayName === displayName, (name) => `bunny.metro.byDisplayName(${name})`);
      byTypeName = createFilterDefinition(([typeName], m2) => m2.type?.name === typeName, (name) => `bunny.metro.byTypeName(${name})`);
      byStoreName = createFilterDefinition(([name], m2) => m2.getName?.length === 0 && m2.getName() === name, (name) => `bunny.metro.byStoreName(${name})`);
      byFilePath = createFilterDefinition(
        // module return depends on defaultCheck. if true, it'll return module.default, otherwise the whole module
        // unlike filters like byName, defaultCheck doesn't affect the return since we don't rely on exports, but only its ID
        // one could say that this is technically a hack, since defaultCheck is meant for filtering exports
        ([path, exportDefault], _2, id, defaultCheck) => exportDefault === defaultCheck && metroModules[id]?.__filePath === path,
        ([path, exportDefault]) => `bunny.metro.byFilePath(${path},${exportDefault})`
      );
      byMutableProp = createFilterDefinition(([prop], m2) => m2?.[prop] && !Object.getOwnPropertyDescriptor(m2, prop)?.get, (prop) => `bunny.metro.byMutableProp(${prop})`);
    }
  });

  // src/metro/finders.ts
  function filterExports(moduleExports, moduleId, filter) {
    if (moduleExports.default && moduleExports.__esModule && filter(moduleExports.default, moduleId, true)) {
      return {
        exports: filter.raw ? moduleExports : moduleExports.default,
        defaultExport: !filter.raw
      };
    }
    if (!filter.raw && filter(moduleExports, moduleId, false)) {
      return {
        exports: moduleExports,
        defaultExport: false
      };
    }
    return {};
  }
  function findModule(filter) {
    var { cacheId, finish } = getCacherForUniq(filter.uniq, false);
    for (var [id, moduleExports] of getModules(filter.uniq, false)) {
      var { exports: testedExports, defaultExport } = filterExports(moduleExports, id, filter);
      if (testedExports !== void 0) {
        cacheId(id, testedExports);
        return {
          id,
          defaultExport
        };
      }
    }
    finish(true);
    return {};
  }
  function findModuleId(filter) {
    return findModule(filter)?.id;
  }
  function findExports(filter) {
    var { id, defaultExport } = findModule(filter);
    if (id == null)
      return;
    return defaultExport ? requireModule(id).default : requireModule(id);
  }
  function findAllModule(filter) {
    var { cacheId, finish } = getCacherForUniq(filter.uniq, true);
    var foundExports = [];
    for (var [id, moduleExports] of getModules(filter.uniq, true)) {
      var { exports: testedExports, defaultExport } = filterExports(moduleExports, id, filter);
      if (testedExports !== void 0 && typeof defaultExport === "boolean") {
        foundExports.push({
          id,
          defaultExport
        });
        cacheId(id, testedExports);
      }
    }
    finish(foundExports.length === 0);
    return foundExports;
  }
  function findAllModuleId(filter) {
    return findAllModule(filter).map((e) => e.id);
  }
  function findAllExports(filter) {
    return findAllModule(filter).map((ret) => {
      if (!ret.id)
        return;
      var { id, defaultExport } = ret;
      return defaultExport ? requireModule(id).default : requireModule(id);
    });
  }
  var init_finders = __esm({
    "src/metro/finders.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_caches();
      init_modules2();
    }
  });

  // src/lib/utils/lazy.ts
  var lazy_exports = {};
  __export(lazy_exports, {
    getProxyFactory: () => getProxyFactory,
    lazyDestructure: () => lazyDestructure,
    proxyLazy: () => proxyLazy
  });
  function proxyLazy(factory, opts = {}) {
    var cache;
    var dummy = opts.hint !== "object" ? function dummy2() {
    } : {};
    var proxyFactory = () => cache ??= factory();
    var proxy = new Proxy(dummy, lazyHandler);
    factories.set(proxy, proxyFactory);
    proxyContextHolder.set(dummy, {
      factory,
      options: opts
    });
    return proxy;
  }
  function lazyDestructure(factory, opts = {}) {
    var proxiedObject = proxyLazy(factory);
    return new Proxy({}, {
      get(_2, property) {
        if (property === Symbol.iterator) {
          return function* () {
            yield proxiedObject;
            yield new Proxy({}, {
              get: (_3, p) => proxyLazy(() => proxiedObject[p], opts)
            });
            throw new Error("This is not a real iterator, this is likely used incorrectly");
          };
        }
        return proxyLazy(() => proxiedObject[property], opts);
      }
    });
  }
  function getProxyFactory(obj) {
    return factories.get(obj);
  }
  var unconfigurable, isUnconfigurable, factories, proxyContextHolder, lazyHandler;
  var init_lazy = __esm({
    "src/lib/utils/lazy.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      unconfigurable = /* @__PURE__ */ new Set([
        "arguments",
        "caller",
        "prototype"
      ]);
      isUnconfigurable = (key) => typeof key === "string" && unconfigurable.has(key);
      factories = /* @__PURE__ */ new WeakMap();
      proxyContextHolder = /* @__PURE__ */ new WeakMap();
      lazyHandler = {
        ...Object.fromEntries(Object.getOwnPropertyNames(Reflect).map((fnName) => {
          return [
            fnName,
            (target, ...args) => {
              var contextHolder = proxyContextHolder.get(target);
              var resolved = contextHolder?.factory();
              if (!resolved)
                throw new Error(`Trying to Reflect.${fnName} of ${typeof resolved}`);
              return Reflect[fnName](resolved, ...args);
            }
          ];
        })),
        has(target, p) {
          var contextHolder = proxyContextHolder.get(target);
          if (contextHolder?.options) {
            var { exemptedEntries: isolatedEntries } = contextHolder.options;
            if (isolatedEntries && p in isolatedEntries)
              return true;
          }
          var resolved = contextHolder?.factory();
          if (!resolved)
            throw new Error(`Trying to Reflect.has of ${typeof resolved}`);
          return Reflect.has(resolved, p);
        },
        get(target, p, receiver) {
          if (p === "__IS_BUNNY_LAZY_PROXY__")
            return true;
          var contextHolder = proxyContextHolder.get(target);
          if (contextHolder?.options) {
            var { exemptedEntries: isolatedEntries } = contextHolder.options;
            if (isolatedEntries?.[p])
              return isolatedEntries[p];
          }
          var resolved = contextHolder?.factory();
          if (!resolved)
            throw new Error(`Trying to Reflect.get of ${typeof resolved}`);
          return Reflect.get(resolved, p, receiver);
        },
        ownKeys: (target) => {
          var contextHolder = proxyContextHolder.get(target);
          var resolved = contextHolder?.factory();
          if (!resolved)
            throw new Error(`Trying to Reflect.ownKeys of ${typeof resolved}`);
          var cacheKeys = Reflect.ownKeys(resolved);
          unconfigurable.forEach((key) => !cacheKeys.includes(key) && cacheKeys.push(key));
          return cacheKeys;
        },
        getOwnPropertyDescriptor: (target, p) => {
          if (isUnconfigurable(p))
            return Reflect.getOwnPropertyDescriptor(target, p);
          var contextHolder = proxyContextHolder.get(target);
          var resolved = contextHolder?.factory();
          if (!resolved)
            throw new Error(`Trying to getOwnPropertyDescriptor of ${typeof resolved}`);
          var descriptor = Reflect.getOwnPropertyDescriptor(resolved, p);
          if (descriptor)
            Object.defineProperty(target, p, descriptor);
          return descriptor;
        }
      };
    }
  });

  // src/metro/lazy.ts
  var lazy_exports2 = {};
  __export(lazy_exports2, {
    _lazyContextSymbol: () => _lazyContextSymbol,
    createLazyModule: () => createLazyModule,
    getLazyContext: () => getLazyContext
  });
  function getIndexedFind(filter) {
    var modulesMap = getMetroCache().findIndex[filter.uniq];
    if (!modulesMap)
      return void 0;
    for (var k in modulesMap)
      if (k[0] !== "_")
        return Number(k);
  }
  function subscribeLazyModule(proxy, callback) {
    var info = getLazyContext(proxy);
    if (!info)
      throw new Error("Subscribing a module for non-proxy-find");
    if (!info.indexed)
      throw new Error("Attempting to subscribe to a non-indexed find");
    return subscribeModule(info.moduleId, () => {
      callback(findExports(info.filter));
    });
  }
  function getLazyContext(proxy) {
    return _lazyContexts.get(proxy);
  }
  function createLazyModule(filter) {
    var cache = void 0;
    var moduleId = getIndexedFind(filter);
    var context = {
      filter,
      indexed: !!moduleId,
      moduleId,
      getExports(cb) {
        if (!moduleId || metroModules[moduleId]?.isInitialized) {
          cb(this.forceLoad());
          return () => void 0;
        }
        return this.subscribe(cb);
      },
      subscribe(cb) {
        return subscribeLazyModule(proxy, cb);
      },
      get cache() {
        return cache;
      },
      forceLoad() {
        cache ??= findExports(filter);
        if (!cache)
          throw new Error(`${filter.uniq} is ${typeof cache}! (id ${context.moduleId ?? "unknown"})`);
        return cache;
      }
    };
    var proxy = proxyLazy(() => context.forceLoad(), {
      exemptedEntries: {
        [_lazyContextSymbol]: context,
        [_patcherDelaySymbol]: (cb) => context.getExports(cb)
      }
    });
    _lazyContexts.set(proxy, context);
    return proxy;
  }
  var _lazyContextSymbol, _lazyContexts;
  var init_lazy2 = __esm({
    "src/metro/lazy.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_patcher();
      init_lazy();
      init_finders();
      init_caches();
      init_modules2();
      _lazyContextSymbol = Symbol.for("bunny.metro.lazyContext");
      _lazyContexts = /* @__PURE__ */ new WeakMap();
    }
  });

  // src/metro/wrappers.ts
  var findByProps, findByPropsLazy, findByPropsAll, findByName, findByNameLazy, findByNameAll, findByDisplayName, findByDisplayNameLazy, findByDisplayNameAll, findByTypeName, findByTypeNameLazy, findByTypeNameAll, findByStoreName, findByStoreNameLazy, findByFilePath, findByFilePathLazy;
  var init_wrappers = __esm({
    "src/metro/wrappers.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_filters();
      init_finders();
      init_lazy2();
      findByProps = (...props) => findExports(byProps(...props));
      findByPropsLazy = (...props) => createLazyModule(byProps(...props));
      findByPropsAll = (...props) => findAllExports(byProps(...props));
      findByName = (name, expDefault = true) => findExports(expDefault ? byName(name) : byName.byRaw(name));
      findByNameLazy = (name, expDefault = true) => createLazyModule(expDefault ? byName(name) : byName.byRaw(name));
      findByNameAll = (name, expDefault = true) => findAllExports(expDefault ? byName(name) : byName.byRaw(name));
      findByDisplayName = (name, expDefault = true) => findExports(expDefault ? byDisplayName(name) : byDisplayName.byRaw(name));
      findByDisplayNameLazy = (name, expDefault = true) => createLazyModule(expDefault ? byDisplayName(name) : byDisplayName.byRaw(name));
      findByDisplayNameAll = (name, expDefault = true) => findAllExports(expDefault ? byDisplayName(name) : byDisplayName.byRaw(name));
      findByTypeName = (name, expDefault = true) => findExports(expDefault ? byTypeName(name) : byTypeName.byRaw(name));
      findByTypeNameLazy = (name, expDefault = true) => createLazyModule(expDefault ? byTypeName(name) : byTypeName.byRaw(name));
      findByTypeNameAll = (name, expDefault = true) => findAllExports(expDefault ? byTypeName(name) : byTypeName.byRaw(name));
      findByStoreName = (name) => findExports(byStoreName(name));
      findByStoreNameLazy = (name) => createLazyModule(byStoreName(name));
      findByFilePath = (path, expDefault = false) => findExports(byFilePath(path, expDefault));
      findByFilePathLazy = (path, expDefault = false) => createLazyModule(byFilePath(path, expDefault));
    }
  });

  // shims/depsModule.ts
  var require_depsModule = __commonJS({
    "shims/depsModule.ts"(exports, module) {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_wrappers();
      module.exports = {
        "react": findByPropsLazy("createElement"),
        "react-native": findByPropsLazy("AppRegistry"),
        "util": findByPropsLazy("inspect", "isNullOrUndefined"),
        "moment": findByPropsLazy("isMoment"),
        "chroma-js": findByPropsLazy("brewer"),
        "lodash": findByPropsLazy("forEachRight")
      };
    }
  });

  // globals:react-native
  var require_react_native = __commonJS({
    "globals:react-native"(exports, module) {
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      module.exports = require_depsModule()["react-native"];
    }
  });

  // src/core/vendetta/storage.ts
  function createProxy(target = {}) {
    var emitter = new Emitter();
    var childrens = /* @__PURE__ */ new WeakMap();
    var proxiedChildrenSet = /* @__PURE__ */ new WeakSet();
    function createProxy1(target2, path) {
      return new Proxy(target2, {
        get(target3, prop) {
          if (prop === emitterSymbol)
            return emitter;
          var newPath = [
            ...path,
            prop
          ];
          var value = target3[prop];
          if (value !== void 0 && value !== null) {
            emitter.emit("GET", {
              path: newPath,
              value
            });
            if (typeof value === "object") {
              if (proxiedChildrenSet.has(value))
                return value;
              if (childrens.has(value))
                return childrens.get(value);
              var childrenProxy = createProxy1(value, newPath);
              childrens.set(value, childrenProxy);
              return childrenProxy;
            }
            return value;
          }
          return value;
        },
        set(target3, prop, value) {
          if (typeof value === "object") {
            if (childrens.has(value)) {
              target3[prop] = childrens.get(value);
            } else {
              var childrenProxy = createProxy1(value, [
                ...path,
                prop
              ]);
              childrens.set(value, childrenProxy);
              proxiedChildrenSet.add(value);
              target3[prop] = childrenProxy;
            }
          } else {
            target3[prop] = value;
          }
          emitter.emit("SET", {
            path: [
              ...path,
              prop
            ],
            value: target3[prop]
          });
          return true;
        },
        deleteProperty(target3, prop) {
          var value = typeof target3[prop] === "object" ? childrens.get(target3[prop]) : target3[prop];
          var success = delete target3[prop];
          if (success)
            emitter.emit("DEL", {
              value,
              path: [
                ...path,
                prop
              ]
            });
          return success;
        }
      });
    }
    return {
      proxy: createProxy1(target, []),
      emitter
    };
  }
  function useProxy(storage) {
    var emitter = storage?.[emitterSymbol];
    if (!emitter)
      throw new Error("storage?.[emitterSymbol] is undefined");
    var [, forceUpdate] = React.useReducer((n) => ~n, 0);
    React.useEffect(() => {
      var listener = (event, data) => {
        if (event === "DEL" && data.value === storage)
          return;
        forceUpdate();
      };
      emitter.on("SET", listener);
      emitter.on("DEL", listener);
      return () => {
        emitter.off("SET", listener);
        emitter.off("DEL", listener);
      };
    }, []);
    return storage;
  }
  function createStorage(backend) {
    return _async_to_generator(function* () {
      var data = yield backend.get();
      var { proxy, emitter } = createProxy(data);
      var handler = () => backend.set(proxy);
      emitter.on("SET", handler);
      emitter.on("DEL", handler);
      return proxy;
    })();
  }
  function wrapSync(store) {
    var awaited = void 0;
    var awaitQueue = [];
    var awaitInit = (cb) => awaited ? cb() : awaitQueue.push(cb);
    store.then((v2) => {
      awaited = v2;
      awaitQueue.forEach((cb) => cb());
    });
    return new Proxy({}, {
      ...Object.fromEntries(Object.getOwnPropertyNames(Reflect).map((k) => [
        k,
        (t, ...a) => Reflect[k](awaited ?? t, ...a)
      ])),
      get(target, prop, recv) {
        if (prop === syncAwaitSymbol)
          return awaitInit;
        return Reflect.get(awaited ?? target, prop, recv);
      }
    });
  }
  function awaitStorage(...stores) {
    return Promise.all(stores.map((store) => new Promise((res) => store[syncAwaitSymbol](res))));
  }
  var import_react_native, emitterSymbol, syncAwaitSymbol, ILLEGAL_CHARS_REGEX, filePathFixer, getMMKVPath, purgeStorage, createMMKVBackend, createFileBackend;
  var init_storage = __esm({
    "src/core/vendetta/storage.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_async_to_generator();
      init_Emitter();
      init_modules();
      import_react_native = __toESM(require_react_native());
      emitterSymbol = Symbol.for("vendetta.storage.emitter");
      syncAwaitSymbol = Symbol.for("vendetta.storage.accessor");
      ILLEGAL_CHARS_REGEX = /[<>:"/\\|?*]/g;
      filePathFixer = (file) => import_react_native.Platform.select({
        default: file,
        ios: NativeFileModule.saveFileToGallery ? file : `Documents/${file}`
      });
      getMMKVPath = (name) => {
        if (ILLEGAL_CHARS_REGEX.test(name)) {
          name = name.replace(ILLEGAL_CHARS_REGEX, "-").replace(/-+/g, "-");
        }
        return `vd_mmkv/${name}`;
      };
      purgeStorage = (store) => _async_to_generator(function* () {
        if (yield NativeCacheModule.getItem(store)) {
          NativeCacheModule.removeItem(store);
        }
        var mmkvPath = getMMKVPath(store);
        if (yield NativeFileModule.fileExists(`${NativeFileModule.getConstants().DocumentsDirPath}/${mmkvPath}`)) {
          yield NativeFileModule.removeFile?.("documents", mmkvPath);
        }
      })();
      createMMKVBackend = (store, defaultData = {}) => {
        var mmkvPath = getMMKVPath(store);
        var defaultStr = JSON.stringify(defaultData);
        return createFileBackend(mmkvPath, defaultData, (() => _async_to_generator(function* () {
          var path = `${NativeFileModule.getConstants().DocumentsDirPath}/${mmkvPath}`;
          if (yield NativeFileModule.fileExists(path))
            return;
          var oldData = (yield NativeCacheModule.getItem(store)) ?? defaultStr;
          if (oldData === "!!LARGE_VALUE!!") {
            var cachePath = `${NativeFileModule.getConstants().CacheDirPath}/mmkv/${store}`;
            if (yield NativeFileModule.fileExists(cachePath)) {
              oldData = yield NativeFileModule.readFile(cachePath, "utf8");
            } else {
              console.log(`${store}: Experienced data loss :(`);
              oldData = defaultStr;
            }
          }
          try {
            JSON.parse(oldData);
          } catch (e) {
            console.error(`${store} had an unparseable data while migrating`);
            oldData = defaultStr;
          }
          yield NativeFileModule.writeFile("documents", filePathFixer(mmkvPath), oldData, "utf8");
          if ((yield NativeCacheModule.getItem(store)) !== null) {
            NativeCacheModule.removeItem(store);
            console.log(`Successfully migrated ${store} store from MMKV storage to fs`);
          }
        })())());
      };
      createFileBackend = (file, defaultData = {}, migratePromise) => {
        return {
          get: () => _async_to_generator(function* () {
            yield migratePromise;
            var path = `${NativeFileModule.getConstants().DocumentsDirPath}/${file}`;
            if (yield NativeFileModule.fileExists(path)) {
              var content = yield NativeFileModule.readFile(path, "utf8");
              try {
                return JSON.parse(content);
              } catch (e) {
              }
            }
            yield NativeFileModule.writeFile("documents", filePathFixer(file), JSON.stringify(defaultData), "utf8");
            return JSON.parse(yield NativeFileModule.readFile(path, "utf8"));
          })(),
          set: (data) => _async_to_generator(function* () {
            yield migratePromise;
            yield NativeFileModule.writeFile("documents", filePathFixer(file), JSON.stringify(data), "utf8");
          })()
        };
      };
    }
  });

  // node_modules/@gullerya/object-observer/dist/object-observer.min.js
  var m, x, E, T, K, c, $, N, Y, I, B, D, R, z, y, g, q, H, G, J, F, P, L, C, Q, X, Z, _, b, S, V, U, W, v;
  var init_object_observer_min = __esm({
    "node_modules/@gullerya/object-observer/dist/object-observer.min.js"() {
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_call_super();
      init_class_call_check();
      init_create_class();
      init_inherits();
      m = "insert";
      x = "update";
      E = "delete";
      T = "reverse";
      K = "shuffle";
      c = Symbol.for("object-observer-meta-key-0");
      $ = {
        async: 1
      };
      N = (o) => {
        if (!o || typeof o != "object")
          return null;
        var t = {}, e = [];
        for (var [r, n] of Object.entries(o))
          if (r === "path") {
            if (typeof n != "string" || n === "")
              throw new Error('"path" option, if/when provided, MUST be a non-empty string');
            t[r] = n;
          } else if (r === "pathsOf") {
            if (o.path)
              throw new Error('"pathsOf" option MAY NOT be specified together with "path" option');
            if (typeof n != "string")
              throw new Error('"pathsOf" option, if/when provided, MUST be a string (MAY be empty)');
            t[r] = o.pathsOf.split(".").filter(Boolean);
          } else if (r === "pathsFrom") {
            if (o.path || o.pathsOf)
              throw new Error('"pathsFrom" option MAY NOT be specified together with "path"/"pathsOf" option/s');
            if (typeof n != "string" || n === "")
              throw new Error('"pathsFrom" option, if/when provided, MUST be a non-empty string');
            t[r] = n;
          } else
            e.push(r);
        if (e.length)
          throw new Error(`'${e.join(", ")}' is/are not a valid observer option/s`);
        return t;
      };
      Y = (o, t, e) => {
        var r = {};
        r[c] = t;
        for (var n in o)
          r[n] = g(o[n], n, t, e);
        return r;
      };
      I = (o, t, e) => {
        var r = o.length;
        var n = new Array(r);
        n[c] = t;
        for (var i = 0; i < r; i++)
          n[i] = g(o[i], i, t, e);
        return n;
      };
      B = (o, t) => (o[c] = t, o);
      D = (o, t) => {
        if (o === null)
          return t;
        var e = t;
        if (o.path) {
          var r = o.path;
          e = t.filter((n2) => n2.path.join(".") === r);
        } else if (o.pathsOf) {
          var r1 = o.pathsOf, n = r1.join(".");
          e = t.filter((i) => (i.path.length === r1.length + 1 || i.path.length === r1.length && (i.type === T || i.type === K)) && i.path.join(".").startsWith(n));
        } else if (o.pathsFrom) {
          var r2 = o.pathsFrom;
          e = t.filter((n2) => n2.path.join(".").startsWith(r2));
        }
        return e;
      };
      R = (o, t) => {
        try {
          o(t);
        } catch (e) {
          console.error(`failed to notify listener ${o} with ${t}`, e);
        }
      };
      z = function z2() {
        var t = this.batches;
        this.batches = [];
        for (var [e, r] of t)
          R(e, r);
      };
      y = (o, t) => {
        var e = o, r, n, i, l, h, s;
        var u = t.length;
        do {
          for (r = e.options.async, n = e.observers, s = n.length; s--; )
            if ([i, l] = n[s], h = D(l, t), h.length)
              if (r) {
                e.batches.length === 0 && queueMicrotask(z.bind(e));
                var a = void 0;
                for (var p of e.batches)
                  if (p[0] === i) {
                    a = p;
                    break;
                  }
                a || (a = [
                  i,
                  []
                ], e.batches.push(a)), Array.prototype.push.apply(a[1], h);
              } else
                R(i, h);
          var f = e.parent;
          if (f) {
            for (var a1 = 0; a1 < u; a1++) {
              var p1 = t[a1];
              t[a1] = new b(p1.type, [
                e.ownKey,
                ...p1.path
              ], p1.value, p1.oldValue, p1.object);
            }
            e = f;
          } else
            e = null;
        } while (e);
      };
      g = (o, t, e, r) => r !== void 0 && r.has(o) ? null : typeof o != "object" || o === null ? o : Array.isArray(o) ? new U({
        target: o,
        ownKey: t,
        parent: e,
        visited: r
      }).proxy : ArrayBuffer.isView(o) ? new W({
        target: o,
        ownKey: t,
        parent: e
      }).proxy : o instanceof Date ? o : new V({
        target: o,
        ownKey: t,
        parent: e,
        visited: r
      }).proxy;
      q = function q2() {
        var t = this[c], e = t.target, r = e.length - 1;
        var n = e.pop();
        if (n && typeof n == "object") {
          var l = n[c];
          l && (n = l.detach());
        }
        var i = [
          new b(E, [
            r
          ], void 0, n, this)
        ];
        return y(t, i), n;
      };
      H = function H2() {
        var t = this[c], e = t.target, r = arguments.length, n = new Array(r), i = e.length;
        for (var s = 0; s < r; s++)
          n[s] = g(arguments[s], i + s, t);
        var l = Reflect.apply(e.push, e, n), h = [];
        for (var s1 = i, u = e.length; s1 < u; s1++)
          h[s1 - i] = new b(m, [
            s1
          ], e[s1], void 0, this);
        return y(t, h), l;
      };
      G = function G2() {
        var t = this[c], e = t.target;
        var r, n, i, l, h;
        for (r = e.shift(), r && typeof r == "object" && (h = r[c], h && (r = h.detach())), n = 0, i = e.length; n < i; n++)
          l = e[n], l && typeof l == "object" && (h = l[c], h && (h.ownKey = n));
        var s = [
          new b(E, [
            0
          ], void 0, r, this)
        ];
        return y(t, s), r;
      };
      J = function J2() {
        var t = this[c], e = t.target, r = arguments.length, n = new Array(r);
        for (var s = 0; s < r; s++)
          n[s] = g(arguments[s], s, t);
        var i = Reflect.apply(e.unshift, e, n);
        for (var s1 = 0, u = e.length, f; s1 < u; s1++)
          if (f = e[s1], f && typeof f == "object") {
            var a = f[c];
            a && (a.ownKey = s1);
          }
        var l = n.length, h = new Array(l);
        for (var s2 = 0; s2 < l; s2++)
          h[s2] = new b(m, [
            s2
          ], e[s2], void 0, this);
        return y(t, h), i;
      };
      F = function F2() {
        var t = this[c], e = t.target;
        var r, n, i;
        for (e.reverse(), r = 0, n = e.length; r < n; r++)
          if (i = e[r], i && typeof i == "object") {
            var h = i[c];
            h && (h.ownKey = r);
          }
        var l = [
          new b(T, [], void 0, void 0, this)
        ];
        return y(t, l), this;
      };
      P = function P2(t) {
        var e = this[c], r = e.target;
        var n, i, l;
        for (r.sort(t), n = 0, i = r.length; n < i; n++)
          if (l = r[n], l && typeof l == "object") {
            var s = l[c];
            s && (s.ownKey = n);
          }
        var h = [
          new b(K, [], void 0, void 0, this)
        ];
        return y(e, h), this;
      };
      L = function L2(t, e, r) {
        var n = this[c], i = n.target, l = [], h = i.length, s = i.slice(0);
        if (e = e === void 0 ? 0 : e < 0 ? Math.max(h + e, 0) : Math.min(e, h), r = r === void 0 ? h : r < 0 ? Math.max(h + r, 0) : Math.min(r, h), e < h && r > e) {
          i.fill(t, e, r);
          var u;
          for (var f = e, a, p; f < r; f++)
            a = i[f], i[f] = g(a, f, n), f in s ? (p = s[f], p && typeof p == "object" && (u = p[c], u && (p = u.detach())), l.push(new b(x, [
              f
            ], i[f], p, this))) : l.push(new b(m, [
              f
            ], i[f], void 0, this));
          y(n, l);
        }
        return this;
      };
      C = function C2(t, e, r) {
        var n = this[c], i = n.target, l = i.length;
        t = t < 0 ? Math.max(l + t, 0) : t, e = e === void 0 ? 0 : e < 0 ? Math.max(l + e, 0) : Math.min(e, l), r = r === void 0 ? l : r < 0 ? Math.max(l + r, 0) : Math.min(r, l);
        var h = Math.min(r - e, l - t);
        if (t < l && t !== e && h > 0) {
          var s = i.slice(0), u = [];
          i.copyWithin(t, e, r);
          for (var f = t, a, p, O; f < t + h; f++)
            a = i[f], a && typeof a == "object" && (a = g(a, f, n), i[f] = a), p = s[f], p && typeof p == "object" && (O = p[c], O && (p = O.detach())), !(typeof a != "object" && a === p) && u.push(new b(x, [
              f
            ], a, p, this));
          y(n, u);
        }
        return this;
      };
      Q = function Q2() {
        var t = this[c], e = t.target, r = arguments.length, n = new Array(r), i = e.length;
        for (var w = 0; w < r; w++)
          n[w] = g(arguments[w], w, t);
        var l = r === 0 ? 0 : n[0] < 0 ? i + n[0] : n[0], h = r < 2 ? i - l : n[1], s = Math.max(r - 2, 0), u = Reflect.apply(e.splice, e, n), f = e.length;
        var a;
        for (var w1 = 0, A; w1 < f; w1++)
          A = e[w1], A && typeof A == "object" && (a = A[c], a && (a.ownKey = w1));
        var p, O, j;
        for (p = 0, O = u.length; p < O; p++)
          j = u[p], j && typeof j == "object" && (a = j[c], a && (u[p] = a.detach()));
        var M = [];
        var d;
        for (d = 0; d < h; d++)
          d < s ? M.push(new b(x, [
            l + d
          ], e[l + d], u[d], this)) : M.push(new b(E, [
            l + d
          ], void 0, u[d], this));
        for (; d < s; d++)
          M.push(new b(m, [
            l + d
          ], e[l + d], void 0, this));
        return y(t, M), u;
      };
      X = function X2(t, e) {
        var r = this[c], n = r.target, i = t.length, l = n.slice(0);
        e = e || 0, n.set(t, e);
        var h = new Array(i);
        for (var s = e; s < i + e; s++)
          h[s - e] = new b(x, [
            s
          ], n[s], l[s], this);
        y(r, h);
      };
      Z = {
        pop: q,
        push: H,
        shift: G,
        unshift: J,
        reverse: F,
        sort: P,
        fill: L,
        copyWithin: C,
        splice: Q
      };
      _ = {
        reverse: F,
        sort: P,
        fill: L,
        copyWithin: C,
        set: X
      };
      b = function b2(t, e, r, n, i) {
        "use strict";
        _class_call_check(this, b2);
        this.type = t, this.path = e, this.value = r, this.oldValue = n, this.object = i;
      };
      S = /* @__PURE__ */ function() {
        "use strict";
        function S2(t, e) {
          _class_call_check(this, S2);
          var { target: r, parent: n, ownKey: i, visited: l = /* @__PURE__ */ new Set() } = t;
          n && i !== void 0 ? (this.parent = n, this.ownKey = i) : (this.parent = null, this.ownKey = null), l.add(r);
          var h = e(r, this, l);
          l.delete(r), this.observers = [], this.revocable = Proxy.revocable(h, this), this.proxy = this.revocable.proxy, this.target = h, this.options = this.processOptions(t.options), this.options.async && (this.batches = []);
        }
        _create_class(S2, [
          {
            key: "processOptions",
            value: function processOptions(t) {
              if (t) {
                if (typeof t != "object")
                  throw new Error(`Observable options if/when provided, MAY only be an object, got '${t}'`);
                var e = Object.keys(t).filter((r) => !(r in $));
                if (e.length)
                  throw new Error(`'${e.join(", ")}' is/are not a valid Observable option/s`);
                return Object.assign({}, t);
              } else
                return {};
            }
          },
          {
            key: "detach",
            value: function detach() {
              return this.parent = null, this.target;
            }
          },
          {
            key: "set",
            value: function set(t, e, r) {
              var n = t[e];
              if (r !== n) {
                var i = g(r, e, this);
                if (t[e] = i, n && typeof n == "object") {
                  var h = n[c];
                  h && (n = h.detach());
                }
                var l = n === void 0 ? [
                  new b(m, [
                    e
                  ], i, void 0, this.proxy)
                ] : [
                  new b(x, [
                    e
                  ], i, n, this.proxy)
                ];
                y(this, l);
              }
              return true;
            }
          },
          {
            key: "deleteProperty",
            value: function deleteProperty(t, e) {
              var r = t[e];
              if (delete t[e], r && typeof r == "object") {
                var i = r[c];
                i && (r = i.detach());
              }
              var n = [
                new b(E, [
                  e
                ], void 0, r, this.proxy)
              ];
              return y(this, n), true;
            }
          }
        ]);
        return S2;
      }();
      V = /* @__PURE__ */ function(S2) {
        "use strict";
        _inherits(V2, S2);
        function V2(t) {
          _class_call_check(this, V2);
          return _call_super(this, V2, [
            t,
            Y
          ]);
        }
        return V2;
      }(S);
      U = /* @__PURE__ */ function(S2) {
        "use strict";
        _inherits(U2, S2);
        function U2(t) {
          _class_call_check(this, U2);
          return _call_super(this, U2, [
            t,
            I
          ]);
        }
        _create_class(U2, [
          {
            key: "get",
            value: function get(t, e) {
              return Z[e] || t[e];
            }
          }
        ]);
        return U2;
      }(S);
      W = /* @__PURE__ */ function(S2) {
        "use strict";
        _inherits(W2, S2);
        function W2(t) {
          _class_call_check(this, W2);
          return _call_super(this, W2, [
            t,
            B
          ]);
        }
        _create_class(W2, [
          {
            key: "get",
            value: function get(t, e) {
              return _[e] || t[e];
            }
          }
        ]);
        return W2;
      }(S);
      v = Object.freeze({
        from: (o, t) => {
          if (!o || typeof o != "object")
            throw new Error("observable MAY ONLY be created from a non-null object");
          if (o[c])
            return o;
          if (Array.isArray(o))
            return new U({
              target: o,
              ownKey: null,
              parent: null,
              options: t
            }).proxy;
          if (ArrayBuffer.isView(o))
            return new W({
              target: o,
              ownKey: null,
              parent: null,
              options: t
            }).proxy;
          if (o instanceof Date)
            throw new Error(`${o} found to be one of a non-observable types`);
          return new V({
            target: o,
            ownKey: null,
            parent: null,
            options: t
          }).proxy;
        },
        isObservable: (o) => !!(o && o[c]),
        observe: (o, t, e) => {
          if (!v.isObservable(o))
            throw new Error("invalid observable parameter");
          if (typeof t != "function")
            throw new Error(`observer MUST be a function, got '${t}'`);
          var r = o[c].observers;
          r.some((n) => n[0] === t) ? console.warn("observer may be bound to an observable only once; will NOT rebind") : r.push([
            t,
            N(e)
          ]);
        },
        unobserve: (o, ...t) => {
          if (!v.isObservable(o))
            throw new Error("invalid observable parameter");
          var e = o[c].observers;
          var r = e.length;
          if (r) {
            if (!t.length) {
              e.splice(0);
              return;
            }
            for (; r; )
              t.indexOf(e[--r][0]) >= 0 && e.splice(r, 1);
          }
        }
      });
    }
  });

  // src/lib/api/storage/index.ts
  var storage_exports = {};
  __export(storage_exports, {
    awaitStorage: () => awaitStorage2,
    createStorage: () => createStorage2,
    createStorageAndCallback: () => createStorageAndCallback,
    createStorageAsync: () => createStorageAsync,
    getPreloadedStorage: () => getPreloadedStorage,
    preloadStorageIfExists: () => preloadStorageIfExists,
    purgeStorage: () => purgeStorage2,
    updateStorage: () => updateStorage,
    useObservable: () => useObservable
  });
  function createFileBackend2(filePath) {
    var write = debounce((data) => {
      writeFile(filePath, JSON.stringify(data));
    }, 500);
    return {
      get: () => _async_to_generator(function* () {
        try {
          return JSON.parse(yield readFile(filePath));
        } catch (e) {
          throw new Error(`Failed to parse storage from '${filePath}'`, {
            cause: e
          });
        }
      })(),
      set: (data) => _async_to_generator(function* () {
        if (!data || typeof data !== "object") {
          throw new Error("data needs to be an object");
        }
        write(data);
      })(),
      exists: () => _async_to_generator(function* () {
        return yield fileExists(filePath);
      })()
    };
  }
  function useObservable(observables, opts) {
    if (observables.some((o) => o?.[storageInitErrorSymbol]))
      throw new Error("An error occured while initializing the storage");
    if (observables.some((o) => !v.isObservable(o))) {
      throw new Error("Argument passed isn't an Observable");
    }
    var [, forceUpdate] = React.useReducer((n) => ~n, 0);
    React.useEffect(() => {
      var listener = () => forceUpdate();
      observables.forEach((o) => v.observe(o, listener, opts));
      return () => {
        observables.forEach((o) => v.unobserve(o, listener));
      };
    }, []);
  }
  function updateStorage(path, value) {
    return _async_to_generator(function* () {
      _loadedStorage[path] = value;
      createFileBackend2(path).set(value);
    })();
  }
  function createStorageAndCallback(path, cb, { dflt = {}, nullIfEmpty = false } = {}) {
    var emitter;
    var callback = (data) => {
      var proxy = new Proxy(v.from(data), {
        get(target, prop, receiver) {
          if (prop === Symbol.for("vendetta.storage.emitter")) {
            if (emitter)
              return emitter;
            emitter = new Emitter();
            v.observe(target, (changes) => {
              for (var change of changes) {
                emitter.emit(change.type !== "delete" ? "SET" : "DEL", {
                  path: change.path,
                  value: change.value
                });
              }
            });
            return emitter;
          }
          return Reflect.get(target, prop, receiver);
        }
      });
      var handler = () => backend.set(proxy);
      v.observe(proxy, handler);
      cb(proxy);
    };
    var backend = createFileBackend2(path);
    if (_loadedStorage[path]) {
      callback(_loadedStorage[path]);
    } else {
      backend.exists().then((exists) => _async_to_generator(function* () {
        if (!exists) {
          if (nullIfEmpty) {
            callback(_loadedStorage[path] = null);
          } else {
            _loadedStorage[path] = dflt;
            yield backend.set(dflt);
            callback(dflt);
          }
        } else {
          callback(_loadedStorage[path] = yield backend.get());
        }
      })());
    }
  }
  function createStorageAsync(_0) {
    return _async_to_generator(function* (path, opts = {}) {
      return new Promise((r) => createStorageAndCallback(path, r, opts));
    }).apply(this, arguments);
  }
  function preloadStorageIfExists(path) {
    return _async_to_generator(function* () {
      if (_loadedStorage[path])
        return true;
      var backend = createFileBackend2(path);
      if (yield backend.exists()) {
        _loadedStorage[path] = yield backend.get();
        return true;
      }
      return false;
    })();
  }
  function purgeStorage2(path) {
    return _async_to_generator(function* () {
      yield removeFile(path);
      delete _loadedStorage[path];
    })();
  }
  function awaitStorage2(...proxies) {
    return Promise.all(proxies.map((proxy) => proxy[storagePromiseSymbol]));
  }
  function getPreloadedStorage(path) {
    return _loadedStorage[path];
  }
  var storageInitErrorSymbol, storagePromiseSymbol, _loadedStorage, createStorage2;
  var init_storage2 = __esm({
    "src/lib/api/storage/index.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_async_to_generator();
      init_Emitter();
      init_object_observer_min();
      init_fs();
      init_dist();
      storageInitErrorSymbol = Symbol.for("bunny.storage.initError");
      storagePromiseSymbol = Symbol.for("bunny.storage.promise");
      _loadedStorage = {};
      createStorage2 = (path, opts = {}) => {
        var promise = new Promise((r) => resolvePromise = r);
        var awaited, resolved, error, resolvePromise;
        createStorageAndCallback(path, (proxy) => {
          awaited = proxy;
          resolved = true;
          resolvePromise();
        }, opts);
        var check = () => {
          if (resolved)
            return true;
          throw new Error(`Attempted to access storage without initializing: ${path}`);
        };
        return new Proxy({}, {
          ...Object.fromEntries(Object.getOwnPropertyNames(Reflect).map((k) => [
            k,
            (t, ...a) => {
              return check() && Reflect[k](awaited, ...a);
            }
          ])),
          get(target, prop, recv) {
            if (prop === storageInitErrorSymbol)
              return error;
            if (prop === storagePromiseSymbol)
              return promise;
            return check() && Reflect.get(awaited ?? target, prop, recv);
          }
        });
      };
    }
  });

  // src/lib/utils/constants.ts
  var constants_exports = {};
  __export(constants_exports, {
    BUNNY_PROXY_PREFIX: () => BUNNY_PROXY_PREFIX,
    CODEBERG: () => CODEBERG,
    DISCORD_SERVER: () => DISCORD_SERVER,
    GITHUB: () => GITHUB,
    HTTP_REGEX: () => HTTP_REGEX,
    HTTP_REGEX_MULTI: () => HTTP_REGEX_MULTI,
    CLOUDCORD_DISCORD_SERVER_ID: () => CLOUDCORD_DISCORD_SERVER_ID,
    CLOUDCORD_PLUGINS_CHANNEL_ID: () => CLOUDCORD_PLUGINS_CHANNEL_ID,
    CLOUDCORD_THEMES_CHANNEL_ID: () => CLOUDCORD_THEMES_CHANNEL_ID,
    NEXPID_PLUGINS_REPO_URL: () => NEXPID_PLUGINS_REPO_URL,
    OFFICIAL_PLUGINS_REPO_URL: () => OFFICIAL_PLUGINS_REPO_URL,
    VD_DISCORD_SERVER_ID: () => VD_DISCORD_SERVER_ID,
    VD_PLUGINS_CHANNEL_ID: () => VD_PLUGINS_CHANNEL_ID,
    VD_PROXY_PREFIX: () => VD_PROXY_PREFIX,
    VD_THEMES_CHANNEL_ID: () => VD_THEMES_CHANNEL_ID
  });
  var DISCORD_SERVER, CODEBERG, GITHUB, HTTP_REGEX, HTTP_REGEX_MULTI, BUNNY_PROXY_PREFIX, NEXPID_PLUGINS_REPO_URL, OFFICIAL_PLUGINS_REPO_URL, VD_PROXY_PREFIX, VD_DISCORD_SERVER_ID, VD_PLUGINS_CHANNEL_ID, VD_THEMES_CHANNEL_ID, CLOUDCORD_DISCORD_SERVER_ID, CLOUDCORD_PLUGINS_CHANNEL_ID, CLOUDCORD_THEMES_CHANNEL_ID;
  var init_constants = __esm({
    "src/lib/utils/constants.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      DISCORD_SERVER = "https://discord.gg/5naTPJYemX";
      CODEBERG = "";
      GITHUB = "https://github.com/xohus/cloudcord";
      HTTP_REGEX = /^https?:\/\/(?:www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_+.~#?&/=]*)$/;
      HTTP_REGEX_MULTI = /https?:\/\/(?:www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_+.~#?&//=]*)/g;
      BUNNY_PROXY_PREFIX = "https://bn-plugins.github.io/vd-proxy";
      NEXPID_PLUGINS_REPO_URL = "https://revenge.nexpid.xyz";
      OFFICIAL_PLUGINS_REPO_URL = "";
      VD_PROXY_PREFIX = "https://vd-plugins.github.io/proxy";
      VD_DISCORD_SERVER_ID = "1015931589865246730";
      VD_PLUGINS_CHANNEL_ID = "1091880384561684561";
      VD_THEMES_CHANNEL_ID = "1091880434939482202";
      CLOUDCORD_DISCORD_SERVER_ID = "1368145952266911755";
      CLOUDCORD_PLUGINS_CHANNEL_ID = "1432796541210333284";
      CLOUDCORD_THEMES_CHANNEL_ID = "1408405946434195540";
    }
  });

  // src/lib/utils/cyrb64.ts
  function cyrb64(str, seed = 0) {
    var h1 = 3735928559 ^ seed, h2 = 1103547991 ^ seed;
    for (var i = 0, ch; i < str.length; i++) {
      ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ h1 >>> 16, 2246822507);
    h1 ^= Math.imul(h2 ^ h2 >>> 13, 3266489909);
    h2 = Math.imul(h2 ^ h2 >>> 16, 2246822507);
    h2 ^= Math.imul(h1 ^ h1 >>> 13, 3266489909);
    return [
      h2 >>> 0,
      h1 >>> 0
    ];
  }
  function cyrb64Hash(str, seed = 0) {
    var [h2, h1] = cyrb64(str, seed);
    return h2.toString(36).padStart(7, "0") + h1.toString(36).padStart(7, "0");
  }
  var init_cyrb64 = __esm({
    "src/lib/utils/cyrb64.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
    }
  });

  // src/lib/utils/findInReactTree.ts
  function findInReactTree(tree, filter) {
    return findInTree(tree, filter, {
      walkable: [
        "props",
        "children",
        "child",
        "sibling"
      ]
    });
  }
  var init_findInReactTree = __esm({
    "src/lib/utils/findInReactTree.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_utils();
    }
  });

  // src/lib/utils/findInTree.ts
  function treeSearch(tree, filter, opts, depth) {
    if (depth > opts.maxDepth)
      return;
    if (!tree)
      return;
    try {
      if (filter(tree))
        return tree;
    } catch (e) {
    }
    if (Array.isArray(tree)) {
      for (var item of tree) {
        if (typeof item !== "object" || item === null)
          continue;
        try {
          var found = treeSearch(item, filter, opts, depth + 1);
          if (found)
            return found;
        } catch (e) {
        }
      }
    } else if (typeof tree === "object") {
      for (var key of Object.keys(tree)) {
        if (typeof tree[key] !== "object" || tree[key] === null)
          continue;
        if (opts.walkable.length && !opts.walkable.includes(key))
          continue;
        if (opts.ignore.includes(key))
          continue;
        try {
          var found1 = treeSearch(tree[key], filter, opts, depth + 1);
          if (found1)
            return found1;
        } catch (e) {
        }
      }
    }
  }
  function findInTree(tree, filter, { walkable = [], ignore = [], maxDepth = 100 } = {}) {
    return treeSearch(tree, filter, {
      walkable,
      ignore,
      maxDepth
    }, 0);
  }
  var init_findInTree = __esm({
    "src/lib/utils/findInTree.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
    }
  });

  // src/lib/utils/hookDefineProperty.ts
  function hookDefineProperty(target, property, cb) {
    var targetAsAny = target;
    if (property in target) {
      return void cb(targetAsAny[property]);
    }
    var value;
    Object.defineProperty(targetAsAny, property, {
      get: () => value,
      set(v2) {
        value = cb(v2) ?? v2;
      },
      configurable: true,
      enumerable: false
    });
    return () => {
      delete targetAsAny[property];
      targetAsAny[property] = value;
    };
  }
  var init_hookDefineProperty = __esm({
    "src/lib/utils/hookDefineProperty.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
    }
  });

  // src/lib/utils/invariant.ts
  function invariant(condition, message) {
    if (condition)
      return;
    var resolvedMessage = typeof message === "function" ? message() : message;
    var prefix = "[Invariant Violation]";
    var value = resolvedMessage ? `${prefix}: ${resolvedMessage}` : prefix;
    throw new Error(value);
  }
  var init_invariant = __esm({
    "src/lib/utils/invariant.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
    }
  });

  // src/lib/utils/logger.ts
  var logger_exports = {};
  __export(logger_exports, {
    LoggerClass: () => LoggerClass,
    connectToDebugger: () => connectToDebugger,
    disconnectFromDebugger: () => disconnectFromDebugger,
    isConnectedToDebugger: () => isConnectedToDebugger,
    logger: () => logger
  });
  function serializeMessage(msg) {
    return JSON.stringify(msg);
  }
  function sendLog(level, ...args) {
    if (socket?.readyState === WebSocket.OPEN) {
      var message = {
        type: "log",
        data: {
          level,
          message: args
        }
      };
      socket.send(serializeMessage(message));
    }
  }
  function patchConsoleAndLogger() {
    originalConsoleLog = console.log;
    console.log = function(...args) {
      originalConsoleLog.apply(console, args);
      sendLog("default", ...args);
    };
    originalConsoleError = console.error;
    console.error = function(...args) {
      originalConsoleError.apply(console, args);
      sendLog("error", ...args);
    };
    originalConsoleWarn = console.warn;
    console.warn = function(...args) {
      originalConsoleWarn.apply(console, args);
      sendLog("warn", ...args);
    };
    if (logger) {
      originalLoggerLog = logger.log;
      logger.log = function(...args) {
        originalLoggerLog.apply(logger, args);
        sendLog("default", ...args);
      };
      originalLoggerError = logger.error;
      logger.error = function(...args) {
        originalLoggerError.apply(logger, args);
        sendLog("error", ...args);
      };
      originalLoggerWarn = logger.warn;
      logger.warn = function(...args) {
        originalLoggerWarn.apply(logger, args);
        sendLog("warn", ...args);
      };
    }
  }
  function unpatchConsoleAndLogger() {
    if (originalConsoleLog) {
      console.log = originalConsoleLog;
      originalConsoleLog = void 0;
    }
    if (originalConsoleError) {
      console.error = originalConsoleError;
      originalConsoleError = void 0;
    }
    if (originalConsoleWarn) {
      console.warn = originalConsoleWarn;
      originalConsoleWarn = void 0;
    }
    if (logger) {
      if (originalLoggerLog) {
        logger.log = originalLoggerLog;
        originalLoggerLog = void 0;
      }
      if (originalLoggerError) {
        logger.error = originalLoggerError;
        originalLoggerError = void 0;
      }
      if (originalLoggerWarn) {
        logger.warn = originalLoggerWarn;
        originalLoggerWarn = void 0;
      }
    }
  }
  function connectToDebugger(url2) {
    if (socket !== void 0 && socket.readyState !== WebSocket.CLOSED) {
      unpatchConsoleAndLogger();
      socket.close();
    }
    if (!url2) {
      console.error("Invalid debugger URL!");
      return;
    }
    try {
      socket = new WebSocket(`ws://${url2}`);
      socket.addEventListener("open", () => {
        console.log("Connected to debugger.");
        var hello = {
          type: "hello",
          data: {
            version: VERSION
          }
        };
        socket?.send(serializeMessage(hello));
        patchConsoleAndLogger();
      });
      socket.addEventListener("message", (message) => {
        try {
          var data = JSON.parse(message.data);
          if (data.type === "run" && data.data?.code) {
            try {
              (0, eval)(data.data.code);
            } catch (e) {
              console.error("Error executing remote code:", e);
            }
          }
        } catch (e) {
          console.error("Error processing message:", e);
        }
      });
      socket.addEventListener("close", () => {
        console.log("Disconnected from debugger.");
        unpatchConsoleAndLogger();
      });
      socket.addEventListener("error", (err) => {
        console.error(`Debugger error: ${err.message}`);
        unpatchConsoleAndLogger();
      });
    } catch (e) {
      console.error("Failed to connect to debugger:", e);
    }
  }
  function disconnectFromDebugger() {
    if (socket) {
      unpatchConsoleAndLogger();
      socket.close();
      socket = void 0;
    }
  }
  function isConnectedToDebugger() {
    return socket?.readyState === WebSocket.OPEN;
  }
  var LoggerClass, logger, socket, originalConsoleLog, originalConsoleError, originalConsoleWarn, originalLoggerLog, originalLoggerError, originalLoggerWarn, VERSION;
  var init_logger = __esm({
    "src/lib/utils/logger.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_wrappers();
      LoggerClass = findByNameLazy("Logger");
      logger = new LoggerClass("CloudCord");
      VERSION = 1;
    }
  });

  // src/lib/utils/safeFetch.ts
  function safeFetch(input, options, timeout = 1e4) {
    return _async_to_generator(function* () {
      var req = yield fetch(input, {
        signal: timeoutSignal(timeout),
        ...options
      });
      if (!req.ok)
        throw new Error(`Request returned non-ok: ${req.status} ${req.statusText}`);
      return req;
    })();
  }
  function timeoutSignal(ms) {
    var controller = new AbortController();
    setTimeout(() => controller.abort(`Timed out after ${ms}ms`), ms);
    return controller.signal;
  }
  var init_safeFetch = __esm({
    "src/lib/utils/safeFetch.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_async_to_generator();
    }
  });

  // src/lib/utils/index.ts
  var utils_exports = {};
  __export(utils_exports, {
    constants: () => constants_exports,
    cyrb64: () => cyrb64,
    findInReactTree: () => findInReactTree,
    findInTree: () => findInTree,
    hookDefineProperty: () => hookDefineProperty,
    invariant: () => invariant,
    lazy: () => lazy_exports,
    logger: () => logger_exports,
    safeFetch: () => safeFetch
  });
  var init_utils = __esm({
    "src/lib/utils/index.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_constants();
      init_cyrb64();
      init_findInReactTree();
      init_findInTree();
      init_hookDefineProperty();
      init_invariant();
      init_lazy();
      init_logger();
      init_safeFetch();
    }
  });

  // src/lib/addons/themes/colors/patches/background.tsx
  function patchChatBackground() {
    return () => {
    };
  }
  var init_background = __esm({
    "src/lib/addons/themes/colors/patches/background.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
    }
  });

  // src/metro/common/components.ts
  var components_exports = {};
  __export(components_exports, {
    ActionSheet: () => ActionSheet,
    ActionSheetRow: () => ActionSheetRow,
    AlertActionButton: () => AlertActionButton,
    AlertActions: () => AlertActions,
    AlertModal: () => AlertModal,
    Avatar: () => Avatar,
    AvatarPile: () => AvatarPile,
    BottomSheetTitleHeader: () => BottomSheetTitleHeader,
    Button: () => Button,
    Card: () => Card,
    CompatButton: () => CompatButton,
    CompatSegmentedControl: () => CompatSegmentedControl,
    ContextMenu: () => ContextMenu,
    FlashList: () => FlashList,
    FloatingActionButton: () => FloatingActionButton,
    FormCheckbox: () => FormCheckbox,
    FormRadio: () => FormRadio,
    FormSwitch: () => FormSwitch,
    Forms: () => Forms,
    HelpMessage: () => HelpMessage,
    IconButton: () => IconButton,
    LegacyAlert: () => LegacyAlert,
    LegacyForm: () => LegacyForm,
    LegacyFormArrow: () => LegacyFormArrow,
    LegacyFormCTA: () => LegacyFormCTA,
    LegacyFormCTAButton: () => LegacyFormCTAButton,
    LegacyFormCardSection: () => LegacyFormCardSection,
    LegacyFormCheckbox: () => LegacyFormCheckbox,
    LegacyFormCheckboxRow: () => LegacyFormCheckboxRow,
    LegacyFormCheckmark: () => LegacyFormCheckmark,
    LegacyFormDivider: () => LegacyFormDivider,
    LegacyFormHint: () => LegacyFormHint,
    LegacyFormIcon: () => LegacyFormIcon,
    LegacyFormInput: () => LegacyFormInput,
    LegacyFormLabel: () => LegacyFormLabel,
    LegacyFormRadio: () => LegacyFormRadio,
    LegacyFormRadioGroup: () => LegacyFormRadioGroup,
    LegacyFormRadioRow: () => LegacyFormRadioRow,
    LegacyFormRow: () => LegacyFormRow,
    LegacyFormSection: () => LegacyFormSection,
    LegacyFormSelect: () => LegacyFormSelect,
    LegacyFormSliderRow: () => LegacyFormSliderRow,
    LegacyFormSubLabel: () => LegacyFormSubLabel,
    LegacyFormSwitch: () => LegacyFormSwitch,
    LegacyFormSwitchRow: () => LegacyFormSwitchRow,
    LegacyFormTernaryCheckBox: () => LegacyFormTernaryCheckBox,
    LegacyFormText: () => LegacyFormText,
    LegacyFormTitle: () => LegacyFormTitle,
    PressableScale: () => PressableScale,
    RedesignCompat: () => RedesignCompat,
    RowButton: () => RowButton,
    SafeAreaProvider: () => SafeAreaProvider,
    SafeAreaView: () => SafeAreaView,
    SegmentedControl: () => SegmentedControl,
    SegmentedControlPages: () => SegmentedControlPages,
    Stack: () => Stack,
    TableCheckbox: () => TableCheckbox,
    TableCheckboxRow: () => TableCheckboxRow,
    TableRadio: () => TableRadio,
    TableRadioGroup: () => TableRadioGroup,
    TableRadioRow: () => TableRadioRow,
    TableRow: () => TableRow,
    TableRowGroup: () => TableRowGroup,
    TableRowIcon: () => TableRowIcon,
    TableRowTrailingText: () => TableRowTrailingText,
    TableSwitch: () => TableSwitch,
    TableSwitchRow: () => TableSwitchRow,
    Text: () => Text,
    TextArea: () => TextArea,
    TextInput: () => TextInput,
    TwinButtons: () => TwinButtons,
    useSafeAreaInsets: () => useSafeAreaInsets,
    useSegmentedControlState: () => useSegmentedControlState
  });
  var bySingularProp, findSingular, findProp, LegacyAlert, CompatButton, HelpMessage, SafeAreaView, SafeAreaProvider, useSafeAreaInsets, ActionSheetRow, Button, TwinButtons, IconButton, RowButton, PressableScale, TableRow, TableRowIcon, TableRowTrailingText, TableRowGroup, TableRadioGroup, TableRadioRow, TableSwitchRow, TableCheckboxRow, TableSwitch, TableRadio, TableCheckbox, FormSwitch, FormRadio, FormCheckbox, Card, RedesignCompat, AlertModal, AlertActionButton, AlertActions, AvatarPile, ContextMenu, Stack, Avatar, TextInput, TextArea, SegmentedControl, SegmentedControlPages, useSegmentedControlState, CompatSegmentedControl, FloatingActionButton, ActionSheet, BottomSheetTitleHeader, textsModule, Text, Forms, LegacyForm, LegacyFormArrow, LegacyFormCTA, LegacyFormCTAButton, LegacyFormCardSection, LegacyFormCheckbox, LegacyFormCheckboxRow, LegacyFormCheckmark, LegacyFormDivider, LegacyFormHint, LegacyFormIcon, LegacyFormInput, LegacyFormLabel, LegacyFormRadio, LegacyFormRadioGroup, LegacyFormRadioRow, LegacyFormRow, LegacyFormSection, LegacyFormSelect, LegacyFormSliderRow, LegacyFormSubLabel, LegacyFormSwitch, LegacyFormSwitchRow, LegacyFormTernaryCheckBox, LegacyFormText, LegacyFormTitle, FlashList;
  var init_components = __esm({
    "src/metro/common/components.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_lazy();
      init_factories();
      init_finders();
      init_wrappers();
      bySingularProp = createFilterDefinition(([prop], m2) => m2[prop] && Object.keys(m2).length === 1, (prop) => `bunny.metro.common.components.bySingularProp(${prop})`);
      findSingular = (prop) => proxyLazy(() => findExports(bySingularProp(prop))?.[prop]);
      findProp = (...props) => proxyLazy(() => findByProps(...props)[props[0]]);
      LegacyAlert = findByDisplayNameLazy("FluxContainer(Alert)");
      CompatButton = findByPropsLazy("Looks", "Colors", "Sizes");
      HelpMessage = findByNameLazy("HelpMessage");
      ({ SafeAreaView, SafeAreaProvider, useSafeAreaInsets } = lazyDestructure(() => findByProps("useSafeAreaInsets")));
      ActionSheetRow = findProp("ActionSheetRow");
      Button = findSingular("Button");
      TwinButtons = findProp("TwinButtons");
      IconButton = findSingular("IconButton");
      RowButton = findProp("RowButton");
      PressableScale = findProp("PressableScale");
      TableRow = findProp("TableRow");
      TableRowIcon = findProp("TableRowIcon");
      TableRowTrailingText = findProp("TableRowTrailingText");
      TableRowGroup = findProp("TableRowGroup");
      TableRadioGroup = findProp("TableRadioGroup");
      TableRadioRow = findProp("TableRadioRow");
      TableSwitchRow = findProp("TableSwitchRow");
      TableCheckboxRow = findProp("TableCheckboxRow");
      TableSwitch = findSingular("FormSwitch");
      TableRadio = findSingular("FormRadio");
      TableCheckbox = findSingular("FormCheckbox");
      FormSwitch = findSingular("FormSwitch");
      FormRadio = findSingular("FormRadio");
      FormCheckbox = findSingular("FormCheckbox");
      Card = findProp("Card");
      RedesignCompat = proxyLazy(() => findByProps("RedesignCompat").RedesignCompat);
      AlertModal = findProp("AlertModal");
      AlertActionButton = findProp("AlertActionButton");
      AlertActions = findProp("AlertActions");
      AvatarPile = findSingular("AvatarPile");
      ContextMenu = findProp("ContextMenu");
      Stack = findProp("Stack");
      Avatar = findProp("default", "AvatarSizes", "getStatusSize");
      TextInput = findSingular("TextInput");
      TextArea = findSingular("TextArea");
      SegmentedControl = findProp("SegmentedControl");
      SegmentedControlPages = findProp("SegmentedControlPages");
      useSegmentedControlState = findSingular("useSegmentedControlState");
      CompatSegmentedControl = findProp("CompatSegmentedControl");
      FloatingActionButton = findProp("FloatingActionButton");
      ActionSheet = findProp("ActionSheet");
      BottomSheetTitleHeader = findProp("BottomSheetTitleHeader");
      textsModule = findByPropsLazy("Text", "LegacyText");
      Text = proxyLazy(() => textsModule.Text);
      Forms = findByPropsLazy("Form", "FormSection");
      ({ Form: LegacyForm, FormArrow: LegacyFormArrow, FormCTA: LegacyFormCTA, FormCTAButton: LegacyFormCTAButton, FormCardSection: LegacyFormCardSection, FormCheckbox: LegacyFormCheckbox, FormCheckboxRow: LegacyFormCheckboxRow, FormCheckmark: LegacyFormCheckmark, FormDivider: LegacyFormDivider, FormHint: LegacyFormHint, FormIcon: LegacyFormIcon, FormInput: LegacyFormInput, FormLabel: LegacyFormLabel, FormRadio: LegacyFormRadio, FormRadioGroup: LegacyFormRadioGroup, FormRadioRow: LegacyFormRadioRow, FormRow: LegacyFormRow, FormSection: LegacyFormSection, FormSelect: LegacyFormSelect, FormSliderRow: LegacyFormSliderRow, FormSubLabel: LegacyFormSubLabel, FormSwitch: LegacyFormSwitch, FormSwitchRow: LegacyFormSwitchRow, FormTernaryCheckBox: LegacyFormTernaryCheckBox, FormText: LegacyFormText, FormTitle: LegacyFormTitle } = lazyDestructure(() => Forms));
      FlashList = findProp("FlashList");
    }
  });

  // src/metro/common/index.ts
  var common_exports = {};
  __export(common_exports, {
    Flux: () => Flux,
    FluxDispatcher: () => FluxDispatcher,
    FluxUtils: () => FluxUtils,
    NavigationNative: () => NavigationNative,
    React: () => React2,
    ReactNative: () => ReactNative,
    assets: () => assets,
    channels: () => channels,
    clipboard: () => clipboard,
    commands: () => commands,
    components: () => components_exports,
    constants: () => constants,
    i18n: () => i18n,
    invites: () => invites,
    messageUtil: () => messageUtil,
    navigation: () => navigation,
    navigationStack: () => navigationStack,
    semver: () => semver,
    toasts: () => toasts,
    tokens: () => tokens,
    url: () => url,
    useToken: () => useToken
  });
  var import_react_native2, constants, channels, i18n, clipboard, assets, invites, commands, navigation, toasts, messageUtil, navigationStack, NavigationNative, semver, tokens, useToken, openURL, url, Flux, FluxDispatcher, FluxUtils, React2, ReactNative;
  var init_common = __esm({
    "src/metro/common/index.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_lazy();
      init_wrappers();
      import_react_native2 = __toESM(require_react_native());
      init_components();
      constants = findByPropsLazy("Fonts", "Permissions");
      channels = findByPropsLazy("getVoiceChannelId");
      i18n = findByPropsLazy("Messages");
      clipboard = findByPropsLazy("setString", "getString", "hasString");
      assets = findByPropsLazy("registerAsset");
      invites = findByPropsLazy("acceptInviteAndTransitionToInviteChannel");
      commands = findByPropsLazy("getBuiltInCommands");
      navigation = findByPropsLazy("pushLazy");
      toasts = findByFilePathLazy("modules/toast/native/ToastActionCreators.tsx", true);
      messageUtil = findByPropsLazy("sendBotMessage");
      navigationStack = findByPropsLazy("createStackNavigator");
      NavigationNative = findByPropsLazy("NavigationContainer");
      semver = findByPropsLazy("parse", "clean");
      tokens = findByPropsLazy("unsafe_rawColors", "colors");
      ({ useToken } = lazyDestructure(() => findByProps("useToken")));
      openURL = (url2) => import_react_native2.Linking.openURL(url2);
      url = nativeModuleProxy.NativeLinkingModule || nativeModuleProxy.DCDLinkingManager ? {
        openURL,
        openDeeplink: openURL,
        handleSupportedURL: openURL,
        isDiscordConnectOauth2Deeplink: () => {
          console.warn("url.isDiscordConnectOauth2Deeplink is not implemented and will always return false");
          return false;
        },
        showLongPressUrlActionSheet: () => console.warn("url.showLongPressUrlActionSheet is not implemented"),
        handleMessageLinking: findByFilePathLazy("modules/links/native/handleContentLinking.tsx", true)
      } : findByPropsLazy("openURL", "openDeeplink");
      Flux = findByPropsLazy("connectStores");
      FluxDispatcher = findByProps("_interceptors");
      FluxUtils = findByProps("useStateFromStores");
      React2 = globalThis.React = findByPropsLazy("createElement");
      ReactNative = globalThis.ReactNative = findByPropsLazy("AppRegistry");
    }
  });

  // src/metro/index.ts
  var metro_exports = {};
  __export(metro_exports, {
    common: () => common_exports,
    factories: () => factories_exports,
    filters: () => filters_exports,
    findAllExports: () => findAllExports,
    findAllModule: () => findAllModule,
    findAllModuleId: () => findAllModuleId,
    findByDisplayName: () => findByDisplayName,
    findByDisplayNameAll: () => findByDisplayNameAll,
    findByDisplayNameLazy: () => findByDisplayNameLazy,
    findByFilePath: () => findByFilePath,
    findByFilePathLazy: () => findByFilePathLazy,
    findByName: () => findByName,
    findByNameAll: () => findByNameAll,
    findByNameLazy: () => findByNameLazy,
    findByProps: () => findByProps,
    findByPropsAll: () => findByPropsAll,
    findByPropsLazy: () => findByPropsLazy,
    findByStoreName: () => findByStoreName,
    findByStoreNameLazy: () => findByStoreNameLazy,
    findByTypeName: () => findByTypeName,
    findByTypeNameAll: () => findByTypeNameAll,
    findByTypeNameLazy: () => findByTypeNameLazy,
    findExports: () => findExports,
    findModule: () => findModule,
    findModuleId: () => findModuleId,
    lazy: () => lazy_exports2
  });
  var init_metro = __esm({
    "src/metro/index.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_common();
      init_factories();
      init_filters();
      init_finders();
      init_lazy2();
      init_wrappers();
    }
  });

  // globals:chroma-js
  var require_chroma_js = __commonJS({
    "globals:chroma-js"(exports, module) {
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      module.exports = require_depsModule()["chroma-js"];
    }
  });

  // src/lib/addons/themes/colors/preferences.ts
  var colorsPref;
  var init_preferences = __esm({
    "src/lib/addons/themes/colors/preferences.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_storage2();
      colorsPref = createStorage2("themes/colors/preferences.json", {
        dflt: {
          selected: null,
          customBackground: null
        }
      });
    }
  });

  // src/lib/addons/themes/colors/parser.ts
  function parseColorManifest(manifest) {
    var resolveType = (type2 = "dark") => (colorsPref.type ?? type2) === "dark" ? "darker" : "light";
    if (manifest.spec === 3) {
      var semanticColorDefinitions = {};
      for (var [semanticColorKey, semanticColorValue] of Object.entries(manifest.main.semantic ?? {})) {
        if (typeof semanticColorValue === "object") {
          var { type, value, opacity: semanticColorOpacity } = semanticColorValue;
          if (type === "raw") {
            semanticColorDefinitions[semanticColorKey] = {
              value,
              opacity: semanticColorOpacity ?? 1
            };
          } else {
            var rawColorValue = tokenRef.RawColor[value];
            semanticColorDefinitions[semanticColorKey] = {
              value: rawColorValue,
              opacity: semanticColorOpacity ?? 1
            };
          }
        } else if (typeof semanticColorValue === "string") {
          if (semanticColorValue.startsWith("#")) {
            semanticColorDefinitions[semanticColorKey] = {
              value: import_chroma_js.default.hex(semanticColorValue).hex(),
              opacity: 1
            };
          } else {
            semanticColorDefinitions[semanticColorKey] = {
              value: tokenRef.RawColor[semanticColorValue],
              opacity: 1
            };
          }
        } else {
          throw new Error(`Invalid semantic definitions: ${semanticColorValue}`);
        }
      }
      if (import_react_native3.Platform.OS === "android")
        applyAndroidAlphaKeys(manifest.main.raw);
      return {
        spec: 3,
        reference: resolveType(manifest.type),
        semantic: semanticColorDefinitions,
        raw: manifest.main.raw ?? {},
        background: manifest.main.background
      };
    }
    if (manifest.spec === 2) {
      var semanticDefinitions = {};
      var background = manifest.background ? {
        ...omit(manifest.background, [
          "alpha"
        ]),
        opacity: manifest.background.alpha
      } : void 0;
      if (manifest.semanticColors) {
        for (var key in manifest.semanticColors) {
          var values = manifest.semanticColors[key].map((c2) => c2 || void 0).slice(0, 2);
          if (!values[0])
            continue;
          semanticDefinitions[key] = {
            value: normalizeToHex(values[resolveType() === "light" ? 1 : 0]),
            opacity: 1
          };
        }
      }
      if (manifest.rawColors) {
        var draft = {};
        for (var key1 in manifest.rawColors) {
          var value1 = manifest.rawColors[key1];
          if (!value1)
            continue;
          draft[key1] = normalizeToHex(value1);
        }
        if (import_react_native3.Platform.OS === "android")
          applyAndroidAlphaKeys(draft);
        manifest.rawColors = draft;
      }
      return {
        spec: 2,
        reference: resolveType(),
        semantic: semanticDefinitions,
        raw: manifest.rawColors ?? {},
        background
      };
    }
    if (manifest.spec === 1 || manifest.theme_color_map && !manifest.spec) {
      var semanticDefinitions1 = {};
      var rawDefinitions = {};
      var themeIndex = resolveType() === "light" ? 1 : 0;
      if (manifest.theme_color_map) {
        for (var [key2, colorArray] of Object.entries(manifest.theme_color_map)) {
          if (!Array.isArray(colorArray) || colorArray.length < 2) {
            console.warn(`[Parser] Invalid color array for ${key2}:`, colorArray);
            continue;
          }
          var colorValue = colorArray[themeIndex];
          if (!colorValue) {
            console.warn(`[Parser] Missing color value for ${key2} at index ${themeIndex}`);
            continue;
          }
          var normalized = normalizeToHex(colorValue);
          if (normalized) {
            semanticDefinitions1[key2] = {
              value: normalized,
              opacity: 1
            };
          }
        }
      }
      var rawColors2 = manifest.colours || manifest.colors;
      if (rawColors2) {
        for (var [key3, colorValue1] of Object.entries(rawColors2)) {
          if (typeof colorValue1 !== "string")
            continue;
          var normalized1 = normalizeToHex(colorValue1);
          if (normalized1) {
            var discordKey = convertEnmityToDiscordRawKey(key3);
            rawDefinitions[discordKey] = normalized1;
            if (discordKey !== key3) {
              rawDefinitions[key3] = normalized1;
            }
          }
        }
      }
      if (manifest.unsafe_colors) {
        for (var [key4, colorValue2] of Object.entries(manifest.unsafe_colors)) {
          if (typeof colorValue2 !== "string")
            continue;
          var normalized2 = normalizeToHex(colorValue2);
          if (normalized2) {
            rawDefinitions[key4] = normalized2;
          }
        }
      }
      if (import_react_native3.Platform.OS === "android")
        applyAndroidAlphaKeys(rawDefinitions);
      return {
        spec: 2,
        reference: resolveType(),
        semantic: semanticDefinitions1,
        raw: rawDefinitions,
        background: manifest.background
      };
    }
    throw new Error("Invalid theme spec");
  }
  function convertEnmityToDiscordRawKey(enmityKey) {
    var conversions = {
      "PRIMARY_DARK": "PRIMARY_100",
      "PRIMARY_DARK_100": "PRIMARY_100",
      "PRIMARY_DARK_200": "PRIMARY_200",
      "PRIMARY_DARK_300": "PRIMARY_300",
      "PRIMARY_DARK_360": "PRIMARY_360",
      "PRIMARY_DARK_400": "PRIMARY_400",
      "PRIMARY_DARK_500": "PRIMARY_500",
      "PRIMARY_DARK_600": "PRIMARY_600",
      "PRIMARY_DARK_630": "PRIMARY_630",
      "PRIMARY_DARK_700": "PRIMARY_700",
      "PRIMARY_DARK_800": "PRIMARY_800",
      "PRIMARY_DARK_900": "PRIMARY_900"
    };
    return conversions[enmityKey] || enmityKey;
  }
  function applyAndroidAlphaKeys(rawColors2) {
    if (!rawColors2)
      return;
    var alphaMap = {
      "BLACK_ALPHA_60": [
        "BLACK",
        0.6
      ],
      "BRAND_NEW_360_ALPHA_20": [
        "BRAND_360",
        0.2
      ],
      "BRAND_NEW_360_ALPHA_25": [
        "BRAND_360",
        0.25
      ],
      "BRAND_NEW_500_ALPHA_20": [
        "BRAND_500",
        0.2
      ],
      "PRIMARY_DARK_500_ALPHA_20": [
        "PRIMARY_500",
        0.2
      ],
      "PRIMARY_DARK_700_ALPHA_60": [
        "PRIMARY_700",
        0.6
      ],
      "STATUS_GREEN_500_ALPHA_20": [
        "GREEN_500",
        0.2
      ],
      "STATUS_RED_500_ALPHA_20": [
        "RED_500",
        0.2
      ]
    };
    for (var key in alphaMap) {
      var [colorKey, alpha] = alphaMap[key];
      if (!rawColors2[colorKey])
        continue;
      rawColors2[key] = (0, import_chroma_js.default)(rawColors2[colorKey]).alpha(alpha).hex();
    }
    return rawColors2;
  }
  function normalizeToHex(colorString) {
    if (colorString === void 0)
      return void 0;
    if (colorString.toLowerCase() === "transparent") {
      return "#00000000";
    }
    if (import_chroma_js.default.valid(colorString))
      return (0, import_chroma_js.default)(colorString).hex();
    var color2 = Number((0, import_react_native3.processColor)(colorString));
    return import_chroma_js.default.rgb(
      color2 >> 16 & 255,
      color2 >> 8 & 255,
      color2 & 255,
      color2 >> 24 & 255
      // alpha
    ).hex();
  }
  var import_chroma_js, import_react_native3, tokenRef;
  var init_parser = __esm({
    "src/lib/addons/themes/colors/parser.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_metro();
      import_chroma_js = __toESM(require_chroma_js());
      init_dist();
      import_react_native3 = __toESM(require_react_native());
      init_preferences();
      tokenRef = findByProps("SemanticColor");
    }
  });

  // src/lib/addons/themes/colors/updater.ts
  function updateBunnyColor(colorManifest, { update = true }) {
    if (settings.safeMode?.enabled)
      return;
    var internalDef = colorManifest ? parseColorManifest(colorManifest) : null;
    var ref = Object.assign(_colorRef, {
      current: internalDef,
      key: `bn-theme-${++_inc}`,
      lastSetDiscordTheme: !ThemeStore.theme.startsWith("bn-theme-") ? ThemeStore.theme : _colorRef.lastSetDiscordTheme
    });
    if (internalDef != null) {
      tokenRef2.Theme[ref.key.toUpperCase()] = ref.key;
      FormDivider.DIVIDER_COLORS[ref.key] = FormDivider.DIVIDER_COLORS[ref.current.reference];
      Object.keys(tokenRef2.Shadow).forEach((k) => tokenRef2.Shadow[k][ref.key] = tokenRef2.Shadow[k][ref.current.reference]);
      Object.keys(tokenRef2.SemanticColor).forEach((k) => {
        tokenRef2.SemanticColor[k][ref.key] = {
          ...tokenRef2.SemanticColor[k][ref.current.reference]
        };
      });
    }
    if (update) {
      AppearanceManager.setShouldSyncAppearanceSettings(false);
      AppearanceManager.updateTheme(internalDef != null ? ref.key : ref.lastSetDiscordTheme);
    }
  }
  var tokenRef2, origRawColor, AppearanceManager, ThemeStore, FormDivider, _inc, _colorRef;
  var init_updater = __esm({
    "src/lib/addons/themes/colors/updater.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_settings();
      init_metro();
      init_parser();
      tokenRef2 = findByProps("SemanticColor");
      origRawColor = {
        ...tokenRef2.RawColor
      };
      AppearanceManager = findByPropsLazy("updateTheme");
      ThemeStore = findByStoreNameLazy("ThemeStore");
      FormDivider = findByPropsLazy("DIVIDER_COLORS");
      _inc = 1;
      _colorRef = {
        current: null,
        key: `bn-theme-${_inc}`,
        origRaw: origRawColor,
        lastSetDiscordTheme: "darker"
      };
    }
  });

  // src/lib/addons/themes/colors/patches/resolver.ts
  function patchDefinitionAndResolver() {
    var callback = ([theme]) => theme === _colorRef.key ? [
      _colorRef.current.reference
    ] : void 0;
    Object.defineProperty(themeTypes, "DARKER", {
      configurable: true,
      enumerable: true,
      get: () => _colorRef.current?.reference === "darker" ? _colorRef.key : origDarker
    });
    Object.defineProperty(themeTypes, "LIGHT", {
      configurable: true,
      enumerable: true,
      get: () => _colorRef.current?.reference === "light" ? _colorRef.key : origLight
    });
    Object.keys(tokenReference.RawColor).forEach((key) => {
      Object.defineProperty(tokenReference.RawColor, key, {
        configurable: true,
        enumerable: true,
        get: () => {
          var ret = _colorRef.current?.raw[key];
          if (ret)
            return ret;
          return origRawColor2[key];
        }
      });
    });
    var unpatches = [
      before("updateTheme", NativeThemeModule, callback),
      instead("resolveSemanticColor", tokenReference.default.meta ?? tokenReference.default.internal, (args, orig) => {
        if (!_colorRef.current)
          return orig(...args);
        if (args[0] !== _colorRef.key)
          return orig(...args);
        args[0] = _colorRef.current.reference;
        var [name, colorDef] = extractInfo(_colorRef.current.reference, args[1]);
        var semanticDef = _colorRef.current.semantic[name];
        if (!semanticDef && _colorRef.current.spec === 2 && name in SEMANTIC_FALLBACK_MAP) {
          semanticDef = _colorRef.current.semantic[SEMANTIC_FALLBACK_MAP[name]];
        }
        if (semanticDef?.value) {
          return semanticDef.opacity === 1 ? semanticDef.value : (0, import_chroma_js2.default)(semanticDef.value).alpha(semanticDef.opacity).hex();
        }
        var rawValue = _colorRef.current.raw[colorDef.raw];
        if (rawValue) {
          return colorDef.opacity === 1 ? rawValue : (0, import_chroma_js2.default)(rawValue).alpha(colorDef.opacity).hex();
        }
        return orig(...args);
      }),
      () => {
        Object.defineProperty(themeTypes, "DARKER", {
          configurable: true,
          writable: true,
          value: origDarker
        });
        Object.defineProperty(themeTypes, "LIGHT", {
          configurable: true,
          writable: true,
          value: origLight
        });
        Object.defineProperty(tokenReference, "RawColor", {
          configurable: true,
          writable: true,
          value: origRawColor2
        });
      }
    ];
    return () => unpatches.forEach((p) => p());
  }
  function extractInfo(themeName, colorObj) {
    var propName = colorObj[extractInfo._sym ??= Object.getOwnPropertySymbols(colorObj)[0]];
    var colorDef = tokenReference.SemanticColor[propName];
    return [
      propName,
      colorDef[themeName]
    ];
  }
  var import_chroma_js2, tokenReference, themeTypes, origRawColor2, origDarker, origLight, SEMANTIC_FALLBACK_MAP;
  var init_resolver = __esm({
    "src/lib/addons/themes/colors/patches/resolver.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_updater();
      init_modules();
      init_patcher();
      init_metro();
      import_chroma_js2 = __toESM(require_chroma_js());
      tokenReference = findByProps("SemanticColor");
      themeTypes = findByProps("ThemeTypes")?.ThemeTypes;
      origRawColor2 = {
        ...tokenReference.RawColor
      };
      origDarker = themeTypes.DARKER;
      origLight = themeTypes.LIGHT;
      SEMANTIC_FALLBACK_MAP = {
        "BG_BACKDROP": "BACKGROUND_FLOATING",
        "BG_BASE_PRIMARY": "BACKGROUND_PRIMARY",
        "BG_BASE_SECONDARY": "BACKGROUND_SECONDARY",
        "BG_BASE_TERTIARY": "BACKGROUND_SECONDARY_ALT",
        "BG_MOD_FAINT": "BACKGROUND_MODIFIER_ACCENT",
        "BG_MOD_STRONG": "BACKGROUND_MODIFIER_ACCENT",
        "BG_MOD_SUBTLE": "BACKGROUND_MODIFIER_ACCENT",
        "BG_SURFACE_OVERLAY": "BACKGROUND_FLOATING",
        "BG_SURFACE_OVERLAY_TMP": "BACKGROUND_FLOATING",
        "BG_SURFACE_RAISED": "BACKGROUND_MOBILE_PRIMARY"
      };
    }
  });

  // src/lib/addons/themes/colors/patches/storage.ts
  function patchStorage() {
    var patchedKeys = /* @__PURE__ */ new Set([
      "ThemeStore",
      "SelectivelySyncedUserSettingsStore"
    ]);
    var patches3 = [
      after("get", mmkvStorage, ([key], ret) => {
        if (!_colorRef.current || !patchedKeys.has(key))
          return;
        var state = findInTree(ret._state, (s) => typeof s.theme === "string");
        if (state)
          state.theme = _colorRef.key;
      }),
      before("set", mmkvStorage, ([key, value]) => {
        if (!patchedKeys.has(key))
          return;
        var json = JSON.stringify(value);
        var lastSetDiscordTheme = _colorRef.lastSetDiscordTheme ?? "darker";
        var replaced = json.replace(/"theme":"bn-theme-\d+"/, `"theme":${JSON.stringify(lastSetDiscordTheme)}`);
        return [
          key,
          JSON.parse(replaced)
        ];
      })
    ];
    return () => patches3.forEach((p) => p());
  }
  var mmkvStorage;
  var init_storage3 = __esm({
    "src/lib/addons/themes/colors/patches/storage.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_updater();
      init_patcher();
      init_utils();
      init_lazy();
      init_metro();
      mmkvStorage = proxyLazy(() => {
        var newModule = findByProps("impl");
        if (typeof newModule?.impl === "object")
          return newModule.impl;
        return findByProps("storage");
      });
    }
  });

  // src/lib/addons/themes/colors/index.ts
  function initColors(manifest) {
    if (manifest)
      updateBunnyColor(manifest, {
        update: false
      });
    var patches3 = [
      patchStorage(),
      patchDefinitionAndResolver(),
      patchChatBackground()
    ];
    return () => patches3.forEach((p) => p());
  }
  var init_colors = __esm({
    "src/lib/addons/themes/colors/index.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_background();
      init_resolver();
      init_storage3();
      init_updater();
    }
  });

  // src/lib/addons/themes/index.ts
  var themes_exports = {};
  __export(themes_exports, {
    fetchTheme: () => fetchTheme,
    getCurrentTheme: () => getCurrentTheme,
    getThemeFromLoader: () => getThemeFromLoader,
    initThemes: () => initThemes,
    installTheme: () => installTheme,
    removeTheme: () => removeTheme,
    selectTheme: () => selectTheme,
    themes: () => themes,
    updateThemes: () => updateThemes,
    writeThemeToNative: () => writeThemeToNative
  });
  function writeThemeToNative(theme) {
    return _async_to_generator(function* () {
      if (typeof theme !== "object")
        throw new Error("Theme must be an object");
      yield createFileBackend(getThemeFilePath() || "theme.json").set(theme);
    })();
  }
  function processData(data) {
    if (data.semanticColors) {
      var { semanticColors: semanticColors2 } = data;
      for (var key in semanticColors2) {
        for (var index in semanticColors2[key]) {
          semanticColors2[key][index] &&= normalizeToHex(semanticColors2[key][index]) || false;
        }
      }
    }
    if (data.rawColors) {
      var { rawColors: rawColors2 } = data;
      for (var key1 in rawColors2) {
        var normalized = normalizeToHex(rawColors2[key1]);
        if (normalized)
          data.rawColors[key1] = normalized;
      }
      if (import_react_native4.Platform.OS === "android")
        applyAndroidAlphaKeys(rawColors2);
    }
    if (data.spec === void 0) {
      if (!("theme_color_map" in data)) {
        data.spec = 2;
      }
    }
    return data;
  }
  function validateTheme(themeJSON) {
    if (typeof themeJSON !== "object" || themeJSON === null)
      return false;
    if (themeJSON.spec === 3 && !themeJSON.main)
      return false;
    if (themeJSON.spec === 2)
      return true;
    if (themeJSON.theme_color_map)
      return true;
    return themeJSON.spec === 2 || themeJSON.spec === 3;
  }
  function fetchTheme(url2, selected = false) {
    return _async_to_generator(function* () {
      var themeJSON;
      try {
        themeJSON = yield (yield safeFetch(url2, {
          cache: "no-store"
        })).json();
      } catch (e) {
        throw new Error(`Failed to fetch theme at ${url2}`);
      }
      if (!validateTheme(themeJSON))
        throw new Error(`Invalid theme at ${url2}`);
      themes[url2] = {
        id: url2,
        selected,
        data: processData(themeJSON)
      };
      if (selected) {
        writeThemeToNative(themes[url2]);
        updateBunnyColor(themes[url2].data, {
          update: true
        });
      }
    })();
  }
  function installTheme(url2) {
    return _async_to_generator(function* () {
      if (typeof url2 !== "string" || url2 in themes)
        throw new Error("Theme already installed");
      yield fetchTheme(url2);
    })();
  }
  function selectTheme(theme, write = true) {
    if (theme)
      theme.selected = true;
    Object.keys(themes).forEach((k) => themes[k].selected = themes[k].id === theme?.id);
    if (theme == null && write) {
      updateBunnyColor(null, {
        update: true
      });
      return writeThemeToNative({});
    } else if (theme) {
      updateBunnyColor(theme.data, {
        update: true
      });
      return writeThemeToNative(theme);
    }
  }
  function removeTheme(id) {
    return _async_to_generator(function* () {
      var theme = themes[id];
      if (theme.selected)
        yield selectTheme(null);
      delete themes[id];
      return theme.selected;
    })();
  }
  function updateThemes() {
    return _async_to_generator(function* () {
      yield awaitStorage(themes);
      var currentTheme = getThemeFromLoader();
      yield allSettled(Object.keys(themes).map((id) => fetchTheme(id, currentTheme?.id === id)));
    })();
  }
  function getCurrentTheme() {
    return Object.values(themes).find((t) => t.selected) ?? null;
  }
  function getThemeFromLoader() {
    return getStoredTheme();
  }
  function initThemes() {
    return _async_to_generator(function* () {
      if (!isThemeSupported())
        return;
      if (settings.safeMode?.enabled)
        return;
      try {
        if (isPyonLoader()) {
          writeFile("../vendetta_theme.json", "null");
        }
        yield awaitStorage2(colorsPref);
        var currentTheme = getThemeFromLoader();
        initColors(currentTheme?.data ?? null);
        updateThemes().catch((e) => console.error("Failed to update themes", e));
      } catch (e) {
        console.error("Failed to initialize themes", e);
      }
    })();
  }
  var import_react_native4, themes;
  var init_themes = __esm({
    "src/lib/addons/themes/index.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_async_to_generator();
      init_storage();
      init_fs();
      init_loader();
      init_storage2();
      init_utils();
      import_react_native4 = __toESM(require_react_native());
      init_settings();
      init_colors();
      init_parser();
      init_preferences();
      init_updater();
      themes = wrapSync(createStorage(createMMKVBackend("VENDETTA_THEMES")));
    }
  });

  // src/lib/api/native/loader.ts
  function isVendettaLoader() {
    return vendettaLoaderIdentity != null;
  }
  function isPyonLoader() {
    return pyonLoaderIdentity != null;
  }
  function isRa1nLoader() {
    return rainLoaderIdentity != null;
  }
  function polyfillVendettaLoaderIdentity() {
    if (!isPyonLoader() || isVendettaLoader() || !isRa1nLoader())
      return null;
    var loader;
    if (isRa1nLoader() == true) {
      loader = {
        name: rainLoaderIdentity.loaderName,
        features: {}
      };
    } else {
      loader = {
        name: pyonLoaderIdentity.loaderName,
        features: {}
      };
    }
    if (isLoaderConfigSupported())
      loader.features.loaderConfig = true;
    if (isSysColorsSupported()) {
      loader.features.syscolors = {
        prop: "__vendetta_syscolors"
      };
      Object.defineProperty(globalThis, "__vendetta_syscolors", {
        get: () => getSysColors(),
        configurable: true
      });
    }
    if (isThemeSupported()) {
      loader.features.themes = {
        prop: "__vendetta_theme"
      };
      Object.defineProperty(globalThis, "__vendetta_theme", {
        // get: () => getStoredTheme(),
        get: () => {
          var id = getStoredTheme()?.id;
          if (!id)
            return null;
          var { themes: themes2 } = (init_themes(), __toCommonJS(themes_exports));
          return themes2[id] ?? getStoredTheme() ?? null;
        },
        configurable: true
      });
    }
    Object.defineProperty(globalThis, "__vendetta_loader", {
      get: () => loader,
      configurable: true
    });
    return loader;
  }
  function getVendettaLoaderIdentity() {
    if (globalThis.__vendetta_loader)
      return globalThis.__vendetta_loader;
    return polyfillVendettaLoaderIdentity();
  }
  function getLoaderName() {
    if (isPyonLoader())
      return pyonLoaderIdentity.loaderName;
    else if (isRa1nLoader())
      return rainLoaderIdentity.loadername;
    else if (isVendettaLoader())
      return vendettaLoaderIdentity.name;
    return "Unknown";
  }
  function getLoaderVersion() {
    if (isPyonLoader())
      return pyonLoaderIdentity.loaderVersion;
    else if (isRa1nLoader())
      return rainLoaderIdentity.loaderVersion;
    return null;
  }
  function isLoaderConfigSupported() {
    if (isPyonLoader()) {
      return true;
    } else if (isVendettaLoader()) {
      return vendettaLoaderIdentity.features.loaderConfig;
    } else if (isRa1nLoader()) {
      return true;
    }
    return false;
  }
  function isThemeSupported() {
    if (isPyonLoader()) {
      return pyonLoaderIdentity.hasThemeSupport;
    } else if (isVendettaLoader()) {
      return vendettaLoaderIdentity.features.themes != null;
    } else if (isRa1nLoader()) {
      return false;
    }
    return false;
  }
  function getStoredTheme() {
    if (isPyonLoader()) {
      return pyonLoaderIdentity.storedTheme;
    } else if (isVendettaLoader()) {
      var themeProp = vendettaLoaderIdentity.features.themes?.prop;
      if (!themeProp)
        return null;
      return globalThis[themeProp] || null;
    }
    return null;
  }
  function getThemeFilePath() {
    if (isPyonLoader()) {
      return "pyoncord/current-theme.json";
    } else if (isVendettaLoader()) {
      return "vendetta_theme.json";
    }
    return null;
  }
  function isReactDevToolsPreloaded() {
    if (isPyonLoader()) {
      return Boolean(globalThis.__REACT_DEVTOOLS__);
    }
    if (isVendettaLoader()) {
      return vendettaLoaderIdentity.features.devtools != null;
    }
    return false;
  }
  function getReactDevToolsProp() {
    if (!isReactDevToolsPreloaded())
      return null;
    if (isPyonLoader()) {
      globalThis.__pyoncord_rdt = globalThis.__REACT_DEVTOOLS__.exports;
      return "__pyoncord_rdt";
    }
    if (isVendettaLoader()) {
      return vendettaLoaderIdentity.features.devtools.prop;
    }
    return null;
  }
  function getReactDevToolsVersion() {
    if (!isReactDevToolsPreloaded())
      return null;
    if (isPyonLoader()) {
      return globalThis.__REACT_DEVTOOLS__.version || null;
    }
    if (isVendettaLoader()) {
      return vendettaLoaderIdentity.features.devtools.version;
    }
    return null;
  }
  function isSysColorsSupported() {
    return true;
  }
  function getSysColors() {
    if (!isSysColorsSupported())
      return null;
    if (isPyonLoader()) {
      return pyonLoaderIdentity.sysColors;
    } else if (isVendettaLoader()) {
      return vendettaLoaderIdentity.features.syscolors.prop;
    }
    return null;
  }
  function getLoaderConfigPath() {
    if (isPyonLoader()) {
      return "pyoncord/loader.json";
    } else if (isVendettaLoader()) {
      return "vendetta_loader.json";
    } else if (isRa1nLoader()) {
      return "rain/loader.json";
    }
    return "loader.json";
  }
  function isFontSupported() {
    if (isPyonLoader())
      return pyonLoaderIdentity.fontPatch === 2;
    return false;
  }
  var pyonLoaderIdentity, rainLoaderIdentity, vendettaLoaderIdentity;
  var init_loader = __esm({
    "src/lib/api/native/loader.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_fs();
      pyonLoaderIdentity = globalThis.__PYON_LOADER__;
      rainLoaderIdentity = globalThis.__RAIN_LOADER__;
      vendettaLoaderIdentity = globalThis.__vendetta_loader;
      getVendettaLoaderIdentity();
    }
  });

  // src/lib/api/settings.ts
  var settings_exports = {};
  __export(settings_exports, {
    loaderConfig: () => loaderConfig,
    settings: () => settings
  });
  var settings, loaderConfig;
  var init_settings = __esm({
    "src/lib/api/settings.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_storage();
      init_loader();
      settings = wrapSync(createStorage(createMMKVBackend("VENDETTA_SETTINGS")));
      loaderConfig = wrapSync(createStorage(createFileBackend(getLoaderConfigPath(), {
        customLoadUrl: {
          enabled: false,
          url: "http://localhost:4040/cloudcord.js"
        }
      })));
    }
  });

  // src/metro/polyfills/redesign.ts
  var redesign_exports = {};
  __export(redesign_exports, {
    default: () => redesign_default
  });
  var redesignProps, _module, _source, cacher, actualExports, exportsKeysLength, prop, id, moduleExports, redesign_default;
  var init_redesign = __esm({
    "src/metro/polyfills/redesign.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_caches();
      redesignProps = /* @__PURE__ */ new Set([
        "AlertActionButton",
        "AlertModal",
        "AlertModalContainer",
        "AvatarDuoPile",
        "AvatarPile",
        "BACKDROP_OPAQUE_MAX_OPACITY",
        "Backdrop",
        "Button",
        "Card",
        "ContextMenu",
        "ContextMenuContainer",
        "FauxHeader",
        "FloatingActionButton",
        "GhostInput",
        "GuildIconPile",
        "HeaderActionButton",
        "HeaderButton",
        "HeaderSubmittingIndicator",
        "IconButton",
        "Input",
        "InputButton",
        "InputContainer",
        "LayerContext",
        "LayerScope",
        "Modal",
        "ModalActionButton",
        "ModalContent",
        "ModalDisclaimer",
        "ModalFloatingAction",
        "ModalFloatingActionSpacer",
        "ModalFooter",
        "ModalScreen",
        "ModalStepIndicator",
        "NAV_BAR_HEIGHT",
        "NAV_BAR_HEIGHT_MULTILINE",
        "Navigator",
        "NavigatorHeader",
        "NavigatorScreen",
        "Pile",
        "PileOverflow",
        "RedesignCompat",
        "RedesignCompatContext",
        "RowButton",
        "STATUS_BAR_HEIGHT",
        "SceneLoadingIndicator",
        "SearchField",
        "SegmentedControl",
        "SegmentedControlPages",
        "Slider",
        "Stack",
        "StepModal",
        "StickyContext",
        "StickyHeader",
        "StickyWrapper",
        "TABLE_ROW_CONTENT_HEIGHT",
        "TABLE_ROW_HEIGHT",
        "TableCheckboxRow",
        "TableRadioGroup",
        "TableRadioRow",
        "TableRow",
        "TableRowGroup",
        "TableRowGroupTitle",
        "TableRowIcon",
        "TableSwitchRow",
        "Tabs",
        "TextArea",
        "TextField",
        "TextInput",
        "Toast",
        "dismissAlerts",
        "getHeaderBackButton",
        "getHeaderCloseButton",
        "getHeaderConditionalBackButton",
        "getHeaderNoTitle",
        "getHeaderTextButton",
        "hideContextMenu",
        "navigatorShouldCrossfade",
        "openAlert",
        "useAccessibilityNativeStackOptions",
        "useAndroidNavScrim",
        "useCoachmark",
        "useFloatingActionButtonScroll",
        "useFloatingActionButtonState",
        "useNativeStackNavigation",
        "useNavigation",
        "useNavigationTheme",
        "useNavigatorBackPressHandler",
        "useNavigatorScreens",
        "useNavigatorShouldCrossfade",
        "useSegmentedControlState",
        "useStackNavigation",
        "useTabNavigation",
        "useTooltip"
      ]);
      _module = {};
      _source = {};
      cacher = getPolyfillModuleCacher("redesign_module");
      for ([id, moduleExports] of cacher.getModules()) {
        for (prop of redesignProps) {
          actualExports = void 0;
          if (moduleExports[prop]) {
            actualExports = moduleExports;
          } else if (moduleExports.default?.[prop]) {
            actualExports = moduleExports.default;
          } else {
            continue;
          }
          exportsKeysLength = Reflect.ownKeys(actualExports).length;
          if (_source[prop] && exportsKeysLength >= _source[prop]) {
            continue;
          }
          _module[prop] = actualExports[prop];
          _source[prop] = Reflect.ownKeys(actualExports).length;
          cacher.cacheId(id);
          if (exportsKeysLength === 1) {
            redesignProps.delete(prop);
          }
        }
      }
      cacher.finish();
      redesign_default = _module;
    }
  });

  // src/metro/internals/modules.ts
  var modules_exports2 = {};
  __export(modules_exports2, {
    getCachedPolyfillModules: () => getCachedPolyfillModules,
    getImportingModuleId: () => getImportingModuleId,
    getModules: () => getModules,
    metroModules: () => metroModules,
    requireModule: () => requireModule,
    subscribeModule: () => subscribeModule,
    waitFor: () => waitFor,
    waitForModule: () => waitForModule
  });
  function blacklistModule(id) {
    Object.defineProperty(metroModules, id, {
      enumerable: false
    });
    blacklistedIds.add(id);
    indexBlacklistFlag(Number(id));
  }
  function isBadExports(exports) {
    return !exports || exports === globalThis || exports["<!@ pylix was here :fuyusquish: \n Hi pylix! -cocobo1!@>"] === null || exports.__proto__ === Object.prototype && Reflect.ownKeys(exports).length === 0 || exports.default?.[Symbol.toStringTag] === "IntlMessagesProxy";
  }
  function onModuleRequire(moduleExports, id) {
    indexExportsFlags(id, moduleExports);
    moduleExports.initSentry &&= () => void 0;
    if (moduleExports.default?.track && moduleExports.default.trackMaker)
      moduleExports.default.track = () => Promise.resolve();
    if (moduleExports.registerAsset) {
      (init_patches(), __toCommonJS(patches_exports)).patchAssets(moduleExports);
    }
    if (!patchedNativeComponentRegistry && [
      "customBubblingEventTypes",
      "customDirectEventTypes",
      "register",
      "get"
    ].every((x2) => moduleExports[x2])) {
      instead2("register", moduleExports, ([name, cb], origFunc) => {
        try {
          return origFunc(name, cb);
        } catch (e) {
          return name;
        }
      });
      patchedNativeComponentRegistry = true;
    }
    if (moduleExports?.default?.constructor?.displayName === "DeveloperExperimentStore") {
      moduleExports.default = new Proxy(moduleExports.default, {
        get(target, property, receiver) {
          if (property === "isDeveloper") {
            var { settings: settings2 } = (init_settings(), __toCommonJS(settings_exports));
            return settings2.enableDiscordDeveloperSettings ?? false;
          }
          return Reflect.get(target, property, receiver);
        }
      });
    }
    if (!patchedImportTracker && moduleExports.fileFinishedImporting) {
      before2("fileFinishedImporting", moduleExports, ([filePath]) => {
        if (_importingModuleId === -1 || !filePath)
          return;
        metroModules[_importingModuleId].__filePath = filePath;
      });
      patchedImportTracker = true;
    }
    if (!patchedInspectSource && globalThis["__core-js_shared__"]) {
      var inspect = (f) => typeof f === "function" && functionToString.apply(f, []);
      globalThis["__core-js_shared__"].inspectSource = inspect;
      patchedInspectSource = true;
    }
    if (moduleExports.findHostInstance_DEPRECATED) {
      var prevExports = metroModules[id - 1]?.publicModule.exports;
      var inc = prevExports.default?.reactProfilingEnabled ? 1 : -1;
      if (!metroModules[id + inc]?.isInitialized) {
        blacklistModule(id + inc);
      }
    }
    if (moduleExports.isMoment) {
      instead2("defineLocale", moduleExports, (args, orig) => {
        var origLocale = moduleExports.locale();
        orig(...args);
        moduleExports.locale(origLocale);
      });
    }
    var subs = moduleSubscriptions.get(Number(id));
    if (subs) {
      subs.forEach((s) => s());
      moduleSubscriptions.delete(Number(id));
    }
  }
  function getImportingModuleId() {
    return _importingModuleId;
  }
  function subscribeModule(id, cb) {
    var subs = moduleSubscriptions.get(id) ?? /* @__PURE__ */ new Set();
    subs.add(cb);
    moduleSubscriptions.set(id, subs);
    return () => subs.delete(cb);
  }
  function requireModule(id) {
    if (!metroModules[0]?.isInitialized)
      metroRequire(0);
    if (blacklistedIds.has(id))
      return void 0;
    if (Number(id) === -1)
      return init_redesign(), __toCommonJS(redesign_exports);
    if (metroModules[id]?.isInitialized && !metroModules[id]?.hasError) {
      return metroRequire(id);
    }
    var originalHandler = ErrorUtils.getGlobalHandler();
    ErrorUtils.setGlobalHandler(noopHandler);
    var moduleExports;
    try {
      moduleExports = metroRequire(id);
    } catch (e) {
      blacklistModule(id);
      moduleExports = void 0;
    }
    ErrorUtils.setGlobalHandler(originalHandler);
    return moduleExports;
  }
  function* getModules(uniq, all = false) {
    yield [
      -1,
      (init_redesign(), __toCommonJS(redesign_exports))
    ];
    var cache = getMetroCache().findIndex[uniq];
    if (all && !cache?.[`_${ModulesMapInternal.FULL_LOOKUP}`])
      cache = void 0;
    if (cache?.[`_${ModulesMapInternal.NOT_FOUND}`])
      return;
    for (var id in cache) {
      if (id[0] === "_")
        continue;
      var exports = requireModule(Number(id));
      if (isBadExports(exports))
        continue;
      yield [
        id,
        exports
      ];
    }
    for (var id1 in metroModules) {
      var exports1 = requireModule(Number(id1));
      if (isBadExports(exports1))
        continue;
      yield [
        id1,
        exports1
      ];
    }
  }
  function* getCachedPolyfillModules(name) {
    var cache = getMetroCache().polyfillIndex[name];
    for (var id in cache) {
      var exports = requireModule(Number(id));
      if (isBadExports(exports))
        continue;
      yield [
        id,
        exports
      ];
    }
    if (!cache[`_${ModulesMapInternal.FULL_LOOKUP}`]) {
      for (var id1 in metroModules) {
        var exports1 = requireModule(Number(id1));
        if (isBadExports(exports1))
          continue;
        yield [
          id1,
          exports1
        ];
      }
    }
  }
  function waitFor(filter, callback, options = {}) {
    var { count = 1 } = options;
    var currentCount = 0;
    var unsubscribers = [];
    var isActive = true;
    var cleanup = () => {
      if (!isActive)
        return;
      isActive = false;
      unsubscribers.forEach((unsub) => unsub());
      unsubscribers.length = 0;
    };
    function checkModule(id3) {
      if (!isActive)
        return true;
      var exports = requireModule(id3);
      if (isBadExports(exports))
        return false;
      var result = filter(exports);
      if (!result)
        return false;
      callback(result, id3);
      if (++currentCount >= count) {
        cleanup();
        return true;
      }
      return false;
    }
    if (filter.key) {
      var cache = getMetroCache().findIndex[filter.key];
      if (cache) {
        var _loop2 = function(id3) {
          if (id3[0] === "_")
            return "continue";
          var numId2 = Number(id3);
          if (metroModules[numId2]?.isInitialized) {
            if (checkModule(numId2))
              return {
                v: cleanup
              };
          } else {
            var unsub = subscribeModule(numId2, () => {
              checkModule(numId2);
            });
            unsubscribers.push(unsub);
          }
        };
        for (var id in cache) {
          var _ret = _loop2(id);
          if (_type_of(_ret) === "object")
            return _ret.v;
        }
      }
    }
    for (var id1 in metroModules) {
      if (!isActive)
        break;
      var numId = Number(id1);
      if (metroModules[numId]?.isInitialized && !metroModules[numId]?.hasError) {
        if (checkModule(numId))
          return cleanup;
      }
    }
    if (isActive) {
      var _loop1 = function(id22) {
        var numId2 = Number(id22);
        if (!metroModules[numId2]?.isInitialized) {
          var unsub = subscribeModule(numId2, () => {
            checkModule(numId2);
          });
          unsubscribers.push(unsub);
        }
      };
      for (var id2 in metroModules)
        _loop1(id2);
    }
    return cleanup;
  }
  function waitForModule(filter, options = {}) {
    return new Promise((resolve) => {
      waitFor(filter, (exports) => resolve(exports), options);
    });
  }
  var _loop, before2, instead2, metroModules, metroRequire, moduleSubscriptions, blacklistedIds, noopHandler, functionToString, patchedInspectSource, patchedImportTracker, patchedNativeComponentRegistry, _importingModuleId, key;
  var init_modules2 = __esm({
    "src/metro/internals/modules.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_type_of();
      init_caches();
      init_enums();
      _loop = function(key) {
        var id = Number(key);
        var metroModule = metroModules[id];
        var cache = getMetroCache().flagsIndex[id];
        if (cache & ModuleFlags.BLACKLISTED) {
          blacklistModule(id);
          return "continue";
        }
        if (metroModule.factory) {
          instead2("factory", metroModule, (args, origFunc) => {
            var originalImportingId = _importingModuleId;
            _importingModuleId = id;
            var { 1: metroRequire2, 4: moduleObject } = args;
            args[
              2
              /* metroImportDefault */
            ] = (id2) => {
              var exps = metroRequire2(id2);
              return exps && exps.__esModule ? exps.default : exps;
            };
            args[
              3
              /* metroImportAll */
            ] = (id2) => {
              var exps = metroRequire2(id2);
              if (exps && exps.__esModule)
                return exps;
              var importAll = {};
              if (exps)
                Object.assign(importAll, exps);
              importAll.default = exps;
              return importAll;
            };
            origFunc(...args);
            if (!isBadExports(moduleObject.exports)) {
              onModuleRequire(moduleObject.exports, id);
            } else {
              blacklistModule(id);
            }
            _importingModuleId = originalImportingId;
          });
        }
      };
      ({ before: before2, instead: instead2 } = require_cjs());
      metroModules = globalThis.modules;
      metroRequire = (id) => globalThis.__r(+id);
      moduleSubscriptions = /* @__PURE__ */ new Map();
      blacklistedIds = /* @__PURE__ */ new Set();
      noopHandler = () => void 0;
      functionToString = Function.prototype.toString;
      patchedInspectSource = false;
      patchedImportTracker = false;
      patchedNativeComponentRegistry = false;
      _importingModuleId = -1;
      for (key in metroModules)
        _loop(key);
    }
  });

  // src/metro/internals/caches.ts
  var caches_exports = {};
  __export(caches_exports, {
    getCacherForUniq: () => getCacherForUniq,
    getMetroCache: () => getMetroCache,
    getPolyfillModuleCacher: () => getPolyfillModuleCacher,
    indexAssetModuleFlag: () => indexAssetModuleFlag,
    indexBlacklistFlag: () => indexBlacklistFlag,
    indexExportsFlags: () => indexExportsFlags,
    initMetroCache: () => initMetroCache
  });
  function buildInitCache() {
    var cache = {
      _v: CACHE_VERSION,
      _buildNumber: NativeClientInfoModule.getConstants().Build,
      _modulesCount: Object.keys(globalThis.modules).length,
      flagsIndex: {},
      findIndex: {},
      polyfillIndex: {}
    };
    setTimeout(() => {
      for (var id in globalThis.modules) {
        (init_modules2(), __toCommonJS(modules_exports2)).requireModule(id);
      }
    }, 100);
    _metroCache = cache;
    return cache;
  }
  function initMetroCache() {
    return _async_to_generator(function* () {
      if (!(yield fileExists(BUNNY_METRO_CACHE_PATH)))
        return void buildInitCache();
      var rawCache = yield readFile(BUNNY_METRO_CACHE_PATH);
      try {
        _metroCache = JSON.parse(rawCache);
        if (_metroCache._v !== CACHE_VERSION) {
          _metroCache = null;
          throw "cache invalidated; cache version outdated";
        }
        if (_metroCache._buildNumber !== NativeClientInfoModule.getConstants().Build) {
          _metroCache = null;
          throw "cache invalidated; version mismatch";
        }
        if (_metroCache._modulesCount !== Object.keys(globalThis.modules).length) {
          _metroCache = null;
          throw "cache invalidated; modules count mismatch";
        }
      } catch (e) {
        buildInitCache();
      }
    })();
  }
  function extractExportsFlags(moduleExports) {
    if (!moduleExports)
      return void 0;
    var bit = ModuleFlags.EXISTS;
    return bit;
  }
  function indexExportsFlags(moduleId, moduleExports) {
    var flags = extractExportsFlags(moduleExports);
    if (flags && flags !== ModuleFlags.EXISTS) {
      _metroCache.flagsIndex[moduleId] = flags;
    }
  }
  function indexBlacklistFlag(id) {
    _metroCache.flagsIndex[id] |= ModuleFlags.BLACKLISTED;
  }
  function indexAssetModuleFlag(id) {
    _metroCache.flagsIndex[id] |= ModuleFlags.ASSET;
  }
  function getCacherForUniq(uniq, allFind) {
    var indexObject = _metroCache.findIndex[uniq] ??= {};
    return {
      cacheId(moduleId, exports) {
        indexObject[moduleId] ??= extractExportsFlags(exports);
        saveCache();
      },
      // Finish may not be called by single find
      finish(notFound) {
        if (allFind)
          indexObject[`_${ModulesMapInternal.FULL_LOOKUP}`] = 1;
        if (notFound)
          indexObject[`_${ModulesMapInternal.NOT_FOUND}`] = 1;
        saveCache();
      }
    };
  }
  function getPolyfillModuleCacher(name) {
    var indexObject = _metroCache.polyfillIndex[name] ??= {};
    return {
      getModules() {
        return (init_modules2(), __toCommonJS(modules_exports2)).getCachedPolyfillModules(name);
      },
      cacheId(moduleId) {
        indexObject[moduleId] = 1;
        saveCache();
      },
      finish() {
        indexObject[`_${ModulesMapInternal.FULL_LOOKUP}`] = 1;
        saveCache();
      }
    };
  }
  var CACHE_VERSION, BUNNY_METRO_CACHE_PATH, _metroCache, getMetroCache, saveCache;
  var init_caches = __esm({
    "src/metro/internals/caches.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_async_to_generator();
      init_fs();
      init_modules();
      init_dist();
      init_enums();
      CACHE_VERSION = 102;
      BUNNY_METRO_CACHE_PATH = "caches/metro_modules.json";
      _metroCache = null;
      getMetroCache = () => _metroCache;
      saveCache = debounce(() => {
        writeFile(BUNNY_METRO_CACHE_PATH, JSON.stringify(_metroCache));
      }, 1e3);
    }
  });

  // shims/jsxRuntime.ts
  var jsxRuntime_exports = {};
  __export(jsxRuntime_exports, {
    Fragment: () => Fragment,
    jsx: () => jsx,
    jsxs: () => jsxs
  });
  function unproxyFirstArg(args) {
    if (!args[0]) {
      throw new Error("The first argument (Component) is falsy. Ensure that you are passing a valid component.");
    }
    var factory = getProxyFactory(args[0]);
    if (factory)
      args[0] = factory();
    return args;
  }
  var jsxRuntime, Fragment, jsx, jsxs;
  var init_jsxRuntime = __esm({
    "shims/jsxRuntime.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_lazy();
      init_wrappers();
      jsxRuntime = findByPropsLazy("jsx", "jsxs", "Fragment");
      Fragment = Symbol.for("react.fragment");
      jsx = (...args) => jsxRuntime.jsx(...unproxyFirstArg(args));
      jsxs = (...args) => jsxRuntime.jsxs(...unproxyFirstArg(args));
    }
  });

  // src/core/ui/reporter/utils/isStack.tsx
  function isComponentStack(error) {
    return "componentStack" in error && typeof error.componentStack === "string";
  }
  function hasStack(error) {
    return !!error.stack;
  }
  var init_isStack = __esm({
    "src/core/ui/reporter/utils/isStack.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
    }
  });

  // src/lib/api/assets/index.ts
  var assets_exports = {};
  __export(assets_exports, {
    filterAssets: () => filterAssets,
    findAsset: () => findAsset,
    findAssetId: () => findAssetId,
    iterateAssets: () => iterateAssets
  });
  function* iterateAssets() {
    var { flagsIndex } = getMetroCache();
    var yielded = /* @__PURE__ */ new Set();
    for (var id in flagsIndex) {
      if (flagsIndex[id] & ModuleFlags.ASSET) {
        var assetId = requireModule(Number(id));
        if (typeof assetId !== "number" || yielded.has(assetId))
          continue;
        yield getAssetById(assetId);
        yielded.add(assetId);
      }
    }
  }
  function getAssetById(id) {
    var asset = assetsModule.getAssetByID(id);
    if (!asset)
      return asset;
    return Object.assign(asset, {
      id
    });
  }
  function findAsset(param) {
    if (typeof param === "number")
      return getAssetById(param);
    if (typeof param === "string" && _nameToAssetCache[param]) {
      return _nameToAssetCache[param];
    }
    for (var asset of iterateAssets()) {
      if (typeof param === "string" && asset.name === param) {
        _nameToAssetCache[param] = asset;
        return asset;
      } else if (typeof param === "function" && param(asset)) {
        return asset;
      }
    }
  }
  function filterAssets(param) {
    var filteredAssets = [];
    for (var asset of iterateAssets()) {
      if (typeof param === "string" ? asset.name === param : param(asset)) {
        filteredAssets.push(asset);
      }
    }
    return filteredAssets;
  }
  function findAssetId(name) {
    return findAsset(name)?.id;
  }
  var _nameToAssetCache;
  var init_assets = __esm({
    "src/lib/api/assets/index.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_caches();
      init_enums();
      init_modules2();
      init_patches();
      _nameToAssetCache = {};
    }
  });

  // src/core/i18n/default.json
  var default_default;
  var init_default = __esm({
    "src/core/i18n/default.json"() {
      default_default = {
        ABOUT: "About",
        ACTIONS: "Actions",
        ARE_YOU_SURE_TO_CLEAR_DATA: "Are you sure you wish to clear the data of {name}?",
        ARE_YOU_SURE_TO_DELETE_PLUGIN: "Are you sure you wish to delete {name}? This will clear all of the plugin's data.",
        ARE_YOU_SURE_TO_DELETE_THEME: "Are you sure you wish to delete {name}?",
        ASSET_BROWSER: "Asset Browser",
        BRAND: "Brand",
        PUPU: "CloudCord",
        PUPU_URL: "CloudCord URL",
        BROWSER: "Addon Browser",
        BYTECODE: "Bytecode",
        CANCEL: "Cancel",
        CLEAR: "Clear",
        CLEAR_BUNDLE: "Clear JS Bundle",
        CLEAR_BUNDLE_DESC: "Clear the cached bundle. This will force a re-download of the bundle next app launch.",
        CLEAR_DATA: "Clear data",
        CLEAR_DATA_FAILED: "Failed to clear data for {name}",
        CLEAR_DATA_SUCCESSFUL: "Cleared data for {name}",
        CODEBERG: "",
        CODENAME: "Codename",
        COMMAND_DEBUG_DESC: "Send CloudCord debug info.",
        COMMAND_DEBUG_OPT_EPHEMERALLY: "Send debug info ephemerally.",
        COMMAND_EVAL_DESC: "Evaluate JavaScript code.",
        COMMAND_EVAL_OPT_ASYNC: "Whether to support 'await' in code. Must explicitly return for result (default: false)",
        COMMAND_EVAL_OPT_CODE: "The code to evaluate.",
        COMMAND_PLUGINS_DESC: "Send list of installed plugins.",
        COMMAND_PLUGINS_OPT_EPHEMERALLY: "Send plugins list ephemerally.",
        COMPONENT: "Component",
        CONFIRMATION_LINK_IS_A_TYPE: "This link is a **{urlType, select, plugin {Plugin} theme {Theme} other {Add-on}}**, would you like to install it?",
        CONNECT_TO_DEBUG_WEBSOCKET: "Connect to debug WebSocket",
        CONNECT_TO_REACT_DEVTOOLS: "Connect to React DevTools",
        CONTINUE: "Continue",
        COPIED_TO_CLIPBOARD: "Copied to clipboard",
        COPY_URL: "Copy URL",
        DEBUG: "Debug",
        DEBUGGER_URL: "RainDevTools URL",
        AUTO_DEBUGGER: "Automatically connect to RainDevTools",
        DEVTOOLS_URL: "React DevTools URL",
        AUTO_DEVTOOLS: "Automatically connect to React Devtools",
        DELETE: "Delete",
        DESC_EXTRACT_FONTS_FROM_THEME: 'Looks out for "fonts" field in your currently applied theme and install it.',
        DEVELOPER: "Developer",
        DEVELOPER_SETTINGS: "Developer Settings",
        DISABLE_THEME: "Disable Theme",
        DISABLE_UPDATES: "Disable Updates",
        DISCORD_SERVER: "Discord Server",
        DONE: "Done",
        ENABLE_EVAL_COMMAND: "Enable /eval command",
        ENABLE_EVAL_COMMAND_DESC: "Evaluate JavaScript directly from a command. Be cautious when using this command as it may pose a security risk. Make sure to know what you are doing.",
        ENABLE_UPDATES: "Enable Updates",
        ERROR_BOUNDARY_TOOLS_LABEL: "ErrorBoundary Tools",
        EXTRACT: "Extract",
        FONT_NAME: "Font Name",
        FONTS: "Fonts",
        GENERAL: "General",
        GITHUB: "GitHub",
        HOLD_UP: "Hold Up",
        INFO: "Info",
        INSTALL: "Install",
        INSTALL_ADDON: "Install an add-on",
        INSTALL_FONT: "Install a font",
        INSTALL_PLUGIN: "Install a plugin",
        INSTALL_REACT_DEVTOOLS: "Install React DevTools",
        INSTALL_THEME: "Install a theme",
        LABEL_EXTRACT_FONTS_FROM_THEME: "Extract font from theme",
        LINKS: "Links",
        LOAD_FROM_CUSTOM_URL: "Load from custom URL",
        LOAD_FROM_CUSTOM_URL_DEC: "Load CloudCord from a custom endpoint.",
        LOAD_REACT_DEVTOOLS: "Load React DevTools",
        LOADER: "Loader",
        MACHINE_ID: "Machine ID",
        MANUFACTURER: "Manufacturer",
        MESSAGE: "Message",
        MISCELLANEOUS: "Miscellaneous",
        MODAL_RELOAD_REQUIRED: "Reload app?",
        MODAL_RELOAD_REQUIRED_DESC: "A reload is required to see the changes. Do you want to reload now?",
        MODAL_THEME_REFETCHED: "Theme refetched",
        MODAL_THEME_REFETCHED_DESC: "A reload is required to see the changes. Do you want to reload now?",
        MODAL_UNPROXIED_PLUGIN_DESC: "The plugin you are trying to install has not been proxied/verified by staff. Are you sure you want to continue?",
        MODAL_UNPROXIED_PLUGIN_HEADER: "Unproxied Plugin",
        MODEL: "Model",
        MODELID: "Model Identifier",
        OPEN_IN_BROWSER: "Open in Browser",
        OPERATING_SYSTEM: "Operating System",
        OVERFLOW_PLUGIN_SETTINGS: "Plugin Settings",
        PLATFORM: "Platform",
        PLUGIN_REFETCH_FAILED: "Failed to refetch plugin",
        PLUGIN_REFETCH_SUCCESSFUL: "Successfully refetched plugin",
        PLUGINS: "Plugins",
        REFETCH: "Refetch",
        RELOAD: "Reload",
        RELOAD_DISCORD: "Reload Discord",
        RELOAD_IN_NORMAL_MODE: "Reload in Normal Mode",
        RELOAD_IN_NORMAL_MODE_DESC: "Safe mode currently enabled, tap to reload in normal mode",
        RELOAD_IN_SAFE_MODE: "Reload in Safe Mode",
        RELOAD_IN_SAFE_MODE_DESC: "Tap to reload Discord without loading addons",
        REMOVE: "Remove",
        RESTART_REQUIRED_TO_TAKE_EFFECT: "Restart is required to take effect",
        RETRY: "Retry",
        RETRY_RENDER: "Retry Render",
        SAFE_MODE: "Safe Mode",
        SAFE_MODE_NOTICE_FONTS: "You are in safe mode, meaning fonts have been temporarily disabled. {enabled, select, true {If a font appears to be causing the issue, you can press below to disable it persistently.} other {}}",
        SAFE_MODE_NOTICE_PLUGINS: "You are in safe mode, so plugins cannot be loaded. Disable any misbehaving plugins, then return to Normal Mode from the General settings page.",
        SAFE_MODE_NOTICE_THEMES: "You are in safe mode, meaning themes have been temporarily disabled. {enabled, select, true {If a theme appears to be causing the issue, you can press below to disable it persistently.} other {}}",
        SEARCH: "Search",
        SEPARATOR: ", ",
        SETTINGS_ACTIVATE_DISCORD_EXPERIMENTS: "Activate Discord Experiments",
        SETTINGS_ACTIVATE_DISCORD_EXPERIMENTS_DESC: "Warning: Messing with this feature may lead to account termination. I heavily discourage using this and am not responsible for anything that happens if you use it",
        STACK_TRACE: "Stack Trace",
        SUCCESSFULLY_INSTALLED: "Successfully installed",
        THEME_EXTRACTOR_DESC: "This pack overrides the following: {fonts}",
        THEME_REFETCH_FAILED: "Failed to refetch theme",
        THEME_REFETCH_SUCCESSFUL: "Successfully refetched theme",
        THEMES: "Themes",
        THEMES_RELOAD_FOR_CHANGES: "Reload the app to fully apply changes",
        TOASTS_INSTALLED_PLUGIN: "Installed plugin",
        TOASTS_PLUGIN_UPDATE: "{update, select, true {Enabled} other {Disabled}} updates for {name}",
        UH_OH: "Uh Oh",
        UNINSTALL: "Uninstall",
        UNINSTALL_TITLE: "Uninstall {title}",
        URL_PLACEHOLDER: "https://github.com/xohus/cloudcord",
        VERSION: "Version",
        VERSIONS: "Versions"
      };
    }
  });

  // src/core/i18n/index.ts
  function fetchLocale(locale) {
    var resolvedLocale = _lastSetLocale = languageMap[locale] ?? locale;
    logger.log("[i18n] fetchLocale called:", locale, "->", resolvedLocale);
    if (!_loadedLocale.has(resolvedLocale)) {
      _loadedLocale.add(resolvedLocale);
      if (resolvedLocale.toLowerCase().startsWith("en")) {
        logger.log("[i18n] Using local default.json for English locale");
        _loadedStrings[resolvedLocale] = default_default;
        _currentLocale = resolvedLocale;
      } else {
        fetch(`https://codeberg.org/cocobo1/cloudcord-i18n/raw/branch/main/base/${resolvedLocale}.json`).then((r) => r.json()).then((strings) => {
          logger.log("[i18n] Loaded strings for:", resolvedLocale);
          _loadedStrings[resolvedLocale] = strings;
          _currentLocale = resolvedLocale;
        }).catch((e) => logger.error(`[i18n] Error fetching strings for ${resolvedLocale}: ${e}`));
      }
    } else {
      _currentLocale = resolvedLocale;
    }
  }
  function initFetchI18nStrings() {
    var attempts = 0;
    var checkAndFetch = () => {
      attempts++;
      try {
        var LocaleStore = findByStoreName("LocaleStore");
        logger.log("[i18n] Attempt", attempts, "- LocaleStore:", !!LocaleStore);
        if (!LocaleStore) {
          logger.log("[i18n] LocaleStore not found yet");
          return false;
        }
        if (LocaleStore?._isInitialized !== true) {
          logger.log("[i18n] LocaleStore not initialized yet");
          return false;
        }
        var locale = LocaleStore.locale;
        if (locale) {
          logger.log("[i18n] Using LocaleStore:", locale);
          fetchLocale(locale);
          return true;
        }
      } catch (e) {
        logger.log("[i18n] Error:", e);
      }
      return false;
    };
    var tryTimes = () => {
      if (checkAndFetch())
        return;
      if (attempts < 15) {
        setTimeout(tryTimes, 500);
      }
    };
    tryTimes();
    var cb = (e) => {
      if (e?.settings?.changes?.loading) {
        logger.log("[i18n] Settings loading, skipping...");
        return;
      }
      var locale = e?.settings?.changes?.protoToSave?.localization?.locale?.value;
      logger.log("[i18n] Locale changed:", locale);
      if (locale) {
        logger.log("[i18n] Found locale in event:", locale);
        fetchLocale(locale);
      }
    };
    FluxDispatcher.subscribe("USER_SETTINGS_PROTO_UPDATE_EDIT_INFO", cb);
    return () => {
      FluxDispatcher.unsubscribe("USER_SETTINGS_PROTO_UPDATE_EDIT_INFO", cb);
    };
  }
  function formatString(key, val) {
    var str = Strings[key];
    return new IntlMessageFormat(str).format(val);
  }
  var IntlMessageFormat, _currentLocale, _lastSetLocale, _loadedLocale, _loadedStrings, Strings, languageMap;
  var init_i18n = __esm({
    "src/core/i18n/index.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_logger();
      init_common();
      init_wrappers();
      init_default();
      IntlMessageFormat = findByNameLazy("MessageFormat");
      _currentLocale = null;
      _lastSetLocale = null;
      _loadedLocale = /* @__PURE__ */ new Set();
      _loadedStrings = {};
      Strings = new Proxy({}, {
        get: (_t, prop) => {
          if (_currentLocale && _loadedStrings[_currentLocale]?.[prop]) {
            return _loadedStrings[_currentLocale]?.[prop];
          }
          return default_default[prop];
        }
      });
      languageMap = {
        "ar-SA": "ar",
        "bn-BD": "bn",
        "ca-ES": "ca",
        "de-DE": "de",
        "es-ES": "es",
        "es-419": "es",
        "fa-IR": "fa",
        "fi-FI": "fi",
        "fr-FR": "fr",
        "hi-IN": "hi",
        "hr-HR": "hr",
        "hu-HU": "hu",
        "id-ID": "id",
        "it-IT": "it",
        "ja-JP": "ja",
        "pl-PL": "pl",
        "pt-BR": "pt_BR",
        "ru-RU": "ru",
        "sk-SK": "sk",
        "sv-SE": "sv",
        "tr-TR": "tr",
        "vi-VN": "vi"
      };
    }
  });

  // src/lib/ui/toasts.ts
  var toasts_exports = {};
  __export(toasts_exports, {
    showToast: () => showToast
  });
  var uuid4, showToast;
  var init_toasts = __esm({
    "src/lib/ui/toasts.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_i18n();
      init_assets();
      init_lazy();
      init_common();
      init_wrappers();
      ({ uuid4 } = lazyDestructure(() => findByProps("uuid4")));
      showToast = (content, asset) => toasts.open({
        // ? In build 182205/44707, Discord changed their toasts, source is no longer used, rather icon, and a key is needed.
        // TODO: We could probably have the developer specify a key themselves, but this works to fix toasts
        key: `vd-toast-${uuid4()}`,
        content,
        source: asset,
        icon: asset
      });
      showToast.showCopyToClipboard = (message = Strings.COPIED_TO_CLIPBOARD) => {
        showToast(message, findAssetId("toast_copy_link"));
      };
    }
  });

  // src/lib/api/debug.ts
  var debug_exports = {};
  __export(debug_exports, {
    connectRdt: () => connectRdt,
    connectToDebugger: () => connectToDebugger2,
    disconnectFromDebugger: () => disconnectFromDebugger2,
    disconnectRdt: () => disconnectRdt,
    getDebugInfo: () => getDebugInfo,
    initDebugger: () => initDebugger,
    isConnectedToDebugger: () => isConnectedToDebugger2,
    patchLogHook: () => patchLogHook,
    rdtClient: () => rdtClient,
    rdtConnected: () => rdtConnected,
    toggleSafeMode: () => toggleSafeMode,
    useIsRdtConnected: () => useIsRdtConnected,
    versionHash: () => versionHash
  });
  function toggleSafeMode() {
    return _async_to_generator(function* () {
      settings.safeMode = {
        ...settings.safeMode,
        enabled: !settings.safeMode?.enabled
      };
      if (isThemeSupported()) {
        if (getThemeFromLoader()?.id)
          settings.safeMode.currentThemeId = getThemeFromLoader().id;
        if (settings.safeMode?.enabled) {
          yield selectTheme(null);
        } else if (settings.safeMode?.currentThemeId) {
          yield selectTheme(themes[settings.safeMode?.currentThemeId]);
        }
      }
      setTimeout(BundleUpdaterManager.reload, 400);
    })();
  }
  function serializeMessage2(msg) {
    return JSON.stringify(msg);
  }
  function sendLog2(level, ...args) {
    if (socket2?.readyState === WebSocket.OPEN) {
      var message = {
        type: "log",
        data: {
          level,
          message: args
        }
      };
      socket2.send(serializeMessage2(message));
    }
  }
  function patchConsoleAndLogger2() {
    originalConsoleLog2 = console.log;
    console.log = function(...args) {
      originalConsoleLog2.apply(console, args);
      sendLog2("default", ...args);
    };
    originalConsoleError2 = console.error;
    console.error = function(...args) {
      originalConsoleError2.apply(console, args);
      sendLog2("error", ...args);
    };
    originalConsoleWarn2 = console.warn;
    console.warn = function(...args) {
      originalConsoleWarn2.apply(console, args);
      sendLog2("warn", ...args);
    };
    if (logger) {
      originalLoggerLog2 = logger.log;
      logger.log = function(...args) {
        originalLoggerLog2.apply(logger, args);
        sendLog2("default", ...args);
      };
      originalLoggerError2 = logger.error;
      logger.error = function(...args) {
        originalLoggerError2.apply(logger, args);
        sendLog2("error", ...args);
      };
      originalLoggerWarn2 = logger.warn;
      logger.warn = function(...args) {
        originalLoggerWarn2.apply(logger, args);
        sendLog2("warn", ...args);
      };
    }
  }
  function unpatchConsoleAndLogger2() {
    if (originalConsoleLog2) {
      console.log = originalConsoleLog2;
      originalConsoleLog2 = void 0;
    }
    if (originalConsoleError2) {
      console.error = originalConsoleError2;
      originalConsoleError2 = void 0;
    }
    if (originalConsoleWarn2) {
      console.warn = originalConsoleWarn2;
      originalConsoleWarn2 = void 0;
    }
    if (logger) {
      if (originalLoggerLog2) {
        logger.log = originalLoggerLog2;
        originalLoggerLog2 = void 0;
      }
      if (originalLoggerError2) {
        logger.error = originalLoggerError2;
        originalLoggerError2 = void 0;
      }
      if (originalLoggerWarn2) {
        logger.warn = originalLoggerWarn2;
        originalLoggerWarn2 = void 0;
      }
    }
  }
  function connectToDebugger2(url2) {
    if (socket2 !== void 0 && socket2.readyState !== WebSocket.CLOSED) {
      unpatchConsoleAndLogger2();
      socket2.close();
    }
    if (!url2) {
      showToast("Invalid debugger URL!", findAssetId("Small"));
      return;
    }
    try {
      socket2 = new WebSocket(`ws://${url2}`);
      socket2.addEventListener("open", () => {
        showToast("Connected to debugger.", findAssetId("Check"));
        var hello = {
          type: "hello",
          data: {
            version: VERSION2
          }
        };
        socket2?.send(serializeMessage2(hello));
        patchConsoleAndLogger2();
      });
      socket2.addEventListener("message", (message) => {
        try {
          var data = JSON.parse(message.data);
          if (data.type === "run" && data.data?.code) {
            try {
              (0, eval)(data.data.code);
            } catch (e) {
              console.error("Error executing remote code:", e);
            }
          }
        } catch (e) {
          try {
            (0, eval)(message.data);
          } catch (err) {
            console.error(err);
          }
        }
      });
      socket2.addEventListener("close", () => {
        showToast("Disconnected from debugger.", findAssetId("Small"));
        unpatchConsoleAndLogger2();
      });
      socket2.addEventListener("error", (err) => {
        console.log(`Debugger error: ${err.message}`);
        showToast("An error occurred with the debugger connection!", findAssetId("Small"));
        unpatchConsoleAndLogger2();
      });
    } catch (e) {
      logger.error("Failed to connect to debugger:", e);
      showToast("Failed to connect to debugger!", findAssetId("Small"));
    }
  }
  function disconnectFromDebugger2() {
    if (socket2) {
      unpatchConsoleAndLogger2();
      socket2.close();
      socket2 = void 0;
      showToast("Disconnected from debugger.", findAssetId("Check"));
    }
  }
  function isConnectedToDebugger2() {
    return socket2?.readyState === WebSocket.OPEN;
  }
  function bump() {
    for (var x2 of changeHooks)
      x2(rdtConnected);
  }
  function cleanupRdt() {
    rdtClient = null;
    rdtConnected = false;
    bump();
  }
  function connectRdt(url2, quiet) {
    if (!isReactDevToolsPreloaded() || rdtClient)
      return;
    var base = url2.split(":").slice(0, -1).join(":");
    var ws = rdtClient = new WebSocket(`ws://${base}:${rdtPort}`);
    ws.addEventListener("open", () => {
      if (!quiet)
        showToast("Connected to React DevTools", findAssetId("CheckmarkSmallIcon"));
      rdtConnected = true;
      bump();
    });
    ws.addEventListener("close", () => {
      cleanupRdt();
    });
    ws.addEventListener("error", (e) => {
      cleanupRdt();
      var err = e?.message ?? e?.stack ?? String(e);
      logger.error("React DevTools error:", err);
      if (!quiet)
        showToast(err, findAssetId("CircleXIcon-primary"));
    });
    var devTools = globalThis[getReactDevToolsProp() || "__vendetta_rdc"];
    if (devTools?.connectToDevTools) {
      devTools.connectToDevTools({
        websocket: ws,
        resolveRNStyle: import_react_native5.StyleSheet.flatten
      });
    }
  }
  function disconnectRdt() {
    rdtClient?.close();
  }
  function useIsRdtConnected() {
    var [connected, update] = React.useState(rdtConnected);
    React.useEffect(() => {
      changeHooks.add(update);
      return () => void changeHooks.delete(update);
    }, []);
    return connected;
  }
  function patchLogHook() {
    var unpatch = after("nativeLoggingHook", globalThis, (args) => {
      if (socket2?.readyState === WebSocket.OPEN) {
        sendLog2(args[1] === "error" ? "error" : args[1] === "warn" ? "warn" : "default", args[0]);
      }
      logger.log(args[0]);
    });
    return () => {
      socket2 && socket2.close();
      unpatch();
    };
  }
  function getDebugInfo() {
    var hermesProps = globalThis.HermesInternal.getRuntimeProperties();
    var hermesVer = hermesProps["OSS Release Version"];
    var padding = "for RN ";
    var PlatformConstants = import_react_native5.Platform.constants;
    var rnVer = PlatformConstants.reactNativeVersion;
    return {
      vendetta: {
        version: versionHash.split("-")[0],
        loader: getLoaderName()
      },
      bunny: {
        version: versionHash,
        loader: {
          name: getLoaderName(),
          version: getLoaderVersion()
        }
      },
      discord: {
        version: NativeClientInfoModule.getConstants().Version,
        build: NativeClientInfoModule.getConstants().Build
      },
      react: {
        version: React.version,
        nativeVersion: hermesVer.startsWith(padding) ? hermesVer.substring(padding.length) : `${rnVer.major}.${rnVer.minor}.${rnVer.patch}`
      },
      hermes: {
        version: hermesVer,
        buildType: hermesProps.Build,
        bytecodeVersion: hermesProps["Bytecode Version"]
      },
      ...import_react_native5.Platform.select({
        android: {
          os: {
            name: "Android",
            version: PlatformConstants.Release,
            sdk: PlatformConstants.Version
          }
        },
        ios: {
          os: {
            name: PlatformConstants.systemName,
            version: PlatformConstants.osVersion
          }
        }
      }),
      ...import_react_native5.Platform.select({
        android: {
          device: {
            manufacturer: PlatformConstants.Manufacturer,
            brand: PlatformConstants.Brand,
            model: PlatformConstants.Model,
            codename: NativeDeviceModule.device
          }
        },
        ios: {
          device: {
            manufacturer: NativeDeviceModule.deviceManufacturer,
            brand: NativeDeviceModule.deviceBrand,
            model: NativeDeviceModule.deviceModel,
            codename: NativeDeviceModule.device
          }
        }
      })
    };
  }
  function initDebugger() {
    if (settings.autoDebugger) {
      try {
        connectToDebugger2(settings.debuggerUrl);
      } catch (e) {
        logger.error("Failed to connect to Debugger during startup:", e);
      }
    }
    if (settings.autoDevTools) {
      try {
        if (settings.devToolsUrl) {
          connectRdt(settings.devToolsUrl, true);
        }
      } catch (e) {
        logger.error("Failed to connect to ReactDevTools during startup:", e);
      }
    }
  }
  var import_react_native5, socket2, originalConsoleLog2, originalConsoleError2, originalConsoleWarn2, originalLoggerLog2, originalLoggerError2, originalLoggerWarn2, VERSION2, rdtPort, rdtClient, rdtConnected, changeHooks, versionHash;
  var init_debug = __esm({
    "src/lib/api/debug.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_async_to_generator();
      init_themes();
      init_assets();
      init_loader();
      init_modules();
      init_patcher();
      init_settings();
      init_logger();
      init_toasts();
      import_react_native5 = __toESM(require_react_native());
      VERSION2 = 1;
      rdtPort = 8097;
      rdtClient = null;
      rdtConnected = false;
      changeHooks = /* @__PURE__ */ new Set();
      versionHash = "v0.1";
    }
  });

  // src/lib/ui/components/wrappers/AlertModal.tsx
  function AlertModal2(props) {
    var forwardFailedModal = findByFilePath("modules/forwarding/native/ForwardFailedAlertModal.tsx");
    if (!forwardFailedModal && "extraContent" in props) {
      props.content = /* @__PURE__ */ jsxs(import_react_native6.View, {
        style: {
          gap: 16
        },
        children: [
          /* @__PURE__ */ jsx(Text, {
            variant: "text-md/medium",
            color: "text-muted",
            children: props.content
          }),
          /* @__PURE__ */ jsx(import_react_native6.View, {
            children: props.extraContent
          })
        ]
      });
      delete props.extraContent;
    }
    return /* @__PURE__ */ jsx(_AlertModal, {
      ...props
    });
  }
  var import_react_native6, _AlertModal, _AlertActionButton, AlertActionButton2;
  var init_AlertModal = __esm({
    "src/lib/ui/components/wrappers/AlertModal.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_jsxRuntime();
      init_lazy();
      init_metro();
      init_components();
      import_react_native6 = __toESM(require_react_native());
      ({ AlertModal: _AlertModal, AlertActionButton: _AlertActionButton } = lazyDestructure(() => findByProps("AlertModal", "AlertActions")));
      AlertActionButton2 = _AlertActionButton;
    }
  });

  // src/lib/ui/components/wrappers/index.ts
  var wrappers_exports = {};
  __export(wrappers_exports, {
    AlertActionButton: () => AlertActionButton2,
    AlertModal: () => AlertModal2
  });
  var init_wrappers2 = __esm({
    "src/lib/ui/components/wrappers/index.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_AlertModal();
    }
  });

  // src/lib/ui/color.ts
  function isSemanticColor(sym) {
    return colorResolver.isSemanticColor(sym);
  }
  function resolveSemanticColor(sym, theme = ThemeStore2.theme) {
    return colorResolver.resolveSemanticColor(theme, sym);
  }
  var color, semanticColors, rawColors, ThemeStore2, colorResolver;
  var init_color = __esm({
    "src/lib/ui/color.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_common();
      init_wrappers();
      color = findByProps("SemanticColor");
      semanticColors = color?.default?.colors ?? constants?.ThemeColorMap;
      rawColors = color?.default?.unsafe_rawColors ?? constants?.Colors;
      ThemeStore2 = findByStoreNameLazy("ThemeStore");
      colorResolver = color.default.meta ??= color.default.internal;
    }
  });

  // src/lib/ui/styles.ts
  var styles_exports = {};
  __export(styles_exports, {
    TextStyleSheet: () => TextStyleSheet,
    ThemeContext: () => ThemeContext,
    createLegacyClassComponentStyles: () => createLegacyClassComponentStyles,
    createStyles: () => createStyles,
    createThemedStyleSheet: () => createThemedStyleSheet
  });
  function createStyles(sheet) {
    return proxyLazy(() => Styles.createStyles(sheet));
  }
  function createLegacyClassComponentStyles(sheet) {
    return proxyLazy(() => Styles.createLegacyClassComponentStyles(sheet));
  }
  function createThemedStyleSheet(sheet) {
    for (var key in sheet) {
      sheet[key] = new Proxy(import_react_native7.StyleSheet.flatten(sheet[key]), {
        get(target, prop, receiver) {
          var res = Reflect.get(target, prop, receiver);
          return isSemanticColor(res) ? resolveSemanticColor(res) : res;
        }
      });
    }
    return sheet;
  }
  var import_react_native7, Styles, ThemeContext, TextStyleSheet;
  var init_styles = __esm({
    "src/lib/ui/styles.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_lazy();
      init_wrappers();
      init_color();
      import_react_native7 = __toESM(require_react_native());
      Styles = findByPropsLazy("createStyles");
      ({ ThemeContext } = lazyDestructure(() => findByProps("ThemeContext"), {
        hint: "object"
      }));
      ({ TextStyleSheet } = lazyDestructure(() => findByProps("TextStyleSheet")));
    }
  });

  // src/lib/ui/components/Codeblock.tsx
  function Codeblock({ selectable, style, children }) {
    if (!selectable)
      return /* @__PURE__ */ jsx(TextBasedCodeblock, {
        style,
        children
      });
    return import_react_native8.Platform.select({
      ios: /* @__PURE__ */ jsx(InputBasedCodeblock, {
        style,
        children
      }),
      default: /* @__PURE__ */ jsx(TextBasedCodeblock, {
        style,
        children,
        selectable: true
      })
    });
  }
  var import_react_native8, useStyles, InputBasedCodeblock, TextBasedCodeblock;
  var init_Codeblock = __esm({
    "src/lib/ui/components/Codeblock.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_jsxRuntime();
      init_common();
      init_color();
      init_styles();
      import_react_native8 = __toESM(require_react_native());
      useStyles = createStyles({
        codeBlock: {
          fontFamily: constants.Fonts.CODE_NORMAL,
          fontSize: 12,
          textAlignVertical: "center",
          backgroundColor: semanticColors.CARD_BACKGROUND_DEFAULT,
          color: semanticColors.TEXT_DEFAULT,
          borderWidth: 1,
          borderRadius: 12,
          borderColor: semanticColors.BORDER_SUBTLE,
          padding: 10
        }
      });
      InputBasedCodeblock = ({ style, children }) => /* @__PURE__ */ jsx(import_react_native8.TextInput, {
        editable: false,
        multiline: true,
        style: [
          useStyles().codeBlock,
          style && style
        ],
        value: children
      });
      TextBasedCodeblock = ({ selectable, style, children }) => /* @__PURE__ */ jsx(import_react_native8.Text, {
        selectable,
        style: [
          useStyles().codeBlock,
          style && style
        ],
        children
      });
    }
  });

  // src/lib/ui/sheets.ts
  var sheets_exports = {};
  __export(sheets_exports, {
    hideSheet: () => hideSheet,
    showSheet: () => showSheet
  });
  function showSheet(key, lazyImport, props) {
    if (!("then" in lazyImport))
      lazyImport = Promise.resolve({
        default: lazyImport
      });
    actionSheet.openLazy(lazyImport, key, props ?? {});
  }
  function hideSheet(key) {
    actionSheet.hideActionSheet(key);
  }
  var actionSheet;
  var init_sheets = __esm({
    "src/lib/ui/sheets.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_wrappers();
      actionSheet = findByPropsLazy("openLazy", "hideActionSheet");
    }
  });

  // src/core/ui/reporter/utils/parseComponentStack.tsx
  function parseComponentStack(componentStack) {
    return componentStack.split(/[\s|\n]+?in /).filter(Boolean);
  }
  var init_parseComponentStack = __esm({
    "src/core/ui/reporter/utils/parseComponentStack.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
    }
  });

  // globals:react
  var require_react = __commonJS({
    "globals:react"(exports, module) {
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      module.exports = require_depsModule()["react"];
    }
  });

  // src/core/ui/reporter/components/ErrorComponentStackCard.tsx
  function ErrorComponentStackCard(props) {
    var [collapsed, setCollapsed] = (0, import_react.useState)(true);
    var stack;
    try {
      stack = parseComponentStack(props.componentStack);
      stack = collapsed ? stack.slice(0, 4) : stack;
    } catch (e) {
      return;
    }
    return /* @__PURE__ */ jsx(Card, {
      children: /* @__PURE__ */ jsxs(import_react_native9.View, {
        style: {
          gap: 8
        },
        children: [
          /* @__PURE__ */ jsx(Text, {
            variant: "heading-lg/bold",
            children: "Component Stack"
          }),
          /* @__PURE__ */ jsx(import_react_native9.View, {
            style: {
              gap: 4
            },
            children: stack.map((component) => /* @__PURE__ */ jsxs(import_react_native9.View, {
              style: {
                flexDirection: "row"
              },
              children: [
                /* @__PURE__ */ jsx(Text, {
                  variant: "text-md/bold",
                  color: "text-muted",
                  children: "<"
                }),
                /* @__PURE__ */ jsx(Text, {
                  variant: "text-md/bold",
                  children: component
                }),
                /* @__PURE__ */ jsx(Text, {
                  variant: "text-md/bold",
                  color: "text-muted",
                  children: "/>"
                })
              ]
            }))
          }),
          collapsed && /* @__PURE__ */ jsx(Text, {
            children: "..."
          }),
          /* @__PURE__ */ jsxs(import_react_native9.View, {
            style: {
              gap: 8,
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center"
            },
            children: [
              /* @__PURE__ */ jsx(Button, {
                variant: "secondary",
                text: `Show ${collapsed ? "more" : "less"}`,
                icon: collapsed ? findAssetId("down_arrow") : /* @__PURE__ */ jsx(import_react_native9.Image, {
                  style: {
                    transform: [
                      {
                        rotate: `${collapsed ? 0 : 180}deg`
                      }
                    ]
                  },
                  source: findAssetId("down_arrow")
                }),
                onPress: () => setCollapsed((v2) => !v2)
              }),
              /* @__PURE__ */ jsx(Button, {
                variant: "secondary",
                text: "Copy",
                icon: findAssetId("CopyIcon"),
                onPress: () => clipboard.setString(props.componentStack)
              })
            ]
          })
        ]
      })
    });
  }
  var import_react, import_react_native9;
  var init_ErrorComponentStackCard = __esm({
    "src/core/ui/reporter/components/ErrorComponentStackCard.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_jsxRuntime();
      init_parseComponentStack();
      init_assets();
      init_common();
      init_components();
      import_react = __toESM(require_react());
      import_react_native9 = __toESM(require_react_native());
    }
  });

  // src/core/ui/reporter/utils/parseErrorStack.ts
  function isInternalBytecodeSourceUrl(sourceUrl) {
    return sourceUrl === "InternalBytecode.js";
  }
  function parseLine(line) {
    var asFrame = line.match(RE_FRAME);
    if (asFrame) {
      return {
        type: "FRAME",
        functionName: asFrame[1],
        location: asFrame[2] === "native" ? {
          type: "NATIVE"
        } : asFrame[3] === "address at " ? isInternalBytecodeSourceUrl(asFrame[4]) ? {
          type: "INTERNAL_BYTECODE",
          sourceUrl: asFrame[4],
          line1Based: Number.parseInt(asFrame[5], 10),
          virtualOffset0Based: Number.parseInt(asFrame[6], 10)
        } : {
          type: "BYTECODE",
          sourceUrl: asFrame[4],
          line1Based: Number.parseInt(asFrame[5], 10),
          virtualOffset0Based: Number.parseInt(asFrame[6], 10)
        } : {
          type: "SOURCE",
          sourceUrl: asFrame[4],
          line1Based: Number.parseInt(asFrame[5], 10),
          column1Based: Number.parseInt(asFrame[6], 10)
        }
      };
    }
    var asSkipped = line.match(RE_SKIPPED);
    if (asSkipped) {
      return {
        type: "SKIPPED",
        count: Number.parseInt(asSkipped[1], 10)
      };
    }
  }
  function parseHermesStack(stack) {
    var lines = stack.split(/\n/);
    var entries = [];
    var lastMessageLine = -1;
    for (var i = 0; i < lines.length; ++i) {
      var line = lines[i];
      if (!line) {
        continue;
      }
      var entry = parseLine(line);
      if (entry) {
        entries.push(entry);
        continue;
      }
      if (RE_COMPONENT_NO_STACK.test(line)) {
        continue;
      }
      lastMessageLine = i;
      entries = [];
    }
    var message = lines.slice(0, lastMessageLine + 1).join("\n");
    return {
      message,
      entries
    };
  }
  function convertHermesStack(stack) {
    var frames = [];
    for (var entry of stack.entries) {
      if (entry.type !== "FRAME") {
        continue;
      }
      var { location, functionName } = entry;
      if (location.type === "NATIVE" || location.type === "INTERNAL_BYTECODE") {
        continue;
      }
      frames.push({
        methodName: functionName,
        file: location.sourceUrl,
        lineNumber: location.line1Based,
        column: location.type === "SOURCE" ? location.column1Based - 1 : location.virtualOffset0Based
      });
    }
    return frames;
  }
  function parseErrorStack(errorStack) {
    if (errorStack == null) {
      return [];
    }
    var parsedStack = Array.isArray(errorStack) ? errorStack : convertHermesStack(parseHermesStack(errorStack));
    return parsedStack;
  }
  var RE_FRAME, RE_SKIPPED, RE_COMPONENT_NO_STACK;
  var init_parseErrorStack = __esm({
    "src/core/ui/reporter/utils/parseErrorStack.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      RE_FRAME = /^ {4}at (.+?)(?: \((native)\)?| \((address at )?(.*?):(\d+):(\d+)\))$/;
      RE_SKIPPED = /^ {4}... skipping (\d+) frames$/;
      RE_COMPONENT_NO_STACK = /^ {4}at .*$/;
    }
  });

  // src/core/ui/reporter/components/ErrorStackCard.tsx
  function ErrorStackCard(props) {
    var [collapsed, setCollapsed] = (0, import_react2.useState)(true);
    var stack;
    try {
      var parsedErrorStack = parseErrorStack(props.error.stack);
      stack = collapsed ? parsedErrorStack.slice(0, 4) : parsedErrorStack;
    } catch (e) {
      return null;
    }
    return /* @__PURE__ */ jsx(Card, {
      children: /* @__PURE__ */ jsxs(import_react_native10.View, {
        style: {
          gap: 12
        },
        children: [
          /* @__PURE__ */ jsx(Text, {
            variant: "heading-lg/bold",
            children: "Call Stack"
          }),
          /* @__PURE__ */ jsx(import_react_native10.View, {
            style: {
              gap: 4
            },
            children: stack.map((f, id) => /* @__PURE__ */ jsx(Line, {
              id,
              frame: f
            }))
          }),
          collapsed && /* @__PURE__ */ jsx(Text, {
            children: "..."
          }),
          /* @__PURE__ */ jsxs(import_react_native10.View, {
            style: {
              gap: 8,
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center"
            },
            children: [
              /* @__PURE__ */ jsx(Button, {
                variant: "secondary",
                text: `Show ${collapsed ? "more" : "less"}`,
                icon: collapsed ? findAssetId("down_arrow") : /* @__PURE__ */ jsx(import_react_native10.Image, {
                  style: {
                    transform: [
                      {
                        rotate: `${collapsed ? 0 : 180}deg`
                      }
                    ]
                  },
                  source: findAssetId("down_arrow")
                }),
                onPress: () => setCollapsed((v2) => !v2)
              }),
              /* @__PURE__ */ jsx(Button, {
                variant: "secondary",
                text: "Copy",
                icon: findAssetId("CopyIcon"),
                onPress: () => clipboard.setString(props.error.stack)
              })
            ]
          })
        ]
      })
    });
  }
  function Line(props) {
    var [collapsed, setCollapsed] = (0, import_react2.useState)(true);
    return /* @__PURE__ */ jsxs(import_react_native10.Pressable, {
      onPress: () => setCollapsed((v2) => !v2),
      children: [
        /* @__PURE__ */ jsx(Text, {
          style: {
            fontFamily: constants.Fonts.CODE_BOLD
          },
          children: props.frame.methodName
        }),
        /* @__PURE__ */ jsx(Text, {
          style: {
            fontFamily: constants.Fonts.CODE_NORMAL
          },
          ellipsizeMode: "middle",
          numberOfLines: collapsed ? 1 : void 0,
          children: /* @__PURE__ */ jsxs(Text, {
            color: "text-muted",
            children: [
              props.frame.file === INDEX_BUNDLE_FILE ? "jsbundle" : props.frame.file,
              ":",
              props.frame.lineNumber,
              ":",
              props.frame.column
            ]
          })
        })
      ]
    }, props.id);
  }
  var import_react2, import_react_native10;
  var init_ErrorStackCard = __esm({
    "src/core/ui/reporter/components/ErrorStackCard.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_jsxRuntime();
      init_parseErrorStack();
      init_assets();
      init_common();
      init_components();
      import_react2 = __toESM(require_react());
      import_react_native10 = __toESM(require_react_native());
      init_ErrorCard();
    }
  });

  // src/core/ui/reporter/components/ErrorDetailsActionSheet.tsx
  function ErrorDetailsActionSheet(props) {
    return /* @__PURE__ */ jsx(ActionSheet, {
      children: /* @__PURE__ */ jsxs(import_react_native11.View, {
        style: {
          gap: 12,
          paddingVertical: 12
        },
        children: [
          /* @__PURE__ */ jsx(Text, {
            variant: "heading-lg/extrabold",
            children: "Error"
          }),
          /* @__PURE__ */ jsx(Codeblock, {
            selectable: true,
            children: props.error.message
          }),
          hasStack(props.error) && /* @__PURE__ */ jsx(ErrorStackCard, {
            error: props.error
          }),
          isComponentStack(props.error) ? /* @__PURE__ */ jsx(ErrorComponentStackCard, {
            componentStack: props.error.componentStack
          }) : null
        ]
      })
    });
  }
  var import_react_native11;
  var init_ErrorDetailsActionSheet = __esm({
    "src/core/ui/reporter/components/ErrorDetailsActionSheet.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_jsxRuntime();
      init_isStack();
      init_components2();
      init_components();
      import_react_native11 = __toESM(require_react_native());
      init_ErrorComponentStackCard();
      init_ErrorStackCard();
    }
  });

  // src/core/ui/reporter/components/ErrorCard.tsx
  function ErrorCard(props) {
    return /* @__PURE__ */ jsx(Card, {
      children: /* @__PURE__ */ jsxs(Stack, {
        children: [
          props.header && typeof props.header !== "string" ? props.header : /* @__PURE__ */ jsx(Text, {
            variant: "heading-lg/bold",
            children: props.header ?? Strings.UH_OH
          }),
          /* @__PURE__ */ jsx(Codeblock, {
            selectable: true,
            children: String(props.error)
          }),
          /* @__PURE__ */ jsxs(TwinButtons, {
            children: [
              props.onRetryRender && /* @__PURE__ */ jsx(Button, {
                variant: "destructive",
                // icon={findAssetId("RetryIcon")}
                text: Strings.RETRY_RENDER,
                onPress: props.onRetryRender
              }),
              props.error instanceof Error ? /* @__PURE__ */ jsx(Button, {
                text: "Details",
                // icon={findAssetId("CircleInformationIcon-primary")}
                onPress: () => showSheet("BunnyErrorDetailsActionSheet", ErrorDetailsActionSheet, {
                  error: props.error
                })
              }) : null
            ]
          })
        ]
      })
    });
  }
  var INDEX_BUNDLE_FILE;
  var init_ErrorCard = __esm({
    "src/core/ui/reporter/components/ErrorCard.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_jsxRuntime();
      init_i18n();
      init_components2();
      init_sheets();
      init_components();
      init_ErrorDetailsActionSheet();
      INDEX_BUNDLE_FILE = globalThis.HermesInternal.getFunctionLocation(globalThis.__r).fileName;
    }
  });

  // src/lib/ui/components/ErrorBoundary.tsx
  var _React_Component, ErrorBoundary;
  var init_ErrorBoundary = __esm({
    "src/lib/ui/components/ErrorBoundary.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_call_super();
      init_class_call_check();
      init_create_class();
      init_define_property();
      init_inherits();
      init_jsxRuntime();
      init_ErrorCard();
      init_common();
      init_styles();
      ErrorBoundary = /* @__PURE__ */ function(_superClass) {
        "use strict";
        _inherits(ErrorBoundary2, _superClass);
        function ErrorBoundary2(props) {
          _class_call_check(this, ErrorBoundary2);
          var _this;
          _this = _call_super(this, ErrorBoundary2, [
            props
          ]);
          _this.state = {
            hasErr: false
          };
          return _this;
        }
        _create_class(ErrorBoundary2, [
          {
            key: "render",
            value: function render() {
              if (!this.state.hasErr)
                return this.props.children;
              return /* @__PURE__ */ jsx(ErrorCard, {
                error: this.state.error,
                onRetryRender: () => this.setState({
                  hasErr: false
                })
              });
            }
          }
        ]);
        return ErrorBoundary2;
      }(_React_Component = React2.Component);
      _define_property(ErrorBoundary, "contextType", ThemeContext);
      _define_property(ErrorBoundary, "getDerivedStateFromError", (error) => ({
        hasErr: true,
        error
      }));
    }
  });

  // src/lib/ui/components/Search.tsx
  function SearchIcon() {
    return /* @__PURE__ */ jsx(import_react_native12.Image, {
      style: {
        width: 16,
        height: 16
      },
      source: findAssetId("icon-search")
    });
  }
  var import_react_native12, Search_default;
  var init_Search = __esm({
    "src/lib/ui/components/Search.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_jsxRuntime();
      init_i18n();
      init_assets();
      init_components();
      init_ErrorBoundary();
      import_react_native12 = __toESM(require_react_native());
      Search_default = ({ onChangeText, placeholder, style, isRound }) => {
        var [query, setQuery] = React.useState("");
        var onChange = (value) => {
          setQuery(value);
          onChangeText?.(value);
        };
        return /* @__PURE__ */ jsx(ErrorBoundary, {
          children: /* @__PURE__ */ jsx(import_react_native12.View, {
            style,
            children: /* @__PURE__ */ jsx(TextInput, {
              grow: true,
              isClearable: true,
              leadingIcon: SearchIcon,
              placeholder: placeholder ?? Strings.SEARCH,
              onChange,
              returnKeyType: "search",
              size: "md",
              autoCapitalize: "none",
              autoCorrect: false,
              isRound,
              value: query
            })
          })
        });
      };
    }
  });

  // src/lib/ui/components/Summary.tsx
  function Summary({ label, icon, noPadding = false, noAnimation = false, children }) {
    var [hidden, setHidden] = React.useState(true);
    return /* @__PURE__ */ jsxs(Fragment, {
      children: [
        /* @__PURE__ */ jsx(TableRow, {
          label,
          icon: icon && /* @__PURE__ */ jsx(TableRow.Icon, {
            source: findAssetId(icon)
          }),
          trailing: /* @__PURE__ */ jsx(LegacyFormRow.Arrow, {
            style: {
              transform: [
                {
                  rotate: `${hidden ? 180 : 90}deg`
                }
              ]
            }
          }),
          onPress: () => {
            setHidden(!hidden);
            if (!noAnimation)
              import_react_native13.LayoutAnimation.configureNext(import_react_native13.LayoutAnimation.Presets.easeInEaseOut);
          }
        }),
        !hidden && /* @__PURE__ */ jsx(Fragment, {
          children: /* @__PURE__ */ jsx(import_react_native13.View, {
            style: !noPadding && {
              paddingHorizontal: 15
            },
            children
          })
        })
      ]
    });
  }
  var import_react_native13;
  var init_Summary = __esm({
    "src/lib/ui/components/Summary.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_jsxRuntime();
      init_assets();
      init_components();
      import_react_native13 = __toESM(require_react_native());
    }
  });

  // src/lib/ui/components/index.ts
  var components_exports2 = {};
  __export(components_exports2, {
    Codeblock: () => Codeblock,
    ErrorBoundary: () => ErrorBoundary,
    Search: () => Search_default,
    Summary: () => Summary,
    wrappers: () => wrappers_exports
  });
  var init_components2 = __esm({
    "src/lib/ui/components/index.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_wrappers2();
      init_Codeblock();
      init_ErrorBoundary();
      init_Search();
      init_Summary();
    }
  });

  // src/core/ui/reporter/components/ErrorBoundaryScreen.tsx
  function ErrorBoundaryScreen(props) {
    var styles = useStyles2();
    var debugInfo = getDebugInfo();
    return /* @__PURE__ */ jsx(ErrorBoundary, {
      children: /* @__PURE__ */ jsx(SafeAreaProvider, {
        children: /* @__PURE__ */ jsxs(SafeAreaView, {
          style: styles.container,
          children: [
            /* @__PURE__ */ jsxs(import_react_native14.View, {
              style: {
                gap: 4
              },
              children: [
                /* @__PURE__ */ jsx(Text, {
                  variant: "display-lg",
                  children: "Uh oh."
                }),
                /* @__PURE__ */ jsx(Text, {
                  variant: "text-md/normal",
                  children: "A crash occurred while rendering a component. This could be caused by a plugin, CloudCord, or Discord itself."
                }),
                /* @__PURE__ */ jsxs(Text, {
                  variant: "text-sm/normal",
                  color: "text-muted",
                  children: [
                    debugInfo.os.name,
                    "; ",
                    debugInfo.discord.build,
                    " (",
                    debugInfo.discord.version,
                    "); ",
                    debugInfo.bunny.version
                  ]
                })
              ]
            }),
            /* @__PURE__ */ jsxs(import_react_native14.ScrollView, {
              fadingEdgeLength: 64,
              contentContainerStyle: {
                gap: 12
              },
              children: [
                /* @__PURE__ */ jsx(Codeblock, {
                  selectable: true,
                  children: props.error.message
                }),
                hasStack(props.error) && /* @__PURE__ */ jsx(ErrorStackCard, {
                  error: props.error
                }),
                isComponentStack(props.error) ? /* @__PURE__ */ jsx(ErrorComponentStackCard, {
                  componentStack: props.error.componentStack
                }) : null
              ]
            }),
            /* @__PURE__ */ jsxs(Card, {
              style: {
                gap: 6
              },
              children: [
                /* @__PURE__ */ jsx(Button, {
                  text: "Reload Discord",
                  onPress: () => BundleUpdaterManager.reload()
                }),
                !settings.safeMode?.enabled && /* @__PURE__ */ jsx(Button, {
                  text: "Reload in Safe Mode",
                  onPress: () => toggleSafeMode()
                }),
                /* @__PURE__ */ jsx(Button, {
                  variant: "destructive",
                  text: "Retry Render",
                  onPress: () => props.rerender()
                })
              ]
            })
          ]
        })
      })
    });
  }
  var import_react_native14, useStyles2;
  var init_ErrorBoundaryScreen = __esm({
    "src/core/ui/reporter/components/ErrorBoundaryScreen.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_jsxRuntime();
      init_isStack();
      init_debug();
      init_modules();
      init_settings();
      init_components2();
      init_styles();
      init_common();
      init_components();
      import_react_native14 = __toESM(require_react_native());
      init_ErrorComponentStackCard();
      init_ErrorStackCard();
      useStyles2 = createStyles({
        container: {
          flex: 1,
          backgroundColor: tokens.colors.BG_BASE_SECONDARY,
          paddingHorizontal: 16,
          height: "100%",
          gap: 12
        }
      });
    }
  });

  // src/core/debug/patches/patchErrorBoundary.tsx
  function getErrorBoundaryContext() {
    var ctxt = findByNameLazy("ErrorBoundary")[_lazyContextSymbol];
    return new Promise((resolve) => ctxt.getExports((exp) => resolve(exp.prototype)));
  }
  function patchErrorBoundary() {
    return after.await("render", getErrorBoundaryContext(), function() {
      if (!this.state.error)
        return;
      return /* @__PURE__ */ jsx(ErrorBoundaryScreen, {
        error: this.state.error,
        rerender: () => this.setState({
          info: null,
          error: null
        })
      });
    });
  }
  var init_patchErrorBoundary = __esm({
    "src/core/debug/patches/patchErrorBoundary.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_jsxRuntime();
      init_ErrorBoundaryScreen();
      init_patcher();
      init_lazy2();
      init_wrappers();
    }
  });

  // globals:moment
  var require_moment = __commonJS({
    "globals:moment"(exports, module) {
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      module.exports = require_depsModule()["moment"];
    }
  });

  // src/core/fixes.ts
  function onDispatch({ locale }) {
    try {
      import_moment.default.locale(locale.toLowerCase());
    } catch (e) {
      logger.error("Failed to fix timestamps...", e);
    }
    FluxDispatcher.unsubscribe("I18N_LOAD_SUCCESS", onDispatch);
  }
  var import_moment, fixes_default;
  var init_fixes = __esm({
    "src/core/fixes.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_logger();
      init_common();
      import_moment = __toESM(require_moment());
      fixes_default = () => {
        FluxDispatcher.subscribe("I18N_LOAD_SUCCESS", onDispatch);
      };
    }
  });

  // src/assets/icons/cloudcord.png
  var cloudcord_default;
  var init_cloudcord = __esm({
    "src/assets/icons/cloudcord.png"() {
      cloudcord_default = "data:image/png;base64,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";
    }
  });

  // src/lib/ui/settings/patches/shared.tsx
  function wrapOnPress(onPress, navigation2, renderPromise, screenOptions, props) {
    return () => _async_to_generator(function* () {
      if (onPress)
        return void onPress();
      var Component = yield renderPromise().then((m2) => m2.default);
      if (typeof screenOptions === "string") {
        screenOptions = {
          title: screenOptions
        };
      }
      navigation2 ??= tabsNavigationRef.getRootNavigationRef();
      navigation2.navigate("PUPU_CUSTOM_PAGE", {
        ...screenOptions,
        render: () => /* @__PURE__ */ jsx(Component, {
          ...props
        })
      });
    })();
  }
  var tabsNavigationRef, CustomPageRenderer;
  var init_shared = __esm({
    "src/lib/ui/settings/patches/shared.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_async_to_generator();
      init_jsxRuntime();
      init_common();
      init_wrappers();
      init_components2();
      tabsNavigationRef = findByPropsLazy("getRootNavigationRef");
      CustomPageRenderer = React.memo(() => {
        var navigation2 = NavigationNative.useNavigation();
        var route = NavigationNative.useRoute();
        var { render: PageComponent, ...args } = route.params;
        React.useEffect(() => void navigation2.setOptions({
          ...args
        }), []);
        return /* @__PURE__ */ jsx(ErrorBoundary, {
          children: /* @__PURE__ */ jsx(PageComponent, {})
        });
      });
    }
  });

  // src/lib/ui/settings/patches/tabs.tsx
  function useIsFirstRender() {
    var firstRender = false;
    React.useEffect(() => void (firstRender = true), []);
    return firstRender;
  }
  function patchTabsUI(unpatches) {
    var getRows = () => Object.values(registeredSections).flatMap((sect) => sect.map((row) => ({
      [row.key]: {
        type: "pressable",
        // title was renamed to useTitle, both are here for compatibility (thanks kmiioo) https://codeberg.org/raincord/rain/pulls/52
        title: row.title,
        useTitle: row.title,
        icon: row.icon,
        IconComponent: () => /* @__PURE__ */ jsx(TableRow.Icon, {
          source: row.icon
        }),
        usePredicate: row.usePredicate,
        useTrailing: row.useTrailing,
        onPress: wrapOnPress(row.onPress, null, row.render, row.title()),
        withArrow: true
      }
    }))).reduce((a, c2) => Object.assign(a, c2));
    var origRendererConfig = settingConstants.SETTING_RENDERER_CONFIG;
    var rendererConfigValue = settingConstants.SETTING_RENDERER_CONFIG;
    Object.defineProperty(settingConstants, "SETTING_RENDERER_CONFIG", {
      enumerable: true,
      configurable: true,
      get: () => ({
        ...rendererConfigValue,
        VendettaCustomPage: {
          type: "route",
          title: () => "CloudCord",
          useTitle: () => "CloudCord",
          screen: {
            route: "VendettaCustomPage",
            getComponent: () => CustomPageRenderer
          }
        },
        PUPU_CUSTOM_PAGE: {
          type: "route",
          title: () => "CloudCord",
          useTitle: () => "CloudCord",
          screen: {
            route: "PUPU_CUSTOM_PAGE",
            getComponent: () => CustomPageRenderer
          }
        },
        BUNNY_CUSTOM_PAGE: {
          type: "route",
          title: () => "CloudCord",
          useTitle: () => "CloudCord",
          screen: {
            route: "BUNNY_CUSTOM_PAGE",
            getComponent: () => CustomPageRenderer
          }
        },
        ...getRows()
      }),
      set: (v2) => rendererConfigValue = v2
    });
    unpatches.push(() => {
      Object.defineProperty(settingConstants, "SETTING_RENDERER_CONFIG", {
        value: origRendererConfig,
        writable: true,
        get: void 0,
        set: void 0
      });
    });
    try {
      unpatches.push(after("createList", createListModule, function(args, ret) {
        var [config] = args;
        if (config?.sections && Array.isArray(config.sections)) {
          var sections = config.sections;
          var accountSectionIndex = sections.findIndex((i) => i.settings?.includes("ACCOUNT"));
          if (accountSectionIndex !== -1) {
            var index = accountSectionIndex + 1;
            Object.keys(registeredSections).forEach((sect) => {
              var alreadyExists = sections.some((s) => s.label === sect);
              if (!alreadyExists) {
                sections.splice(index++, 0, {
                  label: sect,
                  title: sect,
                  settings: registeredSections[sect].map((a) => a.key)
                });
              }
            });
          }
        }
        return ret;
      }));
    } catch (e) {
      unpatches.push(after("default", SettingsOverviewScreen, (_2, ret) => {
        if (useIsFirstRender())
          return;
        var { sections } = findInReactTree(ret, (i) => i.props?.sections).props;
        var index = -~sections.findIndex((i) => i.settings.includes("ACCOUNT")) || 1;
        Object.keys(registeredSections).forEach((sect) => {
          sections.splice(index++, 0, {
            label: sect,
            title: sect,
            settings: registeredSections[sect].map((a) => a.key)
          });
        });
      }));
    }
  }
  var settingConstants, createListModule, SettingsOverviewScreen;
  var init_tabs = __esm({
    "src/lib/ui/settings/patches/tabs.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_jsxRuntime();
      init_patcher();
      init_components();
      init_wrappers();
      init_settings2();
      init_shared();
      init_utils();
      settingConstants = findByPropsLazy("SETTING_RENDERER_CONFIG");
      createListModule = findByPropsLazy("createList");
      SettingsOverviewScreen = findByNameLazy("SettingsOverviewScreen", false);
    }
  });

  // src/lib/ui/settings/index.tsx
  var settings_exports2 = {};
  __export(settings_exports2, {
    patchSettings: () => patchSettings,
    registerSection: () => registerSection,
    registeredSections: () => registeredSections
  });
  function registerSection(section) {
    registeredSections[section.name] = section.items;
    return () => delete registeredSections[section.name];
  }
  function patchSettings() {
    var unpatches = new Array();
    patchTabsUI(unpatches);
    return () => unpatches.forEach((u) => u());
  }
  var registeredSections;
  var init_settings2 = __esm({
    "src/lib/ui/settings/index.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_tabs();
      registeredSections = {};
    }
  });

  // src/core/debug/safeMode.ts
  function isSafeMode() {
    return settings.safeMode?.enabled === true;
  }
  function toggleSafeMode2() {
    return _async_to_generator(function* ({ to = !isSafeMode(), reload = true } = {}) {
      var enabled = (settings.safeMode ??= {
        enabled: to
      }).enabled = to;
      var currentColor = getCurrentTheme();
      yield writeThemeToNative(enabled ? {} : currentColor?.data ?? {});
      if (reload)
        setTimeout(() => BundleUpdaterManager.reload(), 500);
    }).apply(this, arguments);
  }
  var init_safeMode = __esm({
    "src/core/debug/safeMode.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_async_to_generator();
      init_themes();
      init_modules();
      init_settings();
    }
  });

  // src/core/ui/settings/pages/General/Version.tsx
  function Version({ label, version, icon }) {
    return /* @__PURE__ */ jsx(TableRow, {
      label,
      trailing: /* @__PURE__ */ jsx(TableRowTrailingText, {
        text: version
      }),
      icon: /* @__PURE__ */ jsx(TableRow.Icon, {
        source: typeof icon === "string" ? findAssetId(icon) : icon
      }),
      onPress: () => {
        clipboard.setString(`${label} - ${version}`);
        showToast.showCopyToClipboard();
      }
    });
  }
  var init_Version = __esm({
    "src/core/ui/settings/pages/General/Version.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_jsxRuntime();
      init_assets();
      init_common();
      init_components();
      init_toasts();
    }
  });

  // src/core/ui/settings/pages/General/About.tsx
  function About() {
    var debugInfo = getDebugInfo();
    useProxy(settings);
    var versions = [
      {
        label: Strings.PUPU,
        version: debugInfo.bunny.version,
        icon: {
          uri: cloudcord_default
        }
      },
      {
        label: "Discord",
        version: `${debugInfo.discord.version} (${debugInfo.discord.build})`,
        icon: "Discord"
      },
      {
        label: "React",
        version: debugInfo.react.version,
        icon: "ScienceIcon"
      },
      {
        label: "React Native",
        version: debugInfo.react.nativeVersion,
        icon: "MobilePhoneIcon"
      },
      {
        label: Strings.BYTECODE,
        version: debugInfo.hermes.bytecodeVersion,
        icon: "TopicsIcon"
      }
    ];
    var platformInfo = [
      {
        label: Strings.LOADER,
        version: `${debugInfo.bunny.loader.name} (${debugInfo.bunny.loader.version})`,
        icon: "DownloadIcon"
      },
      {
        label: Strings.OPERATING_SYSTEM,
        version: `${debugInfo.os.name} ${debugInfo.os.version}`,
        icon: "ScreenIcon"
      },
      ...debugInfo.os.sdk ? [
        {
          label: "SDK",
          version: debugInfo.os.sdk,
          icon: "StaffBadgeIcon"
        }
      ] : [],
      {
        label: Strings.MANUFACTURER,
        version: debugInfo.device.manufacturer,
        icon: "WrenchIcon"
      },
      ...import_react_native15.Platform.OS !== "ios" ? [
        {
          label: Strings.BRAND,
          version: debugInfo.device.brand,
          icon: "MagicWandIcon"
        }
      ] : [],
      {
        label: Strings.MODEL,
        version: debugInfo.device.model,
        icon: "MobilePhoneIcon"
      },
      {
        label: import_react_native15.Platform.select({
          android: Strings.CODENAME,
          ios: Strings.MODELID
        }),
        version: debugInfo.device.codename,
        icon: "TagIcon"
      }
    ];
    return /* @__PURE__ */ jsx(import_react_native15.ScrollView, {
      style: {
        flex: 1
      },
      contentContainerStyle: {
        paddingBottom: 38
      },
      children: /* @__PURE__ */ jsxs(Stack, {
        style: {
          paddingVertical: 24,
          paddingHorizontal: 12
        },
        spacing: 24,
        children: [
          /* @__PURE__ */ jsx(TableRowGroup, {
            title: Strings.VERSIONS,
            children: versions.map((v2) => /* @__PURE__ */ jsx(Version, {
              label: v2.label,
              version: v2.version,
              icon: v2.icon
            }))
          }),
          /* @__PURE__ */ jsx(TableRowGroup, {
            title: Strings.PLATFORM,
            children: platformInfo.map((p) => /* @__PURE__ */ jsx(Version, {
              label: p.label,
              version: p.version,
              icon: p.icon
            }))
          })
        ]
      })
    });
  }
  var import_react_native15;
  var init_About = __esm({
    "src/core/ui/settings/pages/General/About.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_jsxRuntime();
      init_i18n();
      init_settings3();
      init_Version();
      init_storage();
      init_debug();
      init_settings();
      init_components();
      import_react_native15 = __toESM(require_react_native());
    }
  });

  // src/lib/ui/alerts.ts
  var alerts_exports = {};
  __export(alerts_exports, {
    dismissAlert: () => dismissAlert,
    openAlert: () => openAlert
  });
  var openAlert, dismissAlert;
  var init_alerts = __esm({
    "src/lib/ui/alerts.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_lazy();
      init_metro();
      ({ openAlert, dismissAlert } = lazyDestructure(() => findByProps("openAlert", "dismissAlert")));
    }
  });

  // src/core/ui/settings/pages/General/index.tsx
  var General_exports = {};
  __export(General_exports, {
    default: () => General
  });
  function General() {
    useProxy(settings);
    var debugInfo = getDebugInfo();
    var navigation2 = NavigationNative.useNavigation();
    return /* @__PURE__ */ jsx(import_react_native16.ScrollView, {
      style: {
        flex: 1
      },
      contentContainerStyle: {
        paddingBottom: 38
      },
      children: /* @__PURE__ */ jsxs(Stack, {
        style: {
          paddingVertical: 24,
          paddingHorizontal: 12
        },
        spacing: 24,
        children: [
          /* @__PURE__ */ jsxs(TableRowGroup, {
            title: Strings.INFO,
            children: [
              /* @__PURE__ */ jsx(TableRow, {
                label: Strings.PUPU,
                icon: /* @__PURE__ */ jsx(TableRow.Icon, {
                  source: {
                    uri: cloudcord_default
                  }
                }),
                trailing: /* @__PURE__ */ jsx(TableRow.TrailingText, {
                  text: debugInfo.bunny.version
                })
              }),
              /* @__PURE__ */ jsx(TableRow, {
                label: "Discord",
                icon: /* @__PURE__ */ jsx(TableRow.Icon, {
                  source: findAssetId("Discord")
                }),
                trailing: /* @__PURE__ */ jsx(TableRow.TrailingText, {
                  text: `${debugInfo.discord.version} (${debugInfo.discord.build})`
                })
              }),
              /* @__PURE__ */ jsx(TableRow, {
                arrow: true,
                label: Strings.ABOUT,
                icon: /* @__PURE__ */ jsx(TableRow.Icon, {
                  source: findAssetId("CircleInformationIcon-primary")
                }),
                onPress: () => navigation2.push("PUPU_CUSTOM_PAGE", {
                  title: Strings.ABOUT,
                  render: () => /* @__PURE__ */ jsx(About, {})
                })
              })
            ]
          }),
          /* @__PURE__ */ jsxs(TableRowGroup, {
            title: Strings.LINKS,
            children: [
              /* @__PURE__ */ jsx(TableRow, {
                arrow: true,
                label: Strings.DISCORD_SERVER,
                icon: /* @__PURE__ */ jsx(TableRow.Icon, {
                  source: findAssetId("Discord")
                }),
                onPress: () => import_react_native16.Linking.openURL(DISCORD_SERVER)
              }),
              /* @__PURE__ */ jsx(TableRow, {
                arrow: true,
                label: Strings.GITHUB,
                icon: /* @__PURE__ */ jsx(TableRow.Icon, {
                  source: findAssetId("img_account_sync_github_white")
                }),
                onPress: () => import_react_native16.Linking.openURL(GITHUB)
              })
            ]
          }),
          /* @__PURE__ */ jsxs(TableRowGroup, {
            title: Strings.ACTIONS,
            children: [
              /* @__PURE__ */ jsx(TableRow, {
                label: Strings.RELOAD_DISCORD,
                icon: /* @__PURE__ */ jsx(TableRow.Icon, {
                  source: findAssetId("RetryIcon")
                }),
                onPress: () => BundleUpdaterManager.reload()
              }),
              /* @__PURE__ */ jsx(TableSwitchRow, {
                label: "Safe Mode",
                subLabel: "Load CloudCord without loading add-ons",
                icon: /* @__PURE__ */ jsx(TableRow.Icon, {
                  source: findAssetId("ShieldIcon")
                }),
                value: isSafeMode(),
                onValueChange: (to) => {
                  toggleSafeMode2({
                    to,
                    reload: false
                  });
                  openAlert("bunny-reload-safe-mode", /* @__PURE__ */ jsx(AlertModal, {
                    title: "Reload now?",
                    content: !to ? "All add-ons will load normally." : "All add-ons will be temporarily disabled upon reload.",
                    actions: /* @__PURE__ */ jsxs(AlertActions, {
                      children: [
                        /* @__PURE__ */ jsx(AlertActionButton, {
                          text: "Reload Now",
                          variant: "destructive",
                          onPress: () => BundleUpdaterManager.reload()
                        }),
                        /* @__PURE__ */ jsx(AlertActionButton, {
                          text: "Later",
                          variant: "secondary"
                        })
                      ]
                    })
                  }));
                }
              }),
              /* @__PURE__ */ jsx(TableSwitchRow, {
                label: Strings.DEVELOPER_SETTINGS,
                icon: /* @__PURE__ */ jsx(TableRow.Icon, {
                  source: findAssetId("WrenchIcon")
                }),
                value: settings.developerSettings,
                onValueChange: (v2) => {
                  settings.developerSettings = v2;
                }
              })
            ]
          }),
          /* @__PURE__ */ jsx(TableRowGroup, {
            title: Strings.MISCELLANEOUS,
            children: /* @__PURE__ */ jsx(TableSwitchRow, {
              label: Strings.SETTINGS_ACTIVATE_DISCORD_EXPERIMENTS,
              subLabel: Strings.SETTINGS_ACTIVATE_DISCORD_EXPERIMENTS_DESC,
              icon: /* @__PURE__ */ jsx(TableRow.Icon, {
                source: findAssetId("WrenchIcon")
              }),
              value: settings.enableDiscordDeveloperSettings,
              onValueChange: (v2) => {
                settings.enableDiscordDeveloperSettings = v2;
              }
            })
          })
        ]
      })
    });
  }
  var import_react_native16;
  var init_General = __esm({
    "src/core/ui/settings/pages/General/index.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_jsxRuntime();
      init_safeMode();
      init_i18n();
      init_settings3();
      init_About();
      init_storage();
      init_assets();
      init_debug();
      init_modules();
      init_settings();
      init_alerts();
      init_constants();
      init_common();
      init_components();
      import_react_native16 = __toESM(require_react_native());
    }
  });

  // src/core/vendetta/plugins.ts
  var plugins, pluginInstance, VdPluginManager;
  var init_plugins = __esm({
    "src/core/vendetta/plugins.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_async_to_generator();
      init_storage();
      init_settings();
      init_utils();
      init_constants();
      init_logger();
      plugins = wrapSync(createStorage(createMMKVBackend("VENDETTA_PLUGINS")));
      pluginInstance = {};
      VdPluginManager = {
        plugins,
        pluginFetch(url2) {
          return _async_to_generator(function* () {
            if (url2.startsWith(VD_PROXY_PREFIX)) {
              url2 = url2.replace("https://bunny-mod.github.io/plugins-proxy", BUNNY_PROXY_PREFIX).replace(VD_PROXY_PREFIX, BUNNY_PROXY_PREFIX);
            }
            return yield safeFetch(url2, {
              cache: "no-store"
            });
          })();
        },
        fetchPlugin(id) {
          return _async_to_generator(function* () {
            if (!id.endsWith("/"))
              id += "/";
            var existingPlugin = plugins[id];
            var pluginManifest;
            try {
              pluginManifest = yield (yield this.pluginFetch(id + "manifest.json")).json();
            } catch (e) {
              throw new Error(`Failed to fetch manifest for ${id}`);
            }
            var pluginJs;
            if (existingPlugin?.manifest.hash !== pluginManifest.hash) {
              try {
                pluginJs = yield (yield this.pluginFetch(id + (pluginManifest.main || "index.js"))).text();
              } catch (e) {
              }
            }
            if (!pluginJs && !existingPlugin)
              throw new Error(`Failed to fetch JS for ${id}`);
            plugins[id] = {
              id,
              manifest: pluginManifest,
              enabled: existingPlugin?.enabled ?? false,
              update: existingPlugin?.update ?? true,
              js: pluginJs ?? existingPlugin.js
            };
          }).call(this);
        },
        installPlugin(id, enabled = true) {
          return _async_to_generator(function* () {
            if (!id.endsWith("/"))
              id += "/";
            if (typeof id !== "string" || id in plugins)
              throw new Error("Plugin already installed");
            yield this.fetchPlugin(id);
            if (enabled)
              yield this.startPlugin(id);
          }).call(this);
        },
        /**
         * @internal
         */
        evalPlugin(plugin) {
          return _async_to_generator(function* () {
            var vendettaForPlugins = {
              ...globalThis.vendetta,
              plugin: {
                id: plugin.id,
                manifest: plugin.manifest,
                // Wrapping this with wrapSync is NOT an option.
                storage: yield createStorage(createMMKVBackend(plugin.id))
              },
              logger: new LoggerClass(`CloudCord \xBB ${plugin.manifest.name}`)
            };
            var pluginString = `vendetta=>{return ${plugin.js}}
//# sourceURL=${plugin.id}`;
            var raw = (0, eval)(pluginString)(vendettaForPlugins);
            var ret = typeof raw === "function" ? raw() : raw;
            return ret?.default ?? ret ?? {};
          })();
        },
        startPlugin(id) {
          return _async_to_generator(function* () {
            if (!id.endsWith("/"))
              id += "/";
            var plugin = plugins[id];
            if (plugin.id.includes("xxjust") == true || plugin.id.includes("DevNjay") == true) {
              return;
            }
            if (!plugin)
              throw new Error("Attempted to start non-existent plugin");
            try {
              if (!settings.safeMode?.enabled) {
                var pluginRet = yield this.evalPlugin(plugin);
                pluginInstance[id] = pluginRet;
                pluginRet.onLoad?.();
              }
              plugin.enabled = true;
            } catch (e) {
              logger.error(`Plugin ${plugin.id} errored whilst loading, and will be unloaded`, e);
              try {
                pluginInstance[plugin.id]?.onUnload?.();
              } catch (e2) {
                logger.error(`Plugin ${plugin.id} errored whilst unloading`, e2);
              }
              delete pluginInstance[id];
              plugin.enabled = false;
            }
          }).call(this);
        },
        stopPlugin(id, disable = true) {
          if (!id.endsWith("/"))
            id += "/";
          var plugin = plugins[id];
          var pluginRet = pluginInstance[id];
          if (!plugin)
            throw new Error("Attempted to stop non-existent plugin");
          if (!settings.safeMode?.enabled) {
            try {
              pluginRet?.onUnload?.();
            } catch (e) {
              logger.error(`Plugin ${plugin.id} errored whilst unloading`, e);
            }
            delete pluginInstance[id];
          }
          if (disable)
            plugin.enabled = false;
        },
        removePlugin(id) {
          return _async_to_generator(function* () {
            if (!id.endsWith("/"))
              id += "/";
            var plugin = plugins[id];
            if (plugin.enabled)
              this.stopPlugin(id);
            delete plugins[id];
            yield purgeStorage(id);
          }).call(this);
        },
        /**
         * @internal
         */
        initPlugins() {
          return _async_to_generator(function* () {
            yield awaitStorage(settings, plugins);
            var allIds = Object.keys(plugins);
            if (!settings.safeMode?.enabled) {
              allSettled(allIds.filter((pl) => plugins[pl].enabled).map((pl) => _async_to_generator(function* () {
                return plugins[pl].update && (yield this.fetchPlugin(pl).catch((e) => logger.error(e.message))), yield this.startPlugin(pl);
              }).call(this)));
              allIds.filter((pl) => !plugins[pl].enabled && plugins[pl].update).forEach((pl) => this.fetchPlugin(pl));
            }
            return () => this.stopAllPlugins();
          }).call(this);
        },
        stopAllPlugins() {
          return Object.keys(pluginInstance).forEach((p) => this.stopPlugin(p, false));
        },
        getSettings: (id) => pluginInstance[id]?.settings
      };
    }
  });

  // src/core/ui/settings/components/ScaledPluginSettings.tsx
  function ScaledPluginSettings({ component: Component }) {
    return /* @__PURE__ */ jsx(import_react_native17.ScrollView, {
      style: {
        flex: 1
      },
      contentContainerStyle: {
        paddingBottom: 90,
        paddingHorizontal: 12
      },
      showsVerticalScrollIndicator: true,
      children: /* @__PURE__ */ jsx(import_react_native17.View, {
        style: {
          width: "100%",
          paddingRight: 24,
          overflow: "visible"
        },
        children: /* @__PURE__ */ jsx(Component, {})
      })
    });
  }
  var import_react_native17;
  var init_ScaledPluginSettings = __esm({
    "src/core/ui/settings/components/ScaledPluginSettings.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_jsxRuntime();
      import_react_native17 = __toESM(require_react_native());
    }
  });

  // src/core/ui/settings/pages/CloudSync/index.tsx
  var CloudSync_exports = {};
  __export(CloudSync_exports, {
    default: () => CloudSync
  });
  function CloudSync() {
    useProxy(VdPluginManager.plugins);
    var [busy, setBusy] = (0, import_react3.useState)(false);
    var [refresh, setRefresh] = (0, import_react3.useState)(0);
    var plugin = VdPluginManager.plugins[PLUGIN_URL];
    var SettingsComponent = plugin?.enabled ? VdPluginManager.getSettings(PLUGIN_URL) : null;
    function installOrStart() {
      return _async_to_generator(function* () {
        if (busy)
          return;
        setBusy(true);
        try {
          if (!VdPluginManager.plugins[PLUGIN_URL]) {
            yield VdPluginManager.installPlugin(PLUGIN_URL, true);
            showToast("Cloud Sync installed", findAssetId("Check"));
          } else if (!VdPluginManager.plugins[PLUGIN_URL].enabled) {
            yield VdPluginManager.startPlugin(PLUGIN_URL);
            showToast("Cloud Sync started", findAssetId("Check"));
          } else {
            showToast("Cloud Sync is already enabled", findAssetId("Check"));
          }
          setRefresh((x2) => x2 + 1);
        } catch (error) {
          console.error("[CloudCord] Cloud Sync install/start failed", error);
          showToast(error?.message ?? "Cloud Sync failed");
        } finally {
          setBusy(false);
        }
      })();
    }
    function refetchPlugin() {
      return _async_to_generator(function* () {
        if (busy)
          return;
        setBusy(true);
        try {
          if (VdPluginManager.plugins[PLUGIN_URL]?.enabled) {
            VdPluginManager.stopPlugin(PLUGIN_URL, false);
          }
          yield VdPluginManager.fetchPlugin(PLUGIN_URL);
          yield VdPluginManager.startPlugin(PLUGIN_URL);
          showToast("Cloud Sync refreshed", findAssetId("Check"));
          setRefresh((x2) => x2 + 1);
        } catch (error) {
          console.error("[CloudCord] Cloud Sync refresh failed", error);
          showToast(error?.message ?? "Cloud Sync refresh failed");
        } finally {
          setBusy(false);
        }
      })();
    }
    function removePlugin() {
      return _async_to_generator(function* () {
        if (busy)
          return;
        setBusy(true);
        try {
          if (VdPluginManager.plugins[PLUGIN_URL]) {
            yield VdPluginManager.removePlugin(PLUGIN_URL);
          }
          showToast("Cloud Sync removed");
          setRefresh((x2) => x2 + 1);
        } catch (error) {
          console.error("[CloudCord] Cloud Sync remove failed", error);
          showToast(error?.message ?? "Cloud Sync remove failed");
        } finally {
          setBusy(false);
        }
      })();
    }
    if (SettingsComponent) {
      return /* @__PURE__ */ jsx(ScaledPluginSettings, {
        component: SettingsComponent
      }, `cloud-sync-settings-${refresh}`);
    }
    return /* @__PURE__ */ jsx(import_react_native18.ScrollView, {
      style: {
        flex: 1
      },
      contentContainerStyle: {
        paddingBottom: 38
      },
      children: /* @__PURE__ */ jsxs(Stack, {
        style: {
          paddingVertical: 24,
          paddingHorizontal: 12
        },
        spacing: 24,
        children: [
          /* @__PURE__ */ jsxs(TableRowGroup, {
            title: "Cloud Sync",
            children: [
              /* @__PURE__ */ jsxs(import_react_native18.View, {
                style: {
                  paddingHorizontal: 12,
                  paddingBottom: 12
                },
                children: [
                  /* @__PURE__ */ jsx(Text, {
                    variant: "heading-md/semibold",
                    color: "text-normal",
                    children: "Cloud Sync"
                  }),
                  /* @__PURE__ */ jsx(Text, {
                    variant: "text-sm/medium",
                    color: "text-muted",
                    children: "Install the official Cloud Sync plugin to connect, sync, add backup files, and save backups to your device."
                  })
                ]
              }),
              /* @__PURE__ */ jsx(TableRow, {
                arrow: true,
                label: plugin ? "Start Cloud Sync" : "Install Cloud Sync",
                subLabel: busy ? "Please wait..." : "Loads the official Cloud Sync plugin UI",
                icon: /* @__PURE__ */ jsx(TableRow.Icon, {
                  source: {
                    uri: CLOUDSYNC_ICON
                  }
                }),
                onPress: installOrStart
              }),
              plugin && /* @__PURE__ */ jsx(TableRow, {
                arrow: true,
                label: "Refresh Cloud Sync",
                subLabel: "Refetches the official plugin",
                icon: /* @__PURE__ */ jsx(TableRow.Icon, {
                  source: findAssetId("RetryIcon")
                }),
                onPress: refetchPlugin
              }),
              plugin && /* @__PURE__ */ jsx(TableRow, {
                arrow: true,
                label: "Remove Cloud Sync",
                subLabel: "Uninstalls the Cloud Sync plugin",
                icon: /* @__PURE__ */ jsx(TableRow.Icon, {
                  source: findAssetId("TrashIcon") ?? findAssetId("CircleXIcon-primary")
                }),
                onPress: removePlugin
              })
            ]
          }),
          /* @__PURE__ */ jsx(Card, {
            border: "strong",
            children: /* @__PURE__ */ jsx(import_react_native18.View, {
              style: {
                padding: 12
              },
              children: /* @__PURE__ */ jsx(Text, {
                variant: "text-sm/medium",
                color: "text-muted",
                children: "This tab uses the official Cloud Sync plugin. The plugin itself handles OAuth, sync, backups, and files."
              })
            })
          })
        ]
      })
    });
  }
  var import_react3, import_react_native18, PLUGIN_URL, CLOUDSYNC_ICON;
  var init_CloudSync = __esm({
    "src/core/ui/settings/pages/CloudSync/index.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_async_to_generator();
      init_jsxRuntime();
      init_plugins();
      init_storage();
      init_ScaledPluginSettings();
      init_assets();
      init_toasts();
      init_components();
      import_react3 = __toESM(require_react());
      import_react_native18 = __toESM(require_react_native());
      PLUGIN_URL = "https://revenge.nexpid.xyz/cloud-sync/";
      CLOUDSYNC_ICON = "https://images.weserv.nl/?url=raw.githubusercontent.com/nexpid/CloudSync/main/assets/icon-bright.svg&w=128&h=128&output=png";
    }
  });

  // src/lib/utils/isValidHttpUrl.ts
  function isValidHttpUrl(input) {
    var url2;
    try {
      url2 = new URL(input);
    } catch (e) {
      return false;
    }
    return url2.protocol === "http:" || url2.protocol === "https:";
  }
  var init_isValidHttpUrl = __esm({
    "src/lib/utils/isValidHttpUrl.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
    }
  });

  // node_modules/fuzzysort/fuzzysort.js
  var require_fuzzysort = __commonJS({
    "node_modules/fuzzysort/fuzzysort.js"(exports, module) {
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_call_super();
      init_class_call_check();
      init_create_class();
      init_inherits();
      init_wrap_native_super();
      ((root, UMD) => {
        if (typeof define === "function" && define.amd)
          define([], UMD);
        else if (typeof module === "object" && module.exports)
          module.exports = UMD();
        else
          root["fuzzysort"] = UMD();
      })(exports, (_2) => {
        "use strict";
        var single = (search, target) => {
          if (!search || !target)
            return NULL;
          var preparedSearch = getPreparedSearch(search);
          if (!isPrepared(target))
            target = getPrepared(target);
          var searchBitflags = preparedSearch.bitflags;
          if ((searchBitflags & target._bitflags) !== searchBitflags)
            return NULL;
          return algorithm(preparedSearch, target);
        };
        var go = (search, targets, options) => {
          if (!search)
            return options?.all ? all(targets, options) : noResults;
          var preparedSearch = getPreparedSearch(search);
          var searchBitflags = preparedSearch.bitflags;
          var containsSpace = preparedSearch.containsSpace;
          var threshold = denormalizeScore(options?.threshold || 0);
          var limit = options?.limit || INFINITY;
          var resultsLen = 0;
          var limitedCount = 0;
          var targetsLen = targets.length;
          function push_result(result2) {
            if (resultsLen < limit) {
              q3.add(result2);
              ++resultsLen;
            } else {
              ++limitedCount;
              if (result2._score > q3.peek()._score)
                q3.replaceTop(result2);
            }
          }
          if (options?.key) {
            var key = options.key;
            for (var i = 0; i < targetsLen; ++i) {
              var obj = targets[i];
              var target = getValue(obj, key);
              if (!target)
                continue;
              if (!isPrepared(target))
                target = getPrepared(target);
              if ((searchBitflags & target._bitflags) !== searchBitflags)
                continue;
              var result = algorithm(preparedSearch, target);
              if (result === NULL)
                continue;
              if (result._score < threshold)
                continue;
              result.obj = obj;
              push_result(result);
            }
          } else if (options?.keys) {
            var keys = options.keys;
            var keysLen = keys.length;
            outer:
              for (var i = 0; i < targetsLen; ++i) {
                var obj = targets[i];
                {
                  var keysBitflags = 0;
                  for (var keyI = 0; keyI < keysLen; ++keyI) {
                    var key = keys[keyI];
                    var target = getValue(obj, key);
                    if (!target) {
                      tmpTargets[keyI] = noTarget;
                      continue;
                    }
                    if (!isPrepared(target))
                      target = getPrepared(target);
                    tmpTargets[keyI] = target;
                    keysBitflags |= target._bitflags;
                  }
                  if ((searchBitflags & keysBitflags) !== searchBitflags)
                    continue;
                }
                if (containsSpace)
                  for (var i1 = 0; i1 < preparedSearch.spaceSearches.length; i1++)
                    keysSpacesBestScores[i1] = NEGATIVE_INFINITY;
                for (var keyI = 0; keyI < keysLen; ++keyI) {
                  target = tmpTargets[keyI];
                  if (target === noTarget) {
                    tmpResults[keyI] = noTarget;
                    continue;
                  }
                  tmpResults[keyI] = algorithm(
                    preparedSearch,
                    target,
                    /*allowSpaces=*/
                    false,
                    /*allowPartialMatch=*/
                    containsSpace
                  );
                  if (tmpResults[keyI] === NULL) {
                    tmpResults[keyI] = noTarget;
                    continue;
                  }
                  if (containsSpace)
                    for (var i2 = 0; i2 < preparedSearch.spaceSearches.length; i2++) {
                      if (allowPartialMatchScores[i2] > -1e3) {
                        if (keysSpacesBestScores[i2] > NEGATIVE_INFINITY) {
                          var tmp = (keysSpacesBestScores[i2] + allowPartialMatchScores[i2]) / 4;
                          if (tmp > keysSpacesBestScores[i2])
                            keysSpacesBestScores[i2] = tmp;
                        }
                      }
                      if (allowPartialMatchScores[i2] > keysSpacesBestScores[i2])
                        keysSpacesBestScores[i2] = allowPartialMatchScores[i2];
                    }
                }
                if (containsSpace) {
                  for (var i3 = 0; i3 < preparedSearch.spaceSearches.length; i3++) {
                    if (keysSpacesBestScores[i3] === NEGATIVE_INFINITY)
                      continue outer;
                  }
                } else {
                  var hasAtLeast1Match = false;
                  for (var i4 = 0; i4 < keysLen; i4++) {
                    if (tmpResults[i4]._score !== NEGATIVE_INFINITY) {
                      hasAtLeast1Match = true;
                      break;
                    }
                  }
                  if (!hasAtLeast1Match)
                    continue;
                }
                var objResults = new KeysResult(keysLen);
                for (var i5 = 0; i5 < keysLen; i5++) {
                  objResults[i5] = tmpResults[i5];
                }
                if (containsSpace) {
                  var score = 0;
                  for (var i6 = 0; i6 < preparedSearch.spaceSearches.length; i6++)
                    score += keysSpacesBestScores[i6];
                } else {
                  var score = NEGATIVE_INFINITY;
                  for (var i7 = 0; i7 < keysLen; i7++) {
                    var result = objResults[i7];
                    if (result._score > -1e3) {
                      if (score > NEGATIVE_INFINITY) {
                        var tmp = (score + result._score) / 4;
                        if (tmp > score)
                          score = tmp;
                      }
                    }
                    if (result._score > score)
                      score = result._score;
                  }
                }
                objResults.obj = obj;
                objResults._score = score;
                if (options?.scoreFn) {
                  score = options.scoreFn(objResults);
                  if (!score)
                    continue;
                  score = denormalizeScore(score);
                  objResults._score = score;
                }
                if (score < threshold)
                  continue;
                push_result(objResults);
              }
          } else {
            for (var i = 0; i < targetsLen; ++i) {
              var target = targets[i];
              if (!target)
                continue;
              if (!isPrepared(target))
                target = getPrepared(target);
              if ((searchBitflags & target._bitflags) !== searchBitflags)
                continue;
              var result = algorithm(preparedSearch, target);
              if (result === NULL)
                continue;
              if (result._score < threshold)
                continue;
              push_result(result);
            }
          }
          if (resultsLen === 0)
            return noResults;
          var results = new Array(resultsLen);
          for (var i = resultsLen - 1; i >= 0; --i)
            results[i] = q3.poll();
          results.total = resultsLen + limitedCount;
          return results;
        };
        var highlight = (result, open = "<b>", close = "</b>") => {
          var callback = typeof open === "function" ? open : void 0;
          var target = result.target;
          var targetLen = target.length;
          var indexes = result.indexes;
          var highlighted = "";
          var matchI = 0;
          var indexesI = 0;
          var opened = false;
          var parts = [];
          for (var i = 0; i < targetLen; ++i) {
            var char = target[i];
            if (indexes[indexesI] === i) {
              ++indexesI;
              if (!opened) {
                opened = true;
                if (callback) {
                  parts.push(highlighted);
                  highlighted = "";
                } else {
                  highlighted += open;
                }
              }
              if (indexesI === indexes.length) {
                if (callback) {
                  highlighted += char;
                  parts.push(callback(highlighted, matchI++));
                  highlighted = "";
                  parts.push(target.substr(i + 1));
                } else {
                  highlighted += char + close + target.substr(i + 1);
                }
                break;
              }
            } else {
              if (opened) {
                opened = false;
                if (callback) {
                  parts.push(callback(highlighted, matchI++));
                  highlighted = "";
                } else {
                  highlighted += close;
                }
              }
            }
            highlighted += char;
          }
          return callback ? parts : highlighted;
        };
        var prepare = (target) => {
          if (typeof target === "number")
            target = "" + target;
          else if (typeof target !== "string")
            target = "";
          var info = prepareLowerInfo(target);
          return new_result(target, {
            _targetLower: info._lower,
            _targetLowerCodes: info.lowerCodes,
            _bitflags: info.bitflags
          });
        };
        var cleanup = () => {
          preparedCache.clear();
          preparedSearchCache.clear();
        };
        var Result = /* @__PURE__ */ function() {
          function Result2() {
            _class_call_check(this, Result2);
          }
          _create_class(Result2, [
            {
              key: "indexes",
              get: function get() {
                return this._indexes.slice(0, this._indexes.len).sort((a, b3) => a - b3);
              }
            },
            {
              key: "indexes",
              set: function set(indexes) {
                return this._indexes = indexes;
              }
            },
            {
              key: "highlight",
              value: function value(open, close) {
                return highlight(this, open, close);
              }
            },
            {
              key: "score",
              get: function get() {
                return normalizeScore(this._score);
              }
            },
            {
              key: "score",
              set: function set(score) {
                this._score = denormalizeScore(score);
              }
            }
          ]);
          return Result2;
        }();
        var KeysResult = /* @__PURE__ */ function(Array1) {
          _inherits(KeysResult2, Array1);
          function KeysResult2() {
            _class_call_check(this, KeysResult2);
            return _call_super(this, KeysResult2, arguments);
          }
          _create_class(KeysResult2, [
            {
              key: "score",
              get: function get() {
                return normalizeScore(this._score);
              }
            },
            {
              key: "score",
              set: function set(score) {
                this._score = denormalizeScore(score);
              }
            }
          ]);
          return KeysResult2;
        }(_wrap_native_super(Array));
        var new_result = (target, options) => {
          var result = new Result();
          result["target"] = target;
          result["obj"] = options.obj ?? NULL;
          result._score = options._score ?? NEGATIVE_INFINITY;
          result._indexes = options._indexes ?? [];
          result._targetLower = options._targetLower ?? "";
          result._targetLowerCodes = options._targetLowerCodes ?? NULL;
          result._nextBeginningIndexes = options._nextBeginningIndexes ?? NULL;
          result._bitflags = options._bitflags ?? 0;
          return result;
        };
        var normalizeScore = (score) => {
          if (score === NEGATIVE_INFINITY)
            return 0;
          if (score > 1)
            return score;
          return Math.E ** (((-score + 1) ** 0.04307 - 1) * -2);
        };
        var denormalizeScore = (normalizedScore) => {
          if (normalizedScore === 0)
            return NEGATIVE_INFINITY;
          if (normalizedScore > 1)
            return normalizedScore;
          return 1 - Math.pow(Math.log(normalizedScore) / -2 + 1, 1 / 0.04307);
        };
        var prepareSearch = (search) => {
          if (typeof search === "number")
            search = "" + search;
          else if (typeof search !== "string")
            search = "";
          search = search.trim();
          var info = prepareLowerInfo(search);
          var spaceSearches = [];
          if (info.containsSpace) {
            var searches = search.split(/\s+/);
            searches = [
              ...new Set(searches)
            ];
            for (var i = 0; i < searches.length; i++) {
              if (searches[i] === "")
                continue;
              var _info = prepareLowerInfo(searches[i]);
              spaceSearches.push({
                lowerCodes: _info.lowerCodes,
                _lower: searches[i].toLowerCase(),
                containsSpace: false
              });
            }
          }
          return {
            lowerCodes: info.lowerCodes,
            _lower: info._lower,
            containsSpace: info.containsSpace,
            bitflags: info.bitflags,
            spaceSearches
          };
        };
        var getPrepared = (target) => {
          if (target.length > 999)
            return prepare(target);
          var targetPrepared = preparedCache.get(target);
          if (targetPrepared !== void 0)
            return targetPrepared;
          targetPrepared = prepare(target);
          preparedCache.set(target, targetPrepared);
          return targetPrepared;
        };
        var getPreparedSearch = (search) => {
          if (search.length > 999)
            return prepareSearch(search);
          var searchPrepared = preparedSearchCache.get(search);
          if (searchPrepared !== void 0)
            return searchPrepared;
          searchPrepared = prepareSearch(search);
          preparedSearchCache.set(search, searchPrepared);
          return searchPrepared;
        };
        var all = (targets, options) => {
          var results = [];
          results.total = targets.length;
          var limit = options?.limit || INFINITY;
          if (options?.key) {
            for (var i = 0; i < targets.length; i++) {
              var obj = targets[i];
              var target = getValue(obj, options.key);
              if (target == NULL)
                continue;
              if (!isPrepared(target))
                target = getPrepared(target);
              var result = new_result(target.target, {
                _score: target._score,
                obj
              });
              results.push(result);
              if (results.length >= limit)
                return results;
            }
          } else if (options?.keys) {
            for (var i = 0; i < targets.length; i++) {
              var obj = targets[i];
              var objResults = new KeysResult(options.keys.length);
              for (var keyI = options.keys.length - 1; keyI >= 0; --keyI) {
                var target = getValue(obj, options.keys[keyI]);
                if (!target) {
                  objResults[keyI] = noTarget;
                  continue;
                }
                if (!isPrepared(target))
                  target = getPrepared(target);
                target._score = NEGATIVE_INFINITY;
                target._indexes.len = 0;
                objResults[keyI] = target;
              }
              objResults.obj = obj;
              objResults._score = NEGATIVE_INFINITY;
              results.push(objResults);
              if (results.length >= limit)
                return results;
            }
          } else {
            for (var i = 0; i < targets.length; i++) {
              var target = targets[i];
              if (target == NULL)
                continue;
              if (!isPrepared(target))
                target = getPrepared(target);
              target._score = NEGATIVE_INFINITY;
              target._indexes.len = 0;
              results.push(target);
              if (results.length >= limit)
                return results;
            }
          }
          return results;
        };
        var algorithm = (preparedSearch, prepared, allowSpaces = false, allowPartialMatch = false) => {
          if (allowSpaces === false && preparedSearch.containsSpace)
            return algorithmSpaces(preparedSearch, prepared, allowPartialMatch);
          var searchLower = preparedSearch._lower;
          var searchLowerCodes = preparedSearch.lowerCodes;
          var searchLowerCode = searchLowerCodes[0];
          var targetLowerCodes = prepared._targetLowerCodes;
          var searchLen = searchLowerCodes.length;
          var targetLen = targetLowerCodes.length;
          var searchI = 0;
          var targetI = 0;
          var matchesSimpleLen = 0;
          for (; ; ) {
            var isMatch = searchLowerCode === targetLowerCodes[targetI];
            if (isMatch) {
              matchesSimple[matchesSimpleLen++] = targetI;
              ++searchI;
              if (searchI === searchLen)
                break;
              searchLowerCode = searchLowerCodes[searchI];
            }
            ++targetI;
            if (targetI >= targetLen)
              return NULL;
          }
          var searchI = 0;
          var successStrict = false;
          var matchesStrictLen = 0;
          var nextBeginningIndexes = prepared._nextBeginningIndexes;
          if (nextBeginningIndexes === NULL)
            nextBeginningIndexes = prepared._nextBeginningIndexes = prepareNextBeginningIndexes(prepared.target);
          targetI = matchesSimple[0] === 0 ? 0 : nextBeginningIndexes[matchesSimple[0] - 1];
          var backtrackCount = 0;
          if (targetI !== targetLen)
            for (; ; ) {
              if (targetI >= targetLen) {
                if (searchI <= 0)
                  break;
                ++backtrackCount;
                if (backtrackCount > 200)
                  break;
                --searchI;
                var lastMatch = matchesStrict[--matchesStrictLen];
                targetI = nextBeginningIndexes[lastMatch];
              } else {
                var isMatch = searchLowerCodes[searchI] === targetLowerCodes[targetI];
                if (isMatch) {
                  matchesStrict[matchesStrictLen++] = targetI;
                  ++searchI;
                  if (searchI === searchLen) {
                    successStrict = true;
                    break;
                  }
                  ++targetI;
                } else {
                  targetI = nextBeginningIndexes[targetI];
                }
              }
            }
          var substringIndex = searchLen <= 1 ? -1 : prepared._targetLower.indexOf(searchLower, matchesSimple[0]);
          var isSubstring = !!~substringIndex;
          var isSubstringBeginning = !isSubstring ? false : substringIndex === 0 || prepared._nextBeginningIndexes[substringIndex - 1] === substringIndex;
          if (isSubstring && !isSubstringBeginning) {
            for (var i = 0; i < nextBeginningIndexes.length; i = nextBeginningIndexes[i]) {
              if (i <= substringIndex)
                continue;
              for (var s = 0; s < searchLen; s++)
                if (searchLowerCodes[s] !== prepared._targetLowerCodes[i + s])
                  break;
              if (s === searchLen) {
                substringIndex = i;
                isSubstringBeginning = true;
                break;
              }
            }
          }
          var calculateScore = (matches) => {
            var score2 = 0;
            var extraMatchGroupCount = 0;
            for (var i2 = 1; i2 < searchLen; ++i2) {
              if (matches[i2] - matches[i2 - 1] !== 1) {
                score2 -= matches[i2];
                ++extraMatchGroupCount;
              }
            }
            var unmatchedDistance = matches[searchLen - 1] - matches[0] - (searchLen - 1);
            score2 -= (12 + unmatchedDistance) * extraMatchGroupCount;
            if (matches[0] !== 0)
              score2 -= matches[0] * matches[0] * 0.2;
            if (!successStrict) {
              score2 *= 1e3;
            } else {
              var uniqueBeginningIndexes = 1;
              for (var i2 = nextBeginningIndexes[0]; i2 < targetLen; i2 = nextBeginningIndexes[i2])
                ++uniqueBeginningIndexes;
              if (uniqueBeginningIndexes > 24)
                score2 *= (uniqueBeginningIndexes - 24) * 10;
            }
            score2 -= (targetLen - searchLen) / 2;
            if (isSubstring)
              score2 /= 1 + searchLen * searchLen * 1;
            if (isSubstringBeginning)
              score2 /= 1 + searchLen * searchLen * 1;
            score2 -= (targetLen - searchLen) / 2;
            return score2;
          };
          if (!successStrict) {
            if (isSubstring)
              for (var i = 0; i < searchLen; ++i)
                matchesSimple[i] = substringIndex + i;
            var matchesBest = matchesSimple;
            var score = calculateScore(matchesBest);
          } else {
            if (isSubstringBeginning) {
              for (var i = 0; i < searchLen; ++i)
                matchesSimple[i] = substringIndex + i;
              var matchesBest = matchesSimple;
              var score = calculateScore(matchesSimple);
            } else {
              var matchesBest = matchesStrict;
              var score = calculateScore(matchesStrict);
            }
          }
          prepared._score = score;
          for (var i = 0; i < searchLen; ++i)
            prepared._indexes[i] = matchesBest[i];
          prepared._indexes.len = searchLen;
          var result = new Result();
          result.target = prepared.target;
          result._score = prepared._score;
          result._indexes = prepared._indexes;
          return result;
        };
        var algorithmSpaces = (preparedSearch, target, allowPartialMatch) => {
          var seen_indexes = /* @__PURE__ */ new Set();
          var score = 0;
          var result = NULL;
          var first_seen_index_last_search = 0;
          var searches = preparedSearch.spaceSearches;
          var searchesLen = searches.length;
          var changeslen = 0;
          var resetNextBeginningIndexes = () => {
            for (var i3 = changeslen - 1; i3 >= 0; i3--)
              target._nextBeginningIndexes[nextBeginningIndexesChanges[i3 * 2 + 0]] = nextBeginningIndexesChanges[i3 * 2 + 1];
          };
          var hasAtLeast1Match = false;
          for (var i = 0; i < searchesLen; ++i) {
            allowPartialMatchScores[i] = NEGATIVE_INFINITY;
            var search = searches[i];
            result = algorithm(search, target);
            if (allowPartialMatch) {
              if (result === NULL)
                continue;
              hasAtLeast1Match = true;
            } else {
              if (result === NULL) {
                resetNextBeginningIndexes();
                return NULL;
              }
            }
            var isTheLastSearch = i === searchesLen - 1;
            if (!isTheLastSearch) {
              var indexes = result._indexes;
              var indexesIsConsecutiveSubstring = true;
              for (var i1 = 0; i1 < indexes.len - 1; i1++) {
                if (indexes[i1 + 1] - indexes[i1] !== 1) {
                  indexesIsConsecutiveSubstring = false;
                  break;
                }
              }
              if (indexesIsConsecutiveSubstring) {
                var newBeginningIndex = indexes[indexes.len - 1] + 1;
                var toReplace = target._nextBeginningIndexes[newBeginningIndex - 1];
                for (var i2 = newBeginningIndex - 1; i2 >= 0; i2--) {
                  if (toReplace !== target._nextBeginningIndexes[i2])
                    break;
                  target._nextBeginningIndexes[i2] = newBeginningIndex;
                  nextBeginningIndexesChanges[changeslen * 2 + 0] = i2;
                  nextBeginningIndexesChanges[changeslen * 2 + 1] = toReplace;
                  changeslen++;
                }
              }
            }
            score += result._score / searchesLen;
            allowPartialMatchScores[i] = result._score / searchesLen;
            if (result._indexes[0] < first_seen_index_last_search) {
              score -= (first_seen_index_last_search - result._indexes[0]) * 2;
            }
            first_seen_index_last_search = result._indexes[0];
            for (var j = 0; j < result._indexes.len; ++j)
              seen_indexes.add(result._indexes[j]);
          }
          if (allowPartialMatch && !hasAtLeast1Match)
            return NULL;
          resetNextBeginningIndexes();
          var allowSpacesResult = algorithm(
            preparedSearch,
            target,
            /*allowSpaces=*/
            true
          );
          if (allowSpacesResult !== NULL && allowSpacesResult._score > score) {
            if (allowPartialMatch) {
              for (var i = 0; i < searchesLen; ++i) {
                allowPartialMatchScores[i] = allowSpacesResult._score / searchesLen;
              }
            }
            return allowSpacesResult;
          }
          if (allowPartialMatch)
            result = target;
          result._score = score;
          var i = 0;
          for (var index of seen_indexes)
            result._indexes[i++] = index;
          result._indexes.len = i;
          return result;
        };
        var remove_accents = (str) => str.replace(RegExp("\\p{Script=Latin}+", "gu"), (match) => match.normalize("NFD")).replace(/[\u0300-\u036f]/g, "");
        var prepareLowerInfo = (str) => {
          str = remove_accents(str);
          var strLen = str.length;
          var lower = str.toLowerCase();
          var lowerCodes = [];
          var bitflags = 0;
          var containsSpace = false;
          for (var i = 0; i < strLen; ++i) {
            var lowerCode = lowerCodes[i] = lower.charCodeAt(i);
            if (lowerCode === 32) {
              containsSpace = true;
              continue;
            }
            var bit = lowerCode >= 97 && lowerCode <= 122 ? lowerCode - 97 : lowerCode >= 48 && lowerCode <= 57 ? 26 : lowerCode <= 127 ? 30 : 31;
            bitflags |= 1 << bit;
          }
          return {
            lowerCodes,
            bitflags,
            containsSpace,
            _lower: lower
          };
        };
        var prepareBeginningIndexes = (target) => {
          var targetLen = target.length;
          var beginningIndexes = [];
          var beginningIndexesLen = 0;
          var wasUpper = false;
          var wasAlphanum = false;
          for (var i = 0; i < targetLen; ++i) {
            var targetCode = target.charCodeAt(i);
            var isUpper = targetCode >= 65 && targetCode <= 90;
            var isAlphanum = isUpper || targetCode >= 97 && targetCode <= 122 || targetCode >= 48 && targetCode <= 57;
            var isBeginning = isUpper && !wasUpper || !wasAlphanum || !isAlphanum;
            wasUpper = isUpper;
            wasAlphanum = isAlphanum;
            if (isBeginning)
              beginningIndexes[beginningIndexesLen++] = i;
          }
          return beginningIndexes;
        };
        var prepareNextBeginningIndexes = (target) => {
          target = remove_accents(target);
          var targetLen = target.length;
          var beginningIndexes = prepareBeginningIndexes(target);
          var nextBeginningIndexes = [];
          var lastIsBeginning = beginningIndexes[0];
          var lastIsBeginningI = 0;
          for (var i = 0; i < targetLen; ++i) {
            if (lastIsBeginning > i) {
              nextBeginningIndexes[i] = lastIsBeginning;
            } else {
              lastIsBeginning = beginningIndexes[++lastIsBeginningI];
              nextBeginningIndexes[i] = lastIsBeginning === void 0 ? targetLen : lastIsBeginning;
            }
          }
          return nextBeginningIndexes;
        };
        var preparedCache = /* @__PURE__ */ new Map();
        var preparedSearchCache = /* @__PURE__ */ new Map();
        var matchesSimple = [];
        var matchesStrict = [];
        var nextBeginningIndexesChanges = [];
        var keysSpacesBestScores = [];
        var allowPartialMatchScores = [];
        var tmpTargets = [];
        var tmpResults = [];
        var getValue = (obj, prop) => {
          var tmp = obj[prop];
          if (tmp !== void 0)
            return tmp;
          if (typeof prop === "function")
            return prop(obj);
          var segs = prop;
          if (!Array.isArray(prop))
            segs = prop.split(".");
          var len = segs.length;
          var i = -1;
          while (obj && ++i < len)
            obj = obj[segs[i]];
          return obj;
        };
        var isPrepared = (x2) => {
          return typeof x2 === "object" && typeof x2._bitflags === "number";
        };
        var INFINITY = Infinity;
        var NEGATIVE_INFINITY = -INFINITY;
        var noResults = [];
        noResults.total = 0;
        var NULL = null;
        var noTarget = prepare("");
        var fastpriorityqueue = (r) => {
          var e = [], o = 0, a = {}, v2 = (r2) => {
            for (var a2 = 0, v3 = e[a2], c2 = 1; c2 < o; ) {
              var s = c2 + 1;
              a2 = c2, s < o && e[s]._score < e[c2]._score && (a2 = s), e[a2 - 1 >> 1] = e[a2], c2 = 1 + (a2 << 1);
            }
            for (var f = a2 - 1 >> 1; a2 > 0 && v3._score < e[f]._score; f = (a2 = f) - 1 >> 1)
              e[a2] = e[f];
            e[a2] = v3;
          };
          return a.add = (r2) => {
            var a2 = o;
            e[o++] = r2;
            for (var v3 = a2 - 1 >> 1; a2 > 0 && r2._score < e[v3]._score; v3 = (a2 = v3) - 1 >> 1)
              e[a2] = e[v3];
            e[a2] = r2;
          }, a.poll = (r2) => {
            if (0 !== o) {
              var a2 = e[0];
              return e[0] = e[--o], v2(), a2;
            }
          }, a.peek = (r2) => {
            if (0 !== o)
              return e[0];
          }, a.replaceTop = (r2) => {
            e[0] = r2, v2();
          }, a;
        };
        var q3 = fastpriorityqueue();
        return {
          "single": single,
          "go": go,
          "prepare": prepare,
          "cleanup": cleanup
        };
      });
    }
  });

  // src/core/ui/components/AddonPage.tsx
  function InputAlert(props) {
    var [value, setValue] = React.useState("");
    var [error, setError] = React.useState("");
    var [isFetching, setIsFetching] = React.useState(false);
    function onConfirmWrapper() {
      setIsFetching(true);
      props.fetchFn(value).then(() => dismissAlert("AddonInputAlert")).catch((e) => e instanceof Error ? setError(e.message) : String(e)).finally(() => setIsFetching(false));
    }
    return /* @__PURE__ */ jsx(AlertModal, {
      title: props.label,
      content: "Type in the source URL you want to install from:",
      extraContent: /* @__PURE__ */ jsxs(Stack, {
        style: {
          marginTop: -12
        },
        children: [
          /* @__PURE__ */ jsx(TextInput, {
            autoFocus: true,
            isClearable: true,
            value,
            onChange: (v2) => {
              setValue(v2);
              if (error)
                setError("");
            },
            returnKeyType: "done",
            onSubmitEditing: onConfirmWrapper,
            state: error ? "error" : void 0,
            errorMessage: error || void 0
          }),
          /* @__PURE__ */ jsx(import_react_native19.ScrollView, {
            horizontal: true,
            showsHorizontalScrollIndicator: false,
            style: {
              gap: 8
            },
            children: /* @__PURE__ */ jsx(Button, {
              size: "sm",
              variant: "tertiary",
              text: "Import from clipboard",
              icon: findAssetId("ClipboardListIcon"),
              onPress: () => clipboard.getString().then((str) => setValue(str))
            })
          })
        ]
      }),
      actions: /* @__PURE__ */ jsxs(Stack, {
        children: [
          /* @__PURE__ */ jsx(Button, {
            loading: isFetching,
            text: "Install",
            variant: "primary",
            disabled: !value || !isValidHttpUrl(value),
            onPress: onConfirmWrapper
          }),
          /* @__PURE__ */ jsx(AlertActionButton, {
            disabled: isFetching,
            text: "Cancel",
            variant: "secondary"
          })
        ]
      })
    });
  }
  function AddonPage({ CardComponent, ...props }) {
    var [search, setSearch] = React.useState("");
    var [sortFn, setSortFn] = React.useState(() => null);
    var { bottom: bottomInset } = useSafeAreaInsets();
    var navigation2 = NavigationNative.useNavigation();
    (0, import_react4.useEffect)(() => {
      if (props.OptionsActionSheetComponent) {
        navigation2.setOptions({
          headerRight: () => /* @__PURE__ */ jsx(IconButton, {
            size: "sm",
            variant: "secondary",
            icon: findAssetId("MoreHorizontalIcon"),
            onPress: () => showSheet("AddonMoreSheet", props.OptionsActionSheetComponent)
          })
        });
      }
    }, [
      navigation2
    ]);
    var results = (0, import_react4.useMemo)(() => {
      var values = props.items;
      if (props.resolveItem)
        values = values.map(props.resolveItem).filter(isNotNil);
      var items = values.filter((i) => isNotNil(i) && typeof i === "object");
      if (!search && sortFn)
        items.sort(sortFn);
      return import_fuzzysort.default.go(search, items, {
        keys: props.searchKeywords,
        all: true
      });
    }, [
      props.items,
      sortFn,
      search
    ]);
    var onInstallPress = (0, import_react4.useCallback)(() => {
      if (!props.installAction)
        return () => {
        };
      var { label, onPress, fetchFn } = props.installAction;
      if (fetchFn) {
        openAlert("AddonInputAlert", /* @__PURE__ */ jsx(InputAlert, {
          label: label ?? "Install",
          fetchFn
        }));
      } else {
        onPress?.();
      }
    }, []);
    if (results.length === 0 && !search) {
      return /* @__PURE__ */ jsxs(import_react_native19.View, {
        style: {
          gap: 32,
          flexGrow: 1,
          justifyContent: "center",
          alignItems: "center"
        },
        children: [
          /* @__PURE__ */ jsxs(import_react_native19.View, {
            style: {
              gap: 8,
              alignItems: "center"
            },
            children: [
              /* @__PURE__ */ jsx(import_react_native19.Image, {
                source: findAssetId("empty_quick_switcher")
              }),
              /* @__PURE__ */ jsx(Text, {
                variant: "text-lg/semibold",
                color: "text-default",
                children: "Oops! Nothing to see here\u2026 yet!"
              })
            ]
          }),
          /* @__PURE__ */ jsx(Button, {
            size: "lg",
            icon: findAssetId("DownloadIcon"),
            text: props.installAction?.label ?? "Install",
            onPress: onInstallPress
          })
        ]
      });
    }
    var headerElement = /* @__PURE__ */ jsxs(import_react_native19.View, {
      style: {
        paddingBottom: 8
      },
      children: [
        settings.safeMode?.enabled && /* @__PURE__ */ jsxs(import_react_native19.View, {
          style: {
            marginBottom: 10
          },
          children: [
            /* @__PURE__ */ jsx(HelpMessage, {
              messageType: 0,
              children: props.safeModeHint?.message
            }),
            props.safeModeHint?.footer
          ]
        }),
        /* @__PURE__ */ jsxs(import_react_native19.View, {
          style: {
            flexDirection: "row",
            gap: 8
          },
          children: [
            /* @__PURE__ */ jsx(Search_default, {
              style: {
                flexGrow: 1
              },
              isRound: !!props.sortOptions,
              onChangeText: (v2) => setSearch(v2)
            }),
            props.sortOptions && /* @__PURE__ */ jsx(IconButton, {
              icon: findAssetId("ArrowsUpDownIcon"),
              variant: "tertiary",
              disabled: !!search,
              onPress: () => showSimpleActionSheet({
                key: "AddonListSortOptions",
                header: {
                  title: "Sort Options",
                  onClose: () => hideActionSheet("AddonListSortOptions")
                },
                options: Object.entries(props.sortOptions).map(([name, fn]) => ({
                  label: name,
                  onPress: () => setSortFn(() => fn)
                }))
              })
            })
          ]
        }),
        props.ListHeaderComponent && /* @__PURE__ */ jsx(props.ListHeaderComponent, {})
      ]
    });
    return /* @__PURE__ */ jsxs(ErrorBoundary, {
      children: [
        /* @__PURE__ */ jsx(FlashList, {
          data: results,
          extraData: search,
          estimatedItemSize: 136,
          ListHeaderComponent: headerElement,
          ListEmptyComponent: () => /* @__PURE__ */ jsxs(import_react_native19.View, {
            style: {
              gap: 12,
              padding: 12,
              alignItems: "center"
            },
            children: [
              /* @__PURE__ */ jsx(import_react_native19.Image, {
                source: findAssetId("devices_not_found")
              }),
              /* @__PURE__ */ jsx(Text, {
                variant: "text-lg/semibold",
                color: "text-default",
                children: "Hmmm... could not find that!"
              })
            ]
          }),
          contentContainerStyle: {
            padding: 8,
            paddingHorizontal: 12,
            paddingBottom: 90
          },
          ItemSeparatorComponent: () => /* @__PURE__ */ jsx(import_react_native19.View, {
            style: {
              height: 8
            }
          }),
          ListFooterComponent: props.ListFooterComponent,
          renderItem: ({ item }) => /* @__PURE__ */ jsx(CardComponent, {
            item: item.obj,
            result: item
          })
        }),
        props.installAction && /* @__PURE__ */ jsx(FloatingActionButton, {
          positionBottom: bottomInset + 8,
          icon: findAssetId("PlusLargeIcon"),
          onPress: onInstallPress
        })
      ]
    });
  }
  var import_fuzzysort, import_react4, import_react_native19, showSimpleActionSheet, hideActionSheet;
  var init_AddonPage = __esm({
    "src/core/ui/components/AddonPage.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_jsxRuntime();
      init_assets();
      init_settings();
      init_alerts();
      init_sheets();
      init_isValidHttpUrl();
      init_lazy();
      init_metro();
      init_common();
      init_components();
      init_components2();
      init_dist();
      import_fuzzysort = __toESM(require_fuzzysort());
      import_react4 = __toESM(require_react());
      import_react_native19 = __toESM(require_react_native());
      ({ showSimpleActionSheet, hideActionSheet } = lazyDestructure(() => findByProps("showSimpleActionSheet")));
    }
  });

  // src/core/ui/settings/pages/Plugins/usePluginCardStyles.ts
  var usePluginCardStyles;
  var init_usePluginCardStyles = __esm({
    "src/core/ui/settings/pages/Plugins/usePluginCardStyles.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_common();
      init_styles();
      usePluginCardStyles = createStyles({
        smallIcon: {
          tintColor: tokens.colors.LOGO_PRIMARY,
          height: 18,
          width: 18
        },
        badgeIcon: {
          tintColor: tokens.colors.LOGO_PRIMARY,
          height: 12,
          width: 12
        },
        badgesContainer: {
          flexWrap: "wrap",
          flexDirection: "row",
          gap: 6,
          borderRadius: 6,
          padding: 4
        }
      });
    }
  });

  // src/core/plugins/quickinstall/forumPost.tsx
  function useExtractThreadContent(thread, _firstMessage = null, actionSheet3 = false) {
    if (thread.guild_id !== CLOUDCORD_DISCORD_SERVER_ID)
      return;
    var postType;
    if (thread.parent_id === CLOUDCORD_PLUGINS_CHANNEL_ID) {
      postType = "Plugin";
    } else if (thread.parent_id === CLOUDCORD_THEMES_CHANNEL_ID && isThemeSupported()) {
      postType = "Theme";
    } else
      return;
    var { firstMessage } = actionSheet3 ? useFirstForumPostMessage(thread) : {
      firstMessage: _firstMessage
    };
    var urls = firstMessage?.content?.match(HTTP_REGEX_MULTI)?.filter(postMap[postType].urlsFilter);
    if (!urls || !urls[0])
      return;
    if (postType === "Plugin" && !urls[0].endsWith("/"))
      urls[0] += "/";
    return [
      postType,
      urls[0]
    ];
  }
  function useInstaller(thread, firstMessage = null, actionSheet3 = false) {
    var [postType, url2] = useExtractThreadContent(thread, firstMessage, actionSheet3) ?? [];
    useProxy(VdPluginManager.plugins);
    useProxy(themes);
    var [isInstalling, setIsInstalling] = React.useState(false);
    if (!postType || !url2)
      return [
        true
      ];
    var isInstalled = Boolean(postMap[postType].storage[url2]);
    var installOrRemove = () => _async_to_generator(function* () {
      setIsInstalling(true);
      try {
        yield postMap[postType].installOrRemove(url2);
      } catch (e) {
        showToast(e.message, findAssetId("Small"));
      } finally {
        setIsInstalling(false);
      }
    })();
    return [
      false,
      postType,
      isInstalled,
      isInstalling,
      installOrRemove
    ];
  }
  var useFirstForumPostMessage, forumReactions, postMap, installButtonPatch, forumPost_default;
  var init_forumPost = __esm({
    "src/core/plugins/quickinstall/forumPost.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_async_to_generator();
      init_jsxRuntime();
      init_i18n();
      init_plugins();
      init_storage();
      init_themes();
      init_assets();
      init_loader();
      init_patcher();
      init_constants();
      init_lazy();
      init_components();
      init_wrappers();
      init_components2();
      init_toasts();
      ({ useFirstForumPostMessage } = lazyDestructure(() => findByProps("useFirstForumPostMessage")));
      forumReactions = findByPropsLazy("MostCommonForumPostReaction");
      postMap = {
        Plugin: {
          storage: VdPluginManager.plugins,
          urlsFilter: (url2) => url2.startsWith(VD_PROXY_PREFIX),
          installOrRemove: (url2) => {
            var isInstalled = postMap.Plugin.storage[url2];
            return isInstalled ? VdPluginManager.removePlugin(url2) : VdPluginManager.installPlugin(url2);
          }
        },
        Theme: {
          storage: themes,
          urlsFilter: (url2) => url2.endsWith(".json"),
          installOrRemove: (url2) => {
            var isInstalled = postMap.Theme.storage[url2];
            return isInstalled ? removeTheme(url2) : installTheme(url2);
          }
        }
      };
      installButtonPatch = () => after("MostCommonForumPostReaction", forumReactions, ([{ thread, firstMessage }], res) => {
        var [shouldReturn, _2, installed, loading, installOrRemove] = useInstaller(thread, firstMessage, true);
        if (shouldReturn)
          return;
        return /* @__PURE__ */ jsxs(Fragment, {
          children: [
            res,
            /* @__PURE__ */ jsx(ErrorBoundary, {
              children: /* @__PURE__ */ jsx(Button, {
                size: "sm",
                loading,
                disabled: loading,
                // variant={installed ? "destructive" : "primary"} crashes older version because "destructive" was renamed from "danger" and there's no sane way for compat check horror
                variant: installed ? "secondary" : "primary",
                text: installed ? Strings.UNINSTALL : Strings.INSTALL,
                onPress: installOrRemove,
                icon: findAssetId(installed ? "ic_message_delete" : "DownloadIcon"),
                style: {
                  marginLeft: 8
                }
              })
            })
          ]
        });
      });
      forumPost_default = () => {
        var patches3 = [
          // actionSheetPatch(),
          installButtonPatch()
        ];
        return () => patches3.map((p) => p());
      };
    }
  });

  // src/lib/ui/components/InputAlert.tsx
  function InputAlert2({ title, confirmText, confirmColor, onConfirm, cancelText, placeholder, initialValue = "", secureTextEntry }) {
    var [value, setValue] = React.useState(initialValue);
    var [error, setError] = React.useState("");
    function onConfirmWrapper() {
      var asyncOnConfirm = Promise.resolve(onConfirm(value));
      asyncOnConfirm.then(() => {
        Alerts.close();
      }).catch((e) => {
        setError(e.message);
      });
    }
    return /* @__PURE__ */ jsx(LegacyAlert, {
      title,
      confirmText,
      confirmColor,
      isConfirmButtonDisabled: error.length !== 0,
      onConfirm: onConfirmWrapper,
      cancelText,
      onCancel: () => Alerts.close(),
      children: /* @__PURE__ */ jsx(LegacyFormInput, {
        placeholder,
        value,
        onChange: (v2) => {
          setValue(typeof v2 === "string" ? v2 : v2.text);
          if (error)
            setError("");
        },
        returnKeyType: "done",
        onSubmitEditing: onConfirmWrapper,
        error: error || void 0,
        secureTextEntry,
        autoFocus: true,
        showBorder: true,
        style: {
          alignSelf: "stretch"
        }
      })
    });
  }
  var Alerts;
  var init_InputAlert = __esm({
    "src/lib/ui/components/InputAlert.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_jsxRuntime();
      init_components();
      init_wrappers();
      Alerts = findByPropsLazy("openLazy", "close");
    }
  });

  // src/core/vendetta/alerts.ts
  function showConfirmationAlert(options) {
    var internalOptions = options;
    internalOptions.body = options.content;
    delete internalOptions.content;
    internalOptions.isDismissable ??= true;
    return Alerts2.show(internalOptions);
  }
  var Alerts2, showCustomAlert, showInputAlert;
  var init_alerts2 = __esm({
    "src/core/vendetta/alerts.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_async_to_generator();
      init_wrappers();
      init_InputAlert();
      Alerts2 = findByPropsLazy("openLazy", "close");
      showCustomAlert = (component, props) => Alerts2.openLazy({
        importer: () => _async_to_generator(function* () {
          return () => React.createElement(component, props);
        })()
      });
      showInputAlert = (options) => showCustomAlert(InputAlert2, options);
    }
  });

  // src/core/plugins/quickinstall/url.tsx
  function typeFromUrl(url2) {
    if (url2.startsWith(VD_PROXY_PREFIX)) {
      return "plugin";
    } else if (url2.endsWith(".json") && isThemeSupported()) {
      return "theme";
    }
  }
  function installWithToast(type, url2) {
    (type === "plugin" ? VdPluginManager.installPlugin.bind(VdPluginManager) : installTheme)(url2).then(() => {
      showToast(Strings.SUCCESSFULLY_INSTALLED, findAssetId("Check"));
    }).catch((e) => {
      showToast(e.message, findAssetId("Small"));
    });
  }
  var import_react_native20, showSimpleActionSheet2, handleClick, getChannelId, getChannel, url_default;
  var init_url = __esm({
    "src/core/plugins/quickinstall/url.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_async_to_generator();
      init_i18n();
      init_alerts2();
      init_plugins();
      init_themes();
      init_assets();
      init_loader();
      init_patcher();
      init_constants();
      init_lazy();
      init_common();
      init_filters();
      init_finders();
      init_wrappers();
      init_toasts();
      import_react_native20 = __toESM(require_react_native());
      showSimpleActionSheet2 = findExports(byMutableProp("showSimpleActionSheet"));
      handleClick = findByPropsLazy("handleClick");
      ({ getChannelId } = lazyDestructure(() => channels));
      ({ getChannel } = lazyDestructure(() => findByProps("getChannel")));
      url_default = () => {
        var patches3 = new Array();
        patches3.push(after("showSimpleActionSheet", showSimpleActionSheet2, (args) => {
          if (args[0].key !== "LongPressUrl")
            return;
          var { header: { title: url2 }, options } = args[0];
          var urlType = typeFromUrl(url2);
          if (!urlType)
            return;
          options.push({
            label: Strings.INSTALL_ADDON,
            onPress: () => installWithToast(urlType, url2)
          });
        }));
        patches3.push(instead("handleClick", handleClick, function(args, orig) {
          return _async_to_generator(function* () {
            var { href: url2 } = args[0];
            var urlType = typeFromUrl(url2);
            if (!urlType)
              return orig.apply(this, args);
            if (urlType === "theme" && getChannel(getChannelId())?.parent_id !== VD_THEMES_CHANNEL_ID)
              return orig.apply(this, args);
            showConfirmationAlert({
              title: Strings.HOLD_UP,
              content: formatString("CONFIRMATION_LINK_IS_A_TYPE", {
                urlType
              }),
              onConfirm: () => installWithToast(urlType, url2),
              confirmText: Strings.INSTALL,
              cancelText: Strings.CANCEL,
              secondaryConfirmText: Strings.OPEN_IN_BROWSER,
              onConfirmSecondary: () => import_react_native20.Linking.openURL(url2)
            });
          }).call(this);
        }));
        return () => patches3.forEach((p) => p());
      };
    }
  });

  // src/core/plugins/quickinstall/index.ts
  var quickinstall_exports = {};
  __export(quickinstall_exports, {
    default: () => quickinstall_default
  });
  var patches, quickinstall_default;
  var init_quickinstall = __esm({
    "src/core/plugins/quickinstall/index.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_plugins2();
      init_forumPost();
      init_url();
      patches = [];
      quickinstall_default = defineCorePlugin({
        manifest: {
          id: "bunny.quickinstall",
          version: "1.0.0",
          type: "plugin",
          spec: 3,
          main: "",
          display: {
            name: "QuickInstall",
            description: "Quickly install Vendetta plugins and themes",
            authors: [
              {
                name: "Vendetta Team"
              }
            ]
          }
        },
        start() {
          patches = [
            forumPost_default(),
            url_default()
          ];
        },
        stop() {
          patches.forEach((p) => p());
        }
      });
    }
  });

  // src/lib/api/react/jsx.ts
  var jsx_exports = {};
  __export(jsx_exports, {
    deleteJsxCreate: () => deleteJsxCreate,
    onJsxCreate: () => onJsxCreate,
    patchJsx: () => patchJsx
  });
  function onJsxCreate(Component, callback) {
    if (!callbacks.has(Component))
      callbacks.set(Component, []);
    callbacks.get(Component).push(callback);
  }
  function deleteJsxCreate(Component, callback) {
    if (!callbacks.has(Component))
      return;
    var cbs = callbacks.get(Component);
    cbs.splice(cbs.indexOf(callback), 1);
    if (cbs.length === 0)
      callbacks.delete(Component);
  }
  function patchJsx() {
    var callback = ([Component], ret) => {
      if (typeof ret.type === "undefined") {
        ret.type = "RCTView";
        return ret;
      }
      if (typeof Component === "function" && callbacks.has(Component.name)) {
        var cbs = callbacks.get(Component.name);
        for (var cb of cbs) {
          var _ret = cb(Component, ret);
          if (_ret !== void 0)
            ret = _ret;
        }
        return ret;
      }
    };
    var patches3 = [
      after("jsx", jsxRuntime2, callback),
      after("jsxs", jsxRuntime2, callback)
    ];
    return () => patches3.forEach((unpatch) => unpatch());
  }
  var callbacks, jsxRuntime2;
  var init_jsx = __esm({
    "src/lib/api/react/jsx.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_patcher();
      init_metro();
      callbacks = /* @__PURE__ */ new Map();
      jsxRuntime2 = findByPropsLazy("jsx", "jsxs");
    }
  });

  // src/core/plugins/badges/index.tsx
  var badges_exports = {};
  __export(badges_exports, {
    default: () => badges_default
  });
  var useBadgesModule, badgesCache, badgeProps, pendingRequests, badges_default;
  var init_badges = __esm({
    "src/core/plugins/badges/index.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_async_to_generator();
      init_patcher();
      init_jsx();
      init_metro();
      init_plugins2();
      init_common();
      useBadgesModule = findByNameLazy("useBadges", false);
      badgesCache = /* @__PURE__ */ new Map();
      badgeProps = /* @__PURE__ */ new Map();
      pendingRequests = /* @__PURE__ */ new Set();
      badges_default = defineCorePlugin({
        manifest: {
          id: "bunny.badges",
          version: "1.1.0",
          type: "plugin",
          spec: 3,
          main: "",
          display: {
            name: "Badges",
            description: "Adds badges to user's profile",
            authors: [
              {
                name: "cocobo1"
              },
              {
                name: "pylixonly"
              }
            ]
          }
        },
        start() {
          onJsxCreate("ProfileBadge", (component, ret) => {
            if (ret.props.id?.startsWith("rain-")) {
              var cachedProps = badgeProps.get(ret.props.id);
              if (cachedProps) {
                ret.props.source = cachedProps.source;
                ret.props.label = cachedProps.label;
                ret.props.id = cachedProps.id;
              }
            }
          });
          onJsxCreate("RenderedBadge", (component, ret) => {
            if (ret.props.id?.startsWith("rain-")) {
              var cachedProps = badgeProps.get(ret.props.id);
              if (cachedProps) {
                Object.assign(ret.props, cachedProps);
              }
            }
          });
          var fetchAndProcessBadges = (userId) => _async_to_generator(function* () {
            if (pendingRequests.has(userId))
              return;
            pendingRequests.add(userId);
            try {
              var [badgesRes, rolesRes] = yield Promise.all([
                fetch("https://codeberg.org/raincord/badges/raw/branch/main/badges.json"),
                fetch("https://codeberg.org/raincord/badges/raw/branch/main/assets/roles/roles.json")
              ]);
              var badgesData = yield badgesRes.json();
              var rolesData = yield rolesRes.json();
              var userBadgeData = badgesData[userId] || {
                roles: [],
                custom: []
              };
              var allBadges = [];
              if (userBadgeData.roles) {
                userBadgeData.roles.forEach((roleName) => {
                  var roleData = rolesData[roleName];
                  if (roleData) {
                    allBadges.push({
                      label: roleData.label,
                      url: roleData.url
                    });
                  }
                });
              }
              if (userBadgeData.custom) {
                allBadges.push(...userBadgeData.custom);
              }
              badgesCache.set(userId, allBadges);
              allBadges.forEach((badge, i) => {
                var badgeId = `rain-${userId}-${i}`;
                badgeProps.set(badgeId, {
                  id: badgeId,
                  source: {
                    uri: badge.url
                  },
                  label: badge.label,
                  userId
                });
              });
              FluxDispatcher.dispatch({
                type: "USER_UPDATE",
                user: {
                  id: userId
                }
              });
            } finally {
              pendingRequests.delete(userId);
            }
          })();
          after("default", useBadgesModule, ([user], result) => {
            if (!user)
              return;
            var userId = user.userId;
            var cached = badgesCache.get(userId);
            if (!cached) {
              if (!pendingRequests.has(userId)) {
                fetchAndProcessBadges(userId);
              }
              return;
            }
            cached.forEach((badge, i) => {
              var badgeId = `rain-${userId}-${i}`;
              result.unshift({
                id: badgeId,
                description: badge.label,
                icon: " _"
              });
            });
          });
        }
      });
    }
  });

  // src/core/plugins/notrack/index.ts
  var notrack_exports = {};
  __export(notrack_exports, {
    default: () => notrack_default
  });
  function patchNetwork() {
    var analyticsTest = /client-analytics\.braintreegateway\.com|discord\.com\/api\/v9\/(science|track)|app\.adjust\..*|.*\.ingest\.sentry\.io/;
    try {
      var unpatch = instead("send", XMLHttpRequest.prototype, function(args, orig) {
        if (this.__sentry_xhr__?.url && analyticsTest.test(this.__sentry_xhr__.url)) {
          return void 0;
        }
        return orig.apply(this, args);
      });
      return unpatch;
    } catch (e) {
      return () => false;
    }
  }
  function patchConsole() {
    var sentrified = {};
    try {
      Object.keys(console).forEach((key) => {
        var consoleFunc = console[key];
        if (consoleFunc) {
          sentrified[key] = consoleFunc;
          var originalFunc = consoleFunc.__sentry_original__;
          console[key] = originalFunc ?? consoleFunc;
        }
      });
    } catch (e) {
      logger.log("Failed to de-sentrify console functions!", e);
    }
    return () => {
      Object.keys(sentrified).forEach((key) => {
        if (sentrified[key]) {
          console[key] = sentrified[key];
        }
      });
    };
  }
  function patchMiscellaneous() {
    var miscPatches = [
      // Global analytics utilities
      AnalyticsUtils?.AnalyticsActionHandlers && noop("handleTrack", AnalyticsUtils.AnalyticsActionHandlers),
      AnalyticsUtils?.AnalyticsActionHandlers && noop("handleFingerprint", AnalyticsUtils.AnalyticsActionHandlers),
      // Super properties tracking
      SuperPropUtils && noop("track", SuperPropUtils),
      // Voice state metadata tracking
      VoiceStateUtils && noop("trackWithMetadata", VoiceStateUtils),
      // Crash reporter
      CrashReportUtils && noop("submitLiveCrashReport", CrashReportUtils),
      // Metrics
      MetricsUtils?._metrics && noop("push", MetricsUtils._metrics)
    ].filter(Boolean);
    return () => miscPatches.forEach((p) => p());
  }
  function patchSentry() {
    var sentryPatches = [];
    if (Sentry.initializer) {
      sentryPatches.push(noop("initSentry", Sentry.initializer));
    }
    if (Sentry.main && Sentry.main.addBreadcrumb) {
      sentryPatches.push(noop("addBreadcrumb", Sentry.main));
    }
    if (Sentry.client) {
      try {
        Sentry.client.getOptions().enabled = false;
        Sentry.client.close();
        if (Sentry.main) {
          if (Sentry.main.getStackTop) {
            Sentry.main.getStackTop().scope.clear();
          }
          if (Sentry.main.getScope) {
            Sentry.main.getScope().clear();
          }
        }
      } catch (e) {
      }
    }
    return () => {
      try {
        sentryPatches.forEach((p) => p());
        if (Sentry.client) {
          Sentry.client.getOptions().enabled = true;
          Sentry.client.open();
        }
      } catch (e) {
      }
    };
  }
  var patches2, AnalyticsUtils, SuperPropUtils, VoiceStateUtils, CrashReportUtils, MetricsUtils, sentryGlobal, sentryHub, sentryClient, Sentry, noop, notrack_default;
  var init_notrack = __esm({
    "src/core/plugins/notrack/index.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_plugins2();
      init_metro();
      init_patcher();
      init_logger();
      patches2 = [];
      AnalyticsUtils = findByProps("AnalyticsActionHandlers");
      SuperPropUtils = findByProps("encodeProperties", "track");
      VoiceStateUtils = findByProps("getVoiceStateMetadata");
      CrashReportUtils = findByProps("submitLiveCrashReport");
      MetricsUtils = findByProps("_metrics");
      sentryGlobal = globalThis.__SENTRY__;
      sentryHub = sentryGlobal?.hub;
      sentryClient = sentryHub?.getClient();
      Sentry = {
        initializer: findByProps("initSentry"),
        main: sentryHub,
        client: sentryClient
      };
      noop = (prop, parent) => {
        try {
          return instead(prop, parent, () => void 0);
        } catch (e) {
          return () => false;
        }
      };
      notrack_default = defineCorePlugin({
        manifest: {
          id: "bunny.notrack",
          version: "1.0.0",
          type: "plugin",
          spec: 3,
          main: "",
          display: {
            name: "NoTrack",
            description: "Disables Discord's telemetry",
            authors: [
              {
                name: "maisymoe"
              }
            ]
          }
        },
        start() {
          patches2 = [
            patchNetwork(),
            patchConsole(),
            patchMiscellaneous(),
            patchSentry()
          ].filter(Boolean);
          logger.log("NoTrack: Enabled - all telemetry tracking disabled");
        },
        stop() {
          patches2.forEach((p) => p?.());
          patches2 = [];
          logger.log("NoTrack: Disabled - telemetry tracking restored");
        }
      });
    }
  });

  // src/core/plugins/messagefix/index.ts
  var messagefix_exports = {};
  __export(messagefix_exports, {
    default: () => messagefix_default
  });
  var MessageActions, originalSendMessage, messagefix_default;
  var init_messagefix = __esm({
    "src/core/plugins/messagefix/index.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_plugins2();
      init_metro();
      init_logger();
      MessageActions = findByProps("sendMessage");
      messagefix_default = defineCorePlugin({
        manifest: {
          id: "bunny.messagefix",
          version: "1.0.0",
          type: "plugin",
          spec: 3,
          main: "",
          display: {
            name: "MessageFix",
            description: "Ensures messages include the required nonce parameter",
            authors: [
              {
                name: "Win8.1VMUser"
              },
              {
                name: "kmmiio99o.dev"
              }
            ]
          }
        },
        start() {
          originalSendMessage = MessageActions.sendMessage;
          MessageActions.sendMessage = function(channelId, message, replyRef, options) {
            options = options || {};
            options.nonce = options.nonce || (BigInt(Date.now() - 14200704e5) << 22n).toString();
            return originalSendMessage.call(this, channelId, message, replyRef, options);
          };
          logger.log("MessageFix: Enabled - adding nonce to all messages");
        },
        stop() {
          if (originalSendMessage)
            MessageActions.sendMessage = originalSendMessage;
          logger.log("MessageFix: Disabled");
        }
      });
    }
  });

  // src/core/plugins/index.ts
  function defineCorePlugin(instance) {
    instance[Symbol.for("bunny.core.plugin")] = true;
    return instance;
  }
  var getCorePlugins;
  var init_plugins2 = __esm({
    "src/core/plugins/index.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      getCorePlugins = () => ({
        "bunny.quickinstall": (init_quickinstall(), __toCommonJS(quickinstall_exports)),
        "bunny.badges": (init_badges(), __toCommonJS(badges_exports)),
        "bunny.notrack": (init_notrack(), __toCommonJS(notrack_exports)),
        "bunny.messagefix": (init_messagefix(), __toCommonJS(messagefix_exports))
      });
    }
  });

  // src/lib/api/commands/types.ts
  var ApplicationCommandInputType, ApplicationCommandOptionType, ApplicationCommandType;
  var init_types = __esm({
    "src/lib/api/commands/types.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      ApplicationCommandInputType = /* @__PURE__ */ function(ApplicationCommandInputType2) {
        ApplicationCommandInputType2[ApplicationCommandInputType2["BUILT_IN"] = 0] = "BUILT_IN";
        ApplicationCommandInputType2[ApplicationCommandInputType2["BUILT_IN_TEXT"] = 1] = "BUILT_IN_TEXT";
        ApplicationCommandInputType2[ApplicationCommandInputType2["BUILT_IN_INTEGRATION"] = 2] = "BUILT_IN_INTEGRATION";
        ApplicationCommandInputType2[ApplicationCommandInputType2["BOT"] = 3] = "BOT";
        ApplicationCommandInputType2[ApplicationCommandInputType2["PLACEHOLDER"] = 4] = "PLACEHOLDER";
        return ApplicationCommandInputType2;
      }({});
      ApplicationCommandOptionType = /* @__PURE__ */ function(ApplicationCommandOptionType2) {
        ApplicationCommandOptionType2[ApplicationCommandOptionType2["SUB_COMMAND"] = 1] = "SUB_COMMAND";
        ApplicationCommandOptionType2[ApplicationCommandOptionType2["SUB_COMMAND_GROUP"] = 2] = "SUB_COMMAND_GROUP";
        ApplicationCommandOptionType2[ApplicationCommandOptionType2["STRING"] = 3] = "STRING";
        ApplicationCommandOptionType2[ApplicationCommandOptionType2["INTEGER"] = 4] = "INTEGER";
        ApplicationCommandOptionType2[ApplicationCommandOptionType2["BOOLEAN"] = 5] = "BOOLEAN";
        ApplicationCommandOptionType2[ApplicationCommandOptionType2["USER"] = 6] = "USER";
        ApplicationCommandOptionType2[ApplicationCommandOptionType2["CHANNEL"] = 7] = "CHANNEL";
        ApplicationCommandOptionType2[ApplicationCommandOptionType2["ROLE"] = 8] = "ROLE";
        ApplicationCommandOptionType2[ApplicationCommandOptionType2["MENTIONABLE"] = 9] = "MENTIONABLE";
        ApplicationCommandOptionType2[ApplicationCommandOptionType2["NUMBER"] = 10] = "NUMBER";
        ApplicationCommandOptionType2[ApplicationCommandOptionType2["ATTACHMENT"] = 11] = "ATTACHMENT";
        return ApplicationCommandOptionType2;
      }({});
      ApplicationCommandType = /* @__PURE__ */ function(ApplicationCommandType2) {
        ApplicationCommandType2[ApplicationCommandType2["CHAT"] = 1] = "CHAT";
        ApplicationCommandType2[ApplicationCommandType2["USER"] = 2] = "USER";
        ApplicationCommandType2[ApplicationCommandType2["MESSAGE"] = 3] = "MESSAGE";
        return ApplicationCommandType2;
      }({});
    }
  });

  // src/core/commands/eval.ts
  var eval_exports = {};
  __export(eval_exports, {
    default: () => eval_default
  });
  function wrapInJSCodeblock(resString) {
    return "```js\n" + resString.replaceAll("`", "`" + ZERO_WIDTH_SPACE_CHARACTER) + "\n```";
  }
  var util, AsyncFunction, ZERO_WIDTH_SPACE_CHARACTER, eval_default;
  var init_eval = __esm({
    "src/core/commands/eval.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_async_to_generator();
      init_i18n();
      init_types();
      init_settings();
      init_common();
      init_wrappers();
      util = findByPropsLazy("inspect");
      AsyncFunction = (() => _async_to_generator(function* () {
        return void 0;
      })()).constructor;
      ZERO_WIDTH_SPACE_CHARACTER = "\u200B";
      eval_default = () => ({
        name: "eval",
        description: Strings.COMMAND_EVAL_DESC,
        shouldHide: () => settings.enableEvalCommand === true,
        options: [
          {
            name: "code",
            type: ApplicationCommandOptionType.STRING,
            description: Strings.COMMAND_EVAL_OPT_CODE,
            required: true
          },
          {
            name: "async",
            type: ApplicationCommandOptionType.BOOLEAN,
            description: Strings.COMMAND_EVAL_OPT_ASYNC
          }
        ],
        execute(_0, _1) {
          return _async_to_generator(function* ([code, async], ctx) {
            try {
              var res = util.inspect(async?.value ? yield AsyncFunction(code.value)() : eval?.(code.value));
              var trimmedRes = res.length > 2e3 ? res.slice(0, 2e3) + "..." : res;
              messageUtil.sendBotMessage(ctx.channel.id, wrapInJSCodeblock(trimmedRes));
            } catch (err) {
              messageUtil.sendBotMessage(ctx.channel.id, wrapInJSCodeblock(err?.stack ?? err));
            }
          }).apply(this, arguments);
        }
      });
    }
  });

  // src/core/commands/debug.ts
  var debug_exports2 = {};
  __export(debug_exports2, {
    default: () => debug_default
  });
  var debug_default;
  var init_debug2 = __esm({
    "src/core/commands/debug.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_i18n();
      init_types();
      init_debug();
      init_common();
      debug_default = () => ({
        name: "debug",
        description: Strings.COMMAND_DEBUG_DESC,
        options: [
          {
            name: "ephemeral",
            type: ApplicationCommandOptionType.BOOLEAN,
            description: Strings.COMMAND_DEBUG_OPT_EPHEMERALLY
          }
        ],
        execute([ephemeral], ctx) {
          var info = getDebugInfo();
          var content = [
            "**CloudCord Debug Info**",
            `> CloudCord: ${info.bunny.version} (${info.bunny.loader.name} ${info.bunny.loader.version})`,
            `> Discord: ${info.discord.version} (${info.discord.build})`,
            `> React: ${info.react.version} (RN ${info.react.nativeVersion})`,
            `> Hermes: ${info.hermes.version} (bcv${info.hermes.bytecodeVersion})`,
            `> System: ${info.os.name} ${info.os.version} ${info.os.sdk ? `(SDK ${info.os.sdk})` : ""}`.trimEnd(),
            `> Device: ${info.device.model} (${info.device.codename})`
          ].join("\n");
          if (ephemeral?.value) {
            messageUtil.sendBotMessage(ctx.channel.id, content);
          } else {
            var fixNonce = (BigInt(Date.now() - 14200704e5) << 22n).toString();
            messageUtil.sendMessage(ctx.channel.id, {
              content
            }, void 0, {
              nonce: fixNonce
            });
          }
        }
      });
    }
  });

  // src/core/commands/plugins.ts
  var plugins_exports = {};
  __export(plugins_exports, {
    default: () => plugins_default
  });
  var plugins_default;
  var init_plugins3 = __esm({
    "src/core/commands/plugins.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_i18n();
      init_plugins();
      init_types();
      init_common();
      plugins_default = () => ({
        name: "plugins",
        description: Strings.COMMAND_PLUGINS_DESC,
        options: [
          {
            name: "ephemeral",
            displayName: "ephemeral",
            type: ApplicationCommandOptionType.BOOLEAN,
            description: Strings.COMMAND_DEBUG_OPT_EPHEMERALLY
          }
        ],
        execute([ephemeral], ctx) {
          var plugins2 = Object.values(VdPluginManager.plugins).filter(Boolean);
          plugins2.sort((a, b3) => a.manifest.name.localeCompare(b3.manifest.name));
          var enabled = plugins2.filter((p) => p.enabled).map((p) => p.manifest.name);
          var disabled = plugins2.filter((p) => !p.enabled).map((p) => p.manifest.name);
          var content = [
            `**Installed Plugins (${plugins2.length}):**`,
            ...enabled.length > 0 ? [
              `Enabled (${enabled.length}):`,
              "> " + enabled.join(", ")
            ] : [],
            ...disabled.length > 0 ? [
              `Disabled (${disabled.length}):`,
              "> " + disabled.join(", ")
            ] : []
          ].join("\n");
          if (ephemeral?.value) {
            messageUtil.sendBotMessage(ctx.channel.id, content);
          } else {
            var fixNonce = (BigInt(Date.now() - 14200704e5) << 22n).toString();
            messageUtil.sendMessage(ctx.channel.id, {
              content
            }, void 0, {
              nonce: fixNonce
            });
          }
        }
      });
    }
  });

  // src/lib/api/commands/index.ts
  var commands_exports = {};
  __export(commands_exports, {
    patchCommands: () => patchCommands,
    registerCommand: () => registerCommand
  });
  function patchCommands() {
    var unpatch = after("getBuiltInCommands", commands, ([type], res) => {
      return [
        ...res,
        ...commands2.filter((c2) => (type instanceof Array ? type.includes(c2.type) : type === c2.type) && c2.__bunny?.shouldHide?.() !== false)
      ];
    });
    [
      (init_eval(), __toCommonJS(eval_exports)),
      (init_debug2(), __toCommonJS(debug_exports2)),
      (init_plugins3(), __toCommonJS(plugins_exports))
    ].forEach((r) => registerCommand(r.default()));
    return () => {
      commands2 = [];
      unpatch();
    };
  }
  function registerCommand(command) {
    var builtInCommands;
    try {
      builtInCommands = commands.getBuiltInCommands(ApplicationCommandType.CHAT, true, false);
    } catch (e) {
      builtInCommands = commands.getBuiltInCommands(Object.values(ApplicationCommandType), true, false);
    }
    builtInCommands.sort((a, b3) => parseInt(b3.id) - parseInt(a.id));
    var lastCommand = builtInCommands[builtInCommands.length - 1];
    command.id = (parseInt(lastCommand.id, 10) - 1).toString();
    command.__bunny = {
      shouldHide: command.shouldHide
    };
    command.applicationId ??= "-1";
    command.type ??= ApplicationCommandType.CHAT;
    command.inputType = ApplicationCommandInputType.BUILT_IN;
    command.displayName ??= command.name;
    command.untranslatedName ??= command.name;
    command.displayDescription ??= command.description;
    command.untranslatedDescription ??= command.description;
    if (command.options)
      for (var opt of command.options) {
        opt.displayName ??= opt.name;
        opt.displayDescription ??= opt.description;
      }
    instead("execute", command, (args, orig) => {
      Promise.resolve(orig.apply(command, args)).then((ret) => {
        if (ret && typeof ret === "object") {
          messageUtil.sendMessage(args[1].channel.id, ret);
        }
      }).catch((err) => {
        logger.error("Failed to execute command", err);
      });
    });
    commands2.push(command);
    return () => commands2 = commands2.filter(({ id }) => id !== command.id);
  }
  var commands2;
  var init_commands = __esm({
    "src/lib/api/commands/index.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_types();
      init_patcher();
      init_logger();
      init_common();
      commands2 = [];
    }
  });

  // src/lib/api/flux/index.ts
  var flux_exports = {};
  __export(flux_exports, {
    dispatcher: () => dispatcher,
    injectFluxInterceptor: () => injectFluxInterceptor,
    intercept: () => intercept
  });
  function injectFluxInterceptor() {
    var cb = (payload) => {
      for (var intercept2 of intercepts) {
        var res = intercept2(payload);
        if (res == null) {
          continue;
        } else if (!res) {
          payload[blockedSym] = true;
        } else if (typeof res === "object") {
          Object.assign(payload, res);
          payload[modifiedSym] = true;
        }
      }
      return blockedSym in payload;
    };
    (dispatcher._interceptors ??= []).unshift(cb);
    return () => dispatcher._interceptors &&= dispatcher._interceptors.filter((v2) => v2 !== cb);
  }
  function intercept(cb) {
    intercepts.push(cb);
    return () => {
      intercepts = intercepts.filter((i) => i !== cb);
    };
  }
  var blockedSym, modifiedSym, dispatcher, intercepts;
  var init_flux = __esm({
    "src/lib/api/flux/index.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_common();
      blockedSym = Symbol.for("bunny.flux.blocked");
      modifiedSym = Symbol.for("bunny.flux.modified");
      dispatcher = FluxDispatcher;
      intercepts = [];
    }
  });

  // src/lib/api/native/index.ts
  var native_exports = {};
  __export(native_exports, {
    fs: () => fs_exports
  });
  var init_native = __esm({
    "src/lib/api/native/index.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_fs();
    }
  });

  // src/lib/api/react/index.ts
  var react_exports = {};
  __export(react_exports, {
    jsx: () => jsx_exports
  });
  var init_react = __esm({
    "src/lib/api/react/index.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_jsx();
    }
  });

  // src/lib/api/index.ts
  var api_exports = {};
  __export(api_exports, {
    assets: () => assets_exports,
    commands: () => commands_exports,
    debug: () => debug_exports,
    flux: () => flux_exports,
    native: () => native_exports,
    patcher: () => patcher_exports,
    react: () => react_exports,
    settings: () => settings_exports,
    storage: () => storage_exports
  });
  var init_api = __esm({
    "src/lib/api/index.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_assets();
      init_commands();
      init_debug();
      init_flux();
      init_native();
      init_patcher();
      init_react();
      init_settings();
      init_storage2();
    }
  });

  // src/lib/addons/plugins/api.ts
  function shimDisposableFn(unpatches, f) {
    var dummy = (...props) => {
      var up = f(...props);
      unpatches.push(up);
      return up;
    };
    for (var key in f)
      if (typeof f[key] === "function") {
        dummy[key] = shimDisposableFn(unpatches, f[key]);
      }
    return dummy;
  }
  function createBunnyPluginApi(id) {
    var disposers = new Array();
    var object = {
      ...globalThis.bunny,
      api: {
        ...globalThis.bunny.api,
        patcher: {
          before: shimDisposableFn(disposers, patcher_exports.before),
          after: shimDisposableFn(disposers, patcher_exports.after),
          instead: shimDisposableFn(disposers, patcher_exports.instead)
        },
        commands: {
          ...globalThis.bunny.api.commands,
          registerCommand: shimDisposableFn(disposers, registerCommand)
        },
        flux: {
          ...globalThis.bunny.api.flux,
          intercept: shimDisposableFn(disposers, globalThis.bunny.api.flux.intercept)
        }
      },
      // Added something in here? Make sure to also update BunnyPluginProperty in ./types
      plugin: {
        createStorage: () => createStorage2(`plugins/storage/${id}.json`),
        manifest: registeredPlugins.get(id),
        logger
      }
    };
    return {
      object,
      disposers
    };
  }
  var init_api2 = __esm({
    "src/lib/addons/plugins/api.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_api();
      init_commands();
      init_storage2();
      init_logger();
      init_plugins4();
    }
  });

  // src/lib/addons/plugins/index.ts
  var plugins_exports2 = {};
  __export(plugins_exports2, {
    apiObjects: () => apiObjects,
    corePluginInstances: () => corePluginInstances,
    deleteRepository: () => deleteRepository,
    disablePlugin: () => disablePlugin,
    enablePlugin: () => enablePlugin,
    getPluginSettingsComponent: () => getPluginSettingsComponent,
    initPlugins: () => initPlugins,
    installPlugin: () => installPlugin,
    isCorePlugin: () => isCorePlugin,
    isGreaterVersion: () => isGreaterVersion,
    isPluginEnabled: () => isPluginEnabled,
    isPluginInstalled: () => isPluginInstalled,
    pluginInstances: () => pluginInstances,
    pluginRepositories: () => pluginRepositories,
    pluginSettings: () => pluginSettings,
    refreshPlugin: () => refreshPlugin,
    registeredPlugins: () => registeredPlugins,
    startPlugin: () => startPlugin,
    stopPlugin: () => stopPlugin,
    uninstallPlugin: () => uninstallPlugin,
    updateAllRepository: () => updateAllRepository,
    updateAndWritePlugin: () => updateAndWritePlugin,
    updatePlugins: () => updatePlugins,
    updateRepository: () => updateRepository
  });
  function assert(condition, id, attempt) {
    if (!condition)
      throw new Error(`[${id}] Attempted to ${attempt}`);
  }
  function isGreaterVersion(v1, v2) {
    if (semver.gt(v1, v2))
      return true;
    var coerced = semver.coerce(v1);
    if (coerced == null)
      return false;
    return semver.prerelease(v1)?.includes("dev") && semver.eq(coerced, v2);
  }
  function isExternalPlugin(manifest) {
    return "parentRepository" in manifest;
  }
  function isCorePlugin(id) {
    return corePluginInstances.has(id);
  }
  function getPluginSettingsComponent(id) {
    var instance = pluginInstances.get(id);
    if (!instance)
      return null;
    if (instance.SettingsComponent)
      return instance.SettingsComponent;
    return null;
  }
  function isPluginInstalled(id) {
    return pluginSettings[id] != null;
  }
  function isPluginEnabled(id) {
    return Boolean(pluginSettings[id]?.enabled);
  }
  function updateAndWritePlugin(repoUrl, id, fetchScript) {
    return _async_to_generator(function* () {
      var manifest = yield fetchJSON(repoUrl, `builds/${id}/manifest.json`);
      manifest.parentRepository = repoUrl;
      if (fetchScript) {
        manifest.jsPath = `plugins/scripts/${id}.js`;
        var js = yield fetchJS(repoUrl, `builds/${id}/index.js`);
        yield writeFile(manifest.jsPath, js);
      }
      yield updateStorage(`plugins/manifests/${id}.json`, manifest);
      if (registeredPlugins.has(id)) {
        var existingManifest = registeredPlugins.get(id);
        return Object.assign(existingManifest, manifest);
      }
      return manifest;
    })();
  }
  function refreshPlugin(id, repoUrl) {
    return _async_to_generator(function* () {
      var manifest = registeredPlugins.get(id);
      assert(manifest, id, "refresh a non-registered plugin");
      assert(pluginInstances.get(id), id, "refresh a non-started plugin");
      stopPlugin(id);
      if (isExternalPlugin(manifest)) {
        manifest = yield updateAndWritePlugin(repoUrl ?? manifest.parentRepository, id, true);
      }
      registeredPlugins.delete(id);
      registeredPlugins.set(id, manifest);
      yield startPlugin(id);
    })();
  }
  function updateRepository(repoUrl) {
    return _async_to_generator(function* () {
      var repo = yield fetchJSON(repoUrl, "repo.json");
      var storedRepo = pluginRepositories[repoUrl];
      var updated = false;
      if (!storedRepo) {
        for (var id in repo) {
          if (corePluginInstances.has(id)) {
            throw new Error(`Plugins can't have the same ID as any of Bunny core plugin '${id}'`);
          }
        }
        updated = true;
        pluginRepositories[repoUrl] = repo;
      } else {
        for (var plugin in storedRepo)
          if (!repo[plugin]) {
            delete storedRepo[plugin];
          }
      }
      var pluginIds = Object.keys(repo).filter((id2) => !id2.startsWith("$"));
      yield Promise.all(pluginIds.map((pluginId) => _async_to_generator(function* () {
        if (!storedRepo || !storedRepo[pluginId] || repo[pluginId].alwaysFetch || isGreaterVersion(repo[pluginId].version, storedRepo[pluginId].version)) {
          updated = true;
          pluginRepositories[repoUrl][pluginId] = repo[pluginId];
          yield updateAndWritePlugin(repoUrl, pluginId, Boolean(storedRepo && pluginSettings[pluginId]));
        } else {
          var manifest2 = yield preloadStorageIfExists(`plugins/manifests/${pluginId}.json`);
          if (!manifest2) {
            yield updateAndWritePlugin(repoUrl, pluginId, Boolean(storedRepo && pluginSettings[pluginId]));
          }
        }
      })()));
      for (var id1 of pluginIds) {
        var manifest = getPreloadedStorage(`plugins/manifests/${id1}.json`);
        if (manifest === void 0)
          continue;
        var existing = registeredPlugins.get(id1);
        if (existing && !isGreaterVersion(manifest.version, existing.version)) {
          continue;
        }
        registeredPlugins.set(id1, manifest);
      }
      return updated;
    })();
  }
  function deleteRepository(repoUrl) {
    return _async_to_generator(function* () {
      assert(repoUrl !== OFFICIAL_PLUGINS_REPO_URL, repoUrl, "delete the official repository");
      assert(pluginRepositories[repoUrl], repoUrl, "delete a non-registered repository");
      var promQueues = [];
      for (var [id, manifest] of registeredPlugins) {
        if (!isExternalPlugin(manifest) || manifest.parentRepository !== repoUrl)
          continue;
        if (isPluginInstalled(id)) {
          promQueues.push(uninstallPlugin(id));
        }
        promQueues.push(purgeStorage2(`plugins/manifests/${id}.json`));
        registeredPlugins.delete(id);
      }
      delete pluginRepositories[repoUrl];
      yield Promise.all(promQueues);
      updateAllRepository();
    })();
  }
  function enablePlugin(id, start) {
    return _async_to_generator(function* () {
      assert(isPluginInstalled(id), id, "enable a non-installed plugin");
      if (start)
        yield startPlugin(id);
      pluginSettings[id].enabled = true;
    })();
  }
  function disablePlugin(id) {
    assert(isPluginInstalled(id), id, "disable a non-installed plugin");
    pluginInstances.has(id) && stopPlugin(id);
    pluginSettings[id].enabled = false;
  }
  function installPlugin(id, start) {
    return _async_to_generator(function* () {
      var manifest = registeredPlugins.get(id);
      assert(manifest, id, "install an non-registered plugin");
      assert(!isPluginInstalled(id), id, "install an already installed plugin");
      assert(isExternalPlugin(manifest), id, "install a core plugin");
      yield updateAndWritePlugin(manifest.parentRepository, id, true);
      pluginSettings[id] = {
        enabled: true
      };
      if (start)
        startPlugin(id);
    })();
  }
  function uninstallPlugin(id) {
    return _async_to_generator(function* () {
      var manifest = registeredPlugins.get(id);
      assert(manifest, id, "uninstall an unregistered plugin");
      assert(isPluginInstalled(id), id, "uninstall a non-installed plugin");
      assert(isExternalPlugin(manifest), id, "uninstall a core plugin");
      pluginInstances.has(id) && stopPlugin(id);
      delete pluginSettings[id];
      yield purgeStorage2(`plugins/storage/${id}.json`);
      yield removeFile(`plugins/scripts/${id}.js`);
    })();
  }
  function startPlugin(_0) {
    return _async_to_generator(function* (id, { throwIfDisabled = false, disableWhenThrown = true } = {}) {
      var manifest = registeredPlugins.get(id);
      assert(manifest, id, "start a non-registered plugin");
      assert(isPluginInstalled(id), id, "start a non-installed plugin");
      assert(!throwIfDisabled || pluginSettings[id]?.enabled, id, "start a disabled plugin");
      assert(!pluginInstances.has(id), id, "start an already started plugin");
      yield preloadStorageIfExists(`plugins/storage/${id}.json`);
      var pluginInstance2;
      if (isExternalPlugin(manifest)) {
        try {
          var iife = yield readFile(manifest.jsPath);
          var instantiator = globalEvalWithSourceUrl(`(bunny,definePlugin)=>{${iife};return plugin?.default ?? plugin;}`, `bunny-plugin/${id}-${manifest.version}`);
        } catch (error) {
          throw new Error("An error occured while parsing plugin's code, possibly a syntax error?", {
            cause: error
          });
        }
        try {
          var api = createBunnyPluginApi(id);
          pluginInstance2 = instantiator(api.object, (p) => {
            return Object.assign(p, {
              manifest
            });
          });
          if (!pluginInstance2)
            throw new Error(`Plugin '${id}' does not export a valid plugin instance`);
          apiObjects.set(id, api);
          pluginInstances.set(id, pluginInstance2);
        } catch (error) {
          throw new Error("An error occured while instantiating plugin's code", {
            cause: error
          });
        }
      } else {
        pluginInstance2 = corePluginInstances.get(id);
        assert(pluginInstance2, id, "start a non-existent core plugin");
        pluginInstances.set(id, pluginInstance2);
      }
      try {
        pluginInstance2.start?.();
        pluginSettings[id].enabled = true;
      } catch (error) {
        disableWhenThrown && disablePlugin(id);
        throw new Error("An error occured while starting the plugin", {
          cause: error
        });
      }
    }).apply(this, arguments);
  }
  function stopPlugin(id) {
    var instance = pluginInstances.get(id);
    assert(instance, id, "stop a non-started plugin");
    instance.stop?.();
    var obj = apiObjects.get(id);
    obj?.disposers.forEach((d) => d());
    pluginInstances.delete(id);
  }
  function updateAllRepository() {
    return _async_to_generator(function* () {
      try {
        yield updateRepository(OFFICIAL_PLUGINS_REPO_URL);
      } catch (error) {
        console.error("Failed to update official plugins repository", error);
      }
      yield allSettled(Object.keys(pluginRepositories).map((repo) => _async_to_generator(function* () {
        if (repo !== OFFICIAL_PLUGINS_REPO_URL) {
          yield updateRepository(repo);
        }
      })()));
    })();
  }
  function updatePlugins() {
    return _async_to_generator(function* () {
      yield awaitStorage2(pluginRepositories, pluginSettings);
      var corePlugins = getCorePlugins();
      for (var id in corePlugins) {
        var { default: instance, preenabled } = corePlugins[id];
        pluginSettings[id] ??= {
          enabled: preenabled ?? true
        };
        registeredPlugins.set(id, instance.manifest);
        corePluginInstances.set(id, instance);
      }
      updateAllRepository();
    })();
  }
  function initPlugins() {
    return _async_to_generator(function* () {
      yield awaitStorage2(pluginRepositories, pluginSettings);
      allSettled([
        ...registeredPlugins.keys()
      ].map((id) => _async_to_generator(function* () {
        if (isPluginEnabled(id)) {
          startPlugin(id);
        }
      })()));
    })();
  }
  var corePluginInstances, registeredPlugins, pluginInstances, apiObjects, pluginRepositories, pluginSettings, _fetch, fetchJS, fetchJSON;
  var init_plugins4 = __esm({
    "src/lib/addons/plugins/index.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_async_to_generator();
      init_plugins2();
      init_fs();
      init_storage2();
      init_utils();
      init_constants();
      init_common();
      init_api2();
      corePluginInstances = /* @__PURE__ */ new Map();
      registeredPlugins = /* @__PURE__ */ new Map();
      pluginInstances = /* @__PURE__ */ new Map();
      apiObjects = /* @__PURE__ */ new Map();
      pluginRepositories = createStorage2("plugins/repositories.json");
      pluginSettings = createStorage2("plugins/settings.json");
      _fetch = (repoUrl, path) => safeFetch(new URL(path, repoUrl), {
        cache: "no-store"
      });
      fetchJS = (repoUrl, path) => _fetch(repoUrl, path).then((r) => r.text());
      fetchJSON = (repoUrl, path) => _fetch(repoUrl, path).then((r) => r.json());
    }
  });

  // src/core/ui/settings/pages/Plugins/components/PluginCard.tsx
  function getHighlightColor() {
    return (0, import_chroma_js3.default)(tokens.unsafe_rawColors.YELLOW_300).alpha(0.3).hex();
  }
  function Title() {
    var styles = usePluginCardStyles();
    var { plugin, result } = useCardContext();
    var highlightedNode = result[0].highlight((m2, i) => /* @__PURE__ */ jsx(Text, {
      style: {
        backgroundColor: getHighlightColor()
      },
      children: m2
    }, i));
    var icon = plugin.icon && findAssetId(plugin.icon);
    var textNode = /* @__PURE__ */ jsx(Text, {
      numberOfLines: 1,
      variant: "heading-lg/semibold",
      children: highlightedNode.length ? highlightedNode : plugin.name
    });
    return /* @__PURE__ */ jsxs(import_react_native21.View, {
      style: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6
      },
      children: [
        icon && /* @__PURE__ */ jsx(import_react_native21.Image, {
          style: styles.smallIcon,
          source: icon
        }),
        textNode
      ]
    });
  }
  function Authors() {
    var { plugin, result } = useCardContext();
    var styles = usePluginCardStyles();
    if (!plugin.authors)
      return null;
    var highlightedNode = result[2].highlight((m2, i) => /* @__PURE__ */ jsx(Text, {
      style: {
        backgroundColor: getHighlightColor()
      },
      children: m2
    }, i));
    var badges = plugin.getBadges();
    var authorText = highlightedNode.length > 0 ? highlightedNode : plugin.authors.map((a) => a.name).join(", ");
    return /* @__PURE__ */ jsxs(import_react_native21.View, {
      style: {
        flexDirection: "row",
        flexWrap: "wrap",
        flexShrink: 1,
        gap: 4
      },
      children: [
        /* @__PURE__ */ jsxs(Text, {
          variant: "text-sm/semibold",
          color: "text-muted",
          children: [
            "by ",
            authorText
          ]
        }),
        badges.length > 0 && /* @__PURE__ */ jsx(import_react_native21.View, {
          style: styles.badgesContainer,
          children: badges.map((b3, i) => /* @__PURE__ */ jsx(import_react_native21.Image, {
            source: b3.source,
            style: styles.badgeIcon
          }, i))
        })
      ]
    });
  }
  function Description() {
    var { plugin, result } = useCardContext();
    var highlightedNode = result[1].highlight((m2, i) => /* @__PURE__ */ jsx(Text, {
      style: {
        backgroundColor: getHighlightColor()
      },
      children: m2
    }, i));
    return /* @__PURE__ */ jsx(Text, {
      variant: "text-md/medium",
      children: highlightedNode.length ? highlightedNode : plugin.description
    });
  }
  function PluginCard({ result, item: plugin }) {
    plugin.usePluginState();
    var [, forceUpdate] = React.useReducer(() => ({}), 0);
    var cardContextValue = (0, import_react5.useMemo)(() => ({
      plugin,
      result
    }), [
      plugin,
      result
    ]);
    var core = isCorePlugin(plugin.id);
    return /* @__PURE__ */ jsx(CardContext.Provider, {
      value: cardContextValue,
      children: /* @__PURE__ */ jsx(Card, {
        children: /* @__PURE__ */ jsxs(Stack, {
          spacing: 16,
          children: [
            /* @__PURE__ */ jsxs(import_react_native21.View, {
              style: {
                flexDirection: "row",
                justifyContent: "space-between"
              },
              children: [
                /* @__PURE__ */ jsxs(import_react_native21.View, {
                  style: {
                    flexShrink: 1
                  },
                  children: [
                    /* @__PURE__ */ jsx(Title, {}),
                    /* @__PURE__ */ jsx(Authors, {})
                  ]
                }),
                /* @__PURE__ */ jsx(import_react_native21.View, {
                  children: /* @__PURE__ */ jsxs(Stack, {
                    spacing: 12,
                    direction: "horizontal",
                    children: [
                      /* @__PURE__ */ jsx(Actions, {}),
                      /* @__PURE__ */ jsx(import_react_native21.View, {
                        style: core ? {
                          opacity: 0.5
                        } : void 0,
                        children: /* @__PURE__ */ jsx(TableSwitch, {
                          value: core ? true : plugin.isEnabled(),
                          disabled: core,
                          onValueChange: (v2) => {
                            if (!core) {
                              plugin.toggle(v2);
                              forceUpdate();
                            }
                          }
                        })
                      })
                    ]
                  })
                })
              ]
            }),
            /* @__PURE__ */ jsx(Description, {})
          ]
        })
      })
    });
  }
  var import_chroma_js3, import_react5, import_react_native21, CardContext, useCardContext, Actions;
  var init_PluginCard = __esm({
    "src/core/ui/settings/pages/Plugins/components/PluginCard.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_jsxRuntime();
      init_usePluginCardStyles();
      init_assets();
      init_common();
      init_components();
      init_sheets();
      import_chroma_js3 = __toESM(require_chroma_js());
      import_react5 = __toESM(require_react());
      import_react_native21 = __toESM(require_react_native());
      init_plugins4();
      CardContext = /* @__PURE__ */ (0, import_react5.createContext)(null);
      useCardContext = () => (0, import_react5.useContext)(CardContext);
      Actions = () => {
        var { plugin } = useCardContext();
        var navigation2 = NavigationNative.useNavigation();
        return /* @__PURE__ */ jsxs(import_react_native21.View, {
          style: {
            flexDirection: "row",
            gap: 6
          },
          children: [
            /* @__PURE__ */ jsx(IconButton, {
              size: "sm",
              variant: "secondary",
              icon: findAssetId("WrenchIcon"),
              disabled: !plugin.getPluginSettingsComponent(),
              onPress: () => navigation2.push("PUPU_CUSTOM_PAGE", {
                title: plugin.name,
                render: plugin.getPluginSettingsComponent()
              })
            }),
            /* @__PURE__ */ jsx(IconButton, {
              size: "sm",
              variant: "secondary",
              icon: findAssetId("CircleInformationIcon-primary"),
              onPress: () => void showSheet("PluginInfoActionSheet", plugin.resolveSheetComponent(), {
                plugin,
                navigation: navigation2
              })
            })
          ]
        });
      };
    }
  });

  // src/metro/common/stores.ts
  var UserStore;
  var init_stores = __esm({
    "src/metro/common/stores.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_wrappers();
      UserStore = findByStoreNameLazy("UserStore");
    }
  });

  // src/core/ui/settings/pages/Plugins/sheets/TitleComponent.tsx
  function TitleComponent({ plugin }) {
    var users = FluxUtils.useStateFromStoresArray([
      UserStore
    ], () => {
      plugin.authors?.forEach((a) => a.id && maybeFetchUser(a.id));
      return plugin.authors?.map((a) => UserStore.getUser(a.id));
    });
    var { authors } = plugin;
    var authorTextNode = [];
    if (authors) {
      var _loop2 = function(author2) {
        authorTextNode.push(/* @__PURE__ */ jsx(Text, {
          onPress: () => showUserProfileActionSheet({
            userId: author2.id
          }),
          variant: "text-md/medium",
          children: author2.name
        }));
        authorTextNode.push(", ");
      };
      for (var author of authors)
        _loop2(author);
      authorTextNode.pop();
    }
    return /* @__PURE__ */ jsxs(import_react_native22.View, {
      style: {
        gap: 4
      },
      children: [
        /* @__PURE__ */ jsx(import_react_native22.View, {
          children: /* @__PURE__ */ jsx(Text, {
            variant: "heading-xl/semibold",
            children: plugin.name
          })
        }),
        /* @__PURE__ */ jsx(import_react_native22.View, {
          style: {
            flexDirection: "row",
            flexShrink: 1
          },
          children: authors?.length && /* @__PURE__ */ jsxs(import_react_native22.View, {
            style: {
              flexDirection: "row",
              gap: 8,
              alignItems: "center",
              paddingVertical: 4,
              paddingHorizontal: 8,
              backgroundColor: "#00000016",
              borderRadius: 32
            },
            children: [
              users.length && /* @__PURE__ */ jsx(AvatarPile, {
                size: "xxsmall",
                names: plugin.authors?.map((a) => a.name),
                totalCount: plugin.authors?.length,
                children: users.map((a) => /* @__PURE__ */ jsx(Avatar, {
                  size: "xxsmall",
                  user: a
                }))
              }),
              /* @__PURE__ */ jsx(Text, {
                variant: "text-md/medium",
                children: authorTextNode
              })
            ]
          })
        })
      ]
    });
  }
  var import_react_native22, showUserProfileActionSheet, maybeFetchUser;
  var init_TitleComponent = __esm({
    "src/core/ui/settings/pages/Plugins/sheets/TitleComponent.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_jsxRuntime();
      init_lazy();
      init_metro();
      init_common();
      init_components();
      init_stores();
      import_react_native22 = __toESM(require_react_native());
      showUserProfileActionSheet = findByNameLazy("showUserProfileActionSheet");
      ({ getUser: maybeFetchUser } = lazyDestructure(() => findByProps("getUser", "fetchProfile")));
    }
  });

  // src/core/ui/settings/pages/Plugins/sheets/PluginInfoActionSheet.tsx
  var PluginInfoActionSheet_exports = {};
  __export(PluginInfoActionSheet_exports, {
    default: () => PluginInfoActionSheet
  });
  function PluginInfoIconButton(props) {
    var { onPress } = props;
    props.onPress &&= () => {
      hideSheet("PluginInfoActionSheet");
      onPress?.();
    };
    return /* @__PURE__ */ jsx(IconButton, {
      ...props
    });
  }
  function PluginInfoActionSheet({ plugin, navigation: navigation2 }) {
    plugin.usePluginState();
    var [loading, setLoading] = (0, import_react6.useState)(false);
    var isVendettaPlugin = plugin.id.includes("/");
    var isCorePlugin2 = plugin.id.startsWith("bunny.") || plugin.id.startsWith("vendetta.");
    var copyPluginUrl = () => {
      var url2 = plugin.id;
      if (isVendettaPlugin) {
        url2 = plugin.id;
      } else {
        try {
          var pluginAny = plugin;
          var repoUrl = (
            //@ts-expect-error
            pluginAny._manifest?.parentRepository || //@ts-expect-error
            pluginAny.manifest?.parentRepository
          );
          url2 = repoUrl ? `${repoUrl}/builds/${plugin.id}` : plugin.id;
        } catch (e) {
          url2 = plugin.id;
        }
      }
      clipboard.setString(url2);
      showToast("Copied to clipboard!", findAssetId("toast_copy_link"));
    };
    var refetchPlugin = () => _async_to_generator(function* () {
      setLoading(true);
      try {
        if (isVendettaPlugin) {
          var vdPlugin = VdPluginManager.plugins[plugin.id];
          if (vdPlugin.enabled)
            VdPluginManager.stopPlugin(plugin.id, false);
          yield VdPluginManager.fetchPlugin(plugin.id);
          if (vdPlugin.enabled)
            yield VdPluginManager.startPlugin(plugin.id);
          showToast("Plugin refreshed successfully");
        } else {
          showToast("Plugin refreshed successfully");
        }
      } catch (e) {
        showToast("Failed to refresh plugin");
      } finally {
        setLoading(false);
      }
    })();
    var clearPluginData = () => {
      showConfirmationAlert({
        title: "Clear Data",
        content: "Are you sure you want to clear all data for this plugin? This action cannot be undone.",
        confirmText: "Clear",
        confirmColor: "red",
        cancelText: "Cancel",
        onConfirm: () => _async_to_generator(function* () {
          hideSheet("PluginInfoActionSheet");
          try {
            if (isVendettaPlugin) {
              var vdPlugin = VdPluginManager.plugins[plugin.id];
              if (vdPlugin.enabled)
                VdPluginManager.stopPlugin(plugin.id, false);
              yield purgeStorage(plugin.id);
              if (vdPlugin.enabled)
                yield VdPluginManager.startPlugin(plugin.id);
            } else {
              yield purgeStorage2(`plugins/storage/${plugin.id}.json`);
            }
            showToast("Plugin data cleared successfully");
          } catch (e) {
            showToast("Failed to clear plugin data");
          }
        })()
      });
    };
    var uninstallPluginHandler = () => {
      if (isCorePlugin2) {
        showToast("Core plugins cannot be uninstalled");
        return;
      }
      showConfirmationAlert({
        title: "Uninstall Plugin",
        content: "Are you sure you want to uninstall this plugin? This action cannot be undone.",
        confirmText: "Uninstall",
        confirmColor: "red",
        cancelText: "Cancel",
        onConfirm: () => _async_to_generator(function* () {
          hideSheet("PluginInfoActionSheet");
          try {
            if (isVendettaPlugin) {
              yield VdPluginManager.removePlugin(plugin.id);
            } else {
            }
            showToast("Plugin uninstalled successfully");
          } catch (e) {
            showToast(`Failed to uninstall plugin: ${e instanceof Error ? e.message : String(e)}`);
          }
        })()
      });
    };
    return /* @__PURE__ */ jsx(ActionSheet, {
      children: /* @__PURE__ */ jsxs(import_react_native23.ScrollView, {
        contentContainerStyle: {
          gap: 12,
          marginBottom: 12
        },
        children: [
          /* @__PURE__ */ jsx(import_react_native23.View, {
            style: {
              flexDirection: "row",
              alignItems: "center",
              gap: 8,
              paddingVertical: 24,
              justifyContent: "space-between",
              width: "100%"
            },
            children: /* @__PURE__ */ jsx(TitleComponent, {
              plugin
            })
          }),
          /* @__PURE__ */ jsxs(import_react_native23.View, {
            style: {
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 22,
              paddingHorizontal: 4
            },
            children: [
              /* @__PURE__ */ jsx(PluginInfoIconButton, {
                label: "Configure",
                variant: "secondary",
                disabled: !plugin.getPluginSettingsComponent(),
                icon: findAssetId("WrenchIcon"),
                onPress: () => {
                  navigation2.push("PUPU_CUSTOM_PAGE", {
                    title: plugin.name,
                    render: () => /* @__PURE__ */ jsx(ScaledPluginSettings, {
                      component: plugin.getPluginSettingsComponent()
                    })
                  });
                }
              }),
              !isCorePlugin2 && /* @__PURE__ */ jsx(PluginInfoIconButton, {
                label: "Refetch",
                variant: "secondary",
                icon: findAssetId("RetryIcon"),
                onPress: refetchPlugin,
                disabled: loading
              }),
              !isCorePlugin2 && /* @__PURE__ */ jsx(PluginInfoIconButton, {
                label: "Copy URL",
                variant: "secondary",
                icon: findAssetId("LinkIcon"),
                onPress: copyPluginUrl
              }),
              /* @__PURE__ */ jsx(PluginInfoIconButton, {
                label: "Clear Data",
                variant: "secondary",
                icon: findAssetId("FileIcon"),
                onPress: clearPluginData
              }),
              !isCorePlugin2 && /* @__PURE__ */ jsx(PluginInfoIconButton, {
                label: "Uninstall",
                variant: "secondary",
                icon: findAssetId("TrashIcon"),
                onPress: uninstallPluginHandler
              })
            ]
          }),
          /* @__PURE__ */ jsxs(Card, {
            children: [
              /* @__PURE__ */ jsx(Text, {
                variant: "text-md/semibold",
                color: "text-primary",
                style: {
                  marginBottom: 4,
                  color: "text-strong"
                },
                children: "Description"
              }),
              /* @__PURE__ */ jsx(Text, {
                variant: "text-md/medium",
                children: plugin.description
              })
            ]
          })
        ]
      })
    });
  }
  var import_react6, import_react_native23;
  var init_PluginInfoActionSheet = __esm({
    "src/core/ui/settings/pages/Plugins/sheets/PluginInfoActionSheet.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_async_to_generator();
      init_jsxRuntime();
      init_sheets();
      init_components();
      init_common();
      init_toasts();
      init_alerts2();
      init_plugins();
      init_storage();
      init_storage2();
      init_assets();
      import_react6 = __toESM(require_react());
      import_react_native23 = __toESM(require_react_native());
      init_TitleComponent();
      init_ScaledPluginSettings();
    }
  });

  // src/core/ui/settings/pages/Plugins/models/bunny.ts
  function unifyBunnyPlugin(manifest) {
    return {
      id: manifest.id,
      name: manifest.display.name,
      description: manifest.display.description,
      authors: manifest.display.authors,
      getBadges() {
        return [
          {
            source: {
              uri: cloudcord_default
            }
          }
        ];
      },
      isEnabled: () => isPluginEnabled(manifest.id),
      isInstalled: () => manifest.id in pluginSettings,
      usePluginState() {
        useObservable([
          pluginSettings
        ]);
      },
      toggle(start) {
        try {
          start ? enablePlugin(manifest.id, true) : disablePlugin(manifest.id);
        } catch (e) {
          console.error(e);
        }
      },
      resolveSheetComponent() {
        return Promise.resolve({
          default: (init_PluginInfoActionSheet(), __toCommonJS(PluginInfoActionSheet_exports)).default
        });
      },
      getPluginSettingsComponent() {
        return getPluginSettingsComponent(manifest.id);
      }
    };
  }
  var init_bunny = __esm({
    "src/core/ui/settings/pages/Plugins/models/bunny.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_settings3();
      init_plugins4();
      init_storage2();
    }
  });

  // src/core/ui/settings/pages/Plugins/models/vendetta.ts
  function unifyVdPlugin(vdPlugin) {
    return {
      id: vdPlugin.id,
      name: vdPlugin.manifest.name,
      description: vdPlugin.manifest.description,
      authors: vdPlugin.manifest.authors,
      icon: vdPlugin.manifest.vendetta?.icon,
      getBadges() {
        return [];
      },
      isEnabled: () => vdPlugin.enabled,
      isInstalled: () => Boolean(vdPlugin && VdPluginManager.plugins[vdPlugin.id]),
      usePluginState() {
        useProxy(VdPluginManager.plugins[vdPlugin.id]);
      },
      toggle(start) {
        start ? VdPluginManager.startPlugin(vdPlugin.id) : VdPluginManager.stopPlugin(vdPlugin.id);
      },
      resolveSheetComponent() {
        return Promise.resolve({
          default: (init_PluginInfoActionSheet(), __toCommonJS(PluginInfoActionSheet_exports)).default
        });
      },
      getPluginSettingsComponent() {
        return VdPluginManager.getSettings(vdPlugin.id);
      }
    };
  }
  var init_vendetta = __esm({
    "src/core/ui/settings/pages/Plugins/models/vendetta.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_plugins();
      init_storage();
    }
  });

  // src/core/ui/settings/pages/Plugins/index.tsx
  var Plugins_exports = {};
  __export(Plugins_exports, {
    default: () => Plugins
  });
  function PluginPage(props) {
    var items = props.useItems();
    return /* @__PURE__ */ jsx(AddonPage, {
      CardComponent: PluginCard,
      title: Strings.PLUGINS,
      searchKeywords: [
        "name",
        "description",
        (p) => p.authors?.map((a) => typeof a === "string" ? a : a.name).join() || ""
      ],
      sortOptions: {
        "Name (A-Z)": (a, b3) => a.name.localeCompare(b3.name),
        "Name (Z-A)": (a, b3) => b3.name.localeCompare(a.name)
      },
      safeModeHint: {
        message: Strings.SAFE_MODE_NOTICE_PLUGINS
      },
      items,
      ...props
    });
  }
  function Plugins() {
    useProxy(settings);
    var navigation2 = NavigationNative.useNavigation();
    return /* @__PURE__ */ jsx(PluginPage, {
      useItems: () => {
        useProxy(VdPluginManager.plugins);
        useObservable([
          pluginSettings
        ]);
        var corePlugins = [
          ...registeredPlugins.values()
        ].filter((p) => isPluginInstalled(p.id) && isCorePlugin(p.id)).map(unifyBunnyPlugin);
        var vdPlugins = Object.values(VdPluginManager.plugins).map(unifyVdPlugin);
        var bnPlugins = [
          ...registeredPlugins.values()
        ].filter((p) => isPluginInstalled(p.id) && !isCorePlugin(p.id)).map(unifyBunnyPlugin);
        return [
          ...corePlugins,
          ...vdPlugins,
          ...bnPlugins
        ];
      },
      ListHeaderComponent: () => {
        var unproxiedPlugins = Object.values(VdPluginManager.plugins).filter((p) => !p.id.startsWith(VD_PROXY_PREFIX) && !p.id.startsWith(BUNNY_PROXY_PREFIX));
        if (!unproxiedPlugins.length)
          return null;
        return /* @__PURE__ */ jsx(import_react_native24.View, {
          style: {
            marginVertical: 12,
            marginHorizontal: 10
          },
          children: /* @__PURE__ */ jsx(Card, {
            border: "strong",
            children: /* @__PURE__ */ jsxs(import_react_native24.View, {
              style: {
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "row"
              },
              children: [
                /* @__PURE__ */ jsxs(import_react_native24.View, {
                  style: {
                    gap: 6,
                    flexShrink: 1
                  },
                  children: [
                    /* @__PURE__ */ jsx(Text, {
                      variant: "heading-md/bold",
                      children: "Unproxied Plugins Found"
                    }),
                    /* @__PURE__ */ jsx(Text, {
                      variant: "text-sm/medium",
                      color: "text-muted",
                      children: "Plugins installed from unproxied sources may run unverified code in this app without your awareness."
                    })
                  ]
                }),
                /* @__PURE__ */ jsx(import_react_native24.View, {
                  style: {
                    marginLeft: "auto"
                  },
                  children: /* @__PURE__ */ jsx(IconButton, {
                    size: "sm",
                    variant: "secondary",
                    icon: findAssetId("CircleInformationIcon-primary"),
                    style: {
                      marginLeft: 8
                    },
                    onPress: () => {
                      navigation2.push("PUPU_CUSTOM_PAGE", {
                        title: "Unproxied Plugins",
                        render: () => {
                          return /* @__PURE__ */ jsx(FlashList, {
                            data: unproxiedPlugins,
                            contentContainerStyle: {
                              padding: 8
                            },
                            ItemSeparatorComponent: () => /* @__PURE__ */ jsx(import_react_native24.View, {
                              style: {
                                height: 8
                              }
                            }),
                            renderItem: ({ item: p }) => /* @__PURE__ */ jsx(Card, {
                              children: /* @__PURE__ */ jsx(Text, {
                                variant: "heading-md/semibold",
                                children: p.id
                              })
                            })
                          });
                        }
                      });
                    }
                  })
                })
              ]
            })
          })
        });
      },
      installAction: {
        label: "Install a plugin",
        fetchFn: (url2) => _async_to_generator(function* () {
          if (!url2.startsWith(VD_PROXY_PREFIX) && !url2.startsWith(BUNNY_PROXY_PREFIX) && !settings.developerSettings) {
            openAlert2("bunny-plugin-unproxied-confirmation", /* @__PURE__ */ jsx(AlertModal3, {
              title: "Hold On!",
              content: "You're trying to install a plugin from an unproxied external source. This means you're trusting the creator to run their code in this app without your knowledge. Are you sure you want to continue?",
              extraContent: /* @__PURE__ */ jsx(Card, {
                children: /* @__PURE__ */ jsx(Text, {
                  variant: "text-md/bold",
                  children: url2
                })
              }),
              actions: /* @__PURE__ */ jsxs(AlertActions2, {
                children: [
                  /* @__PURE__ */ jsx(AlertActionButton3, {
                    text: "Continue",
                    variant: "primary",
                    onPress: () => {
                      VdPluginManager.installPlugin(url2).then(() => showToast(Strings.TOASTS_INSTALLED_PLUGIN, findAssetId("Check"))).catch((e) => openAlert2("bunny-plugin-install-failed", /* @__PURE__ */ jsx(AlertModal3, {
                        title: "Install Failed",
                        content: `Unable to install plugin from '${url2}':`,
                        extraContent: /* @__PURE__ */ jsx(Card, {
                          children: /* @__PURE__ */ jsx(Text, {
                            variant: "text-md/normal",
                            children: e instanceof Error ? e.message : String(e)
                          })
                        }),
                        actions: /* @__PURE__ */ jsx(AlertActionButton3, {
                          text: "Okay",
                          variant: "primary"
                        })
                      })));
                    }
                  }),
                  /* @__PURE__ */ jsx(AlertActionButton3, {
                    text: "Cancel",
                    variant: "secondary"
                  })
                ]
              })
            }));
          } else {
            return yield VdPluginManager.installPlugin(url2);
          }
        })()
      }
    });
  }
  var import_react_native24, openAlert2, AlertModal3, AlertActions2, AlertActionButton3;
  var init_Plugins = __esm({
    "src/core/ui/settings/pages/Plugins/index.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_async_to_generator();
      init_jsxRuntime();
      init_i18n();
      init_AddonPage();
      init_PluginCard();
      init_plugins();
      init_storage();
      init_plugins4();
      init_assets();
      init_settings();
      init_storage2();
      init_toasts();
      init_constants();
      init_lazy();
      init_metro();
      init_common();
      init_components();
      import_react_native24 = __toESM(require_react_native());
      init_bunny();
      init_vendetta();
      ({ openAlert: openAlert2 } = lazyDestructure(() => findByProps("openAlert", "dismissAlert")));
      ({ AlertModal: AlertModal3, AlertActions: AlertActions2, AlertActionButton: AlertActionButton3 } = lazyDestructure(() => findByProps("AlertModal", "AlertActions")));
    }
  });

  // src/core/ui/components/AddonCard.tsx
  function AddonCard(props) {
    var styles = useStyles3();
    return /* @__PURE__ */ jsx(Card, {
      children: /* @__PURE__ */ jsxs(Stack, {
        spacing: 16,
        children: [
          /* @__PURE__ */ jsxs(import_react_native25.View, {
            style: {
              flexDirection: "row",
              alignItems: "center"
            },
            children: [
              /* @__PURE__ */ jsxs(import_react_native25.View, {
                style: styles.headerLeading,
                children: [
                  /* @__PURE__ */ jsx(Text, {
                    style: styles.headerLabel,
                    children: props.headerLabel
                  }),
                  props.headerSublabel && /* @__PURE__ */ jsx(Text, {
                    style: styles.headerSubtitle,
                    children: props.headerSublabel
                  })
                ]
              }),
              /* @__PURE__ */ jsxs(import_react_native25.View, {
                style: [
                  styles.headerTrailing,
                  {
                    marginLeft: "auto"
                  }
                ],
                children: [
                  /* @__PURE__ */ jsxs(import_react_native25.View, {
                    style: styles.actions,
                    children: [
                      props.overflowActions && /* @__PURE__ */ jsx(IconButton, {
                        onPress: () => showSimpleActionSheet3({
                          key: "CardOverflow",
                          header: {
                            title: props.overflowTitle,
                            icon: props.headerIcon && /* @__PURE__ */ jsx(LegacyFormRow.Icon, {
                              style: {
                                marginRight: 8
                              },
                              source: findAssetId(props.headerIcon)
                            }),
                            onClose: () => hideActionSheet2()
                          },
                          options: props.overflowActions?.map((i) => ({
                            ...i,
                            icon: findAssetId(i.icon)
                          }))
                        }),
                        size: "sm",
                        variant: "secondary",
                        icon: findAssetId("CircleInformationIcon-primary")
                      }),
                      props.actions?.map(({ icon, onPress, disabled }) => /* @__PURE__ */ jsx(IconButton, {
                        onPress,
                        disabled,
                        size: "sm",
                        variant: "secondary",
                        icon: findAssetId(icon)
                      }))
                    ]
                  }),
                  props.toggleType && (props.toggleType === "switch" ? /* @__PURE__ */ jsx(FormSwitch, {
                    value: props.toggleValue(),
                    onValueChange: props.onToggleChange
                  }) : /* @__PURE__ */ jsx(import_react_native25.TouchableOpacity, {
                    onPress: () => {
                      props.onToggleChange?.(!props.toggleValue());
                    },
                    children: /* @__PURE__ */ jsx(FormRadio, {
                      selected: props.toggleValue()
                    })
                  }))
                ]
              })
            ]
          }),
          props.descriptionLabel && /* @__PURE__ */ jsx(Text, {
            variant: "text-md/medium",
            children: props.descriptionLabel
          })
        ]
      })
    });
  }
  var import_react_native25, hideActionSheet2, showSimpleActionSheet3, useStyles3;
  var init_AddonCard = __esm({
    "src/core/ui/components/AddonCard.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_jsxRuntime();
      init_assets();
      init_lazy();
      init_components();
      init_wrappers();
      init_color();
      init_styles();
      import_react_native25 = __toESM(require_react_native());
      ({ hideActionSheet: hideActionSheet2 } = lazyDestructure(() => findByProps("openLazy", "hideActionSheet")));
      ({ showSimpleActionSheet: showSimpleActionSheet3 } = lazyDestructure(() => findByProps("showSimpleActionSheet")));
      useStyles3 = createStyles({
        card: {
          backgroundColor: semanticColors?.CARD_SECONDARY_BG,
          borderRadius: 12,
          overflow: "hidden"
        },
        header: {
          padding: 0
        },
        headerLeading: {
          flexDirection: "column",
          justifyContent: "center",
          scale: 1.2
        },
        headerTrailing: {
          display: "flex",
          flexDirection: "row",
          gap: 15,
          alignItems: "center"
        },
        headerLabel: {
          ...TextStyleSheet["heading-md/semibold"],
          color: semanticColors.MOBILE_TEXT_HEADING_PRIMARY
        },
        headerSubtitle: {
          ...TextStyleSheet["text-md/semibold"],
          color: semanticColors.TEXT_MUTED
        },
        descriptionLabel: {
          ...TextStyleSheet["text-md/semibold"],
          color: semanticColors.TEXT_NORMAL
        },
        actions: {
          flexDirection: "row-reverse",
          alignItems: "center",
          gap: 5
        },
        iconStyle: {
          tintColor: semanticColors.INTERACTIVE_ICON_DEFAULT,
          opacity: 0.2,
          height: 64,
          width: 64,
          left: void 0,
          right: "30%",
          top: "-10%"
        }
      });
    }
  });

  // src/core/ui/settings/pages/Themes/sheets/ThemeInfoActionSheet.tsx
  var ThemeInfoActionSheet_exports = {};
  __export(ThemeInfoActionSheet_exports, {
    default: () => ThemeInfoActionSheet
  });
  function ThemeInfoIconButton(props) {
    var { onPress } = props;
    props.onPress &&= () => {
      hideSheet("ThemeInfoActionSheet");
      onPress?.();
    };
    return /* @__PURE__ */ jsx(IconButton, {
      ...props,
      label: props.label
    });
  }
  function TitleComponent2({ theme }) {
    var { authors } = theme.data;
    return /* @__PURE__ */ jsxs(import_react_native26.View, {
      style: {
        gap: 4
      },
      children: [
        /* @__PURE__ */ jsx(import_react_native26.View, {
          children: /* @__PURE__ */ jsx(Text, {
            variant: "heading-xl/semibold",
            children: theme.data.name
          })
        }),
        /* @__PURE__ */ jsx(import_react_native26.View, {
          style: {
            flexDirection: "row",
            flexShrink: 1
          },
          children: authors && authors.length > 0 && /* @__PURE__ */ jsx(import_react_native26.TouchableOpacity, {
            style: {
              flexDirection: "row",
              gap: 8,
              alignItems: "center",
              paddingVertical: 4,
              paddingHorizontal: 8,
              backgroundColor: "#00000016",
              borderRadius: 32
            },
            disabled: !authors.some((a) => a.id),
            children: /* @__PURE__ */ jsxs(Text, {
              variant: "text-md/medium",
              children: [
                "by ",
                authors.map((a) => a.name).join(", ")
              ]
            })
          })
        })
      ]
    });
  }
  function ThemeInfoActionSheet({ theme, navigation: navigation2 }) {
    var [themeState, setThemeState] = (0, import_react7.useState)({
      ...theme
    });
    var [loading, setLoading] = (0, import_react7.useState)(false);
    (0, import_react7.useEffect)(() => {
      var interval = setInterval(() => {
        setThemeState({
          ...theme
        });
      }, 500);
      return () => clearInterval(interval);
    }, [
      theme
    ]);
    var copyThemeUrl = () => {
      clipboard.setString(themeState.id);
      if (typeof showToast?.showCopyToClipboard === "function") {
        showToast.showCopyToClipboard();
      } else {
        showToast("Copied to clipboard");
      }
    };
    var refetchTheme = () => _async_to_generator(function* () {
      setLoading(true);
      try {
        yield fetchTheme(themeState.id, themeState.selected);
        showToast("Theme refreshed successfully");
      } catch (e) {
        console.error("Failed to refresh theme:", e);
        showToast("Failed to refresh theme");
      } finally {
        setLoading(false);
      }
    })();
    var removeThemeHandler = () => {
      showConfirmationAlert({
        title: Strings.HOLD_UP,
        content: formatString("ARE_YOU_SURE_TO_DELETE_THEME", {
          name: themeState.data.name
        }),
        confirmText: Strings.DELETE,
        cancelText: Strings.CANCEL,
        confirmColor: "red",
        onConfirm: () => _async_to_generator(function* () {
          hideSheet("ThemeInfoActionSheet");
          try {
            var wasSelected = yield removeTheme(themeState.id);
            if (wasSelected)
              selectTheme(null);
            showToast("Theme removed successfully");
          } catch (e) {
            console.error("Failed to remove theme:", e);
            showToast("Failed to remove theme");
          }
        })()
      });
    };
    var applyTheme = () => {
      try {
        selectTheme(themeState);
        hideSheet("ThemeInfoActionSheet");
        showToast(`Applied theme: ${themeState.data.name}`);
      } catch (e) {
        console.error("Failed to apply theme:", e);
        showToast("Failed to apply theme");
      }
    };
    return /* @__PURE__ */ jsx(ActionSheet, {
      children: /* @__PURE__ */ jsxs(import_react_native26.ScrollView, {
        contentContainerStyle: {
          gap: 12,
          marginBottom: 12
        },
        children: [
          /* @__PURE__ */ jsx(import_react_native26.View, {
            style: {
              flexDirection: "row",
              alignItems: "center",
              gap: 8,
              paddingVertical: 24,
              justifyContent: "space-between",
              width: "100%"
            },
            children: /* @__PURE__ */ jsx(TitleComponent2, {
              theme: themeState
            })
          }),
          /* @__PURE__ */ jsxs(import_react_native26.View, {
            style: {
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 65,
              paddingHorizontal: 8
            },
            children: [
              /* @__PURE__ */ jsx(ThemeInfoIconButton, {
                label: Strings.REFETCH,
                variant: "secondary",
                icon: findAssetId("RetryIcon"),
                onPress: refetchTheme,
                disabled: loading
              }),
              /* @__PURE__ */ jsx(ThemeInfoIconButton, {
                label: Strings.COPY_URL,
                variant: "secondary",
                icon: findAssetId("LinkIcon"),
                onPress: copyThemeUrl
              }),
              /* @__PURE__ */ jsx(ThemeInfoIconButton, {
                label: Strings.UNINSTALL,
                variant: "secondary",
                icon: findAssetId("TrashIcon"),
                onPress: removeThemeHandler
              })
            ]
          }),
          /* @__PURE__ */ jsxs(Card, {
            children: [
              /* @__PURE__ */ jsx(Text, {
                variant: "text-md/semibold",
                style: {
                  marginBottom: 4,
                  color: semanticColors.MOBILE_TEXT_HEADING_PRIMARY
                },
                children: "Description"
              }),
              /* @__PURE__ */ jsx(Text, {
                variant: "text-md/medium",
                children: themeState.data.description || "No description provided."
              })
            ]
          })
        ]
      })
    });
  }
  var import_react7, import_react_native26;
  var init_ThemeInfoActionSheet = __esm({
    "src/core/ui/settings/pages/Themes/sheets/ThemeInfoActionSheet.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_async_to_generator();
      init_jsxRuntime();
      init_assets();
      init_sheets();
      init_components();
      init_common();
      import_react7 = __toESM(require_react());
      import_react_native26 = __toESM(require_react_native());
      init_toasts();
      init_alerts2();
      init_themes();
      init_i18n();
      init_color();
    }
  });

  // src/core/ui/settings/pages/Themes/ThemeCard.tsx
  function ThemeCard({ item: theme }) {
    var navigation2 = NavigationNative.useNavigation();
    var [removed, setRemoved] = React2.useState(false);
    if (removed)
      return null;
    var { authors } = theme.data;
    return /* @__PURE__ */ jsx(AddonCard, {
      headerLabel: theme.data.name,
      headerSublabel: authors ? `by ${authors.map((i) => i.name).join(", ")}` : "",
      descriptionLabel: theme.data.description ?? "No description.",
      toggleType: !settings.safeMode?.enabled ? "radio" : void 0,
      toggleValue: () => themes[theme.id].selected,
      onToggleChange: (v2) => {
        try {
          selectTheme(v2 ? theme : null);
        } catch (e) {
          console.error("Error while selecting theme:", e);
        }
      },
      overflowTitle: theme.data.name,
      actions: [
        {
          icon: "CircleInformationIcon-primary",
          onPress: () => {
            var importPromise = Promise.resolve().then(() => (init_ThemeInfoActionSheet(), ThemeInfoActionSheet_exports));
            showSheet("ThemeInfoActionSheet", importPromise, {
              theme,
              navigation: navigation2
            });
          }
        }
      ]
    });
  }
  var init_ThemeCard = __esm({
    "src/core/ui/settings/pages/Themes/ThemeCard.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_jsxRuntime();
      init_AddonCard();
      init_themes();
      init_settings();
      init_sheets();
      init_common();
    }
  });

  // src/core/ui/settings/pages/Themes/index.tsx
  var Themes_exports = {};
  __export(Themes_exports, {
    default: () => Themes
  });
  function Themes() {
    useProxy(settings);
    useProxy(themes);
    return /* @__PURE__ */ jsx(AddonPage, {
      title: Strings.THEMES,
      searchKeywords: [
        "data.name",
        "data.description",
        (p) => p.data.authors?.map((a) => a.name).join(", ") ?? ""
      ],
      sortOptions: {
        "Name (A-Z)": (a, b3) => a.data.name.localeCompare(b3.data.name),
        "Name (Z-A)": (a, b3) => b3.data.name.localeCompare(a.data.name)
      },
      installAction: {
        label: "Install a theme",
        fetchFn: installTheme
      },
      items: Object.values(themes),
      safeModeHint: {
        message: formatString("SAFE_MODE_NOTICE_THEMES", {
          enabled: Boolean(settings.safeMode?.currentThemeId)
        }),
        footer: settings.safeMode?.currentThemeId && /* @__PURE__ */ jsx(Button, {
          size: "small",
          text: Strings.DISABLE_THEME,
          onPress: () => delete settings.safeMode?.currentThemeId,
          style: {
            marginTop: 8
          }
        })
      },
      CardComponent: ThemeCard,
      OptionsActionSheetComponent: () => {
        useObservable([
          colorsPref
        ]);
        return /* @__PURE__ */ jsxs(ActionSheet, {
          children: [
            /* @__PURE__ */ jsx(BottomSheetTitleHeader, {
              title: "Options"
            }),
            /* @__PURE__ */ jsxs(import_react_native27.View, {
              style: {
                paddingVertical: 20,
                gap: 12
              },
              children: [
                /* @__PURE__ */ jsxs(TableRowGroup, {
                  title: "Override Theme Type",
                  children: [
                    /* @__PURE__ */ jsx(TableSwitchRow, {
                      label: "Auto",
                      icon: /* @__PURE__ */ jsx(TableRowIcon, {
                        source: findAssetId("RobotIcon")
                      }),
                      value: !colorsPref.type,
                      onValueChange: (enabled) => {
                        if (enabled) {
                          colorsPref.type = void 0;
                        } else {
                          colorsPref.type = "dark";
                        }
                        getCurrentTheme()?.data && updateBunnyColor(getCurrentTheme().data, {
                          update: true
                        });
                      }
                    }),
                    /* @__PURE__ */ jsx(TableSwitchRow, {
                      label: "Dark",
                      icon: /* @__PURE__ */ jsx(TableRowIcon, {
                        source: findAssetId("ThemeDarkIcon")
                      }),
                      value: colorsPref.type === "dark",
                      onValueChange: (enabled) => {
                        colorsPref.type = enabled ? "dark" : void 0;
                        getCurrentTheme()?.data && updateBunnyColor(getCurrentTheme().data, {
                          update: true
                        });
                      }
                    }),
                    /* @__PURE__ */ jsx(TableSwitchRow, {
                      label: "Light",
                      icon: /* @__PURE__ */ jsx(TableRowIcon, {
                        source: findAssetId("ThemeLightIcon")
                      }),
                      value: colorsPref.type === "light",
                      onValueChange: (enabled) => {
                        colorsPref.type = enabled ? "light" : void 0;
                        getCurrentTheme()?.data && updateBunnyColor(getCurrentTheme().data, {
                          update: true
                        });
                      }
                    })
                  ]
                }),
                /* @__PURE__ */ jsxs(TableRowGroup, {
                  title: "Chat Background",
                  children: [
                    /* @__PURE__ */ jsx(TableSwitchRow, {
                      label: "Show Background",
                      icon: /* @__PURE__ */ jsx(TableRowIcon, {
                        source: findAssetId("ImageIcon")
                      }),
                      value: !colorsPref.customBackground,
                      onValueChange: (enabled) => {
                        colorsPref.customBackground = enabled ? null : "hidden";
                      }
                    }),
                    /* @__PURE__ */ jsx(TableSwitchRow, {
                      label: "Hide Background",
                      icon: /* @__PURE__ */ jsx(TableRowIcon, {
                        source: findAssetId("DenyIcon")
                      }),
                      value: colorsPref.customBackground === "hidden",
                      onValueChange: (enabled) => {
                        colorsPref.customBackground = enabled ? "hidden" : null;
                      }
                    })
                  ]
                })
              ]
            })
          ]
        });
      }
    });
  }
  var import_react_native27;
  var init_Themes = __esm({
    "src/core/ui/settings/pages/Themes/index.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_jsxRuntime();
      init_i18n();
      init_AddonPage();
      init_ThemeCard();
      init_storage();
      init_themes();
      init_preferences();
      init_updater();
      init_assets();
      init_settings();
      init_storage2();
      init_components();
      import_react_native27 = __toESM(require_react_native());
    }
  });

  // src/lib/addons/fonts/index.ts
  var fonts_exports = {};
  __export(fonts_exports, {
    fonts: () => fonts,
    installFont: () => installFont,
    removeFont: () => removeFont,
    saveFont: () => saveFont,
    selectFont: () => selectFont,
    updateFont: () => updateFont,
    updateFonts: () => updateFonts,
    validateFont: () => validateFont
  });
  function writeFont(font) {
    return _async_to_generator(function* () {
      if (!font && font !== null)
        throw new Error("Arg font must be a valid object or null");
      if (font) {
        yield writeFile("fonts.json", JSON.stringify(font));
      } else {
        yield removeFile("fonts.json");
      }
    })();
  }
  function validateFont(font) {
    if (!font || typeof font !== "object")
      throw new Error("URL returned a null/non-object JSON");
    if (typeof font.spec !== "number")
      throw new Error("Invalid font 'spec' number");
    if (font.spec !== 1)
      throw new Error("Only fonts which follows spec:1 are supported");
    var requiredFields = [
      "name",
      "main"
    ];
    if (requiredFields.some((f) => !font[f]))
      throw new Error(`Font is missing one of the fields: ${requiredFields}`);
    if (font.name.startsWith("__"))
      throw new Error("Font names cannot start with __");
    if (font.name in fonts)
      throw new Error(`There is already a font named '${font.name}' installed`);
  }
  function saveFont(data, selected = false) {
    return _async_to_generator(function* () {
      var fontDefJson;
      if (typeof data === "string") {
        try {
          fontDefJson = yield (yield safeFetch(data)).json();
        } catch (e) {
          throw new Error(`Failed to fetch fonts at ${data}`, {
            cause: e
          });
        }
      } else {
        fontDefJson = data;
      }
      validateFont(fontDefJson);
      var errors = yield allSettled(Object.entries(fontDefJson.main).map(([font, url2]) => _async_to_generator(function* () {
        var ext = url2.split(".").pop();
        if (ext !== "ttf" && ext !== "otf")
          ext = "ttf";
        var path = `downloads/fonts/${fontDefJson.name}/${font}.${ext}`;
        if (!(yield fileExists(path)))
          yield downloadFile(url2, path);
      })())).then((it) => it.map((it2) => it2.status === "fulfilled" ? void 0 : it2.reason));
      if (errors.some((it) => it))
        throw errors;
      fonts[fontDefJson.name] = fontDefJson;
      if (selected)
        writeFont(fonts[fontDefJson.name]);
      return fontDefJson;
    })();
  }
  function updateFont(fontDef) {
    return _async_to_generator(function* () {
      var fontDefCopy = {
        ...fontDef
      };
      if (fontDefCopy.source)
        fontDefCopy = {
          ...yield fetch(fontDefCopy.source).then((it) => it.json()),
          // Can't change these properties
          name: fontDef.name,
          source: fontDef.source
        };
      var selected = fonts.__selected === fontDef.name;
      yield removeFont(fontDef.name);
      yield saveFont(fontDefCopy, selected);
    })();
  }
  function installFont(url2, selected = false) {
    return _async_to_generator(function* () {
      var font = yield saveFont(url2);
      if (selected)
        yield selectFont(font.name);
    })();
  }
  function selectFont(name) {
    return _async_to_generator(function* () {
      if (name && !(name in fonts))
        throw new Error("Selected font does not exist!");
      if (name) {
        fonts.__selected = name;
      } else {
        delete fonts.__selected;
      }
      yield writeFont(name == null ? null : fonts[name]);
    })();
  }
  function removeFont(name) {
    return _async_to_generator(function* () {
      var selected = fonts.__selected === name;
      if (selected)
        yield selectFont(null);
      delete fonts[name];
      try {
        yield clearFolder(`downloads/fonts/${name}`);
      } catch (e) {
      }
    })();
  }
  function updateFonts() {
    return _async_to_generator(function* () {
      yield awaitStorage(fonts);
      allSettled(Object.keys(fonts).map((name) => saveFont(fonts[name], fonts.__selected === name)));
    })();
  }
  var fonts;
  var init_fonts = __esm({
    "src/lib/addons/fonts/index.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_async_to_generator();
      init_storage();
      init_fs();
      init_utils();
      fonts = wrapSync(createStorage(createMMKVBackend("BUNNY_FONTS")));
    }
  });

  // src/core/ui/settings/pages/Fonts/FontEditor.tsx
  function promptDetachConfirmationForThen(fontName, cb) {
    if (fontName && fonts[fontName].source)
      openAlert3("revenge-fonts-detach-source-confirmation", /* @__PURE__ */ jsx(AlertModal4, {
        title: "Detach font pack URL?",
        content: "You need to detach the font pack URL from this font pack before you can manually edit its font entries. Do you want to detach the font pack URL?",
        actions: /* @__PURE__ */ jsxs(Stack, {
          children: [
            /* @__PURE__ */ jsx(AlertActionButton4, {
              text: "Detach",
              variant: "destructive",
              onPress: () => {
                delete fonts[fontName].source;
                cb();
              }
            }),
            /* @__PURE__ */ jsx(AlertActionButton4, {
              text: Strings.CANCEL,
              variant: "secondary"
            })
          ]
        })
      }));
    else
      cb();
  }
  function guessFontName(urls) {
    var fileNames = urls.map((url2) => {
      var { pathname } = new URL(url2);
      var fileName = pathname.replace(/\.[^/.]+$/, "");
      return fileName.split("/").pop();
    }).filter(Boolean);
    var shortest = fileNames.reduce((shortest2, name) => {
      return name.length < shortest2.length ? name : shortest2;
    }, fileNames[0] || "");
    return shortest?.replace(/-[A-Za-z]*$/, "") || null;
  }
  function RevengeFontsExtractor({ fonts: fonts2, setName }) {
    var currentTheme = getCurrentTheme().data;
    var themeFonts = currentTheme.fonts;
    var [fontName, setFontName] = (0, import_react8.useState)(guessFontName(Object.values(themeFonts)));
    var [error, setError] = (0, import_react8.useState)(void 0);
    return /* @__PURE__ */ jsxs(import_react_native28.View, {
      style: {
        padding: 8,
        paddingBottom: 16,
        gap: 12
      },
      children: [
        /* @__PURE__ */ jsx(TextInput, {
          autoFocus: true,
          size: "md",
          label: Strings.FONT_NAME,
          value: fontName,
          placeholder: fontName || "Whitney",
          onChange: setFontName,
          errorMessage: error,
          state: error ? "error" : void 0
        }),
        /* @__PURE__ */ jsx(Text, {
          variant: "text-xs/normal",
          color: "text-muted",
          children: formatString("THEME_EXTRACTOR_DESC", {
            fonts: Object.keys(themeFonts).join(Strings.SEPARATOR)
          })
        }),
        /* @__PURE__ */ jsx(Button, {
          size: "md",
          variant: "primary",
          text: Strings.EXTRACT,
          disabled: !fontName,
          onPress: () => {
            if (!fontName)
              return;
            try {
              validateFont({
                spec: 1,
                name: fontName,
                main: themeFonts
              });
              setName(fontName);
              Object.assign(fonts2, themeFonts);
              actionSheet2.hideActionSheet();
            } catch (e) {
              setError(String(e));
            }
          }
        })
      ]
    });
  }
  function JsonFontImporter({ fonts: fonts2, setName, setSource }) {
    var [fontLink, setFontLink] = (0, import_react8.useState)("");
    var [saving, setSaving] = (0, import_react8.useState)(false);
    var [error, setError] = (0, import_react8.useState)(void 0);
    return /* @__PURE__ */ jsxs(import_react_native28.View, {
      style: {
        padding: 8,
        paddingBottom: 16,
        gap: 12
      },
      children: [
        /* @__PURE__ */ jsx(TextInput, {
          autoFocus: true,
          size: "md",
          label: "Font Link",
          value: fontLink,
          placeholder: "https://link.to/font/pack.json",
          onChange: setFontLink,
          errorMessage: error,
          state: error ? "error" : void 0
        }),
        /* @__PURE__ */ jsx(Button, {
          size: "md",
          variant: "primary",
          text: "Import",
          disabled: !fontLink || saving,
          loading: saving,
          onPress: () => {
            setSaving(true);
            (() => _async_to_generator(function* () {
              var res = yield safeFetch(fontLink, {
                cache: "no-store"
              });
              var json = yield res.json();
              validateFont(json);
              setName(json.name);
              setSource(fontLink);
              Object.assign(fonts2, json.main);
            })())().then(() => actionSheet2.hideActionSheet()).catch((e) => setError(String(e))).finally(() => setSaving(false));
          }
        })
      ]
    });
  }
  function EntryEditorActionSheet(props) {
    var [familyName, setFamilyName] = (0, import_react8.useState)(props.name);
    var [fontUrl, setFontUrl] = (0, import_react8.useState)(props.fontEntries[props.name]);
    return /* @__PURE__ */ jsxs(import_react_native28.View, {
      style: {
        padding: 8,
        paddingBottom: 16,
        gap: 12
      },
      children: [
        /* @__PURE__ */ jsx(TextInput, {
          autoFocus: true,
          size: "md",
          label: "Family Name (to override)",
          value: familyName,
          placeholder: "ggsans-Bold",
          onChange: setFamilyName
        }),
        /* @__PURE__ */ jsx(TextInput, {
          size: "md",
          label: "Font URL",
          value: fontUrl,
          placeholder: "https://link.to/the/font.ttf",
          onChange: setFontUrl
        }),
        /* @__PURE__ */ jsx(Button, {
          size: "md",
          variant: "primary",
          text: "Apply",
          onPress: () => {
            delete props.fontEntries[props.name];
            props.fontEntries[familyName] = fontUrl;
            props.onChange();
            actionSheet2.hideActionSheet();
          }
        })
      ]
    });
  }
  function promptActionSheet(Component, fontEntries, props) {
    actionSheet2.openLazy(Promise.resolve({
      default: () => /* @__PURE__ */ jsx(ErrorBoundary, {
        children: /* @__PURE__ */ jsxs(ActionSheet, {
          children: [
            /* @__PURE__ */ jsx(BottomSheetTitleHeader, {
              title: "Import Font"
            }),
            /* @__PURE__ */ jsx(Component, {
              fonts: fontEntries,
              ...props
            })
          ]
        })
      })
    }), "FontEditorActionSheet");
  }
  function NewEntryRow({ fontName, fontEntry }) {
    var nameRef = (0, import_react8.useRef)();
    var urlRef = (0, import_react8.useRef)();
    var [nameSet, setNameSet] = (0, import_react8.useState)(false);
    var [error, setError] = (0, import_react8.useState)();
    return /* @__PURE__ */ jsxs(import_react_native28.View, {
      style: {
        flexDirection: "row",
        gap: 8,
        justifyContent: "flex-start"
      },
      children: [
        /* @__PURE__ */ jsx(import_react_native28.View, {
          style: {
            flex: 1
          },
          children: /* @__PURE__ */ jsx(TextInput, {
            isRound: true,
            size: "md",
            label: nameSet ? nameRef.current : void 0,
            placeholder: nameSet ? "https://path.to/the/file.ttf" : "PostScript name (e.g. ggsans-Bold)",
            leadingIcon: () => nameSet ? null : /* @__PURE__ */ jsx(TableRow.Icon, {
              source: findAssetId("PlusSmallIcon")
            }),
            leadingText: nameSet ? nameRef.current : "",
            onChange: (text) => (nameSet ? urlRef : nameRef).current = text,
            errorMessage: error,
            state: error ? "error" : void 0
          })
        }),
        nameSet && /* @__PURE__ */ jsx(IconButton, {
          size: "md",
          variant: "secondary",
          onPress: () => {
            nameRef.current = "";
            setNameSet(false);
          },
          icon: findAssetId("TrashIcon")
        }),
        /* @__PURE__ */ jsx(IconButton, {
          size: "md",
          variant: "primary",
          onPress: () => promptDetachConfirmationForThen(fontName, () => {
            if (!nameSet && nameRef.current) {
              setNameSet(true);
            } else if (nameSet && nameRef.current && urlRef.current) {
              try {
                var parsedUrl = new URL(urlRef.current);
                if (!parsedUrl.protocol || !parsedUrl.host) {
                  throw "Invalid URL";
                }
                fontEntry[nameRef.current] = urlRef.current;
                nameRef.current = void 0;
                urlRef.current = void 0;
                setNameSet(false);
              } catch (e) {
                setError(String(e));
              }
            }
          }),
          icon: findAssetId(nameSet ? "PlusSmallIcon" : "ArrowLargeRightIcon")
        })
      ]
    });
  }
  function FontEditor(props) {
    var [name, setName] = (0, import_react8.useState)(props.name);
    var [source, setSource] = (0, import_react8.useState)(props.name && fonts[props.name].source);
    var [importing, setIsImporting] = (0, import_react8.useState)(false);
    var [errors, setErrors] = (0, import_react8.useState)();
    var memoEntry = (0, import_react8.useMemo)(() => {
      return createProxy(props.name ? {
        ...fonts[props.name].main
      } : {}).proxy;
    }, [
      props.name
    ]);
    var fontEntries = useProxy(memoEntry);
    var navigation2 = NavigationNative.useNavigation();
    var [, forceUpdate] = React.useReducer(() => ({}), 0);
    return /* @__PURE__ */ jsx(import_react_native28.ScrollView, {
      style: {
        flex: 1
      },
      contentContainerStyle: {
        paddingBottom: 38
      },
      children: /* @__PURE__ */ jsxs(Stack, {
        style: {
          paddingVertical: 24,
          paddingHorizontal: 12
        },
        spacing: 12,
        children: [
          !props.name ? /* @__PURE__ */ jsxs(TableRowGroup, {
            title: "Import",
            children: [
              getCurrentTheme()?.data?.fonts && /* @__PURE__ */ jsx(TableRow, {
                label: Strings.LABEL_EXTRACT_FONTS_FROM_THEME,
                subLabel: Strings.DESC_EXTRACT_FONTS_FROM_THEME,
                icon: /* @__PURE__ */ jsx(TableRow.Icon, {
                  source: findAssetId("HammerIcon")
                }),
                onPress: () => promptActionSheet(RevengeFontsExtractor, fontEntries, {
                  setName
                })
              }),
              /* @__PURE__ */ jsx(TableRow, {
                label: "Import font entries from a link",
                subLabel: "Directly import from a link with a pre-configured JSON file",
                icon: /* @__PURE__ */ jsx(TableRow.Icon, {
                  source: findAssetId("LinkIcon")
                }),
                onPress: () => promptActionSheet(JsonFontImporter, fontEntries, {
                  setName,
                  setSource
                })
              })
            ]
          }) : /* @__PURE__ */ jsxs(TableRowGroup, {
            title: "Actions",
            children: [
              /* @__PURE__ */ jsx(TableRow, {
                label: "Refetch fonts from source",
                icon: /* @__PURE__ */ jsx(TableRow.Icon, {
                  source: findAssetId("RetryIcon")
                }),
                onPress: () => _async_to_generator(function* () {
                  yield updateFont(fonts[props.name]);
                  navigation2.goBack();
                })()
              }),
              /* @__PURE__ */ jsx(TableRow, {
                variant: "danger",
                label: "Delete font pack",
                icon: /* @__PURE__ */ jsx(TableRow.Icon, {
                  variant: "danger",
                  source: findAssetId("TrashIcon")
                }),
                onPress: () => removeFont(props.name).then(() => navigation2.goBack())
              })
            ]
          }),
          /* @__PURE__ */ jsx(TextInput, {
            size: "lg",
            value: name,
            label: Strings.FONT_NAME,
            placeholder: "Whitney",
            onChange: setName
          }),
          props.name && fonts[props.name].source && /* @__PURE__ */ jsx(TextInput, {
            size: "lg",
            value: source,
            label: "Font Pack URL",
            onChange: setSource
          }),
          /* @__PURE__ */ jsxs(TableRowGroup, {
            title: "Font Entries",
            children: [
              Object.entries(fontEntries).map(([name2, url2], index) => {
                var error = errors?.[index];
                return /* @__PURE__ */ jsx(TableRow, {
                  label: name2,
                  subLabel: error ? /* @__PURE__ */ jsx(Text, {
                    variant: "text-xs/medium",
                    color: "text-feedback-critical",
                    children: error.message
                  }) : url2,
                  trailing: /* @__PURE__ */ jsxs(Stack, {
                    spacing: 8,
                    direction: "horizontal",
                    children: [
                      /* @__PURE__ */ jsx(IconButton, {
                        size: "sm",
                        variant: "secondary",
                        icon: findAssetId("PencilIcon"),
                        onPress: () => promptDetachConfirmationForThen(props.name, () => promptActionSheet(EntryEditorActionSheet, fontEntries, {
                          name: name2,
                          fontEntries,
                          onChange: () => {
                            setErrors(void 0);
                            forceUpdate();
                          }
                        }))
                      }),
                      /* @__PURE__ */ jsx(IconButton, {
                        size: "sm",
                        variant: "secondary",
                        icon: findAssetId("TrashIcon"),
                        onPress: () => promptDetachConfirmationForThen(props.name, () => {
                          delete fontEntries[name2];
                          setErrors(void 0);
                        })
                      })
                    ]
                  })
                });
              }),
              /* @__PURE__ */ jsx(TableRow, {
                label: /* @__PURE__ */ jsx(NewEntryRow, {
                  fontName: props.name,
                  fontEntry: fontEntries
                })
              })
            ]
          }),
          errors && /* @__PURE__ */ jsx(Text, {
            variant: "text-sm/medium",
            color: "text-feedback-critical",
            children: "Some font entries cannot be imported. Please modify the entries and try again."
          }),
          /* @__PURE__ */ jsx(import_react_native28.View, {
            style: {
              flexDirection: "row",
              justifyContent: "flex-end",
              bottom: 0,
              left: 0
            },
            children: /* @__PURE__ */ jsx(Button, {
              size: "lg",
              loading: importing,
              disabled: importing || !name || Object.keys(fontEntries).length === 0,
              variant: "primary",
              text: props.name ? "Save" : "Import",
              onPress: () => _async_to_generator(function* () {
                if (!name)
                  return;
                setErrors(void 0);
                setIsImporting(true);
                if (!props.name) {
                  saveFont({
                    spec: 1,
                    name,
                    main: fontEntries,
                    source
                  }).then(() => navigation2.goBack()).catch((e) => setErrors(e)).finally(() => setIsImporting(false));
                } else {
                  Object.assign(fonts[props.name], {
                    name,
                    main: fontEntries
                  });
                  updateFont(fonts[props.name]).then(() => navigation2.goBack()).catch((e) => setErrors(e)).finally(() => setIsImporting(false));
                }
              })(),
              icon: findAssetId(props.name ? "toast_image_saved" : "DownloadIcon"),
              style: {
                marginLeft: 8
              }
            })
          })
        ]
      })
    });
  }
  var import_react8, import_react_native28, actionSheet2, openAlert3, AlertModal4, AlertActionButton4;
  var init_FontEditor = __esm({
    "src/core/ui/settings/pages/Fonts/FontEditor.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_async_to_generator();
      init_jsxRuntime();
      init_i18n();
      init_storage();
      init_fonts();
      init_themes();
      init_assets();
      init_utils();
      init_lazy();
      init_common();
      init_components();
      init_wrappers();
      init_components2();
      import_react8 = __toESM(require_react());
      import_react_native28 = __toESM(require_react_native());
      actionSheet2 = findByPropsLazy("hideActionSheet");
      ({ openAlert: openAlert3 } = lazyDestructure(() => findByProps("openAlert", "dismissAlert")));
      ({ AlertModal: AlertModal4, AlertActionButton: AlertActionButton4 } = lazyDestructure(() => findByProps("AlertModal", "AlertActions")));
    }
  });

  // src/core/ui/settings/pages/Fonts/FontCard.tsx
  function FontCard({ item: font }) {
    useProxy(fonts);
    var navigation2 = NavigationNative.useNavigation();
    var selected = fonts.__selected === font.name;
    return /* @__PURE__ */ jsx(Card, {
      children: /* @__PURE__ */ jsx(Stack, {
        spacing: 16,
        children: /* @__PURE__ */ jsxs(import_react_native29.View, {
          style: {
            flexDirection: "row",
            alignItems: "center"
          },
          children: [
            /* @__PURE__ */ jsx(import_react_native29.View, {
              children: /* @__PURE__ */ jsx(Text, {
                variant: "heading-lg/semibold",
                children: font.name
              })
            }),
            /* @__PURE__ */ jsx(import_react_native29.View, {
              style: {
                marginLeft: "auto"
              },
              children: /* @__PURE__ */ jsxs(Stack, {
                spacing: 12,
                direction: "horizontal",
                children: [
                  /* @__PURE__ */ jsx(IconButton, {
                    onPress: () => {
                      navigation2.push("BUNNY_CUSTOM_PAGE", {
                        title: "Edit Font",
                        render: () => /* @__PURE__ */ jsx(FontEditor, {
                          name: font.name
                        })
                      });
                    },
                    size: "sm",
                    variant: "secondary",
                    disabled: selected,
                    icon: findAssetId("WrenchIcon")
                  }),
                  /* @__PURE__ */ jsx(Button, {
                    size: "sm",
                    variant: selected ? "secondary" : "primary",
                    text: selected ? "Unapply" : "Apply",
                    onPress: () => _async_to_generator(function* () {
                      yield selectFont(selected ? null : font.name);
                      showConfirmationAlert({
                        title: Strings.HOLD_UP,
                        content: "Reload Discord to apply changes?",
                        confirmText: Strings.RELOAD,
                        cancelText: Strings.CANCEL,
                        confirmColor: "red",
                        onConfirm: BundleUpdaterManager.reload
                      });
                    })()
                  })
                ]
              })
            })
          ]
        })
      })
    });
  }
  var import_react_native29, useToken2;
  var init_FontCard = __esm({
    "src/core/ui/settings/pages/Fonts/FontCard.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_async_to_generator();
      init_jsxRuntime();
      init_i18n();
      init_alerts2();
      init_storage();
      init_fonts();
      init_assets();
      init_modules();
      init_lazy();
      init_metro();
      init_common();
      init_components();
      import_react_native29 = __toESM(require_react_native());
      init_FontEditor();
      ({ useToken: useToken2 } = lazyDestructure(() => findByProps("useToken")));
    }
  });

  // src/core/ui/settings/pages/Fonts/index.tsx
  var Fonts_exports = {};
  __export(Fonts_exports, {
    default: () => Fonts
  });
  function Fonts() {
    useProxy(settings);
    useProxy(fonts);
    var navigation2 = NavigationNative.useNavigation();
    return /* @__PURE__ */ jsx(AddonPage, {
      title: Strings.FONTS,
      searchKeywords: [
        "name",
        "description"
      ],
      sortOptions: {
        "Name (A-Z)": (a, b3) => a.name.localeCompare(b3.name),
        "Name (Z-A)": (a, b3) => b3.name.localeCompare(a.name)
      },
      items: Object.values(fonts),
      safeModeHint: {
        message: Strings.SAFE_MODE_NOTICE_FONTS
      },
      CardComponent: FontCard,
      installAction: {
        label: "Install a font",
        onPress: () => {
          navigation2.push("BUNNY_CUSTOM_PAGE", {
            title: "Import Font",
            render: () => /* @__PURE__ */ jsx(FontEditor, {})
          });
        }
      }
    });
  }
  var init_Fonts = __esm({
    "src/core/ui/settings/pages/Fonts/index.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_jsxRuntime();
      init_i18n();
      init_AddonPage();
      init_FontEditor();
      init_storage();
      init_fonts();
      init_settings();
      init_common();
      init_FontCard();
    }
  });

  // src/core/ui/settings/pages/PluginBrowser/index.tsx
  var PluginBrowser_exports = {};
  __export(PluginBrowser_exports, {
    default: () => BrowserPage
  });
  function normalizeIdFromInstallUrl(url2) {
    return url2.endsWith("/") ? url2 : url2 + "/";
  }
  function InstallButton({ addon, isPluginMode, installing, setInstalling, setRefreshTick }) {
    var normId = normalizeIdFromInstallUrl(addon.installUrl);
    var [installed, setInstalled] = React2.useState(() => isPluginMode ? Boolean(VdPluginManager.plugins[normId]) : Boolean(themes[addon.installUrl]));
    React2.useEffect(() => {
      setInstalled(isPluginMode ? Boolean(VdPluginManager.plugins[normId]) : Boolean(themes[addon.installUrl]));
    }, [
      addon.installUrl,
      setRefreshTick,
      isPluginMode
    ]);
    var installAddon = () => _async_to_generator(function* () {
      if (installing.has(normId))
        return;
      setInstalling((prev) => new Set(prev).add(normId));
      try {
        if (isPluginMode) {
          yield VdPluginManager.installPlugin(normId, true);
        } else {
          yield installTheme(addon.installUrl);
        }
        showToast(`Installed ${addon.name}`, findAssetId("CheckIcon"));
        setInstalled(true);
      } catch (e) {
        showToast(e instanceof Error ? e.message : String(e), findAssetId("CircleXIcon-primary"));
      } finally {
        setInstalling((prev) => {
          var s = new Set(prev);
          s.delete(normId);
          return s;
        });
        setRefreshTick((t) => t + 1);
      }
    })();
    var uninstallAddon = () => _async_to_generator(function* () {
      try {
        if (isPluginMode) {
          yield VdPluginManager.removePlugin(normId);
        } else {
          yield removeTheme(addon.installUrl);
        }
        showToast(`Uninstalled ${addon.name}`, findAssetId("TrashIcon"));
        setInstalled(false);
      } catch (e) {
        showToast(e instanceof Error ? e.message : String(e), findAssetId("CircleXIcon-primary"));
      } finally {
        setRefreshTick((t) => t + 1);
      }
    })();
    var promptInstall = () => {
      if (!isPluginMode)
        return installAddon();
      var plugin = addon;
      var needsWarn = plugin.status && plugin.status !== "working" || plugin.warningMessage && plugin.warningMessage.trim().length > 0;
      if (!needsWarn)
        return installAddon();
      var lines = [];
      if (plugin.status && plugin.status !== "working") {
        if (plugin.status === "broken")
          lines.push("This plugin is marked as broken, please be aware you may encounter issues");
        else if (plugin.status === "warning")
          lines.push("This plugin may have issues");
        else
          lines.push(`Status: ${plugin.status}`);
      }
      if (plugin.warningMessage)
        lines.push(plugin.warningMessage);
      openAlert("plugins-list-install-warning", /* @__PURE__ */ jsx(AlertModal, {
        title: "Warning!",
        content: "This plugin may not work as expected.",
        extraContent: /* @__PURE__ */ jsx(Text, {
          variant: "text-sm/normal",
          color: "text-muted",
          children: lines.join("\n\n")
        }),
        actions: /* @__PURE__ */ jsxs(AlertActions, {
          children: [
            /* @__PURE__ */ jsx(AlertActionButton2, {
              text: "Install Anyway",
              variant: "primary",
              onPress: () => {
                dismissAlert("plugins-list-install-warning");
                installAddon();
              }
            }),
            /* @__PURE__ */ jsx(AlertActionButton2, {
              text: "Cancel",
              variant: "secondary",
              onPress: () => dismissAlert("plugins-list-install-warning")
            })
          ]
        })
      }));
    };
    return /* @__PURE__ */ jsx(Button, {
      size: "sm",
      loading: installing.has(normId),
      text: !installed ? installing.has(normId) ? "Installing..." : "Install" : "Uninstall",
      disabled: installing.has(normId),
      onPress: !installed ? promptInstall : uninstallAddon,
      variant: !installed ? "primary" : "destructive",
      icon: findAssetId(!installed ? "DownloadIcon" : "TrashIcon")
    });
  }
  function TrailingButtons({ addon, isPluginMode, installing, setInstalling, setRefreshTick }) {
    var copyAddonLink = () => {
      clipboard.setString(addon.installUrl);
      showToast.showCopyToClipboard?.();
    };
    var copySourceUrl = () => {
      var plugin = addon;
      clipboard.setString(plugin.sourceUrl);
      showToast.showCopyToClipboard?.();
    };
    var openAddonMenu = () => {
      var actions = [
        {
          label: `Copy ${isPluginMode ? "Plugin" : "Theme"} Link`,
          icon: findAssetId("CopyIcon"),
          onPress: copyAddonLink
        }
      ];
      if (isPluginMode && addon.sourceUrl) {
        actions.push({
          label: "Copy Source URL",
          icon: findAssetId("CopyIcon"),
          onPress: copySourceUrl
        });
      }
      var sheetKey = `${isPluginMode ? "plugin" : "theme"}-menu`;
      showSheet(sheetKey, () => /* @__PURE__ */ jsx(ActionSheet, {
        children: /* @__PURE__ */ jsx(TableRowGroup, {
          title: `${isPluginMode ? "Plugin" : "Theme"} Info`,
          children: actions.map((action, index) => /* @__PURE__ */ jsx(TableRow, {
            label: action.label,
            icon: /* @__PURE__ */ jsx(TableRow.Icon, {
              source: action.icon
            }),
            onPress: () => {
              action.onPress();
              hideSheet(sheetKey);
            }
          }, index))
        })
      }));
    };
    return /* @__PURE__ */ jsxs(Stack, {
      spacing: 8,
      direction: "horizontal",
      children: [
        /* @__PURE__ */ jsx(IconButton, {
          size: "sm",
          onPress: openAddonMenu,
          variant: "secondary",
          icon: findAssetId("MoreHorizontalIcon")
        }),
        /* @__PURE__ */ jsx(InstallButton, {
          addon,
          isPluginMode,
          installing,
          setInstalling,
          setRefreshTick
        })
      ]
    });
  }
  function AddonCard2({ addon, isPluginMode, installing, setInstalling, setRefreshTick }) {
    var { name, description, authors } = addon;
    var plugin = addon;
    var statusColor = "text-normal";
    if (isPluginMode) {
      if (plugin.status === "working")
        statusColor = "#4ADE80";
      if (plugin.status === "broken")
        statusColor = "#EF4444";
      if (plugin.status === "warning")
        statusColor = "#F59E0B";
    }
    return /* @__PURE__ */ jsx(Card, {
      children: /* @__PURE__ */ jsxs(Stack, {
        spacing: 16,
        children: [
          /* @__PURE__ */ jsxs(import_react_native30.View, {
            style: {
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center"
            },
            children: [
              /* @__PURE__ */ jsxs(import_react_native30.View, {
                style: {
                  flexShrink: 1
                },
                children: [
                  /* @__PURE__ */ jsx(Text, {
                    numberOfLines: 1,
                    variant: "heading-lg/semibold",
                    children: name
                  }),
                  /* @__PURE__ */ jsxs(Text, {
                    variant: "text-md/semibold",
                    color: "text-muted",
                    children: [
                      "by ",
                      authors?.join(", ") || "Unknown"
                    ]
                  }),
                  isPluginMode && /* @__PURE__ */ jsxs(Text, {
                    variant: "text-md/semibold",
                    style: {
                      color: statusColor
                    },
                    children: [
                      "Status: ",
                      plugin.status
                    ]
                  })
                ]
              }),
              /* @__PURE__ */ jsx(import_react_native30.View, {
                children: /* @__PURE__ */ jsx(TrailingButtons, {
                  addon,
                  isPluginMode,
                  installing,
                  setInstalling,
                  setRefreshTick
                })
              })
            ]
          }),
          /* @__PURE__ */ jsx(Text, {
            variant: "text-md/medium",
            children: description
          }),
          isPluginMode && plugin.warningMessage && /* @__PURE__ */ jsxs(Text, {
            variant: "text-sm/medium",
            color: "text-muted",
            children: [
              "Warning: ",
              plugin.warningMessage
            ]
          })
        ]
      })
    });
  }
  function BrowserPage() {
    var navigation2 = NavigationNative.useNavigation();
    var [mode, setMode] = React2.useState("plugins");
    var [plugins2, setPlugins] = React2.useState([]);
    var [themesList, setThemesList] = React2.useState([]);
    var [loading, setLoading] = React2.useState(true);
    var [error, setError] = React2.useState(null);
    var [searchQuery, setSearchQuery] = React2.useState("");
    var [installing, setInstalling] = React2.useState(/* @__PURE__ */ new Set());
    var [refreshTick, setRefreshTick] = React2.useState(0);
    var [sort, setSort] = React2.useState("Newest");
    React2.useEffect(() => {
      navigation2.setOptions({
        title: "Browser"
      });
    }, [
      navigation2
    ]);
    var fetchData = React2.useCallback((isPluginMode) => _async_to_generator(function* () {
      setLoading(true);
      setError(null);
      try {
        var url2 = isPluginMode ? PLUGIN_URL2 : THEME_URL;
        var response = yield safeFetch(url2);
        if (!response.ok)
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        var data = yield response.json();
        var addonList = [];
        if (Array.isArray(data)) {
          addonList = data;
        } else if (isPluginMode && data.OFFICIAL_PLUGINS) {
          addonList = data.OFFICIAL_PLUGINS;
        } else if (!isPluginMode) {
          addonList = data.OFFICIAL_THEMES || data.themes || data.THEMES || data.items || [];
        }
        if (isPluginMode) {
          setPlugins(addonList);
        } else {
          setThemesList(addonList);
        }
      } catch (e) {
        setError(e instanceof Error ? e.message : String(e));
        if (isPluginMode) {
          setPlugins([]);
        } else {
          setThemesList([]);
        }
      } finally {
        setLoading(false);
      }
    })(), []);
    var fetchPlugins = React2.useCallback(() => fetchData(true), [
      fetchData
    ]);
    var fetchThemes = React2.useCallback(() => fetchData(false), [
      fetchData
    ]);
    React2.useEffect(() => {
      fetchPlugins();
      fetchThemes();
    }, [
      fetchPlugins,
      fetchThemes
    ]);
    var filterList = (list) => {
      if (!list)
        return [];
      var q3 = searchQuery.toLowerCase();
      if (!q3)
        return list;
      return list.filter((p) => p.name.toLowerCase().includes(q3) || p.description.toLowerCase().includes(q3) || (p.authors || []).some((a) => a.toLowerCase().includes(q3)));
    };
    var sortedAndFiltered = React2.useMemo(() => {
      var list = filterList(mode === "plugins" ? plugins2 : themesList);
      var getStatusPriority = (status, sortBy) => {
        if (sortBy === "Working First") {
          return status === "working" || status === "warning" ? 0 : 1;
        }
        if (sortBy === "Broken First") {
          return status === "broken" ? 0 : 1;
        }
        return 0;
      };
      switch (sort) {
        case "Newest":
          return [
            ...list
          ].reverse();
        case "Oldest":
          return [
            ...list
          ];
        case "Name (A\u2013Z)":
          return [
            ...list
          ].sort((a, b3) => a.name.localeCompare(b3.name));
        case "Name (Z\u2013A)":
          return [
            ...list
          ].sort((a, b3) => b3.name.localeCompare(a.name));
        case "Working First":
          if (mode === "plugins") {
            return [
              ...list
            ].sort((a, b3) => {
              var pa = getStatusPriority(a.status, "Working First");
              var pb = getStatusPriority(b3.status, "Working First");
              return pa !== pb ? pa - pb : a.name.localeCompare(b3.name);
            });
          }
          return list;
        case "Broken First":
          if (mode === "plugins") {
            return [
              ...list
            ].sort((a, b3) => {
              var pa = getStatusPriority(a.status, "Broken First");
              var pb = getStatusPriority(b3.status, "Broken First");
              return pa !== pb ? pa - pb : a.name.localeCompare(b3.name);
            });
          }
          return list;
        default:
          return list;
      }
    }, [
      plugins2,
      themesList,
      mode,
      searchQuery,
      sort
    ]);
    if (error) {
      return /* @__PURE__ */ jsx(import_react_native30.View, {
        style: {
          flex: 1,
          paddingHorizontal: 8,
          justifyContent: "center",
          alignItems: "center"
        },
        children: /* @__PURE__ */ jsxs(Card, {
          style: {
            gap: 8
          },
          children: [
            /* @__PURE__ */ jsx(Text, {
              style: {
                textAlign: "center"
              },
              variant: "heading-lg/bold",
              children: "An error occurred while fetching the repository"
            }),
            /* @__PURE__ */ jsx(Text, {
              style: {
                textAlign: "center"
              },
              variant: "text-sm/medium",
              color: "text-muted",
              children: error
            }),
            /* @__PURE__ */ jsx(Button, {
              size: "lg",
              text: "Refetch",
              onPress: () => fetchData(mode === "plugins"),
              icon: findAssetId("RetryIcon")
            })
          ]
        })
      });
    }
    return /* @__PURE__ */ jsxs(import_react_native30.View, {
      style: {
        flex: 1
      },
      children: [
        /* @__PURE__ */ jsx(import_react_native30.View, {
          style: {
            paddingHorizontal: 10
          },
          children: /* @__PURE__ */ jsxs(Stack, {
            spacing: 12,
            children: [
              /* @__PURE__ */ jsx(import_react_native30.View, {
                style: {
                  flexDirection: "row",
                  paddingTop: 10
                },
                children: /* @__PURE__ */ jsxs(import_react_native30.View, {
                  style: {
                    flex: 1,
                    flexDirection: "row",
                    alignItems: "center"
                  },
                  children: [
                    /* @__PURE__ */ jsx(Button, {
                      size: "md",
                      text: "Plugins",
                      variant: mode === "plugins" ? "primary" : "secondary",
                      onPress: () => setMode("plugins"),
                      style: {
                        flex: 1
                      }
                    }),
                    /* @__PURE__ */ jsx(import_react_native30.View, {
                      style: {
                        width: 8
                      }
                    }),
                    /* @__PURE__ */ jsx(Button, {
                      size: "md",
                      text: "Themes",
                      variant: mode === "themes" ? "primary" : "secondary",
                      onPress: () => setMode("themes"),
                      style: {
                        flex: 1
                      }
                    })
                  ]
                })
              }),
              /* @__PURE__ */ jsxs(import_react_native30.View, {
                style: {
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 8,
                  paddingBottom: 6
                },
                children: [
                  /* @__PURE__ */ jsx(Search_default, {
                    placeholder: `Search ${mode}...`,
                    isRound: true,
                    onChangeText: setSearchQuery,
                    style: {
                      flex: 1
                    }
                  }),
                  /* @__PURE__ */ jsx(import_react_native30.View, {
                    style: {
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 8
                    },
                    children: /* @__PURE__ */ jsx(IconButton, {
                      size: "md",
                      variant: "tertiary",
                      icon: findAssetId("MoreVerticalIcon"),
                      disabled: !!searchQuery,
                      onPress: () => showSimpleActionSheet4({
                        key: "AddonListSortOptions",
                        header: {
                          title: "Sort Options",
                          onClose: () => hideActionSheet3("AddonListSortOptions")
                        },
                        options: Object.entries(Sort).map(([key, value]) => ({
                          label: value,
                          onPress: () => {
                            setSort(value);
                          }
                        }))
                      })
                    })
                  })
                ]
              })
            ]
          })
        }),
        /* @__PURE__ */ jsx(FlashList, {
          data: sortedAndFiltered,
          refreshing: loading,
          onRefresh: mode === "plugins" ? fetchPlugins : fetchThemes,
          estimatedItemSize: 200,
          contentContainerStyle: {
            paddingBottom: 90,
            paddingHorizontal: 5
          },
          ListHeaderComponent: mode === "plugins" ? /* @__PURE__ */ jsx(import_react_native30.View, {
            style: {
              paddingVertical: 6,
              paddingHorizontal: 8
            },
            children: /* @__PURE__ */ jsx(Card, {
              border: "strong",
              children: /* @__PURE__ */ jsx(import_react_native30.View, {
                style: {
                  flex: 1,
                  justifyContent: "center",
                  alignItems: "center",
                  flexDirection: "row"
                },
                children: /* @__PURE__ */ jsxs(import_react_native30.View, {
                  style: {
                    gap: 6,
                    flexShrink: 1
                  },
                  children: [
                    /* @__PURE__ */ jsx(Text, {
                      variant: "heading-md/bold",
                      children: "Unproxied Plugins"
                    }),
                    /* @__PURE__ */ jsx(Text, {
                      variant: "text-sm/medium",
                      color: "text-muted",
                      children: "Plugins installed from this source have not been checked for safety, install at your own risk"
                    })
                  ]
                })
              })
            })
          }) : null,
          //@ts-ignore
          renderItem: ({ item: addon }) => /* @__PURE__ */ jsx(import_react_native30.View, {
            style: {
              paddingVertical: 6,
              paddingHorizontal: 8
            },
            children: /* @__PURE__ */ jsx(AddonCard2, {
              addon,
              isPluginMode: mode === "plugins",
              installing,
              setInstalling,
              setRefreshTick
            })
          })
        })
      ]
    });
  }
  var import_react_native30, showSimpleActionSheet4, hideActionSheet3, PLUGIN_URL2, THEME_URL, Sort;
  var init_PluginBrowser = __esm({
    "src/core/ui/settings/pages/PluginBrowser/index.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_async_to_generator();
      init_jsxRuntime();
      init_common();
      import_react_native30 = __toESM(require_react_native());
      init_components();
      init_assets();
      init_safeFetch();
      init_toasts();
      init_Search();
      init_plugins();
      init_themes();
      init_common();
      init_sheets();
      init_wrappers2();
      init_alerts();
      init_components();
      init_lazy();
      init_metro();
      ({ showSimpleActionSheet: showSimpleActionSheet4 } = lazyDestructure(() => findByProps("showSimpleActionSheet")));
      ({ hideActionSheet: hideActionSheet3 } = findByProps("hideActionSheet"));
      PLUGIN_URL2 = "https://raw.githubusercontent.com/Purple-EyeZ/Plugins-List/refs/heads/main/src/plugins-data.json";
      THEME_URL = "https://raw.githubusercontent.com/kmmiio99o/theme-marketplace/refs/heads/main/themes.json";
      Sort = /* @__PURE__ */ function(Sort2) {
        Sort2["DateNewest"] = "Newest";
        Sort2["DateOldest"] = "Oldest";
        Sort2["NameAZ"] = "Name (A\u2013Z)";
        Sort2["NameZA"] = "Name (Z\u2013A)";
        Sort2["WorkingFirst"] = "Working First";
        Sort2["BrokenFirst"] = "Broken First";
        return Sort2;
      }(Sort || {});
    }
  });

  // src/core/ui/hooks/useFS.ts
  function useFileExists(path, prefix) {
    var [state, setState] = (0, import_react9.useState)(2);
    var check = () => fileExists(path, {
      prefix
    }).then((exists) => setState(exists ? 1 : 0)).catch(() => setState(3));
    var customFS = (0, import_react9.useMemo)(() => new Proxy(fs_exports, {
      get(target, p, receiver) {
        var val = Reflect.get(target, p, receiver);
        if (typeof val !== "function")
          return;
        return (...args) => {
          var promise = (check(), val(...args));
          if (promise?.constructor?.name === "Promise") {
            setState(2);
            promise.finally(check);
          }
          return promise;
        };
      }
    }), []);
    (0, import_react9.useEffect)(() => void check(), []);
    return [
      state,
      customFS
    ];
  }
  var import_react9, CheckState;
  var init_useFS = __esm({
    "src/core/ui/hooks/useFS.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_fs();
      import_react9 = __toESM(require_react());
      CheckState = /* @__PURE__ */ function(CheckState2) {
        CheckState2[CheckState2["FALSE"] = 0] = "FALSE";
        CheckState2[CheckState2["TRUE"] = 1] = "TRUE";
        CheckState2[CheckState2["LOADING"] = 2] = "LOADING";
        CheckState2[CheckState2["ERROR"] = 3] = "ERROR";
        return CheckState2;
      }({});
    }
  });

  // src/core/ui/settings/pages/Developer/AssetDisplay.tsx
  function AssetDisplay({ asset }) {
    return /* @__PURE__ */ jsx(TableRow, {
      variant: displayable.has(asset.type) ? "default" : "danger",
      label: asset.name,
      subLabel: `Index: ${asset.id} Type: ${asset.type}`,
      icon: displayable.has(asset.type) ? /* @__PURE__ */ jsx(import_react_native31.Image, {
        source: asset.id,
        style: {
          width: 32,
          height: 32
        }
      }) : /* @__PURE__ */ jsx(TableRow.Icon, {
        variant: "danger",
        source: findAssetId(asset.type in iconMap ? iconMap[asset.type] : iconMap.default)
      }),
      onPress: () => openAlert4("revenge-asset-display-details", /* @__PURE__ */ jsx(AlertModal5, {
        title: asset.name,
        content: `Index: ${asset.id}
Module ID: ${asset.moduleId}
Type: ${asset.type}`,
        extraContent: displayable.has(asset.type) ? /* @__PURE__ */ jsx(import_react_native31.Image, {
          resizeMode: "contain",
          source: asset.id,
          style: {
            flex: 1,
            width: "auto",
            height: 192
          }
        }) : /* @__PURE__ */ jsxs(Text, {
          variant: "text-sm/medium",
          color: "text-danger",
          style: {
            width: "100%",
            textAlign: "center"
          },
          children: [
            "Asset type ",
            asset.type.toUpperCase(),
            " is not supported for preview."
          ]
        }),
        actions: /* @__PURE__ */ jsxs(Stack, {
          children: [
            /* @__PURE__ */ jsx(AlertActionButton5, {
              text: "Copy asset name",
              variant: "primary",
              onPress: () => copyToClipboard(asset.name)
            }),
            /* @__PURE__ */ jsx(AlertActionButton5, {
              text: "Copy asset index",
              variant: "secondary",
              onPress: () => copyToClipboard(asset.id.toString())
            })
          ]
        })
      }))
    });
  }
  var import_react_native31, openAlert4, AlertModal5, AlertActionButton5, displayable, iconMap, copyToClipboard;
  var init_AssetDisplay = __esm({
    "src/core/ui/settings/pages/Developer/AssetDisplay.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_jsxRuntime();
      init_assets();
      init_lazy();
      init_metro();
      init_common();
      init_components();
      init_toasts();
      import_react_native31 = __toESM(require_react_native());
      ({ openAlert: openAlert4 } = lazyDestructure(() => findByProps("openAlert", "dismissAlert")));
      ({ AlertModal: AlertModal5, AlertActionButton: AlertActionButton5 } = lazyDestructure(() => findByProps("AlertModal", "AlertActions")));
      displayable = /* @__PURE__ */ new Set([
        "png",
        "jpg",
        "svg"
      ]);
      iconMap = {
        jsona: "ic_file_text",
        lottie: "ic_image",
        webm: "CirclePlayIcon-primary",
        ttf: "ic_add_text",
        default: "UnknownGameIcon"
      };
      copyToClipboard = (text) => {
        clipboard.setString(text);
        showToast.showCopyToClipboard();
      };
    }
  });

  // src/core/ui/settings/pages/Developer/AssetBrowser.tsx
  function AssetBrowser() {
    var [search, setSearch] = React.useState("");
    var [showNonImages, setShowNonImages] = React.useState(false);
    var all = (0, import_react10.useMemo)(() => Array.from(iterateAssets()), []);
    var filteredData = (0, import_react10.useMemo)(() => {
      var result = all.filter((a) => a.name.includes(search) || a.id.toString() === search);
      if (!showNonImages) {
        result = result.filter((a) => displayable2.has(a.type));
      }
      return result;
    }, [
      all,
      search,
      showNonImages
    ]);
    return /* @__PURE__ */ jsx(ErrorBoundary, {
      children: /* @__PURE__ */ jsxs(import_react_native32.View, {
        style: {
          flex: 1
        },
        children: [
          /* @__PURE__ */ jsxs(import_react_native32.View, {
            style: {
              flexDirection: "row",
              alignItems: "center",
              margin: 10
            },
            children: [
              /* @__PURE__ */ jsx(import_react_native32.View, {
                style: {
                  flex: 1,
                  marginRight: 10
                },
                children: /* @__PURE__ */ jsx(Search_default, {
                  onChangeText: (v2) => setSearch(v2)
                })
              }),
              /* @__PURE__ */ jsx(import_react_native32.TouchableOpacity, {
                style: {
                  padding: 12,
                  backgroundColor: showNonImages ? "#0f1013" : "#303139",
                  borderRadius: 8,
                  justifyContent: "center",
                  alignItems: "center",
                  minWidth: 44,
                  minHeight: 44
                },
                onPress: () => setShowNonImages(!showNonImages),
                children: /* @__PURE__ */ jsx(import_react_native32.Image, {
                  style: {
                    width: 20,
                    height: 20
                  },
                  source: findAssetId("ic_image")
                })
              })
            ]
          }),
          /* @__PURE__ */ jsx(import_react_native32.ScrollView, {
            children: /* @__PURE__ */ jsxs(import_react_native32.View, {
              style: {
                flex: 1,
                borderRadius: 16,
                paddingHorizontal: 12,
                overflow: "hidden",
                backgroundColor: "transparent"
              },
              children: [
                showNonImages && /* @__PURE__ */ jsx(Text, {
                  variant: "text-sm/medium",
                  color: "text-danger",
                  style: {
                    marginBottom: 16
                  },
                  children: "Some assets types cannot be displayed and will be marked in red."
                }),
                /* @__PURE__ */ jsx(import_react_native32.FlatList, {
                  data: filteredData,
                  renderItem: ({ item }) => /* @__PURE__ */ jsx(AssetDisplay, {
                    asset: item,
                    showNonImages
                  }),
                  contentContainerStyle: {
                    overflow: "hidden",
                    backgroundColor: "transparent",
                    borderRadius: 16
                  },
                  scrollEnabled: false,
                  keyExtractor: (a) => a.id.toString()
                })
              ]
            })
          })
        ]
      })
    });
  }
  var import_react10, import_react_native32, displayable2;
  var init_AssetBrowser = __esm({
    "src/core/ui/settings/pages/Developer/AssetBrowser.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_jsxRuntime();
      init_AssetDisplay();
      init_assets();
      init_components();
      init_components2();
      import_react10 = __toESM(require_react());
      import_react_native32 = __toESM(require_react_native());
      displayable2 = /* @__PURE__ */ new Set([
        "png",
        "jpg",
        "svg"
      ]);
    }
  });

  // src/core/ui/settings/pages/Developer/index.tsx
  var Developer_exports = {};
  __export(Developer_exports, {
    default: () => Developer
  });
  function Developer() {
    var [rdtFileExists, fs] = useFileExists("preloads/reactDevtools.js");
    var [isDebuggerConnected, setIsDebuggerConnected] = (0, import_react11.useState)(isConnectedToDebugger2());
    var styles = useStyles4();
    var navigation2 = NavigationNative.useNavigation();
    useProxy(settings);
    useProxy(loaderConfig);
    (0, import_react11.useEffect)(() => {
      var interval = setInterval(() => {
        setIsDebuggerConnected(isConnectedToDebugger2());
      }, 1e3);
      return () => clearInterval(interval);
    }, []);
    var handleDebuggerConnect = () => {
      if (isDebuggerConnected) {
        disconnectFromDebugger2();
        setIsDebuggerConnected(false);
      } else {
        connectToDebugger2(settings.debuggerUrl);
        setTimeout(() => setIsDebuggerConnected(isConnectedToDebugger2()), 100);
      }
    };
    return /* @__PURE__ */ jsx(ErrorBoundary, {
      children: /* @__PURE__ */ jsx(import_react_native34.ScrollView, {
        style: {
          flex: 1
        },
        contentContainerStyle: {
          paddingBottom: 38
        },
        children: /* @__PURE__ */ jsxs(Stack, {
          style: {
            paddingVertical: 24,
            paddingHorizontal: 12
          },
          spacing: 24,
          children: [
            /* @__PURE__ */ jsxs(TableRowGroup, {
              title: Strings.DEBUGGER_URL,
              children: [
                /* @__PURE__ */ jsx(TextInput, {
                  placeholder: "127.0.0.1:9090",
                  size: "md",
                  leadingIcon: () => /* @__PURE__ */ jsx(LegacyFormText, {
                    style: styles.leadingText,
                    children: "ws://"
                  }),
                  defaultValue: settings.debuggerUrl,
                  onChange: (v2) => settings.debuggerUrl = v2
                }),
                /* @__PURE__ */ jsx(Stack, {
                  style: {
                    marginTop: 4,
                    borderTopLeftRadius: 16,
                    borderTopRightRadius: 16,
                    overflow: "hidden"
                  },
                  children: /* @__PURE__ */ jsx(TableSwitchRow, {
                    label: Strings.AUTO_DEBUGGER,
                    subLabel: isDebuggerConnected ? "Connected" : void 0,
                    icon: /* @__PURE__ */ jsx(TableRow.Icon, {
                      source: findAssetId("copy")
                    }),
                    value: settings.autoDebugger,
                    onValueChange: (v2) => {
                      settings.autoDebugger = v2;
                    }
                  })
                }),
                /* @__PURE__ */ jsx(TableRow, {
                  label: isDebuggerConnected ? "Disconnect from Debugger" : Strings.CONNECT_TO_DEBUG_WEBSOCKET,
                  icon: /* @__PURE__ */ jsx(TableRow.Icon, {
                    source: findAssetId(isDebuggerConnected ? "ic_message_delete" : "copy")
                  }),
                  onPress: handleDebuggerConnect
                })
              ]
            }),
            isReactDevToolsPreloaded() && /* @__PURE__ */ jsx(Fragment, {
              children: /* @__PURE__ */ jsxs(TableRowGroup, {
                title: Strings.DEVTOOLS_URL,
                children: [
                  /* @__PURE__ */ jsx(TextInput, {
                    placeholder: "127.0.0.1:8097",
                    size: "md",
                    leadingIcon: () => /* @__PURE__ */ jsx(LegacyFormText, {
                      style: styles.leadingText,
                      children: "ws://"
                    }),
                    defaultValue: settings.devToolsUrl,
                    onChange: (v2) => settings.devToolsUrl = v2
                  }),
                  /* @__PURE__ */ jsx(Stack, {
                    style: {
                      marginTop: 4,
                      borderTopLeftRadius: 16,
                      borderTopRightRadius: 16,
                      overflow: "hidden"
                    },
                    children: /* @__PURE__ */ jsx(TableSwitchRow, {
                      label: Strings.AUTO_DEVTOOLS,
                      icon: /* @__PURE__ */ jsx(TableRow.Icon, {
                        source: findAssetId("ic_badge_staff")
                      }),
                      value: settings.autoDevTools,
                      onValueChange: (v2) => {
                        settings.autoDevTools = v2;
                      }
                    })
                  }),
                  /* @__PURE__ */ jsx(TableRow, {
                    label: Strings.CONNECT_TO_REACT_DEVTOOLS,
                    icon: /* @__PURE__ */ jsx(TableRow.Icon, {
                      source: findAssetId("ic_badge_staff")
                    }),
                    onPress: () => _async_to_generator(function* () {
                      if (!settings.devToolsUrl?.trim()) {
                        showToast("Invalid devTools URL!", findAssetId("Small"));
                        return;
                      }
                      try {
                        var devTools = globalThis[getReactDevToolsProp() || "__vendetta_rdc"];
                        if (!devTools?.connectToDevTools) {
                          showToast("Invalid devTools URL!", findAssetId("Small"));
                          return;
                        }
                        yield devTools.connectToDevTools({
                          host: settings.devToolsUrl.split(":")?.[0],
                          resolveRNStyle: import_react_native34.StyleSheet.flatten
                        });
                      } catch (error) {
                        showToast("Invalid devTools URL!", findAssetId("Small"));
                      }
                    })()
                  })
                ]
              })
            }),
            isLoaderConfigSupported() && /* @__PURE__ */ jsx(Fragment, {
              children: /* @__PURE__ */ jsxs(TableRowGroup, {
                title: "Loader config",
                children: [
                  /* @__PURE__ */ jsx(TableSwitchRow, {
                    label: Strings.LOAD_FROM_CUSTOM_URL,
                    subLabel: Strings.LOAD_FROM_CUSTOM_URL_DEC,
                    icon: /* @__PURE__ */ jsx(TableRow.Icon, {
                      source: findAssetId("copy")
                    }),
                    value: loaderConfig.customLoadUrl.enabled,
                    onValueChange: (v2) => {
                      loaderConfig.customLoadUrl.enabled = v2;
                    }
                  }),
                  loaderConfig.customLoadUrl.enabled && /* @__PURE__ */ jsx(TableRow, {
                    label: /* @__PURE__ */ jsx(TextInput, {
                      defaultValue: loaderConfig.customLoadUrl.url,
                      size: "md",
                      onChange: (v2) => loaderConfig.customLoadUrl.url = v2,
                      placeholder: "http://localhost:4040/cloudcord.js",
                      label: Strings.PUPU_URL
                    })
                  }),
                  isReactDevToolsPreloaded() && isVendettaLoader() && /* @__PURE__ */ jsx(TableSwitchRow, {
                    label: Strings.LOAD_REACT_DEVTOOLS,
                    subLabel: `${Strings.VERSION}: ${getReactDevToolsVersion()}`,
                    icon: /* @__PURE__ */ jsx(TableRow.Icon, {
                      source: findAssetId("ic_badge_staff")
                    }),
                    value: loaderConfig.loadReactDevTools,
                    onValueChange: (v2) => {
                      loaderConfig.loadReactDevTools = v2;
                    }
                  })
                ]
              })
            }),
            /* @__PURE__ */ jsxs(TableRowGroup, {
              title: "Other",
              children: [
                /* @__PURE__ */ jsx(TableRow, {
                  label: Strings.CLEAR_BUNDLE,
                  icon: /* @__PURE__ */ jsx(TableRow.Icon, {
                    source: findAssetId("TrashIcon")
                  }),
                  onPress: () => {
                    openAlert5("pupu-clear-bundle-reload-confirmation", /* @__PURE__ */ jsx(AlertModal6, {
                      title: Strings.MODAL_RELOAD_REQUIRED,
                      content: Strings.MODAL_RELOAD_REQUIRED_DESC,
                      actions: /* @__PURE__ */ jsxs(Stack, {
                        children: [
                          /* @__PURE__ */ jsx(AlertActionButton6, {
                            text: Strings.RELOAD,
                            variant: "destructive",
                            onPress: () => import_react_native33.NativeModules.BundleUpdaterManager.reload()
                          }),
                          /* @__PURE__ */ jsx(AlertActionButton6, {
                            text: Strings.CANCEL,
                            variant: "secondary"
                          })
                        ]
                      })
                    }));
                  }
                }),
                /* @__PURE__ */ jsx(TableRow, {
                  arrow: true,
                  label: Strings.ASSET_BROWSER,
                  icon: /* @__PURE__ */ jsx(TableRow.Icon, {
                    source: findAssetId("ic_image")
                  }),
                  trailing: TableRow.Arrow,
                  onPress: () => navigation2.push("PUPU_CUSTOM_PAGE", {
                    title: Strings.ASSET_BROWSER,
                    render: AssetBrowser
                  })
                }),
                /* @__PURE__ */ jsx(TableRow, {
                  arrow: true,
                  label: Strings.ERROR_BOUNDARY_TOOLS_LABEL,
                  icon: /* @__PURE__ */ jsx(TableRow.Icon, {
                    source: findAssetId("ic_warning_24px")
                  }),
                  onPress: () => showSimpleActionSheet5({
                    key: "ErrorBoundaryTools",
                    header: {
                      title: "Which ErrorBoundary do you want to trip?",
                      icon: /* @__PURE__ */ jsx(TableRow.Icon, {
                        style: {
                          marginRight: 8
                        },
                        source: findAssetId("ic_warning_24px")
                      }),
                      onClose: () => hideActionSheet4()
                    },
                    options: [
                      // @ts-expect-error
                      // Of course, to trigger an error, we need to do something incorrectly. The below will do!
                      {
                        label: Strings.PUPU,
                        onPress: () => navigation2.push("PUPU_CUSTOM_PAGE", {
                          render: () => /* @__PURE__ */ jsx("undefined", {})
                        })
                      },
                      {
                        label: "Discord",
                        isDestructive: true,
                        onPress: () => navigation2.push("PUPU_CUSTOM_PAGE", {
                          noErrorBoundary: true
                        })
                      }
                    ]
                  })
                }),
                /* @__PURE__ */ jsx(TableRow, {
                  label: Strings.INSTALL_REACT_DEVTOOLS,
                  subLabel: Strings.RESTART_REQUIRED_TO_TAKE_EFFECT,
                  icon: /* @__PURE__ */ jsx(TableRow.Icon, {
                    source: findAssetId("DownloadIcon")
                  }),
                  trailing: /* @__PURE__ */ jsx(Button, {
                    size: "sm",
                    loading: rdtFileExists === CheckState.LOADING,
                    disabled: rdtFileExists === CheckState.LOADING,
                    variant: rdtFileExists === CheckState.TRUE ? "secondary" : "primary",
                    text: rdtFileExists === CheckState.TRUE ? Strings.UNINSTALL : Strings.INSTALL,
                    onPress: () => _async_to_generator(function* () {
                      if (rdtFileExists === CheckState.FALSE) {
                        fs.downloadFile(RDT_EMBED_LINK, "preloads/reactDevtools.js").then(() => showToast("Successfully installed! A reload is required", findAssetId("DownloadIcon")));
                      } else if (rdtFileExists === CheckState.TRUE) {
                        fs.removeFile("preloads/reactDevtools.js");
                      }
                    })(),
                    icon: findAssetId(rdtFileExists === CheckState.TRUE ? "TrashIcon" : "DownloadIcon"),
                    style: {
                      marginLeft: 8
                    }
                  })
                }),
                /* @__PURE__ */ jsx(TableSwitchRow, {
                  label: Strings.ENABLE_EVAL_COMMAND,
                  subLabel: Strings.ENABLE_EVAL_COMMAND_DESC,
                  icon: /* @__PURE__ */ jsx(TableRow.Icon, {
                    source: findAssetId("PencilIcon")
                  }),
                  value: !!settings.enableEvalCommand,
                  onValueChange: (v2) => {
                    settings.enableEvalCommand = v2;
                  }
                })
              ]
            })
          ]
        })
      })
    });
  }
  var import_react_native33, import_react_native34, import_react11, hideActionSheet4, showSimpleActionSheet5, openAlert5, AlertModal6, AlertActionButton6, RDT_EMBED_LINK, useStyles4;
  var init_Developer = __esm({
    "src/core/ui/settings/pages/Developer/index.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_async_to_generator();
      init_jsxRuntime();
      init_i18n();
      init_useFS();
      init_AssetBrowser();
      init_storage();
      init_assets();
      init_debug();
      init_loader();
      init_settings();
      init_lazy();
      init_common();
      init_components();
      init_wrappers();
      init_color();
      init_components2();
      init_styles();
      import_react_native33 = __toESM(require_react_native());
      import_react_native34 = __toESM(require_react_native());
      init_toasts();
      import_react11 = __toESM(require_react());
      ({ hideActionSheet: hideActionSheet4 } = lazyDestructure(() => findByProps("openLazy", "hideActionSheet")));
      ({ showSimpleActionSheet: showSimpleActionSheet5 } = lazyDestructure(() => findByProps("showSimpleActionSheet")));
      ({ openAlert: openAlert5 } = lazyDestructure(() => findByProps("openAlert", "dismissAlert")));
      ({ AlertModal: AlertModal6, AlertActionButton: AlertActionButton6 } = lazyDestructure(() => findByProps("AlertModal", "AlertActions")));
      RDT_EMBED_LINK = "https://codeberg.org/raincord/raindevtools/raw/branch/dev/dist/index.bundle";
      useStyles4 = createStyles({
        leadingText: {
          ...TextStyleSheet["heading-md/semibold"],
          color: semanticColors.TEXT_MUTED,
          marginRight: -4
        }
      });
    }
  });

  // src/core/ui/settings/index.ts
  function initSettings() {
    registerSection({
      name: "CloudCord",
      items: [
        {
          key: "CLOUDCORD",
          title: () => Strings.PUPU,
          icon: {
            uri: cloudcord_default
          },
          render: () => Promise.resolve().then(() => (init_General(), General_exports)),
          useTrailing: () => `(${"v0.1"})`
        },
        {
          key: "CLOUD_SYNC",
          title: () => "Cloud Sync",
          icon: {
            uri: "https://images.weserv.nl/?url=raw.githubusercontent.com/nexpid/CloudSync/main/assets/icon-bright.svg&w=128&h=128&output=png"
          },
          render: () => Promise.resolve().then(() => (init_CloudSync(), CloudSync_exports))
        },
        {
          key: "BUNNY_PLUGINS",
          title: () => Strings.PLUGINS,
          icon: findAssetId("AppsIcon"),
          render: () => Promise.resolve().then(() => (init_Plugins(), Plugins_exports))
        },
        {
          key: "BUNNY_THEMES",
          title: () => Strings.THEMES,
          icon: findAssetId("PaintPaletteIcon"),
          render: () => Promise.resolve().then(() => (init_Themes(), Themes_exports)),
          usePredicate: () => isThemeSupported()
        },
        {
          key: "BUNNY_FONTS",
          title: () => Strings.FONTS,
          icon: findAssetId("LettersIcon"),
          render: () => Promise.resolve().then(() => (init_Fonts(), Fonts_exports)),
          usePredicate: () => isFontSupported()
        },
        {
          key: "CLOUDCORD_BROWSER",
          title: () => Strings.BROWSER,
          icon: findAssetId("ChannelListMagnifyingGlassIcon"),
          render: () => Promise.resolve().then(() => (init_PluginBrowser(), PluginBrowser_exports))
        },
        {
          key: "BUNNY_DEVELOPER",
          title: () => Strings.DEVELOPER,
          icon: findAssetId("WrenchIcon"),
          render: () => Promise.resolve().then(() => (init_Developer(), Developer_exports)),
          usePredicate: () => useProxy(settings).developerSettings ?? false
        }
      ]
    });
    registerSection({
      name: "Bunny",
      items: []
    });
    registerSection({
      name: "Revenge",
      items: []
    });
    registerSection({
      name: "Vendetta",
      items: []
    });
  }
  var init_settings3 = __esm({
    "src/core/ui/settings/index.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_cloudcord();
      init_i18n();
      init_storage();
      init_assets();
      init_loader();
      init_settings();
      init_settings2();
    }
  });

  // globals:lodash
  var require_lodash = __commonJS({
    "globals:lodash"(exports, module) {
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      module.exports = require_depsModule()["lodash"];
    }
  });

  // globals:util
  var require_util = __commonJS({
    "globals:util"(exports, module) {
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      module.exports = require_depsModule()["util"];
    }
  });

  // src/core/vendetta/api.tsx
  var import_react12, import_react_native35, makeIcon, PatchedFormRow, PatchedFormSwitchRow, PatchedFormSection, PatchedForms, initVendettaObject;
  var init_api3 = __esm({
    "src/core/vendetta/api.tsx"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_jsxRuntime();
      init_alerts2();
      init_storage();
      init_storage();
      init_themes();
      init_assets();
      init_commands();
      init_debug();
      init_loader();
      init_patcher();
      init_settings();
      init_utils();
      init_cyrb64();
      init_logger();
      init_metro();
      init_common();
      init_components();
      init_components();
      init_color();
      init_components2();
      init_styles();
      init_toasts();
      init_dist();
      import_react12 = __toESM(require_react());
      import_react_native35 = __toESM(require_react_native());
      init_plugins();
      makeIcon = (leading) => leading;
      PatchedFormRow = (props) => /* @__PURE__ */ (0, import_react12.createElement)(TableRow, {
        label: props.label,
        subLabel: props.subLabel,
        icon: makeIcon(props.leading),
        trailing: props.trailing,
        onPress: props.onPress,
        disabled: props.disabled,
        arrow: props.arrow
      });
      PatchedFormRow.Icon = Forms.FormRow?.Icon ?? TableRow.Icon;
      PatchedFormRow.Arrow = Forms.FormRow?.Arrow ?? TableRow.Arrow;
      PatchedFormSwitchRow = (props) => /* @__PURE__ */ (0, import_react12.createElement)(TableSwitchRow, {
        label: props.label,
        subLabel: props.subLabel,
        icon: makeIcon(props.leading),
        value: !!props.value,
        onValueChange: props.onValueChange,
        disabled: props.disabled
      });
      PatchedFormSection = (props) => /* @__PURE__ */ (0, import_react12.createElement)(TableRowGroup, {
        title: props.title,
        ...props
      }, props.children);
      PatchedForms = {
        ...Forms,
        FormRow: PatchedFormRow,
        FormSwitchRow: PatchedFormSwitchRow,
        FormSection: PatchedFormSection,
        FormDivider: () => null
      };
      initVendettaObject = () => {
        var createStackBasedFilter = (fn) => {
          return (filter) => {
            return fn(factories_exports.createSimpleFilter(filter, cyrb64Hash(new Error().stack)));
          };
        };
        var api = globalThis.vendetta = {
          patcher: {
            before: patcher_default.before,
            after: patcher_default.after,
            instead: patcher_default.instead
          },
          metro: {
            modules: globalThis.modules,
            find: createStackBasedFilter(findExports),
            findAll: createStackBasedFilter(findAllExports),
            findByProps: (...props) => {
              if (props.length === 1 && props[0] === "KeyboardAwareScrollView") {
                props.push("listenToKeyboardEvents");
              }
              var ret = findByProps(...props);
              if (ret == null) {
                if (props.includes("ActionSheetTitleHeader")) {
                  var module = findByProps("ActionSheetRow");
                  return {
                    ...module,
                    ActionSheetTitleHeader: module.BottomSheetTitleHeader,
                    ActionSheetContentContainer: ({ children }) => {
                      (0, import_react12.useEffect)(() => console.warn("Discord has removed 'ActionSheetContentContainer', please move into something else. This has been temporarily replaced with View"), []);
                      return /* @__PURE__ */ (0, import_react12.createElement)(import_react_native35.View, null, children);
                    }
                  };
                }
              }
              return ret;
            },
            findByPropsAll: (...props) => findByPropsAll(...props),
            findByName: (name, defaultExp) => {
              if (name === "create" && typeof defaultExp === "undefined") {
                return findByName("create", false).default;
              }
              return findByName(name, defaultExp ?? true);
            },
            findByNameAll: (name, defaultExp = true) => findByNameAll(name, defaultExp),
            findByDisplayName: (displayName, defaultExp = true) => findByDisplayName(displayName, defaultExp),
            findByDisplayNameAll: (displayName, defaultExp = true) => findByDisplayNameAll(displayName, defaultExp),
            findByTypeName: (typeName, defaultExp = true) => findByTypeName(typeName, defaultExp),
            findByTypeNameAll: (typeName, defaultExp = true) => findByTypeNameAll(typeName, defaultExp),
            findByStoreName: (name) => findByStoreName(name),
            common: {
              constants,
              channels,
              i18n,
              url,
              toasts,
              stylesheet: {
                createThemedStyleSheet
              },
              clipboard,
              assets,
              invites,
              commands,
              navigation,
              navigationStack,
              NavigationNative,
              Flux,
              FluxDispatcher,
              React: React2,
              ReactNative,
              moment: require_moment(),
              chroma: require_chroma_js(),
              lodash: require_lodash(),
              util: require_util()
            }
          },
          constants: {
            DISCORD_SERVER: "https://discord.gg/n9QQ4XhhJP",
            GITHUB: "https://github.com/vendetta-mod",
            PROXY_PREFIX: "https://vd-plugins.github.io/proxy",
            HTTP_REGEX: /^https?:\/\/(?:www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_+.~#?&/=]*)$/,
            HTTP_REGEX_MULTI: /https?:\/\/(?:www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_+.~#?&//=]*)/g,
            DISCORD_SERVER_ID: "1015931589865246730",
            PLUGINS_CHANNEL_ID: "1091880384561684561",
            THEMES_CHANNEL_ID: "1091880434939482202"
          },
          utils: {
            findInReactTree: (tree, filter) => findInReactTree(tree, filter),
            findInTree: (tree, filter, options) => findInTree(tree, filter, options),
            safeFetch: (input, options, timeout) => safeFetch(input, options, timeout),
            unfreeze: (obj) => Object.isFrozen(obj) ? {
              ...obj
            } : obj,
            without: (object, ...keys) => omit(object, keys)
          },
          debug: {
            connectToDebugger: (url2) => connectToDebugger2(url2),
            getDebugInfo: () => getDebugInfo()
          },
          ui: {
            components: {
              Forms: PatchedForms,
              General: ReactNative,
              Alert: LegacyAlert,
              Button: CompatButton,
              HelpMessage: (...props) => /* @__PURE__ */ jsx(HelpMessage, {
                ...props
              }),
              SafeAreaView: (...props) => /* @__PURE__ */ jsx(SafeAreaView, {
                ...props
              }),
              Summary,
              ErrorBoundary,
              Codeblock,
              Search: Search_default
            },
            toasts: {
              showToast: (content, asset) => showToast(content, asset)
            },
            alerts: {
              showConfirmationAlert: (options) => showConfirmationAlert(options),
              showCustomAlert: (component, props) => showCustomAlert(component, props),
              showInputAlert: (options) => showInputAlert(options)
            },
            assets: {
              all: new Proxy({}, {
                get(cache, p) {
                  if (typeof p !== "string")
                    return void 0;
                  if (cache[p])
                    return cache[p];
                  for (var asset of iterateAssets()) {
                    if (asset.name)
                      return cache[p] = asset;
                  }
                },
                ownKeys(cache) {
                  var keys = /* @__PURE__ */ new Set();
                  for (var asset of iterateAssets()) {
                    cache[asset.name] = asset;
                    keys.add(asset.name);
                  }
                  return [
                    ...keys
                  ];
                }
              }),
              find: (filter) => findAsset(filter),
              getAssetByName: (name) => findAsset(name),
              getAssetByID: (id) => findAsset(id),
              getAssetIDByName: (name) => findAssetId(name)
            },
            semanticColors,
            rawColors
          },
          plugins: {
            plugins: VdPluginManager.plugins,
            fetchPlugin: (source) => VdPluginManager.fetchPlugin(source),
            installPlugin: (source, enabled = true) => VdPluginManager.installPlugin(source, enabled),
            startPlugin: (id) => VdPluginManager.startPlugin(id),
            stopPlugin: (id, disable = true) => VdPluginManager.stopPlugin(id, disable),
            removePlugin: (id) => VdPluginManager.removePlugin(id),
            getSettings: (id) => VdPluginManager.getSettings(id)
          },
          themes: {
            themes,
            fetchTheme: (id, selected) => fetchTheme(id, selected),
            installTheme: (id) => installTheme(id),
            selectTheme: (id) => selectTheme(id === "default" ? null : themes[id]),
            removeTheme: (id) => removeTheme(id),
            getCurrentTheme: () => getThemeFromLoader(),
            updateThemes: () => updateThemes()
          },
          commands: {
            registerCommand
          },
          storage: {
            createProxy: (target) => createProxy(target),
            useProxy: (_storage) => useProxy(_storage),
            createStorage: (backend) => createStorage(backend),
            wrapSync: (store) => wrapSync(store),
            awaitSyncWrapper: (store) => awaitStorage(store),
            createMMKVBackend: (store) => createMMKVBackend(store),
            createFileBackend: (file) => {
              if (isPyonLoader() && file === "vendetta_theme.json") {
                file = "pyon/current-theme.json";
              }
              return createFileBackend(file);
            }
          },
          settings,
          loader: {
            identity: getVendettaLoaderIdentity() ?? void 0,
            config: loaderConfig
          },
          logger: {
            log: (...message) => console.log(...message),
            info: (...message) => console.info(...message),
            warn: (...message) => console.warn(...message),
            error: (...message) => console.error(...message),
            time: (...message) => console.time(...message),
            trace: (...message) => console.trace(...message),
            verbose: (...message) => console.log(...message)
          },
          version: versionHash,
          unload: () => {
            delete globalThis.vendetta;
          }
        };
        return () => api.unload();
      };
    }
  });

  // src/global.d.ts
  var init_global_d = __esm({
    "src/global.d.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
    }
  });

  // src/modules.d.ts
  var init_modules_d = __esm({
    "src/modules.d.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
    }
  });

  // src/lib/ui/index.ts
  var ui_exports = {};
  __export(ui_exports, {
    alerts: () => alerts_exports,
    components: () => components_exports2,
    settings: () => settings_exports2,
    sheets: () => sheets_exports,
    styles: () => styles_exports,
    toasts: () => toasts_exports
  });
  var init_ui = __esm({
    "src/lib/ui/index.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_alerts();
      init_components2();
      init_settings2();
      init_sheets();
      init_styles();
      init_toasts();
    }
  });

  // src/lib/index.ts
  var lib_exports = {};
  __export(lib_exports, {
    _jsx: () => jsxRuntime_exports,
    api: () => api_exports,
    fonts: () => fonts_exports,
    managers: () => managers,
    metro: () => metro_exports,
    plugins: () => plugins_exports2,
    themes: () => themes_exports,
    ui: () => ui_exports,
    unload: () => unload,
    utils: () => utils_exports
  });
  function unload() {
    for (var d of _disposer)
      if (typeof d === "function")
        d();
    delete globalThis.bunny;
  }
  var managers, _disposer;
  var init_lib = __esm({
    "src/lib/index.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_global_d();
      init_modules_d();
      init_fonts();
      init_plugins4();
      init_themes();
      init_api();
      init_ui();
      init_utils();
      init_metro();
      init_fonts();
      init_plugins4();
      init_themes();
      init_jsxRuntime();
      init_lazy();
      managers = proxyLazy(() => {
        console.warn("bunny.managers.* is deprecated, and moved the top level (bunny.*). bunny.managers will be eventually removed soon");
        return {
          get fonts() {
            return fonts_exports;
          },
          get plugins() {
            return plugins_exports2;
          },
          get themes() {
            return themes_exports;
          }
        };
      }, {
        hint: "object"
      });
      _disposer = [];
      unload.push = (fn) => {
        _disposer.push(fn);
      };
    }
  });

  // src/index.ts
  var src_exports = {};
  __export(src_exports, {
    default: () => src_default
  });
  var src_default;
  var init_src = __esm({
    "src/index.ts"() {
      "use strict";
      init_asyncIteratorSymbol();
      init_promiseAllSettled();
      init_async_to_generator();
      init_patchErrorBoundary();
      init_fixes();
      init_i18n();
      init_settings3();
      init_api3();
      init_plugins();
      init_fonts();
      init_plugins4();
      init_themes();
      init_commands();
      init_debug();
      init_flux();
      init_jsx();
      init_logger();
      init_settings2();
      init_debug();
      init_lib();
      src_default = () => _async_to_generator(function* () {
        yield Promise.all([
          initThemes(),
          injectFluxInterceptor(),
          patchSettings(),
          patchLogHook(),
          patchCommands(),
          patchJsx(),
          initVendettaObject(),
          initFetchI18nStrings(),
          initSettings(),
          fixes_default(),
          patchErrorBoundary(),
          updatePlugins(),
          updateFonts(),
          initPlugins(),
          VdPluginManager.initPlugins()
        ]).then(
          // Push them all to unloader
          (u) => u.forEach((f) => f && unload.push(f))
        );
        initDebugger();
        globalThis.bunny = lib_exports;
        logger.log("CloudCord is ready!");
      })();
    }
  });

  // src/entry.ts
  init_asyncIteratorSymbol();
  init_promiseAllSettled();
  init_async_to_generator();
  var { instead: instead3 } = require_cjs();
  globalThis.window = globalThis;
  function initializeCloudCord() {
    return _async_to_generator(function* () {
      try {
        Object.freeze = Object.seal = Object;
        yield (init_caches(), __toCommonJS(caches_exports)).initMetroCache();
        (init_src(), __toCommonJS(src_exports)).default();
      } catch (e) {
        var { ClientInfoManager } = (init_modules(), __toCommonJS(modules_exports));
        var stack = e instanceof Error ? e.stack : void 0;
        console.log(stack ?? e?.toString?.() ?? e);
        alert([
          "Failed to load CloudCord!\n",
          `Build Number: ${ClientInfoManager.getConstants().Build}`,
          `CloudCord: ${"v0.1"}`,
          stack || e?.toString?.()
        ].join("\n"));
      }
    })();
  }
  if (typeof globalThis.__r === "undefined") {
    deferredCalls = [];
    unpatches = [];
    deferMethodExecution = (object, method, condition, resume, returnWith) => {
      var restore = instead3(method, object, function(args, original) {
        if (!condition || condition(...args)) {
          var queue = {
            object,
            method,
            args,
            resume
          };
          deferredCalls.push(queue);
          return returnWith ? returnWith(queue) : void 0;
        }
        return original.apply(this, args);
      });
      unpatches.push(restore);
    };
    resumeDeferred = () => {
      for (var queue of deferredCalls) {
        var { object, method, args, resume } = queue;
        if (resume) {
          resume(queue);
        } else {
          object[method](...args);
        }
      }
      deferredCalls.length = 0;
    };
    onceIndexRequired = (originalRequire) => {
      if (globalThis.__fbBatchedBridge) {
        var batchedBridge = globalThis.__fbBatchedBridge;
        deferMethodExecution(
          batchedBridge,
          "callFunctionReturnFlushedQueue",
          // If the call is to AppRegistry, we want to defer it because it is not yet registered (Revenge delays it)
          // Same goes to the non-callable modules, which are not registered yet, so we ensure that only registered ones can get through
          (...args) => args[0] === "AppRegistry" || !batchedBridge.getCallableModule(args[0]),
          ({ args }) => {
            if (batchedBridge.getCallableModule(args[0])) {
              batchedBridge.__callFunction(...args);
            }
          },
          () => batchedBridge.flushedQueue()
        );
      }
      if (globalThis.RN$AppRegistry) {
        deferMethodExecution(globalThis.RN$AppRegistry, "runApplication");
      }
      var startDiscord = () => _async_to_generator(function* () {
        yield initializeCloudCord();
        for (var unpatch of unpatches)
          unpatch();
        unpatches.length = 0;
        originalRequire(0);
        resumeDeferred();
      })();
      startDiscord();
    };
    Object.defineProperties(globalThis, {
      __r: {
        configurable: true,
        get: () => _requireFunc,
        set(v2) {
          _requireFunc = function patchedRequire(a) {
            if (a === 0) {
              if (globalThis.modules instanceof Map)
                globalThis.modules = Object.fromEntries(globalThis.modules);
              onceIndexRequired(v2);
              _requireFunc = v2;
            } else
              return v2(a);
          };
        }
      },
      __d: {
        configurable: true,
        get() {
          if (globalThis.Object && !globalThis.modules) {
            globalThis.modules = globalThis.__c?.();
          }
          return this.value;
        },
        set(v2) {
          this.value = v2;
        }
      }
    });
  } else {
    initializeCloudCord();
  }
  var _requireFunc;
  var deferredCalls;
  var unpatches;
  var deferMethodExecution;
  var resumeDeferred;
  var onceIndexRequired;
})();
//# sourceURL=cloudcord
