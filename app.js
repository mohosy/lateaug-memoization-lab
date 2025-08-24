const ui = document.getElementById("ui");
const out = document.getElementById("out");

ui.innerHTML =
  '<input id="n" type="number" min="1" max="42" value="25" />' +
  '<button id="naive">Fib Naive</button>' +
  '<button id="memo">Fib Memoized</button>';

function fibNaive(n, counter) {
  counter.calls++;
  if (n <= 1) return n;
  return fibNaive(n - 1, counter) + fibNaive(n - 2, counter);
}

function fibMemo(n, memo, counter) {
  counter.calls++;
  if (n in memo) return memo[n];
  memo[n] = fibMemo(n - 1, memo, counter) + fibMemo(n - 2, memo, counter);
  return memo[n];
}

function run(mode) {
  const n = Number(document.getElementById("n").value || 0);
  if (n < 0 || n > 42) {
    out.textContent = "Pick n between 0 and 42.";
    return;
  }

  if (mode === "naive") {
    const counter = { calls: 0 };
    const t0 = performance.now();
    const v = fibNaive(n, counter);
    const dt = (performance.now() - t0).toFixed(2);
    out.textContent = `Naive fib(${n}) = ${v}\nCalls: ${counter.calls}\nTime: ${dt}ms`;
  } else {
    const counter = { calls: 0 };
    const memo = { 0: 0, 1: 1 };
    const t0 = performance.now();
    const v = fibMemo(n, memo, counter);
    const dt = (performance.now() - t0).toFixed(2);
    out.textContent = `Memo fib(${n}) = ${v}\nCalls: ${counter.calls}\nTime: ${dt}ms\nMemo entries: ${Object.keys(memo).length}`;
  }
}

ui.addEventListener("click", (e) => {
  if (e.target.id === "naive") run("naive");
  if (e.target.id === "memo") run("memo");
});

run("memo");
