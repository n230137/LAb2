const services = [
  {name:"Birthday Bash Décor",category:"Decor",price:3999,icon:"🎈",image:"https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=900&q=80",description:"A cheerful themed backdrop, balloon styling and cake-table setup."},
  {name:"Dream Wedding Styling",category:"Decor",price:14999,icon:"💐",image:"https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80",description:"Elegant stage accents, floral details and coordinated venue décor."},
  {name:"Baby Shower Bliss",category:"Special",price:6999,icon:"🧸",image:"https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=900&q=80",description:"Soft colours, a welcome corner and sweet photo-ready details."},
  {name:"Corporate Event Planning",category:"Planning",price:9999,icon:"🎤",image:"https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=900&q=80",description:"Event schedule, guest-flow planning and vendor coordination."},
  {name:"Proposal Surprise Setup",category:"Special",price:4999,icon:"💍",image:"https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",description:"A romantic personalised setting for a special question."},
  {name:"Festive Party Styling",category:"Decor",price:5999,icon:"🎊",image:"https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=80",description:"Bright festive décor, entrance styling and celebration corners."},
  {name:"Complete Event Coordination",category:"Planning",price:11999,icon:"📋",image:"https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80",description:"Planning support, timeline management and on-the-day coordination."},
  {name:"Photo Booth Corner",category:"Special",price:3499,icon:"📸",image:"https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=900&q=80",description:"A fun themed photo spot with props and a decorative backdrop."}
];

let enquiryCount = 0;
const serviceGrid = document.getElementById("serviceGrid");
const cartCount = document.getElementById("cartCount");
const cartMessage = document.getElementById("cartMessage");

function renderServices(filter = "All") {
  serviceGrid.innerHTML = "";
  const visibleServices = services.filter(service => filter === "All" || service.category === filter);
  for (const service of visibleServices) {
    const card = document.createElement("article");
    card.className = "service-card";
    card.innerHTML = `
      <div class="service-art"><img src="${service.image}" alt="${service.name} event decoration photography" loading="lazy"></div>
      <div class="service-content">
        <div class="service-meta"><span class="category">${service.category}</span><span class="price">From ₹${service.price.toLocaleString("en-IN")}</span></div>
        <h3>${service.name}</h3><p>${service.description}</p>
        <div class="service-bottom"><span class="muted">Customisable</span><button class="add-button" type="button">Add to enquiry +</button></div>
      </div>`;
    card.querySelector("button").addEventListener("click", () => {
      enquiryCount += 1;
      cartCount.textContent = enquiryCount;
      cartMessage.textContent = `${service.name} added to your enquiry list. Mention it in the contact form!`;
    });
    serviceGrid.appendChild(card);
  }
}

renderServices();

document.querySelectorAll(".filter-button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    renderServices(button.dataset.filter);
  });
});

const hour = new Date().getHours();
const greeting = hour < 12 ? "Good morning! A bright day for a beautiful celebration." :
  hour < 17 ? "Good afternoon! Ready to plan something wonderful?" :
  "Good evening! Let's make your next celebration shine!";
document.getElementById("greeting").textContent = greeting;
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const darkMode = document.body.classList.contains("dark");
  document.getElementById("themeToggle").textContent = darkMode ? "☀" : "☾";
  document.getElementById("themeToggle").setAttribute("aria-label", darkMode ? "Switch to light theme" : "Switch to dark theme");
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

const backTop = document.getElementById("backTop");
window.addEventListener("scroll", () => {
  backTop.classList.toggle("visible", window.scrollY > 300);
});
backTop.addEventListener("click", () => window.scrollTo({top: 0, behavior: "smooth"}));

document.querySelectorAll("[data-confirm]").forEach(link => {
  link.addEventListener("click", event => {
    if (!confirm(link.dataset.confirm)) event.preventDefault();
  });
});

const ORDERS_KEY = "partyPopsOrders";
const form = document.getElementById("enquiryForm");
const orderList = document.getElementById("orderList");

function getOrders() {
  try { return JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]"); }
  catch { return []; }
}

function renderOrders() {
  const orders = getOrders();
  if (!orders.length) {
    orderList.innerHTML = '<p class="muted">No enquiries received yet.</p>';
    return;
  }
  orderList.innerHTML = orders.map(order => `
    <article class="order-card">
      <div class="order-card-top"><b>${escapeHTML(order.name)}</b><span>${escapeHTML(order.status)}</span></div>
      <p><b>Event:</b> ${escapeHTML(order.eventType)} · <b>Service:</b> ${escapeHTML(order.service)}</p>
      <p><b>Date:</b> ${escapeHTML(order.date || "Not specified")} · <b>Email:</b> ${escapeHTML(order.email)}</p>
      <p>${escapeHTML(order.message)}</p>
      <small>Received: ${escapeHTML(order.createdAt)}</small>
      <button type="button" class="order-done" data-order-id="${order.id}">${order.status === "Completed" ? "Mark pending" : "Mark completed"}</button>
    </article>`).join("");
  orderList.querySelectorAll(".order-done").forEach(button => {
    button.addEventListener("click", () => {
      const updated = getOrders().map(order => order.id === button.dataset.orderId
        ? {...order, status: order.status === "Completed" ? "New" : "Completed"} : order);
      localStorage.setItem(ORDERS_KEY, JSON.stringify(updated));
      renderOrders();
    });
  });
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[character]);
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let valid = true;

  document.getElementById("nameError").textContent = "";
  document.getElementById("emailError").textContent = "";
  document.getElementById("messageError").textContent = "";
  document.getElementById("formStatus").textContent = "";

  if (name.length < 3) {
    document.getElementById("nameError").textContent = "Please enter at least 3 characters.";
    valid = false;
  }
  if (!emailPattern.test(email)) {
    document.getElementById("emailError").textContent = "Please enter a valid email address.";
    valid = false;
  }
  if (message.length < 10) {
    document.getElementById("messageError").textContent = "Please enter at least 10 characters.";
    valid = false;
  }
  if (valid) {
    const order = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      name, email, message,
      eventType: document.getElementById("eventType").value,
      service: document.getElementById("serviceChoice").value,
      date: document.getElementById("eventDate").value,
      status: "New",
      createdAt: new Date().toLocaleString()
    };
    const orders = getOrders();
    orders.unshift(order);
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    renderOrders();
    document.getElementById("formStatus").textContent = `Thanks, ${name}! Your enquiry has been saved in the owner order inbox below.`;
    alert("Your enquiry has been placed successfully!");
    form.reset();
  }
});

document.getElementById("clearOrders").addEventListener("click", () => {
  if (confirm("Delete all enquiries saved in this browser?")) {
    localStorage.removeItem(ORDERS_KEY);
    renderOrders();
  }
});
renderOrders();

// One unobtrusive welcome alert for the lab requirement.
window.addEventListener("load", () => {
  if (!sessionStorage.getItem("partyPopsWelcomed")) {
    alert("Welcome to Party Pops! Let's make every moment pop.");
    sessionStorage.setItem("partyPopsWelcomed", "yes");
  }
});
