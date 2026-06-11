const state = {
  view: "home",
  quantity: 1,
  selectedMealId: "nasi-ayam",
  selectedPayment: "E-wallet",
  unread: 0,
  rewardPoints: 100,
  latestOrder: {
    orderNumber: "EZ1048",
    cafeteria: "Kolej Bendahara Cafeteria",
    meal: "Grilled Chicken Rice Bowl",
    pickupTime: "12:30 PM",
    readyTime: "12:45 PM",
    total: 9.5,
    paymentMethod: "E-wallet",
    status: "Preparing",
  },
  orders: [
    {
      title: "Grilled Chicken Rice Bowl",
      detail: "Collected at Kolej Bendahara Cafeteria, 12:30 PM",
      total: 9.5,
      calories: 620,
      points: 10,
      status: "Collected",
    },
    {
      title: "Mee Goreng Mamak",
      detail: "Collected at Dewan Makan Anggerik, yesterday",
      total: 6.5,
      calories: 710,
      points: 7,
      status: "Collected",
    },
  ],
  messages: [
    {
      title: "Lunch preorder reminder",
      detail: "Preorder before 10:30 AM to skip the queue today.",
      time: "Now",
    },
    {
      title: "Weekly plan updated",
      detail: "Friday menu now includes ayam masak merah with rice.",
      time: "9:15 AM",
    },
    {
      title: "Pickup reminder",
      detail: "Your next meal pickup is at Kolej Bendahara Cafeteria.",
      time: "Yesterday",
    },
  ],
};

const healthTracker = {
  calorieGoal: 1800,
  consumed: 1270,
  remaining: 530,
  burned: 220,
  steps: 6840,
  distance: 4.8,
  macros: {
    protein: 72,
    carbs: 168,
    fat: 42,
  },
  integrations: ["Google Fit", "Apple Health", "Smartwatch sync"],
};

const cafeterias = [
  {
    name: "Kolej Bendahara Cafeteria",
    menu: "Rice bowls, grilled chicken, iced tea",
    eta: "Open - Medium Crowd",
    rating: "4.0",
    distance: "200 m",
    image: "gambers ent/cafe1.png",
  },
  {
    name: "Block A Cafeteria",
    menu: "Malay lunch sets, noodles, kuih",
    eta: "Open - Busy",
    rating: "4.5",
    distance: "350 m",
    image: "gambers ent/cafe2.png",
  },
  {
    name: "Faculty Kiosk",
    menu: "Sandwiches, coffee, quick snacks",
    eta: "Open - Low Crowd",
    rating: "4.5",
    distance: "420 m",
    image: "gambers ent/kiosk.png",
  },
  {
    name: "Seremban Student Centre",
    menu: "Mixed rice, western grill, vegetarian meals",
    eta: "Open - Medium Crowd",
    rating: "4.7",
    distance: "650 m",
    image: "gambers ent/student centre.png",
  },
];

const meals = [
  {
    id: "nasi-ayam",
    name: "Grilled Chicken Rice Bowl",
    price: 9.5,
    cafe: "Kolej Melati Cafe",
    tag: "Best seller",
    tags: ["High Protein", "Balanced Meal"],
    calories: 620,
    nutrition: { protein: 42, carbs: 64, fat: 18 },
    image: "Grilled_Chicken_Souvlaki_Rice.jpg",
    description: "Steamed rice, grilled chicken, vegetables, and sambal dip.",
  },
  {
    id: "mee-goreng",
    name: "Mee Goreng Mamak",
    price: 6.5,
    cafe: "Dewan Makan Anggerik",
    tag: "Budget meal",
    tags: ["Budget Meal", "Energy Boost"],
    calories: 710,
    nutrition: { protein: 21, carbs: 92, fat: 24 },
    image: "Mee_Goreng_Mamak2.png",
    description: "Spiced fried noodles with egg, tofu, greens, and lime.",
  },
  {
    id: "wrap",
    name: "Chicken Wrap Set",
    price: 8.9,
    cafe: "Faculty Kiosk",
    tag: "Quick pickup",
    tags: ["Balanced Meal", "Quick Pickup"],
    calories: 540,
    nutrition: { protein: 29, carbs: 55, fat: 17 },
    image: "Chicken_Wrap_Set.jpg",
    description: "Grilled chicken wrap with wedges and mineral water.",
  },
  {
    id: "veggie",
    name: "Vegetarian Bento",
    price: 8.0,
    cafe: "Student Centre Food Court",
    tag: "Meat-free",
    tags: ["Low Calorie", "Balanced Meal"],
    calories: 460,
    nutrition: { protein: 18, carbs: 58, fat: 12 },
    image: "vegetarian_bento_box.jpg",
    description: "Rice, tofu, broccoli, carrots, and sweet soy glaze.",
  },
];

const weekPlan = {
  dailyCalorieTarget: 1800,
  weeklyBudget: 60,
  estimatedSpending: 47.4,
  remainingBudget: 12.6,
  days: [
    {
      day: "Mon",
      meals: [
        { slot: "Breakfast", name: "Oat banana cup", calories: 310, price: 4.5 },
        { slot: "Lunch", name: "Grilled Chicken Rice Bowl", calories: 620, price: 9.5 },
        { slot: "Dinner", name: "Vegetarian Bento", calories: 460, price: 8.0 },
      ],
    },
    {
      day: "Tue",
      meals: [
        { slot: "Breakfast", name: "Egg sandwich", calories: 360, price: 5.0 },
        { slot: "Lunch", name: "Chicken Wrap Set", calories: 540, price: 8.9 },
        { slot: "Dinner", name: "Clear soup noodles", calories: 430, price: 6.5 },
      ],
    },
    {
      day: "Wed",
      meals: [
        { slot: "Breakfast", name: "Nasi lemak mini", calories: 420, price: 4.5 },
        { slot: "Lunch", name: "Mee Goreng Mamak", calories: 710, price: 6.5 },
        { slot: "Dinner", name: "Fruit yogurt bowl", calories: 320, price: 4.0 },
      ],
    },
  ],
};

const runnerJobs = [
  {
    id: "EZ1042",
    pickup: "Kolej Bendahara Cafeteria",
    delivery: "Block A Lecture Hall",
    distance: "450 m",
    walkingTime: "6 min",
    points: 18,
    route: "Main walkway -> Library corner -> Block A lobby",
  },
  {
    id: "EZ1043",
    pickup: "Faculty Kiosk",
    delivery: "Seremban Library",
    distance: "620 m",
    walkingTime: "9 min",
    points: 22,
    route: "Faculty corridor -> Student square -> Library counter",
  },
];

const orderSteps = ["Order Placed", "Preparing", "Ready for Pickup"];

const views = {
  home: "homeScreen",
  cafeterias: "cafeteriasScreen",
  preorder: "preorderScreen",
  weekly: "weeklyScreen",
  calorie: "calorieScreen",
  rewards: "rewardsScreen",
  runner: "runnerScreen",
  orderStatus: "orderStatusScreen",
  catering: "cateringScreen",
  history: "historyScreen",
  profile: "profileScreen",
  inbox: "inboxScreen",
  settings: "settingsScreen",
};

const navViews = new Set(["home", "history", "profile", "inbox", "settings"]);

const currency = new Intl.NumberFormat("en-MY", {
  style: "currency",
  currency: "MYR",
});

function formatPrice(amount) {
  return currency.format(amount).replace("MYR", "RM");
}

function getSelectedMeal() {
  return meals.find((meal) => meal.id === state.selectedMealId) || meals[0];
}

function setView(view) {
  state.view = view;
  Object.entries(views).forEach(([key, screenId]) => {
    document.getElementById(screenId).classList.toggle("active", key === view);
  });

  document.querySelectorAll(".nav-item").forEach((item) => {
    const isActive = item.dataset.view === view;
    item.classList.toggle("active", isActive);
    if (isActive) {
      item.setAttribute("aria-current", "page");
    } else {
      item.removeAttribute("aria-current");
    }
  });

  if (view === "inbox") {
    state.unread = 0;
    renderNotificationBadge();
  }

  const activeScreen = document.getElementById(views[view]);
  if (activeScreen) {
    activeScreen.scrollTop = 0;
  }
}

function renderNotificationBadge() {
  const badge = document.getElementById("notificationBadge");
  badge.textContent = state.unread;
  badge.hidden = state.unread === 0;
}

function renderHealthTracker() {
  document.getElementById("calorieGoal").textContent = `${healthTracker.calorieGoal} kcal`;
  document.getElementById("consumedCalories").textContent = `${healthTracker.consumed} kcal`;
  document.getElementById("remainingCalories").textContent = `${healthTracker.remaining} kcal`;
  document.getElementById("burnedCalories").textContent = `${healthTracker.burned} kcal`;
  document.getElementById("stepsCount").textContent = healthTracker.steps.toLocaleString("en-MY");
  document.getElementById("distanceCount").textContent = `${healthTracker.distance} km`;
  document.getElementById("proteinMacro").textContent = `${healthTracker.macros.protein}g`;
  document.getElementById("carbMacro").textContent = `${healthTracker.macros.carbs}g`;
  document.getElementById("fatMacro").textContent = `${healthTracker.macros.fat}g`;
  document.getElementById("healthSyncList").innerHTML = healthTracker.integrations
    .map((integration) => `<span>${integration}</span>`)
    .join("");
}

function renderHomeDashboard() {
  const dashboard = document.getElementById("homeDashboard");
  const nextPickup = state.latestOrder ? state.latestOrder.pickupTime : "No pickup";
  dashboard.innerHTML = `
    <article class="home-stat">
      <span>Next pickup</span>
      <strong>${nextPickup}</strong>
    </article>
    <article class="home-stat">
      <span>Calories left</span>
      <strong>${healthTracker.remaining} kcal</strong>
    </article>
    <article class="home-stat">
      <span>Reward</span>
      <strong>${state.rewardPoints} pts</strong>
    </article>
  `;
}

function renderCurrentOrderCard() {
  const card = document.getElementById("currentOrderCard");
  const order = state.latestOrder;
  if (!order) {
    card.innerHTML = "";
    card.hidden = true;
    return;
  }

  card.hidden = false;
  card.innerHTML = `
    <div>
      <span class="eyebrow">Current Order</span>
      <strong>${order.status} - ${order.meal}</strong>
      <p>${order.cafeteria}</p>
      <small>Pickup ${order.pickupTime} - Ready ${order.readyTime}</small>
    </div>
    <button class="current-order-action" type="button">Track</button>
  `;

  card.querySelector(".current-order-action").addEventListener("click", () => {
    setView("orderStatus");
  });
}

function renderCafeterias(filter = "") {
  const list = document.getElementById("cafeteriaList");
  const normalizedFilter = filter.trim().toLowerCase();
  const visible = cafeterias.filter((cafeteria) => {
    return `${cafeteria.name} ${cafeteria.menu}`.toLowerCase().includes(normalizedFilter);
  });

  list.innerHTML = visible
    .map(
      (cafeteria) => `
        <article class="cafeteria-card product-list-card">
          <img src="${cafeteria.image}" alt="${cafeteria.name}" />
          <div>
            <h2>${cafeteria.name}</h2>
            <p><span class="star">&#9733;</span> ${cafeteria.rating} <span class="reviews">(320)</span></p>
            <span class="status-pill">${cafeteria.eta}</span>
          </div>
          <span class="distance">${cafeteria.distance}</span>
        </article>
      `,
    )
    .join("");
}

function renderMeals() {
  const list = document.getElementById("mealList");
  list.innerHTML = meals
    .map(
      (meal) => `
        <button class="meal-card ${meal.id === state.selectedMealId ? "selected" : ""}" data-meal-id="${meal.id}">
          <div class="meal-top">
            <img class="meal-thumb" src="${meal.image}" alt="${meal.name}" />
            <div class="meal-meta">
              <span class="meal-tag">${meal.tag}</span>
              <h2>${meal.name}</h2>
              <p>${meal.cafe}</p>
            </div>
          </div>
          <p>${meal.description}</p>
          <div class="meal-scan-row">
            <strong>${formatPrice(meal.price)}</strong>
            <span>${meal.calories} kcal</span>
          </div>
          <div class="meal-nutrition">
            <span title="Protein ${meal.nutrition.protein} grams" aria-label="Protein ${meal.nutrition.protein} grams">P ${meal.nutrition.protein}g</span>
            <span title="Carbohydrates ${meal.nutrition.carbs} grams" aria-label="Carbohydrates ${meal.nutrition.carbs} grams">C ${meal.nutrition.carbs}g</span>
            <span title="Fat ${meal.nutrition.fat} grams" aria-label="Fat ${meal.nutrition.fat} grams">F ${meal.nutrition.fat}g</span>
          </div>
          <div class="nutrition-tags">
            ${meal.tags.map((tag, index) => `<span class="${index === 0 ? "primary-tag" : ""}">${tag}</span>`).join("")}
          </div>
        </button>
      `,
    )
    .join("");

  list.querySelectorAll(".meal-card").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedMealId = button.dataset.mealId;
      renderMeals();
      renderOrderSummary();
    });
  });
}

function renderOrderSummary() {
  const meal = getSelectedMeal();
  document.getElementById("selectedMealName").textContent = meal.name;
  document.getElementById("selectedMealPrice").textContent = `${formatPrice(meal.price)} - ${meal.calories} kcal`;
  document.getElementById("quantityOutput").textContent = state.quantity;
  document.getElementById("orderTotal").textContent = formatPrice(meal.price * state.quantity);
  document.getElementById("selectedMealTags").textContent = meal.tags.join(" / ");
}

function renderWeekPlan() {
  const weekGrid = document.getElementById("weekGrid");
  document.getElementById("weeklyCalorieTarget").textContent = `${weekPlan.dailyCalorieTarget} kcal/day`;
  document.getElementById("weeklyBudget").textContent = formatPrice(weekPlan.weeklyBudget);
  document.getElementById("weeklyEstimated").textContent = formatPrice(weekPlan.estimatedSpending);
  document.getElementById("weeklyRemaining").textContent = formatPrice(weekPlan.remainingBudget);
  weekGrid.innerHTML = weekPlan.days
    .map(
      (day) => `
        <article class="plan-day ai-plan-day">
          <span class="day-chip">${day.day}</span>
          <div>
            <h2>AI personalised meals</h2>
            ${day.meals
              .map(
                (meal) => `
                  <div class="ai-meal-row">
                    <span><strong>${meal.slot}</strong>${meal.name}</span>
                    <em>AI Recommended</em>
                    <small>${meal.calories} kcal - ${formatPrice(meal.price)}</small>
                  </div>
                `,
              )
              .join("")}
          </div>
        </article>
      `,
    )
    .join("");
}

function renderHistory() {
  const historyList = document.getElementById("historyList");
  const spending = state.orders.reduce((sum, order) => sum + order.total, 0);
  const calories = state.orders.reduce((sum, order) => sum + order.calories, 0);
  const points = state.orders.reduce((sum, order) => sum + order.points, 0);
  document.getElementById("historyMetrics").innerHTML = `
    <article><span>Total spending</span><strong>${formatPrice(spending)}</strong></article>
    <article><span>Calories consumed</span><strong>${calories} kcal</strong></article>
    <article><span>Reward points earned</span><strong>${points} pts</strong></article>
  `;
  historyList.innerHTML = state.orders
    .map(
      (order) => `
        <article class="history-item">
          <div>
            <strong>${order.title}</strong>
            <p>${order.detail}</p>
            <p>${order.calories} kcal - ${order.points} pts earned - ${order.status}</p>
          </div>
          <span>${formatPrice(order.total)}</span>
        </article>
      `,
    )
    .join("");
}

function renderMessages() {
  const messageList = document.getElementById("messageList");
  messageList.innerHTML = state.messages
    .map(
      (message) => `
        <article class="message-item">
          <div>
            <strong>${message.title}</strong>
            <p>${message.detail}</p>
          </div>
          <span>${message.time}</span>
        </article>
      `,
    )
    .join("");
}

function renderRunnerJobs() {
  document.getElementById("runnerList").innerHTML = runnerJobs
    .map(
      (job) => `
        <article>
          <span>Order #${job.id}</span>
          <strong>${job.pickup} to ${job.delivery}</strong>
          <p>Delivery distance: ${job.distance} - walking time: ${job.walkingTime} - ${job.points} reward points</p>
          <p>Route: ${job.route}</p>
        </article>
      `,
    )
    .join("");
}

function renderOrderStatus() {
  const meal = getSelectedMeal();
  const order = state.latestOrder;
  document.getElementById("receiptOrderNumber").textContent = order.orderNumber;
  document.getElementById("receiptMeal").textContent = order.meal || meal.name;
  document.getElementById("receiptCafeteria").textContent = order.cafeteria;
  document.getElementById("receiptPickupTime").textContent = order.pickupTime;
  document.getElementById("receiptReadyTime").textContent = order.readyTime;
  document.getElementById("receiptPayment").textContent = order.paymentMethod;
  document.getElementById("receiptTotal").textContent = formatPrice(order.total);
  document.getElementById("orderProgress").innerHTML = orderSteps
    .map((step, index) => {
      const activeIndex = orderSteps.indexOf(order.status);
      return `<span class="${index <= activeIndex ? "active" : ""}">${step}</span>`;
    })
    .join("");
}

let toastTimer;

function showToast(message) {
  const toast = document.getElementById("toast");
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("show");
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

function setDefaultPickupDate() {
  const dateInput = document.getElementById("pickupDate");
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  dateInput.valueAsDate = tomorrow;
}

function renderPaymentOptions() {
  document.querySelectorAll(".payment-option").forEach((button) => {
    button.classList.toggle("active", button.dataset.payment === state.selectedPayment);
  });
  document.getElementById("selectedPaymentMethod").textContent = state.selectedPayment;
}

function placeOrder() {
  const meal = getSelectedMeal();
  const pickupDate = document.getElementById("pickupDate").value;
  const pickupTime = document.getElementById("pickupTime").value;
  const total = meal.price * state.quantity;

  const dateText = pickupDate ? new Date(`${pickupDate}T00:00:00`).toLocaleDateString("en-MY") : "selected date";
  const orderNumber = `EZ${Math.floor(1000 + Math.random() * 9000)}`;

  state.latestOrder = {
    orderNumber,
    cafeteria: meal.cafe,
    meal: meal.name,
    pickupTime,
    readyTime: pickupTime.replace(":30", ":45").replace(":00", ":15"),
    total,
    paymentMethod: state.selectedPayment,
    status: "Preparing",
  };

  state.orders.unshift({
    title: meal.name,
    detail: `Preordered for ${dateText}, ${pickupTime}`,
    total,
    calories: meal.calories * state.quantity,
    points: Math.round(total),
    status: "Preparing",
  });

  state.messages.unshift({
    title: "Preorder confirmed",
    detail: `${meal.name} is reserved for pickup at ${pickupTime}. Order ${orderNumber} is preparing.`,
    time: "Now",
  });

  state.unread += 1;
  renderNotificationBadge();
  renderHistory();
  renderMessages();
  renderOrderStatus();
  renderHomeDashboard();
  renderCurrentOrderCard();
  showToast("Preorder placed. Your pickup reminder is in Inbox.");
  setView("orderStatus");
}

function attachEvents() {
  document.querySelectorAll("[data-view]").forEach((element) => {
    element.addEventListener("click", () => {
      const nextView = element.dataset.view;
      if (views[nextView]) {
        setView(nextView);
      }
    });
  });

  document.getElementById("cafeteriaSearch").addEventListener("input", (event) => {
    renderCafeterias(event.target.value);
  });

  document.getElementById("increaseQty").addEventListener("click", () => {
    state.quantity = Math.min(20, state.quantity + 1);
    renderOrderSummary();
  });

  document.getElementById("decreaseQty").addEventListener("click", () => {
    state.quantity = Math.max(1, state.quantity - 1);
    renderOrderSummary();
  });

  document.getElementById("placeOrderButton").addEventListener("click", placeOrder);

  document.querySelectorAll(".payment-option").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedPayment = button.dataset.payment;
      renderPaymentOptions();
    });
  });

  document.getElementById("subscribePlanButton").addEventListener("click", () => {
    state.messages.unshift({
      title: "Weekly plan activated",
      detail: "Your Student Saver plan is active for next week.",
      time: "Now",
    });
    state.unread += 1;
    renderNotificationBadge();
    renderMessages();
    showToast("Weekly meal plan activated.");
  });

  document.getElementById("cateringForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const eventName = data.get("event") || "Campus event";
    state.messages.unshift({
      title: "Catering request submitted",
      detail: `${eventName} request sent to campus vendors for quotation.`,
      time: "Now",
    });
    state.unread += 1;
    renderNotificationBadge();
    renderMessages();
    event.currentTarget.reset();
    showToast("Catering request submitted.");
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !navViews.has(state.view)) {
      setView("home");
    }
  });
}

function boot() {
  renderHomeDashboard();
  renderCurrentOrderCard();
  renderCafeterias();
  renderMeals();
  renderWeekPlan();
  renderHistory();
  renderMessages();
  renderHealthTracker();
  renderRunnerJobs();
  renderOrderStatus();
  renderNotificationBadge();
  renderOrderSummary();
  renderPaymentOptions();
  setDefaultPickupDate();
  attachEvents();
  setView("home");
}

boot();
