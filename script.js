const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const { value, action } = button.dataset;

    action === "clear" ? display.value = ""
    : action === "delete" ? display.value = display.value.slice(0, -1)
    : action === "calculate" ? 
        display.value = (() => {
          try { return eval(display.value.replace("÷", "/").replace("×", "*")); }
          catch { return "Erro"; }
        })()
    : value ? display.value += value
    : null;
  });
});
