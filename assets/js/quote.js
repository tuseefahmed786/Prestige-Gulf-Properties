const quoteForm = document.getElementById("quoteForm");

if (quoteForm) {
  const stepNodes = Array.from(document.querySelectorAll(".quote-step"));
  const progressNodes = Array.from(document.querySelectorAll(".quote-progress button"));
  const nextButtons = Array.from(document.querySelectorAll("[data-next]"));
  const prevButtons = Array.from(document.querySelectorAll("[data-prev]"));
  const imageInput = document.getElementById("damagePhotos");
  const imagePreview = document.getElementById("uploadPreview");
  const successNode = document.getElementById("successState");

  let currentStep = 0;

  const fieldGroups = [
    ["make", "model", "year", "condition", "mileage"],
    ["services"],
    ["damageDetails", "urgency"],
    ["name", "phone", "email", "emirate"]
  ];

  const readValue = (id) => {
    if (id === "services") {
      const checked = Array.from(quoteForm.querySelectorAll("input[name='services']:checked"));
      return checked.map((item) => item.value);
    }
    const input = quoteForm.querySelector(`#${id}`);
    if (!input) return "";
    return input.value.trim();
  };

  const setError = (id, message) => {
    const err = quoteForm.querySelector(`[data-error='${id}']`);
    if (err) err.textContent = message || "";
  };

  const validateStep = (index) => {
    let valid = true;
    const fields = fieldGroups[index] || [];

    fields.forEach((field) => setError(field, ""));

    fields.forEach((field) => {
      const value = readValue(field);
      if (field === "services") {
        if (!Array.isArray(value) || value.length === 0) {
          setError(field, "Select at least one service.");
          valid = false;
        }
        return;
      }

      if (!value) {
        setError(field, "This field is required.");
        valid = false;
        return;
      }

      if (field === "email" && !/^\S+@\S+\.\S+$/.test(value)) {
        setError(field, "Enter a valid email address.");
        valid = false;
      }

      if (field === "phone" && value.length < 8) {
        setError(field, "Enter a valid phone number.");
        valid = false;
      }
    });

    return valid;
  };

  const updateStepUI = () => {
    stepNodes.forEach((step, index) => {
      step.classList.toggle("active", index === currentStep);
    });

    progressNodes.forEach((item, index) => {
      item.classList.toggle("active", index <= currentStep);
    });

    if (currentStep === 4) {
      fillReview();
    }
  };

  const fillReview = () => {
    const reviewList = document.getElementById("reviewList");
    if (!reviewList) return;

    const services = readValue("services");
    const values = [
      ["Vehicle", `${readValue("make")} ${readValue("model")} (${readValue("year")})`],
      ["Condition", `${readValue("condition")} | ${readValue("mileage")} km`],
      ["Requested Services", Array.isArray(services) ? services.join(", ") : ""],
      ["Damage & Urgency", `${readValue("damageDetails")} | ${readValue("urgency")}`],
      ["Contact", `${readValue("name")} | ${readValue("phone")} | ${readValue("email")}`],
      ["Location", readValue("emirate")]
    ];

    reviewList.innerHTML = values
      .map(([label, value]) => `<li><strong>${label}:</strong><br>${value || "-"}</li>`)
      .join("");
  };

  nextButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (currentStep < 4 && !validateStep(currentStep)) return;
      currentStep = Math.min(currentStep + 1, 4);
      updateStepUI();
    });
  });

  prevButtons.forEach((button) => {
    button.addEventListener("click", () => {
      currentStep = Math.max(currentStep - 1, 0);
      updateStepUI();
    });
  });

  if (imageInput && imagePreview) {
    imageInput.addEventListener("change", () => {
      imagePreview.innerHTML = "";
      const files = Array.from(imageInput.files || []).slice(0, 6);
      files.forEach((file) => {
        if (!file.type.startsWith("image/")) return;
        const img = document.createElement("img");
        img.alt = "Uploaded damage photo";
        img.src = URL.createObjectURL(file);
        imagePreview.appendChild(img);
      });
    });
  }

  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validateStep(3)) {
      currentStep = 3;
      updateStepUI();
      return;
    }

    const fd = new FormData(quoteForm);
    const payload = {
      make: fd.get("make"),
      model: fd.get("model"),
      year: fd.get("year"),
      condition: fd.get("condition"),
      mileage: fd.get("mileage"),
      services: fd.getAll("services"),
      damageDetails: fd.get("damageDetails"),
      urgency: fd.get("urgency"),
      name: fd.get("name"),
      phone: fd.get("phone"),
      email: fd.get("email"),
      emirate: fd.get("emirate")
    };

    const text = [
      "Quote Request - UAE Car Refurbishment",
      `Vehicle: ${payload.make} ${payload.model} (${payload.year})`,
      `Condition: ${payload.condition}`,
      `Mileage: ${payload.mileage} km`,
      `Services: ${payload.services.join(", ")}`,
      `Damage Details: ${payload.damageDetails}`,
      `Urgency: ${payload.urgency}`,
      `Contact: ${payload.name} | ${payload.phone} | ${payload.email}`,
      `Location: ${payload.emirate}`
    ].join("\n");

    const mailLink = `mailto:quotes@uaerefurb.ae?subject=${encodeURIComponent("New Quote Request")}&body=${encodeURIComponent(text)}`;
    window.open(mailLink, "_blank");

    if (successNode) {
      successNode.style.display = "block";
      successNode.textContent = "Thank you. Our team will contact you shortly with a quote.";
    }

    quoteForm.reset();
    if (imagePreview) imagePreview.innerHTML = "";
    currentStep = 0;
    updateStepUI();
  });

  updateStepUI();
}
