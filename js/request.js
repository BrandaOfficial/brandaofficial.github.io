(() => {
  const form = document.getElementById("request-form");
  if (!form) return;
  const status = document.getElementById("form-status");
  const button = form.querySelector('button[type="submit"]');
  const api = (window.SITE_CONFIG?.apiBaseUrl || "").replace(/\/$/, "");
  const t = {
    fa: {
      demo: "فرم معتبر است، اما هنوز به سرور متصل نیست و اطلاعاتی ارسال یا ذخیره نشد. برای ثبت واقعی درخواست باید API راه‌اندازی شود.",
      sending: "در حال ارسال درخواست...", success: "درخواست شما ثبت شد. کد پیگیری: ",
      failed: "ارسال درخواست انجام نشد. لطفاً بعداً دوباره تلاش کنید."
    },
    en: {
      demo: "The form is valid, but no API is connected yet. Nothing was sent or stored. Deploy the backend before accepting real submissions.",
      sending: "Submitting your request...", success: "Your request was received. Reference: ",
      failed: "Your request could not be submitted. Please try again later."
    }
  };
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    if (!api) {
      status.textContent = t[document.documentElement.lang === "en" ? "en" : "fa"].demo;
      status.dataset.state = "notice";
      return;
    }
    const v = Object.fromEntries(new FormData(form).entries());
    button.disabled = true;
    const lang = document.documentElement.lang === "en" ? "en" : "fa";
    status.textContent = t[lang].sending;
    status.dataset.state = "pending";
    try {
      const response = await fetch(`${api}/api/v1/requests`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: v.name, phone: v.phone, email: v.email || "",
          category: v.category, subject: v.subject, details: v.details,
          consent: document.getElementById("consent").checked
        })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result?.error?.message || "Request failed");
      status.textContent = t[lang].success + result.data.referenceCode;
      status.dataset.state = "success";
      form.reset();
    } catch {
      status.textContent = t[lang].failed;
      status.dataset.state = "error";
    } finally { button.disabled = false; }
  });
})();
