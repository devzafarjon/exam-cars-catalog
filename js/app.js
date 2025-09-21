import { cars } from "./data.js"

class CarManager {
  constructor() {
    this.cars = []
    this.currentCarId = null
    this.init()
  }

  init() {
    this.loadCars()
    this.setupEventListeners()
    this.loadTheme()
    this.renderCars()
  }

  loadCars() {
    const savedCars = localStorage.getItem("cars")
    if (savedCars) {
      this.cars = JSON.parse(savedCars)
    } else {
      this.cars = [...cars]
      this.saveCars()
    }
  }

  saveCars() {
    localStorage.setItem("cars", JSON.stringify(this.cars))
  }

  loadTheme() {
    const savedTheme = localStorage.getItem("theme") || "light"
    this.setTheme(savedTheme)
  }

  setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme)
    localStorage.setItem("theme", theme)
  }

  toggleTheme() {
    const currentTheme = document.documentElement.getAttribute("data-theme")
    const newTheme = currentTheme === "dark" ? "light" : "dark"
    this.setTheme(newTheme)
  }

  setupEventListeners() {
    document.getElementById("themeToggle").addEventListener("click", () => {
      this.toggleTheme()
    })

    document.getElementById("addCarBtn").addEventListener("click", () => {
      this.openAddModal()
    })

    document.getElementById("closeAddModal").addEventListener("click", () => {
      this.closeModal("addCarModal")
    })

    document.getElementById("closeEditModal").addEventListener("click", () => {
      this.closeModal("editCarModal")
    })

    document
      .getElementById("closeDeleteModal")
      .addEventListener("click", () => {
        this.closeModal("deleteModal")
      })

    document
      .getElementById("closeDetailsModal")
      .addEventListener("click", () => {
        this.closeModal("detailsModal")
      })

    document.getElementById("cancelAdd").addEventListener("click", () => {
      this.closeModal("addCarModal")
    })

    document.getElementById("cancelEdit").addEventListener("click", () => {
      this.closeModal("editCarModal")
    })

    document.getElementById("cancelDelete").addEventListener("click", () => {
      this.closeModal("deleteModal")
    })

    document.getElementById("addCarForm").addEventListener("submit", (e) => {
      e.preventDefault()
      this.addCar()
    })

    document.getElementById("editCarForm").addEventListener("submit", (e) => {
      e.preventDefault()
      this.updateCar()
    })

    document.getElementById("confirmDelete").addEventListener("click", () => {
      this.deleteCar()
    })

    document.querySelectorAll(".modal").forEach((modal) => {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) {
          this.closeModal(modal.id)
        }
      })
    })
  }

  openModal(modalId) {
    const modal = document.getElementById(modalId)
    modal.classList.add("active")
    document.body.style.overflow = "hidden"
  }

  closeModal(modalId) {
    const modal = document.getElementById(modalId)
    modal.classList.remove("active")
    document.body.style.overflow = "auto"

    if (modalId === "addCarModal") {
      document.getElementById("addCarForm").reset()
    } else if (modalId === "editCarModal") {
      document.getElementById("editCarForm").reset()
    }
  }

  addCar() {
    const formData = this.getFormData("add")
    const newCar = {
      ...formData,
      id: this.generateId(),
      fuelConsumption: {
        city: "8.5 L/100km",
        highway: "6.2 L/100km",
        combined: "7.3 L/100km",
      },
    }

    this.cars.push(newCar)
    this.saveCars()
    this.renderCars()
    this.closeModal("addCarModal")
    this.showNotification("Mashina muvaffaqiyatli qo'shildi!", "success")
  }

  updateCar() {
    const formData = this.getFormData("edit")
    const carIndex = this.cars.findIndex((car) => car.id === this.currentCarId)

    if (carIndex !== -1) {
      this.cars[carIndex] = {
        ...this.cars[carIndex],
        ...formData,
      }
      this.saveCars()
      this.renderCars()
      this.closeModal("editCarModal")
      this.showNotification("Mashina muvaffaqiyatli yangilandi!", "success")
    }
  }

  deleteCar() {
    const carIndex = this.cars.findIndex((car) => car.id === this.currentCarId)

    if (carIndex !== -1) {
      this.cars.splice(carIndex, 1)
      this.saveCars()
      this.renderCars()
      this.closeModal("deleteModal")
      this.showNotification("Mashina muvaffaqiyatli o'chirildi!", "success")
    }
  }

  getFormData(prefix) {
    const formData = {}
    const fields = [
      "name",
      "trim",
      "generation",
      "year",
      "color",
      "colorName",
      "category",
      "doorCount",
      "seatCount",
      "maxSpeed",
      "acceleration",
      "engine",
      "horsepower",
      "fuelType",
      "country",
      "description",
    ]

    fields.forEach((field) => {
      const element = document.getElementById(
        `${prefix}${field.charAt(0).toUpperCase() + field.slice(1)}`
      )
      if (element) {
        if (
          field === "year" ||
          field === "doorCount" ||
          field === "seatCount" ||
          field === "horsepower"
        ) {
          formData[field] = parseInt(element.value)
        } else {
          formData[field] = element.value
        }
      }
    })

    return formData
  }

  generateId() {
    return Math.max(...this.cars.map((car) => car.id), 0) + 1
  }

  openAddModal() {
    this.openModal("addCarModal")
  }

  openEditModal(carId) {
    const car = this.cars.find((c) => c.id === carId)
    if (car) {
      this.currentCarId = carId
      this.populateEditForm(car)
      this.openModal("editCarModal")
    }
  }

  openDeleteModal(carId) {
    const car = this.cars.find((c) => c.id === carId)
    if (car) {
      this.currentCarId = carId
      this.populateDeletePreview(car)
      this.openModal("deleteModal")
    }
  }

  openDetailsModal(carId) {
    const car = this.cars.find((c) => c.id === carId)
    if (car) {
      this.populateDetails(car)
      this.openModal("detailsModal")
    }
  }

  populateEditForm(car) {
    const fields = [
      "name",
      "trim",
      "generation",
      "year",
      "color",
      "colorName",
      "category",
      "doorCount",
      "seatCount",
      "maxSpeed",
      "acceleration",
      "engine",
      "horsepower",
      "fuelType",
      "country",
      "description",
    ]

    fields.forEach((field) => {
      const element = document.getElementById(
        `edit${field.charAt(0).toUpperCase() + field.slice(1)}`
      )
      if (element) {
        element.value = car[field]
      }
    })
  }

  populateDeletePreview(car) {
    const preview = document.getElementById("deleteCarPreview")
    preview.innerHTML = `
      <div class="car-name">${car.name}</div>
      <div class="car-description">${car.description}</div>
      <div class="spec-item">
        <span class="spec-label">Mamlakat:</span>
        <span class="spec-value">${car.country}</span>
      </div>
      <div class="spec-item">
        <span class="spec-label">Turkum:</span>
        <span class="spec-value">${car.category}</span>
      </div>
      <div class="spec-item">
        <span class="spec-label">Rang:</span>
        <span class="spec-value">
          <span class="color-indicator" style="background-color: ${car.color}"></span>
          ${car.colorName}
        </span>
      </div>
    `
  }

  populateDetails(car) {
    const details = document.getElementById("carDetailsContent")
    details.innerHTML = `
      <div class="details-section">
        <h3>Asosiy Ma'lumotlar</h3>
        <div class="details-grid">
          <div class="detail-item">
            <span class="detail-label">Mashina nomi</span>
            <span class="detail-value">${car.name}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Trim</span>
            <span class="detail-value">${car.trim}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Avlod</span>
            <span class="detail-value">${car.generation}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Yil</span>
            <span class="detail-value">${car.year}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Mamlakat</span>
            <span class="detail-value">${car.country}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Turkum</span>
            <span class="detail-value">${car.category}</span>
          </div>
        </div>
      </div>

      <div class="details-section">
        <h3>Rang va Ko'rinish</h3>
        <div class="details-grid">
          <div class="detail-item">
            <span class="detail-label">Rang</span>
            <span class="detail-value">
              <span class="color-indicator" style="background-color: ${car.color}"></span>
              ${car.colorName}
            </span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Eshiklar soni</span>
            <span class="detail-value">${car.doorCount}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">O'rindiqlar soni</span>
            <span class="detail-value">${car.seatCount}</span>
          </div>
        </div>
      </div>

      <div class="details-section">
        <h3>Texnik Xususiyatlar</h3>
        <div class="details-grid">
          <div class="detail-item">
            <span class="detail-label">Dvigatel</span>
            <span class="detail-value">${car.engine}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Ot kuchi</span>
            <span class="detail-value">${car.horsepower} ot kuchi</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Yoqilg'i turi</span>
            <span class="detail-value">${car.fuelType}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Maksimal tezlik</span>
            <span class="detail-value">${car.maxSpeed}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Tezlanish</span>
            <span class="detail-value">${car.acceleration}</span>
          </div>
        </div>
      </div>

      <div class="details-section">
        <h3>Yoqilg'i Sarfi</h3>
        <div class="fuel-consumption">
          <div class="fuel-item">
            <div class="fuel-label">Shahar</div>
            <div class="fuel-value">${car.fuelConsumption.city}</div>
          </div>
          <div class="fuel-item">
            <div class="fuel-label">Magistral</div>
            <div class="fuel-value">${car.fuelConsumption.highway}</div>
          </div>
          <div class="fuel-item">
            <div class="fuel-label">O'rtacha</div>
            <div class="fuel-value">${car.fuelConsumption.combined}</div>
          </div>
        </div>
      </div>

      <div class="details-section">
        <h3>Tavsif</h3>
        <p>${car.description}</p>
      </div>
    `
  }

  renderCars() {
    const grid = document.getElementById("carsGrid")

    if (this.cars.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3>Hozircha mashina yo'q</h3>
          <p>Birinchi mashinangizni qo'shing!</p>
          <button class="btn btn-primary" id="emptyStateAddBtn">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            Mashina Qo'shish
          </button>
        </div>
      `

      const emptyStateBtn = document.getElementById("emptyStateAddBtn")
      if (emptyStateBtn) {
        emptyStateBtn.addEventListener("click", () => {
          this.openAddModal()
        })
      }
      return
    }

    grid.innerHTML = this.cars
      .map(
        (car) => `
      <div class="car-card" data-car-id="${car.id}">
        <div class="car-card-header">
          <h3 class="car-name">${car.name}</h3>
          <p class="car-description">${car.description}</p>
        </div>
        
        <div class="car-specs">
          <div class="spec-item">
            <span class="spec-label">Mamlakat:</span>
            <span class="spec-value">${car.country}</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">Turkum:</span>
            <span class="spec-value">${car.category}</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">Rang:</span>
            <span class="spec-value">
              <span class="color-indicator" style="background-color: ${car.color}"></span>
              ${car.colorName}
            </span>
          </div>
        </div>
        
        <div class="car-actions">
          <button class="action-btn delete" data-action="delete" data-car-id="${car.id}" title="O'chirish">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3,6 5,6 21,6"></polyline>
              <path d="M19,6v14a2,2 0 0,1 -2,2H7a2,2 0 0,1 -2,-2V6m3,0V4a2,2 0 0,1 2,-2h4a2,2 0 0,1 2,2v2"></path>
              <line x1="10" y1="11" x2="10" y2="17"></line>
              <line x1="14" y1="11" x2="14" y2="17"></line>
            </svg>
          </button>
          <button class="action-btn edit" data-action="edit" data-car-id="${car.id}" title="Tahrirlash">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
            </svg>
          </button>
          <button class="action-btn details" data-action="details" data-car-id="${car.id}" title="Batafsil" aria-label="Batafsil ma'lumot">
  <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="16" x2="12" y2="12"></line>
    <circle cx="12" cy="8" r="1"></circle> <!-- kichik nuqta (i ning nuqtasi) -->
  </svg>
</button>
        </div>
      </div>
    `
      )
      .join("")

    this.setupActionButtons()
  }

  setupActionButtons() {
    const actionButtons = document.querySelectorAll(".action-btn[data-action]")
    actionButtons.forEach((button) => {
      button.addEventListener("click", (e) => {
        e.preventDefault()
        const action = button.getAttribute("data-action")
        const carId = parseInt(button.getAttribute("data-car-id"))

        switch (action) {
          case "delete":
            this.openDeleteModal(carId)
            break
          case "edit":
            this.openEditModal(carId)
            break
          case "details":
            this.openDetailsModal(carId)
            break
        }
      })
    })
  }

  showNotification(message, type = "info") {
    const notification = document.createElement("div")
    notification.className = `notification notification-${type}`
    notification.textContent = message

    Object.assign(notification.style, {
      position: "fixed",
      top: "20px",
      right: "20px",
      padding: "12px 20px",
      borderRadius: "8px",
      color: "white",
      fontWeight: "500",
      zIndex: "10000",
      transform: "translateX(100%)",
      transition: "transform 0.3s ease-in-out",
      backgroundColor:
        type === "success"
          ? "#10b981"
          : type === "error"
          ? "#ef4444"
          : "#3b82f6",
    })

    document.body.appendChild(notification)

    setTimeout(() => {
      notification.style.transform = "translateX(0)"
    }, 100)

    setTimeout(() => {
      notification.style.transform = "translateX(100%)"
      setTimeout(() => {
        document.body.removeChild(notification)
      }, 300)
    }, 3000)
  }
}

const carManager = new CarManager()

window.carManager = carManager
