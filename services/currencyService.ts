import axios from "axios";

const API_URL = "https://api.currencybeacon.com/v1";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    Host: "api.currencybeacon.com",
    Authorization: `Bearer ${process.env.EXPO_PUBLIC_API_KEY}`,
  },
});

export const currencyService = {
  convert: async (from: string, to: string, amount: number) => {
    try {
      const response = await api.get("/convert", {
        params: {
          from,
          to,
          amount,
        },
      });
      return Object.values(response.data);
    } catch (error) {
      console.error("Currency conversion error:", error);
      throw error;
    }
  },
  getCurrencies: async () => {
    try {
      const response = await api.get("/currencies");
      return Object.values(response.data);
    } catch (error) {
      console.error("Error fetching currencies:", error);
      throw error;
    }
  },
};
