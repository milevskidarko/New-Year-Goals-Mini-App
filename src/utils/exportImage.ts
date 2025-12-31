import html2canvas from "html2canvas";

export const exportElementAsImage = async (
  element: HTMLElement,
  fileName = "goal-card.png"
) => {
  const original = {
    background: element.style.background,
    color: element.style.color,
    opacity: element.style.opacity,
  };
  element.style.background = "#fff";
  element.style.color = "#111";
  element.style.opacity = "1";
  const all = element.querySelectorAll("*");
  const originals: {
    el: HTMLElement;
    color: string;
    opacity: string;
    background: string;
  }[] = [];
  all.forEach((el) => {
    const htmlEl = el as HTMLElement;
    originals.push({
      el: htmlEl,
      color: htmlEl.style.color,
      opacity: htmlEl.style.opacity,
      background: htmlEl.style.background,
    });
    htmlEl.style.color = "#111";
    htmlEl.style.opacity = "1";
    if (htmlEl.tagName === "DIV" || htmlEl.tagName === "SPAN") {
      htmlEl.style.background = "transparent";
    }
  });
  const canvas = await html2canvas(element, { backgroundColor: "#fff" });
  element.style.background = original.background;
  element.style.color = original.color;
  element.style.opacity = original.opacity;
  originals.forEach(({ el, color, opacity, background }) => {
    el.style.color = color;
    el.style.opacity = opacity;
    el.style.background = background;
  });
  const dataUrl = canvas.toDataURL("image/png");
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = fileName;
  link.click();
};
