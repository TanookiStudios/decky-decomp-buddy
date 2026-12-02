const manifest = {"name":"Decomp Buddy"};
const API_VERSION = 2;
const internalAPIConnection = window.__DECKY_SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED_deckyLoaderAPIInit;
if (!internalAPIConnection) {
    throw new Error('[@decky/api]: Failed to connect to the loader as as the loader API was not initialized. This is likely a bug in Decky Loader.');
}
let api;
try {
    api = internalAPIConnection.connect(API_VERSION, manifest.name);
}
catch {
    api = internalAPIConnection.connect(1, manifest.name);
    console.warn(`[@decky/api] Requested API version ${API_VERSION} but the running loader only supports version 1. Some features may not work.`);
}
if (api._version != API_VERSION) {
    console.warn(`[@decky/api] Requested API version ${API_VERSION} but the running loader only supports version ${api._version}. Some features may not work.`);
}
const callable = api.callable;
const addEventListener = api.addEventListener;
const removeEventListener = api.removeEventListener;
const toaster = api.toaster;
const definePlugin = (fn) => {
    return (...args) => {
        return fn(...args);
    };
};

var DefaultContext = {
  color: undefined,
  size: undefined,
  className: undefined,
  style: undefined,
  attr: undefined
};
var IconContext = SP_REACT.createContext && /*#__PURE__*/SP_REACT.createContext(DefaultContext);

var _excluded = ["attr", "size", "title"];
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var n = Object.getOwnPropertySymbols(e); for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), true).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function Tree2Element(tree) {
  return tree && tree.map((node, i) => /*#__PURE__*/SP_REACT.createElement(node.tag, _objectSpread({
    key: i
  }, node.attr), Tree2Element(node.child)));
}
function GenIcon(data) {
  return props => /*#__PURE__*/SP_REACT.createElement(IconBase, _extends({
    attr: _objectSpread({}, data.attr)
  }, props), Tree2Element(data.child));
}
function IconBase(props) {
  var elem = conf => {
    var attr = props.attr,
      size = props.size,
      title = props.title,
      svgProps = _objectWithoutProperties(props, _excluded);
    var computedSize = size || conf.size || "1em";
    var className;
    if (conf.className) className = conf.className;
    if (props.className) className = (className ? className + " " : "") + props.className;
    return /*#__PURE__*/SP_REACT.createElement("svg", _extends({
      stroke: "currentColor",
      fill: "currentColor",
      strokeWidth: "0"
    }, conf.attr, attr, svgProps, {
      className: className,
      style: _objectSpread(_objectSpread({
        color: props.color || conf.color
      }, conf.style), props.style),
      height: computedSize,
      width: computedSize,
      xmlns: "http://www.w3.org/2000/svg"
    }), title && /*#__PURE__*/SP_REACT.createElement("title", null, title), props.children);
  };
  return IconContext !== undefined ? /*#__PURE__*/SP_REACT.createElement(IconContext.Consumer, null, conf => elem(conf)) : elem(DefaultContext);
}

// THIS FILE IS AUTO GENERATED
function FaGamepad (props) {
  return GenIcon({"attr":{"viewBox":"0 0 640 512"},"child":[{"tag":"path","attr":{"d":"M480.07 96H160a160 160 0 1 0 114.24 272h91.52A160 160 0 1 0 480.07 96zM248 268a12 12 0 0 1-12 12h-52v52a12 12 0 0 1-12 12h-24a12 12 0 0 1-12-12v-52H84a12 12 0 0 1-12-12v-24a12 12 0 0 1 12-12h52v-52a12 12 0 0 1 12-12h24a12 12 0 0 1 12 12v52h52a12 12 0 0 1 12 12zm216 76a40 40 0 1 1 40-40 40 40 0 0 1-40 40zm64-96a40 40 0 1 1 40-40 40 40 0 0 1-40 40z"},"child":[]}]})(props);
}

const library = callable("library");
const install = callable("install");
const steamSpec = callable("steam_spec");
const appSpec = callable("app_spec");
const rememberShortcut = callable("remember_shortcut");
// A Steam shortcut for the spec (made once, then reused), and start it.
async function startThroughSteam(key, spec, known) {
    if (spec.type === "error")
        throw new Error(spec.message);
    let appid = spec.appid || known;
    if (!appid) {
        appid = await SteamClient.Apps.AddShortcut(spec.appName, spec.exe, spec.startDir, spec.launchOptions);
        SteamClient.Apps.SetShortcutName(appid, spec.appName);
        SteamClient.Apps.SetShortcutLaunchOptions(appid, spec.launchOptions);
        await rememberShortcut(key, appid);
    }
    // A non-Steam game's id is its app id shifted into the shortcut range.
    SteamClient.Apps.RunGame(String((BigInt(appid) << 32n) | 0x02000000n), "", -1, 100);
}
const say = (title, body) => toaster.toast({ title, body });
const finishInApp = async (shortcuts) => {
    try {
        await startThroughSteam("Decomp Buddy", await appSpec(), shortcuts["Decomp Buddy"]);
    }
    catch (err) {
        say("Decomp Buddy", err.message);
    }
};
function Content() {
    const [lib, setLib] = SP_REACT.useState(null);
    const [q, setQ] = SP_REACT.useState("");
    const [busy, setBusy] = SP_REACT.useState(null);
    const [progress, setProgress] = SP_REACT.useState("");
    const load = async () => setLib(await library());
    SP_REACT.useEffect(() => { load(); const l = addEventListener("db_progress", (m) => setProgress(m)); return () => { removeEventListener("db_progress", l); }; }, []);
    if (!lib)
        return SP_JSX.jsx(DFL.PanelSection, { children: SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.Spinner, {}) }) });
    if (lib.type === "error")
        return SP_JSX.jsxs(DFL.PanelSection, { title: "Decomp Buddy", children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx("div", { children: lib.message }) }), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", onClick: load, children: "Try Again" }) })] });
    const shortcuts = lib.shortcuts || {};
    const play = async (g) => {
        try {
            await startThroughSteam(g.name, await steamSpec(g.name), shortcuts[g.name]);
        }
        catch (err) {
            say(g.title, err.message);
        }
    };
    const get = async (g) => {
        if (busy) {
            say(g.title, "Another game is installing - this one can go next.");
            return;
        }
        setBusy(g.id);
        setProgress("Starting…");
        const r = await install(g.id);
        setBusy(null);
        setProgress("");
        if (!r.ok) {
            say(g.title, r.error || r.message || "Setup didn't finish.");
            return;
        }
        say(g.title, r.games?.some((x) => x.filesNeeded > 0) ? "Installed. It still needs your own game file: press Finish In Decomp Buddy." : "Installed. Press Play.");
        load();
    };
    const found = (lib.catalog || []).filter((g) => !g.installed && (!q || `${g.title} ${g.console}`.toLowerCase().includes(q.toLowerCase()))).slice(0, 25);
    return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsxs(DFL.PanelSection, { title: "Installed", children: [(lib.installed || []).length === 0 && SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx("div", { children: "No games yet. Pick one below." }) }), (lib.installed || []).map((g) => (SP_JSX.jsx(DFL.PanelSectionRow, { children: g.filesNeeded > 0 || !g.playable
                            ? SP_JSX.jsx(DFL.ButtonItem, { layout: "below", label: g.title, description: g.filesNeeded > 0 ? "Needs your own game file" : g.runsHere ? "Not ready yet" : "Built for another computer", onClick: () => finishInApp(shortcuts), children: "Finish In Decomp Buddy" })
                            : SP_JSX.jsx(DFL.ButtonItem, { layout: "below", label: g.title, description: g.console, onClick: () => play(g), children: "Play" }) }, g.name)))] }), SP_JSX.jsxs(DFL.PanelSection, { title: "Get Games", children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.TextField, { label: "Search", value: q, onChange: (e) => setQ(e.target.value) }) }), busy && SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx("div", { children: progress }) }), found.map((g) => (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", label: g.title, description: `${g.console}${g.needsFile ? " · needs your own game file" : ""}`, onClick: () => get(g), children: busy === g.id ? "Installing…" : "Install" }) }, g.id))), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", onClick: () => finishInApp(shortcuts), children: "Open Decomp Buddy" }) })] })] }));
}
var index = definePlugin(() => ({
    name: "Decomp Buddy",
    titleView: SP_JSX.jsx("div", { children: "Decomp Buddy" }),
    content: SP_JSX.jsx(Content, {}),
    icon: SP_JSX.jsx(FaGamepad, {}),
    onDismount() { },
}));

export { index as default };
//# sourceMappingURL=index.js.map
