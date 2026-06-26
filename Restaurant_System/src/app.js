    const venueConfig = {
      restaurante: {
        label: "Restaurante",
        viewId: "restaurantMap",
        firstTable: 14,
        lastTable: 50,
        categories: ["carnes", "pescados", "pastas", "entradas", "especiales", "bebidas"],
        description: "Carnes, pescados, pastas, entradas, especiales y bebidas"
      },
      bar: {
        label: "Bar",
        viewId: "barMap",
        firstTable: 1,
        lastTable: 13,
        categories: ["cafeteria", "sandwiches", "pizzas", "bebidas", "tragos"],
        description: "Cafeteria, sandwiches, pizzas, bebidas y tragos"
      }
    };

    const restaurantLayout = [
      { type: "fixture", text: "Entrada", area: "1 / 1 / span 1 / span 2" },
      { type: "fixture", text: "Caja", className: "cashier", area: "1 / 8 / span 1 / span 2" },
      { type: "fixture", text: "Buffet", className: "buffet", area: "4 / 4 / span 2 / span 3" },
      { type: "fixture", text: "Pasillo cocina", area: "8 / 1 / span 1 / span 9" }
    ];

    const barLayout = [
      { type: "fixture", text: "Barra", className: "bar-counter", area: "1 / 1 / span 1 / span 6" },
      { type: "fixture", text: "Caja", className: "cashier", area: "2 / 5 / span 1 / span 2" }
    ];

    const restaurantTablePositions = {
      14: "2 / 1", 15: "2 / 2", 16: "2 / 3", 17: "2 / 4", 18: "2 / 6", 19: "2 / 7", 20: "2 / 8", 21: "2 / 9",
      22: "3 / 1", 23: "3 / 2", 24: "3 / 3", 25: "3 / 7", 26: "3 / 8", 27: "3 / 9",
      28: "4 / 1", 29: "4 / 2", 30: "4 / 8", 31: "4 / 9",
      32: "5 / 1", 33: "5 / 2", 34: "5 / 8", 35: "5 / 9",
      36: "6 / 1", 37: "6 / 2", 38: "6 / 3", 39: "6 / 4", 40: "6 / 5", 41: "6 / 6", 42: "6 / 7", 43: "6 / 8", 44: "6 / 9",
      45: "7 / 1", 46: "7 / 2", 47: "7 / 3", 48: "7 / 5", 49: "7 / 7", 50: "7 / 9"
    };

    const barTablePositions = {
      1: "2 / 1", 2: "2 / 2", 3: "2 / 3", 4: "2 / 4",
      5: "3 / 1", 6: "3 / 2", 7: "3 / 3", 8: "3 / 4", 9: "3 / 5", 10: "3 / 6",
      11: "4 / 1", 12: "4 / 3", 13: "4 / 5"
    };

    const products = [
      { code: "R101", venue: "restaurante", name: "Bife de chorizo", category: "carnes", price: 16200, synonyms: ["carne", "bife", "principal"], favorite: true },
      { code: "R104", venue: "restaurante", name: "Ojo de bife", category: "carnes", price: 17600, synonyms: ["carne", "parrilla"], favorite: false },
      { code: "R205", venue: "restaurante", name: "Trucha grillada", category: "pescados", price: 14800, synonyms: ["pescado", "grill"], favorite: true },
      { code: "R208", venue: "restaurante", name: "Salmon con pure verde", category: "pescados", price: 18200, synonyms: ["pescado", "salmon"], favorite: false },
      { code: "R302", venue: "restaurante", name: "Ravioles de calabaza", category: "pastas", price: 9800, synonyms: ["pasta", "vegetariano"], favorite: true },
      { code: "R309", venue: "restaurante", name: "Spaghetti carbonara", category: "pastas", price: 10500, synonyms: ["pasta", "spaghetti"], favorite: false },
      { code: "R401", venue: "restaurante", name: "Empanadas cortadas a cuchillo", category: "entradas", price: 5200, synonyms: ["entrada", "empanada"], favorite: true },
      { code: "R407", venue: "restaurante", name: "Provoleta con tomates", category: "entradas", price: 6900, synonyms: ["entrada", "queso"], favorite: false },
      { code: "R501", venue: "restaurante", name: "Menu degustacion", category: "especiales", price: 24500, synonyms: ["especial", "chef"], favorite: true },
      { code: "R506", venue: "restaurante", name: "Plato del dia", category: "especiales", price: 11900, synonyms: ["especial", "dia"], favorite: false },
      { code: "R601", venue: "restaurante", name: "Agua sin gas", category: "bebidas", price: 2100, synonyms: ["agua", "botella"], favorite: true },
      { code: "R607", venue: "restaurante", name: "Malbec copa", category: "bebidas", price: 4300, synonyms: ["vino", "tinto"], favorite: true },
      { code: "B101", venue: "bar", name: "Cafe doble", category: "cafeteria", price: 2400, synonyms: ["cafe", "espresso"], favorite: true },
      { code: "B106", venue: "bar", name: "Cappuccino", category: "cafeteria", price: 2900, synonyms: ["cafe", "leche"], favorite: false },
      { code: "B201", venue: "bar", name: "Sandwich club", category: "sandwiches", price: 7600, synonyms: ["sandwich", "pollo"], favorite: true },
      { code: "B207", venue: "bar", name: "Tostado jamon y queso", category: "sandwiches", price: 4300, synonyms: ["sandwich", "tostado"], favorite: false },
      { code: "B301", venue: "bar", name: "Pizza muzzarella", category: "pizzas", price: 9400, synonyms: ["pizza", "muzza"], favorite: true },
      { code: "B306", venue: "bar", name: "Pizza fugazzeta", category: "pizzas", price: 10800, synonyms: ["pizza", "cebolla"], favorite: false },
      { code: "B401", venue: "bar", name: "Limonada jarra", category: "bebidas", price: 4800, synonyms: ["limon", "jarra"], favorite: true },
      { code: "B406", venue: "bar", name: "Gaseosa cola", category: "bebidas", price: 2600, synonyms: ["coca", "cola"], favorite: false },
      { code: "B501", venue: "bar", name: "Gin tonic", category: "tragos", price: 6800, synonyms: ["gin", "trago"], favorite: true },
      { code: "B506", venue: "bar", name: "Negroni", category: "tragos", price: 7200, synonyms: ["trago", "aperitivo"], favorite: false }
    ];

    const orders = new Map();
    const state = {
      view: "restaurantMap",
      venue: "restaurante",
      selectedCategory: "carnes",
      query: "",
      offline: false,
      pendingEvents: 0,
      selectedPayment: null,
      activeOrderKey: null,
      pendingTable: null
    };

    const currency = new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      maximumFractionDigits: 0
    });

    const refs = {
      restaurantFloorMap: document.getElementById("restaurantFloorMap"),
      barFloorMap: document.getElementById("barFloorMap"),
      categoryGrid: document.getElementById("categoryGrid"),
      productGrid: document.getElementById("productGrid"),
      suggestions: document.getElementById("suggestions"),
      menuSearch: document.getElementById("menuSearch"),
      checkList: document.getElementById("checkList"),
      subtotal: document.getElementById("subtotal"),
      tax: document.getElementById("tax"),
      grandTotal: document.getElementById("grandTotal"),
      eventStatus: document.getElementById("eventStatus"),
      kitchenStatus: document.getElementById("kitchenStatus"),
      kitchenLog: document.getElementById("kitchenLog"),
      kitchenMessage: document.getElementById("kitchenMessage"),
      openTableList: document.getElementById("openTableList"),
      toast: document.getElementById("toast"),
      guestModal: document.getElementById("guestModal"),
      guestInput: document.getElementById("guestInput"),
      printTicket: document.getElementById("printTicket")
    };

    function orderKey(venue, tableNumber) {
      return `${venue}-${tableNumber}`;
    }

    function activeOrder() {
      return state.activeOrderKey ? orders.get(state.activeOrderKey) : null;
    }

    function currentConfig() {
      return venueConfig[state.venue];
    }

    function currentProducts() {
      return products.filter((product) => product.venue === state.venue);
    }

    function normalize(text) {
      return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }

    function matchesProduct(product, query) {
      const target = normalize([product.name, product.code, product.category, ...product.synonyms].join(" "));
      return normalize(query).trim().split(/\s+/).every((part) => target.includes(part));
    }

    function visibleProducts() {
      const menu = currentProducts();
      return state.query
        ? menu.filter((product) => matchesProduct(product, state.query))
        : menu.filter((product) => product.category === state.selectedCategory);
    }

    function showView(viewId) {
      state.view = viewId;
      document.querySelectorAll(".view").forEach((view) => view.classList.toggle("active", view.id === viewId));
      document.querySelectorAll(".nav-btn").forEach((button) => button.classList.toggle("active", button.dataset.view === viewId));
      renderAll();
    }

    function setVenue(venue) {
      state.venue = venue;
      state.selectedCategory = venueConfig[venue].categories[0];
      state.query = "";
      refs.menuSearch.value = "";
    }

    function createOrder(venue, tableNumber, guests) {
      const config = venueConfig[venue];
      if (!config || tableNumber < config.firstTable || tableNumber > config.lastTable) {
        showToast(`La mesa no pertenece a ${config ? config.label : "este sector"}`);
        return false;
      }
      if (!guests || guests < 1) {
        showToast("Ingrese la cantidad de personas");
        return false;
      }

      const key = orderKey(venue, tableNumber);
      const existing = orders.get(key);
      const order = existing || {
        key,
        venue,
        tableNumber,
        guests,
        items: [],
        kitchenMessages: [],
        sentToKitchen: false,
        prebillPrinted: false,
        createdAt: new Date()
      };
      order.guests = guests;
      orders.set(key, order);
      state.activeOrderKey = key;
      state.selectedPayment = null;
      setVenue(venue);
      queueEvent(existing ? "actualizar comanda" : "crear comanda");
      showView("orderView");
      showToast(`Comanda creada: ${config.label} mesa ${tableNumber}, ${guests} personas`);
      return true;
    }

    function queueEvent(action) {
      state.pendingEvents += 1;
      refs.eventStatus.textContent = state.offline
        ? `${state.pendingEvents} eventos offline por sincronizar`
        : `${state.pendingEvents} eventos listos para Simphony`;
      refs.eventStatus.closest(".integration-item").classList.toggle("warning", state.pendingEvents > 0);
      if (action) {
        const order = activeOrder();
        const suffix = order ? ` ${venueConfig[order.venue].label} mesa ${order.tableNumber}` : "";
        document.getElementById("checkMeta").textContent = `Ultima operacion: ${action}.${suffix}`;
      }
    }

    function addProduct(code) {
      const order = activeOrder();
      if (!order) {
        showToast("Cree una comanda antes de cargar productos");
        return;
      }
      const product = products.find((entry) => entry.code === code && entry.venue === order.venue);
      if (!product) {
        showToast("Producto no disponible en esta carta");
        return;
      }
      const current = order.items.find((item) => item.code === code);
      if (current) {
        current.quantity += 1;
      } else {
        order.items.push({ code, quantity: 1, note: "" });
      }
      order.sentToKitchen = false;
      queueEvent("agregar producto");
      renderAll();
      showToast("Producto agregado a la comanda");
    }

    function deleteProduct(code) {
      const order = activeOrder();
      if (!order) {
        return;
      }
      order.items = order.items.filter((item) => item.code !== code);
      order.sentToKitchen = false;
      queueEvent("borrar producto");
      renderAll();
      showToast("Producto borrado de la comanda");
    }

    function addKitchenMessage() {
      const order = activeOrder();
      const message = refs.kitchenMessage.value.trim();
      if (!order) {
        showToast("Seleccione una comanda para escribir a cocina");
        return;
      }
      if (!message) {
        showToast("Escriba un mensaje para cocina");
        return;
      }
      order.kitchenMessages.push({ text: message, time: new Date() });
      refs.kitchenMessage.value = "";
      queueEvent("mensaje a cocina");
      renderOrder();
      showToast("Mensaje agregado a la comanda");
    }

    function sendToKitchen() {
      const order = activeOrder();
      if (!order) {
        showToast("Seleccione una comanda para enviar a cocina");
        return;
      }
      if (!order.items.length && !order.kitchenMessages.length) {
        showToast("Agregue productos o un mensaje antes de enviar");
        return;
      }
      order.sentToKitchen = true;
      order.sentAt = new Date();
      queueEvent("enviar a cocina");
      renderAll();
      showToast("Comanda enviada a cocina");
    }

    function buildPrebill() {
      const order = activeOrder();
      if (!order) {
        showToast("Seleccione una comanda para imprimir prefactura");
        return false;
      }
      if (!order.items.length) {
        showToast("Agregue productos antes de imprimir prefactura");
        return false;
      }
      const total = order.items.reduce((sum, item) => {
        const product = products.find((entry) => entry.code === item.code);
        return sum + product.price * item.quantity;
      }, 0);
      const iva = Math.round(total * 0.21);
      const rows = order.items.map((item) => {
        const product = products.find((entry) => entry.code === item.code);
        return `<tr><td>${item.quantity}</td><td>${product.name}</td><td>${currency.format(product.price * item.quantity)}</td></tr>`;
      }).join("");
      const messages = order.kitchenMessages.map((msg) => `<li>${msg.text}</li>`).join("");
      refs.printTicket.innerHTML = `
        <h1>Prefactura</h1>
        <p>${venueConfig[order.venue].label} - Mesa ${order.tableNumber} - ${order.guests} personas</p>
        <table>
          <thead><tr><th>Cant.</th><th>Producto</th><th>Total</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
        <p>Subtotal: ${currency.format(total)}</p>
        <p>IVA estimado: ${currency.format(iva)}</p>
        <h2>Total: ${currency.format(total + iva)}</h2>
        ${messages ? `<h3>Mensajes a cocina</h3><ul>${messages}</ul>` : ""}
      `;
      order.prebillPrinted = true;
      queueEvent("prefactura");
      renderAll();
      return true;
    }

    function printPrebill() {
      if (buildPrebill()) {
        showToast("Prefactura lista para imprimir");
        window.print();
      }
    }

    function renderMap(container, venue, layout, positions) {
      container.innerHTML = "";
      layout.forEach((item) => {
        const fixture = document.createElement("div");
        fixture.className = `fixture ${item.className || ""}`;
        fixture.style.gridArea = item.area;
        fixture.textContent = item.text;
        container.appendChild(fixture);
      });

      Object.entries(positions).forEach(([tableNumberText, area]) => {
        const tableNumber = Number(tableNumberText);
        const key = orderKey(venue, tableNumber);
        const order = orders.get(key);
        const button = document.createElement("button");
        button.type = "button";
        button.className = `table-seat${order ? " busy" : ""}${state.activeOrderKey === key ? " selected" : ""}`;
        button.style.gridArea = area;
        button.innerHTML = `
          <span>
            <strong>${tableNumber}</strong><br>
            <small>${order ? `${order.guests} personas` : "Libre"}</small>
          </span>
        `;
        button.addEventListener("click", () => {
          if (order) {
            state.activeOrderKey = key;
            setVenue(venue);
            showView("orderView");
          } else {
            openGuestModal(venue, tableNumber);
          }
        });
        container.appendChild(button);
      });
    }

    function renderOpenTables() {
      const openOrders = [...orders.values()].sort((a, b) => a.venue.localeCompare(b.venue) || a.tableNumber - b.tableNumber);
      document.getElementById("openTableCount").textContent = `${openOrders.length} abiertas`;
      refs.openTableList.innerHTML = "";
      if (!openOrders.length) {
        refs.openTableList.innerHTML = '<div class="empty-state">No hay mesas abiertas. Use los mapas para crear una comanda.</div>';
        return;
      }
      openOrders.forEach((order) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = `open-table-btn${order.key === state.activeOrderKey ? " active" : ""}`;
        button.innerHTML = `
          <strong>${venueConfig[order.venue].label} mesa ${order.tableNumber}</strong>
          <small>${order.guests} personas - ${order.items.length} items - ${order.sentToKitchen ? "en cocina" : "sin enviar"}</small>
        `;
        button.addEventListener("click", () => {
          state.activeOrderKey = order.key;
          setVenue(order.venue);
          renderAll();
        });
        refs.openTableList.appendChild(button);
      });
    }

    function renderHeader() {
      const order = activeOrder();
      const config = currentConfig();
      document.getElementById("menuStatusTitle").textContent = `Carta ${config.label.toLowerCase()}`;
      document.getElementById("menuStatusText").textContent = config.description;
      if (!order) {
        document.getElementById("selectedTableTitle").textContent = "Sin comanda";
        document.getElementById("guestCount").textContent = "Seleccione una mesa";
        document.getElementById("checkMeta").textContent = "La carta cambia segun Restaurante o Bar.";
        document.getElementById("checkSummary").textContent = "Sin mesa asignada";
        refs.kitchenStatus.textContent = "Comanda sin enviar";
        return;
      }
      document.getElementById("selectedTableTitle").textContent = `${venueConfig[order.venue].label} mesa ${order.tableNumber}`;
      document.getElementById("guestCount").textContent = `${order.guests} personas`;
      document.getElementById("checkMeta").textContent = `Check local #${order.venue.toUpperCase()}-${order.tableNumber} - use Prefactura antes de facturar`;
      document.getElementById("checkSummary").textContent = `${venueConfig[order.venue].label} mesa ${order.tableNumber} - ${order.guests} personas`;
      refs.kitchenStatus.textContent = order.sentToKitchen ? "Comanda enviada a cocina" : "Comanda sin enviar";
    }

    function renderCategories() {
      refs.categoryGrid.innerHTML = "";
      currentConfig().categories.forEach((category) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = `category-btn${category === state.selectedCategory ? " active" : ""}`;
        button.textContent = category;
        button.addEventListener("click", () => {
          state.selectedCategory = category;
          state.query = "";
          refs.menuSearch.value = "";
          renderMenu();
        });
        refs.categoryGrid.appendChild(button);
      });
    }

    function renderMenu() {
      renderCategories();
      const filtered = visibleProducts();
      refs.productGrid.innerHTML = "";
      filtered.forEach((product) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "product-btn";
        button.dataset.category = product.category;
        button.innerHTML = `
          <span>
            <strong>${product.name}</strong><br>
            <small>${product.code} - ${product.category}</small>
          </span>
          <span class="price">${currency.format(product.price)}</span>
        `;
        button.addEventListener("click", () => addProduct(product.code));
        refs.productGrid.appendChild(button);
      });
      renderSuggestions(filtered);
    }

    function renderSuggestions(filtered = visibleProducts()) {
      refs.suggestions.innerHTML = "";
      const items = state.query
        ? filtered.slice(0, 5)
        : currentProducts().filter((product) => product.favorite).slice(0, 4);
      items.forEach((product) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "suggestion-btn";
        button.innerHTML = `
          <span>
            <strong>${product.name}</strong><br>
            <small>${product.code} - ${product.category}</small>
          </span>
          <span class="price">${currency.format(product.price)}</span>
        `;
        button.addEventListener("click", () => addProduct(product.code));
        refs.suggestions.appendChild(button);
      });
    }

    function renderOrder() {
      const order = activeOrder();
      refs.checkList.innerHTML = "";
      refs.kitchenLog.innerHTML = "";
      let total = 0;

      if (!order) {
        refs.checkList.innerHTML = '<div class="empty-state">Seleccione una mesa del plano o una mesa abierta.</div>';
        refs.kitchenLog.innerHTML = '<span>Sin mensajes.</span>';
      } else {
        if (!order.items.length) {
          refs.checkList.innerHTML = '<div class="empty-state">Comanda creada. Agregue productos desde la carta.</div>';
        } else {
          order.items.forEach((item) => {
            const product = products.find((entry) => entry.code === item.code);
            const lineTotal = product.price * item.quantity;
            total += lineTotal;
            const row = document.createElement("div");
            row.className = "line-item";
            row.innerHTML = `
              <div class="qty-control">
                <button class="qty-btn" type="button" aria-label="Restar">-</button>
                <strong>${item.quantity}</strong>
                <button class="qty-btn" type="button" aria-label="Sumar">+</button>
              </div>
              <div class="line-main">
                <strong>${product.name}</strong>
                <input type="text" value="${item.note}" placeholder="Observacion" aria-label="Observacion para ${product.name}">
              </div>
              <span class="line-total">${currency.format(lineTotal)}</span>
              <button class="danger-btn" type="button" aria-label="Borrar ${product.name}">x</button>
            `;
            const [minus, plus] = row.querySelectorAll(".qty-btn");
            minus.addEventListener("click", () => {
              item.quantity -= 1;
              if (item.quantity <= 0) {
                deleteProduct(item.code);
              } else {
                queueEvent("actualizar cantidad");
                renderAll();
              }
            });
            plus.addEventListener("click", () => {
              item.quantity += 1;
              order.sentToKitchen = false;
              queueEvent("actualizar cantidad");
              renderAll();
            });
            row.querySelector("input").addEventListener("change", (event) => {
              item.note = event.target.value;
              queueEvent("agregar observacion");
            });
            row.querySelector(".danger-btn").addEventListener("click", () => deleteProduct(item.code));
            refs.checkList.appendChild(row);
          });
        }

        if (order.kitchenMessages.length) {
          order.kitchenMessages.forEach((message) => {
            const note = document.createElement("div");
            note.className = "kitchen-note";
            note.textContent = message.text;
            refs.kitchenLog.appendChild(note);
          });
        } else {
          refs.kitchenLog.innerHTML = '<span>Sin mensajes.</span>';
        }
      }

      const iva = Math.round(total * 0.21);
      refs.subtotal.textContent = currency.format(total);
      refs.tax.textContent = currency.format(iva);
      refs.grandTotal.textContent = currency.format(total + iva);
    }

    function openGuestModal(venue, tableNumber) {
      state.pendingTable = { venue, tableNumber };
      document.getElementById("guestModalTitle").textContent = `Mesa ${tableNumber}`;
      document.getElementById("guestModalMeta").textContent = `${venueConfig[venue].label} - indique cantidad de personas`;
      refs.guestInput.value = "";
      refs.guestModal.classList.add("show");
      refs.guestInput.focus();
    }

    function closeGuestModal() {
      refs.guestModal.classList.remove("show");
      state.pendingTable = null;
    }

    function typeKey(value) {
      if (value === "BORRAR") {
        state.query = state.query.slice(0, -1);
      } else if (value === "LIMPIAR") {
        state.query = "";
      } else if (value === "ESPACIO") {
        state.query += " ";
      } else {
        state.query += value;
      }
      refs.menuSearch.value = state.query;
      renderMenu();
    }

    function buildKeyboard() {
      const rows = [
        ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "BORRAR"],
        ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
        ["A", "S", "D", "F", "G", "H", "J", "K", "L", "N"],
        ["Z", "X", "C", "V", "B", "N", "M", "ESPACIO", "LIMPIAR"]
      ];
      ["numberKeys", "rowOneKeys", "rowTwoKeys", "rowThreeKeys"].forEach((id, index) => {
        const row = document.getElementById(id);
        rows[index].forEach((key) => {
          const button = document.createElement("button");
          button.type = "button";
          button.className = `key${key === "ESPACIO" ? " space" : key === "BORRAR" || key === "LIMPIAR" ? " wide" : ""}`;
          button.textContent = key === "ESPACIO" ? "Espacio" : key === "BORRAR" ? "<-" : key === "LIMPIAR" ? "Limpiar" : key;
          button.addEventListener("click", () => typeKey(key));
          row.appendChild(button);
        });
      });
    }

    function showToast(message) {
      refs.toast.textContent = message;
      refs.toast.classList.add("show");
      window.clearTimeout(showToast.timer);
      showToast.timer = window.setTimeout(() => refs.toast.classList.remove("show"), 1800);
    }

    function renderAll() {
      renderMap(refs.restaurantFloorMap, "restaurante", restaurantLayout, restaurantTablePositions);
      renderMap(refs.barFloorMap, "bar", barLayout, barTablePositions);
      renderOpenTables();
      renderHeader();
      renderMenu();
      renderOrder();
    }

    document.querySelectorAll("[data-view]").forEach((button) => {
      button.addEventListener("click", () => {
        const view = button.dataset.view;
        if (view === "restaurantMap") {
          setVenue("restaurante");
        }
        if (view === "barMap") {
          setVenue("bar");
        }
        showView(view);
      });
    });

    document.getElementById("restaurantManualForm").addEventListener("submit", (event) => {
      event.preventDefault();
      createOrder(
        "restaurante",
        Number(document.getElementById("restaurantManualTable").value),
        Number(document.getElementById("restaurantManualGuests").value)
      );
    });

    document.getElementById("barManualForm").addEventListener("submit", (event) => {
      event.preventDefault();
      createOrder(
        "bar",
        Number(document.getElementById("barManualTable").value),
        Number(document.getElementById("barManualGuests").value)
      );
    });

    document.getElementById("guestForm").addEventListener("submit", (event) => {
      event.preventDefault();
      if (!state.pendingTable) {
        return;
      }
      const created = createOrder(state.pendingTable.venue, state.pendingTable.tableNumber, Number(refs.guestInput.value));
      if (created) {
        closeGuestModal();
      }
    });

    document.getElementById("cancelGuestModal").addEventListener("click", closeGuestModal);
    document.getElementById("addKitchenMessage").addEventListener("click", addKitchenMessage);
    document.getElementById("sendKitchen").addEventListener("click", sendToKitchen);
    document.getElementById("preBillBtn").addEventListener("click", printPrebill);

    document.getElementById("goRestaurantMap").addEventListener("click", () => {
      const order = activeOrder();
      showView(order && order.venue === "bar" ? "barMap" : "restaurantMap");
    });

    document.querySelectorAll(".pay-btn").forEach((button) => {
      button.addEventListener("click", () => {
        state.selectedPayment = button.dataset.pay;
        document.querySelectorAll(".pay-btn").forEach((payButton) => payButton.style.outline = "");
        button.style.outline = "4px solid rgba(72, 184, 159, 0.28)";
        showToast(button.dataset.pay === "Habitacion" ? "Validando habitacion en OPERA Cloud" : `Pago seleccionado: ${button.dataset.pay}`);
      });
    });

    refs.menuSearch.addEventListener("input", (event) => {
      state.query = event.target.value;
      renderMenu();
    });

    document.getElementById("clearSearch").addEventListener("click", () => {
      state.query = "";
      refs.menuSearch.value = "";
      renderMenu();
    });

    document.getElementById("clearCheckBtn").addEventListener("click", () => {
      if (!state.activeOrderKey) {
        showToast("No hay comanda activa");
        return;
      }
      orders.delete(state.activeOrderKey);
      state.activeOrderKey = null;
      state.selectedPayment = null;
      queueEvent("limpiar comanda");
      renderAll();
      showToast("Comanda eliminada");
    });

    document.getElementById("offlineSwitch").addEventListener("click", (event) => {
      state.offline = !state.offline;
      event.currentTarget.classList.toggle("active", state.offline);
      refs.eventStatus.textContent = state.offline
        ? `${state.pendingEvents} eventos offline por sincronizar`
        : `${state.pendingEvents} eventos listos para Simphony`;
      showToast(state.offline ? "Operacion offline limitada activada" : "Conexion restaurada: eventos listos para sincronizar");
    });

    document.getElementById("closeCheck").addEventListener("click", () => {
      const order = activeOrder();
      if (!order) {
        showToast("Cree una comanda antes de facturar");
        return;
      }
      if (!order.items.length) {
        showToast("Agregue productos antes de facturar");
        return;
      }
      if (!order.prebillPrinted) {
        showToast("Imprima prefactura antes de facturar");
        return;
      }
      if (!state.selectedPayment) {
        showToast("Seleccione un medio de pago para facturar");
        return;
      }
      state.pendingEvents = state.offline ? state.pendingEvents + 1 : 0;
      refs.eventStatus.textContent = state.offline ? `${state.pendingEvents} eventos offline por sincronizar` : "Check facturado en Simphony";
      refs.eventStatus.closest(".integration-item").classList.toggle("warning", state.offline);
      showToast(state.offline ? "Factura guardada para reintento" : "Operacion sincronizada con Simphony");
    });

    buildKeyboard();
    renderAll();
