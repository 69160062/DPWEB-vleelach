$(function () {
  function parseIntNonNeg(val) {
    const s = String(val).trim();
    if (!/^\d+$/.test(s)) return null;
    const n = Number(s);
    return Number.isSafeInteger(n) && n >= 0 ? n : null;
  }

  $("#calc-form").on("submit", function (e) {
    e.preventDefault();
    const a = parseIntNonNeg($("#left-num").val());
    const b = parseIntNonNeg($("#right-num").val());
    const op = $("#operator").val();

    if (a === null || b === null) {
      alert("Error :(");
      return;
    }
    if ((op === "/" || op === "%") && b === 0) {
      alert("It's over 9000!");
      return;
    }

    let res;
    if (op === "+") res = a + b;
    else if (op === "-") res = a - b;
    else if (op === "*") res = a * b;
    else if (op === "/") res = a / b;
    else if (op === "%") res = a % b;

    alert(res);
    console.log(res);
  });

  setInterval(function () {
    alert("Please, use me...");
  }, 30000);
});
