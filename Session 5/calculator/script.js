let result = "";

const OPS = new Set(["+", "-", "*", "/", "%"]);

function tryEvaluate(expr) {
    let e = expr.replace(/\s+/g, "").replace(/[+\-*/%]+$/, "");
    if (!e || !/^[\d+\-*/%.]+$/.test(e)) return null;
    try {
        const v = Function('"use strict"; return (' + e + ")")();
        if (typeof v === "number" && Number.isFinite(v)) return v;
    } catch (_) {
       
    }
    return null;
}

function formatNumericDisplay(str) {
    if (!/^-?\d*\.?\d*$/.test(str)) return str;
    const neg = str.startsWith("-");
    let s = neg ? str.slice(1) : str;
    const hasDot = s.includes(".");
    const parts = s.split(".");
    const intRaw = parts[0] === "" ? (hasDot && parts[1] !== undefined ? "0" : "") : parts[0];
    const decRaw = parts.length > 1 ? parts.slice(1).join(".") : undefined;
    if (intRaw === "" && !hasDot) return neg ? "-" : "0";
    const intFmt = intRaw === "" ? "0" : intRaw.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    let out = (neg ? "-" : "") + intFmt;
    if (hasDot) out += "." + (decRaw !== undefined ? decRaw : "");
    return out;
}

function formatNumber(n) {
    if (typeof n !== "number" || !Number.isFinite(n)) return String(n);
    if (Math.abs(n) >= 1e15 || (Math.abs(n) < 1e-6 && n !== 0)) return String(n);
    return n.toLocaleString("en-US", {
        useGrouping: true,
        maximumFractionDigits: 16,
    });
}


function formatExprForDisplay(raw) {
    return raw
        .trim()
        .split(/\s+/)
        .map((t) => {
            if (t === "*") return "×";
            if (t === "/") return "÷";
            if (t === "-") return "−";
            if (t === "+") return "+";
            if (t === "%") return "%";
            if (/^-?\d*\.?\d*$/.test(t)) return formatNumericDisplay(t);
            return t;
        })
        .join("");
}

function getSubDisplay() {
    const t = result.trim();
    if (!t || t === "Error") return "";
    const tokens = t.split(/\s+/);
    if (tokens.length < 2) return "";
    return formatExprForDisplay(t);
}

function getMainDisplay() {
    const t = result.trim();
    if (!t) return formatNumericDisplay("0");
    if (t === "Error") return "Error";
    const tokens = t.split(/\s+/);
    const last = tokens[tokens.length - 1];

    if (OPS.has(last)) {
        const prefix = tokens.slice(0, -1).join(" ");
        const v = tryEvaluate(prefix);
        if (v !== null) return formatNumber(v);
        return formatNumericDisplay("0");
    }

    const v = tryEvaluate(t);
    if (v !== null) return formatNumber(v);

    if (/^-?\d*\.?\d*$/.test(last)) return formatNumericDisplay(last);
    return formatNumericDisplay("0");
}

function updateDisplay() {
    const sub = document.getElementById("display-sub");
    const main = document.getElementById("display-main");
    sub.textContent = getSubDisplay();
    main.textContent = getMainDisplay();
}

function clearAll() {
    result = "";
    updateDisplay();
}

function clearLast() {
    if (result === "Error") {
        clearAll();
        return;
    }
    result = result.slice(0, -1);
    updateDisplay();
}

function appendDigit(d) {
    if (result === "Error") result = "";
    result += d;
    updateDisplay();
}

function appendOp(op) {
    if (result === "Error") result = "";
    result = result.replace(/\s+$/, "");
    if (result === "") return;
    result = result.replace(/\s*[+\-*/%]\s*$/, "");
    result += " " + op + " ";
    updateDisplay();
}

function appendDot() {
    if (result === "Error") result = "";
    const parts = result.trim().split(/\s+/);
    const current = parts[parts.length - 1] || "";
    if (current.includes(".")) return;
    if (current === "" || OPS.has(current)) {
        result += "0.";
    } else {
        result += ".";
    }
    updateDisplay();
}

function toggleSign() {
    if (result === "Error") {
        clearAll();
        return;
    }
    result = result.replace(/(-?\d+\.?\d*)\s*$/, (_, n) => String(-parseFloat(n)));
    updateDisplay();
}

function equals() {
    if (result === "Error" || result.trim() === "") return;
    let expr = result.replace(/\s+/g, "");
    expr = expr.replace(/[+\-*/%]+$/, "");
    if (expr === "") return;
    if (!/^[\d+\-*/%.]+$/.test(expr)) {
        result = "Error";
        updateDisplay();
        return;
    }
    try {
        const value = Function('"use strict"; return (' + expr + ")")();
        if (typeof value !== "number" || !Number.isFinite(value)) {
            result = "Error";
        } else {
            result = String(value);
        }
    } catch (e) {
        result = "Error";
    }
    updateDisplay();
}

updateDisplay();
