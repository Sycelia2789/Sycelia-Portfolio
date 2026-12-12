// Behaviour for Contact.astro (moved out of the component so the Astro and Next builds share it).
const LABEL = {
  idle: "M’envoyer un message 😊",
  loading: "Envoi en cours…",
  success: "Message envoyé",
  error: "Envoi impossible — réessayez",
} as const;
document.querySelectorAll<HTMLFormElement>("[data-contact-form]").forEach((form) => {
  const btn = form.querySelector<HTMLButtonElement>(".submit")!;
  const label = btn.querySelector<HTMLElement>("[data-label]")!;
  let state: keyof typeof LABEL = "idle";
  const idleClass = () => (form.checkValidity() ? "submit" : "submit is-disabled");
  const set = (s: keyof typeof LABEL) => {
    state = s;
    btn.className = s === "idle" ? idleClass() : `submit is-${s}`;
    btn.disabled = s === "loading";
    label.textContent = LABEL[s];
  };
  form.addEventListener("input", () => state === "idle" && (btn.className = idleClass()));
  btn.className = idleClass();
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (state === "loading" || state === "success" || !form.reportValidity()) return;
    set("loading");
    try {
      const body = new URLSearchParams();
      new FormData(form).forEach((value, key) => {
        if (typeof value === "string") body.append(key, value);
      });
      const response = await fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!response.ok) throw new Error(`Netlify form submission failed (${response.status})`);
      set("success");
      form.reset();
      window.setTimeout(() => set("idle"), 4000);
    } catch (error) {
      console.error("Contact form submission failed", error);
      set("error");
    }
  });
});

export {};
