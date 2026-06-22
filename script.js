/**
 * Opposite (mutually exclusive) SDS switches.
 *
 * "Marcar o gol" and "Estar em posição regular" are opposite states: turning
 * one ON automatically turns the other OFF. Each switch references its
 * counterpart through the `data-opposite` attribute.
 */
document.querySelectorAll(".sds-switch__input[data-opposite]").forEach((input) => {
  input.addEventListener("change", () => {
    if (!input.checked) return;
    const opposite = document.getElementById(input.dataset.opposite);
    if (opposite) opposite.checked = false;
  });
});
