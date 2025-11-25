import api from "./client";

export const restaurantApi = {
  // ---------- MENU ----------
  async getMenu() {
    const res = await api.get("/api/Menu");
    return res.data;
  },

  async getMenuItem(id) {
    const res = await api.get(`/api/Menu/${id}`);
    return res.data;
  },

  // ---------- BOOKINGS ----------
  async getAvailableTables({ date, time, guests }) {
  const res = await api.get("/api/Bookings/available-tables", {
    params: {
      date,            // "2025-12-01"
      time: time + ":00",  // convert "18:00" -> "18:00:00" for TimeSpan
      numberOfGuests: guests
    }
  });
  return res.data;
  },
  
  async createBooking(data) {
  return api.post("/api/Bookings", data);
},


  async getBookings() {
    const res = await api.get("/api/Booking");
    return res.data;
  },

  async getBooking(id) {
    const res = await api.get(`/api/Booking/${id}`);
    return res.data;
  },

  // ---------- AUTH ----------
  async login(credentials) {
    const res = await api.post("/api/Auth/login", credentials);
    return res.data;
  },

  async register(data) {
    const res = await api.post("/api/Auth/register", data);
    return res.data;
  },
};

export default restaurantApi;
