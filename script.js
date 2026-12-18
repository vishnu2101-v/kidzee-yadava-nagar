// IMPORTANT: Replace this with the school's verified WhatsApp number.
const SCHOOL_WHATSAPP = "917799505589";

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "âœ•" : "â˜°";
});

document.querySelectorAll(".main-nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "â˜°";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const whatsappFloat = document.getElementById("whatsappFloat");
whatsappFloat.href = `https://wa.me/${SCHOOL_WHATSAPP}?text=${encodeURIComponent("Hello Kidzee Yadava Nagar, I would like to know more about admissions.")}`;

document.getElementById("enquiryForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const phone = String(form.get("phone")).replace(/\D/g, "");
  if (phone.length < 10 || phone.length > 15) {
    document.getElementById("formStatus").textContent = "Please enter a valid contact number.";
    return;
  }

  const message = [
    "Hello Kidzee Yadava Nagar,",
    "I would like to enquire about admissions.",
    `Parent/Guardian: ${form.get("parentName")}`,
    `Contact: ${form.get("phone")}`,
    `Child's age: ${form.get("childAge")}`,
    `Program: ${form.get("program")}`,
    `Message: ${form.get("message") || "Not provided"}`
  ].join("\n");

  if (SCHOOL_WHATSAPP.includes("X")) {
    document.getElementById("formStatus").textContent =
      "Website setup pending: add the school's verified WhatsApp number in script.js before using this form.";
    return;
  }
  window.open(`https://wa.me/${SCHOOL_WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  document.getElementById("formStatus").textContent = "Your WhatsApp enquiry is ready to send.";
});

const bookingClass = document.getElementById("bookingClass");
const bookingTime = document.getElementById("bookingTime");
const bookingDate = document.getElementById("bookingDate");

// Set the earliest selectable date to today.
const today = new Date();
const localToday = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

bookingDate.min = localToday;

// Create 30-minute visit slots.
function createSlots(startHour, startMinute, endHour, endMinute) {
  const slots = [];

  let current = startHour * 60 + startMinute;
  const end = endHour * 60 + endMinute;

  while (current < end) {
    const hour = Math.floor(current / 60);
    const minute = current % 60;

    const period = hour >= 12 ? "PM" : "AM";
    const displayHour = hour % 12 || 12;
    const displayMinute = String(minute).padStart(2, "0");

    slots.push(
      `${displayHour}:${displayMinute} ${period}`
    );

    current += 30;
  }

  return slots;
}

bookingClass.addEventListener("change", () => {
  const selectedClass = bookingClass.value;
  bookingTime.innerHTML = "";
  bookingTime.disabled = false;

  let slots = [];

  if (selectedClass === "Play School" ||
      selectedClass === "Nursery") {
    slots = createSlots(9, 30, 12, 30);
  } else if (
    selectedClass === "Jr. KG" ||
    selectedClass === "Sr. KG"
  ) {
    slots = createSlots(9, 30, 14, 0);
  } else if (selectedClass === "Daycare") {
    slots = createSlots(9, 30, 15, 30);
  }

  bookingTime.innerHTML =
    '<option value="">Choose your time slot</option>';

  slots.forEach(time => {
    const option = document.createElement("option");
    option.value = time;
    option.textContent = time;
    bookingTime.appendChild(option);
  });
});

document.getElementById("slotBookingForm")
  .addEventListener("submit", event => {
    event.preventDefault();

    const parent = document.getElementById("bookingParent").value.trim();
    const phone = document.getElementById("bookingPhone").value.trim();
    const selectedClass = bookingClass.value;
    const date = bookingDate.value;
    const time = bookingTime.value;

    if (!/^\d{10}$/.test(phone.replace(/\D/g, ""))) {
      document.getElementById("bookingStatus").textContent =
        "Please enter a valid 10-digit contact number.";
      return;
    }

    if (!selectedClass || !date || !time) {
      document.getElementById("bookingStatus").textContent =
        "Please select class, date and time.";
      return;
    }

    const message = [
      "Hello Kidzee Yadava Nagar,",
      "I would like to book a school visit.",
      `Parent Name: ${parent}`,
      `Contact Number: ${phone}`,
      `Class: ${selectedClass}`,
      `Visit Date: ${date}`,
      `Preferred Time: ${time}`
    ].join("\n");

    const whatsappURL =
      `https://wa.me/${SCHOOL_WHATSAPP}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener");

    document.getElementById("bookingStatus").textContent =
      "Your booking request is ready. Please send it on WhatsApp.";
  });


document.getElementById("feesPaymentForm")
  .addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const studentClass = document.getElementById("studentClass").value;
    const amount = Number(document.getElementById("feesAmount").value);
    const status = document.getElementById("paymentStatus");

    if (!name || !studentClass || !Number.isSafeInteger(amount) ||
        amount < 1 || amount > 1000000) {
      status.textContent = "Please enter valid payment details.";
      return;
    }

    const upiId = "8520831533@ibl";
    const payeeName = "Kidzee Yadava Nagar";

    const params = new URLSearchParams({
      pa: upiId,
      pn: payeeName,
      am: amount.toFixed(2),
      cu: "INR",
      tn: `School fees - ${name} - ${studentClass}`
    });

    const upiLink = `upi://pay?${params.toString()}`;

    // Mobile: open UPI payment app
    if (/Android|iPhone|iPad/i.test(navigator.userAgent)) {
      status.textContent = "Opening your UPI payment app...";
      window.location.href = upiLink;
      return;
    }

    // Laptop: show school QR code
    const qrWindow = window.open("", "_blank", "width=500,height=650");

    if (!qrWindow) {
      status.textContent = "Please allow popups for this website and try again.";
      return;
    }

    const qrImageUrl = new URL("images/school-qr.jpg.jpeg", window.location.href).href;

    const safeName = name.replace(/[&<>"']/g, char =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]
    );

    qrWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>School Fees Payment</title>
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <style>
          body { font-family: Arial; text-align: center; padding: 25px; }
          img { width: 260px; max-width: 90%; margin: 20px auto; }
          h2 { color: #244b73; }
        </style>
      </head>
      <body>
        <h2>Kidzee Yadava Nagar</h2>
        <h3>School Fees Payment</h3>
        <p>Student: ${safeName}</p>
        <p>Class: ${studentClass}</p>
        <h2>Amount: ₹${amount}</h2>
        <img src="${qrImageUrl}" alt="School UPI QR Code">
        <p>Scan this QR code using any UPI app.</p>
        <p>Enter ₹${amount} if the amount is not filled automatically.</p>
        <p>Please verify the recipient name before paying.</p>
      </body>
      </html>
    `);

    qrWindow.document.close();
    status.textContent = "Your payment QR code is ready.";
  });

// =====================================
// PROGRAM DETAILS POPUP
// =====================================

(function () {
  const programDetails = {
    "Playgroup": {
      timing: "9:30 AM – 12:30 PM",
      activities: [
        "Fun learning through play",
        "Colours, shapes and sounds",
        "Songs, stories and group activities"
      ]
    },
    "Nursery": {
      timing: "9:30 AM – 12:30 PM",
      activities: [
        "Early language development",
        "Creative art and craft",
        "Stories, rhymes and activities"
      ]
    },
    "Kindergarten": {
      timing: "9:30 AM – 2:00 PM",
      activities: [
        "Early reading and writing skills",
        "Numbers and basic concepts",
        "Creative and activity-based learning"
      ]
    },
    "Daycare": {
      timing: "9:30 AM – 3:30 PM",
      activities: [
        "Caring and supervised environment",
        "Play and indoor activities",
        "Stories and creative activities"
      ]
    }
  };

  const style = document.createElement("style");
  style.textContent = `
    .program-modal {
      display: none;
      position: fixed;
      inset: 0;
      z-index: 9999;
      background: rgba(25, 30, 45, .75);
      padding: 20px;
      align-items: center;
      justify-content: center;
    }
    .program-modal.active { display: flex; }
    .program-modal-box {
      background: white;
      width: 100%;
      max-width: 620px;
      max-height: 90vh;
      overflow-y: auto;
      border-radius: 22px;
      position: relative;
      padding: 22px;
    }
    .program-modal-box img {
      width: 100%;
      height: 250px;
      object-fit: cover;
      border-radius: 15px;
    }
    .program-modal-box h2 {
      margin: 18px 0 8px;
      color: #51448d;
    }
    .program-modal-box p,
    .program-modal-box li {
      line-height: 1.7;
      color: #626477;
    }
    .program-modal-box h3 {
      margin-bottom: 8px;
      color: #51448d;
    }
    .program-modal-close {
      position: absolute;
      top: 12px;
      right: 12px;
      border: 0;
      background: white;
      border-radius: 50%;
      width: 38px;
      height: 38px;
      font-size: 24px;
      cursor: pointer;
    }
    .program-modal-enquiry {
      display: inline-block;
      margin-top: 12px;
      padding: 12px 22px;
      border-radius: 25px;
      background: #51448d;
      color: white;
      text-decoration: none;
      font-weight: bold;
    }
    @media(max-width:500px) {
      .program-modal-box { padding: 15px; }
      .program-modal-box img { height: 190px; }
    }
  `;
  document.head.appendChild(style);

  const modal = document.createElement("div");
  modal.className = "program-modal";
  modal.innerHTML = `
    <div class="program-modal-box" role="dialog"
         aria-modal="true" aria-labelledby="programModalTitle">
      <button class="program-modal-close" aria-label="Close">&times;</button>
      <img id="programModalImage" src="" alt="Program photo">
      <h2 id="programModalTitle"></h2>
      <p id="programModalDescription"></p>
      <h3>Class Timings</h3>
      <p id="programModalTiming"></p>
      <h3>Learning Activities</h3>
      <ul id="programModalActivities"></ul>
      <a class="program-modal-enquiry" href="#admissions">
        Enquire for Admission
      </a>
    </div>
  `;
  document.body.appendChild(modal);

  document.querySelectorAll(".program-card").forEach(card => {
    const link = card.querySelector("a");
    if (!link) return;

    link.addEventListener("click", function (event) {
      event.preventDefault();

      const title = card.querySelector("h3")?.textContent.trim();
      const details = programDetails[title];
      const image = card.querySelector(".program-photo");
      const description = card.querySelector("p");

      if (!details || !image) return;

      document.getElementById("programModalTitle").textContent = title;
      document.getElementById("programModalImage").src = image.src;
      document.getElementById("programModalImage").alt = title;
      document.getElementById("programModalDescription").textContent =
        description ? description.textContent : "";

      document.getElementById("programModalTiming").textContent =
        details.timing;

      const list = document.getElementById("programModalActivities");
      list.replaceChildren();

      details.activities.forEach(activity => {
        const item = document.createElement("li");
        item.textContent = activity;
        list.appendChild(item);
      });

      modal.classList.add("active");
      document.body.style.overflow = "hidden";
    });
  });

  function closeProgramModal() {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }

  modal.querySelector(".program-modal-close")
    .addEventListener("click", closeProgramModal);

  modal.addEventListener("click", function (event) {
    if (event.target === modal) closeProgramModal();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeProgramModal();
  });

  modal.querySelector(".program-modal-enquiry")
    .addEventListener("click", closeProgramModal);
})();
