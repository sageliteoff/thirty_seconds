import axios from "axios";
import dayjs from "dayjs";
import { WordRepository } from "../repositories";
import { WordService } from "./word.service";

const LOCAL_STORAGE_TOKEN_KEY = "user_token";


const apiClient = axios.create({
    headers: {
      "Content-Type": "application/json",
    },
  });

  apiClient.interceptors.request.use((config) => {

    if (config.headers.Authorization) return config;

    const token = localStorage.getItem(LOCAL_STORAGE_TOKEN_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

const wordRepository = new WordRepository(apiClient);

const wordService = new WordService(wordRepository);

const utils = {
  formatDateTime(date: string | number | Date) {
    return dayjs(date).format('DD MMM YYYY, h:mm A')
  },

  formatDate(date: string | number | Date) {
    return dayjs(date).format('DD MMM YYYY')
  },

 formatDatetimeISO(date: string | number | Date) {
    return dayjs(date).format('YYYY-MM-DDTHH:mm:ss')
  },

  formatDateForInput(date: string | number | Date, ) {
    return dayjs(date).format('YYYY-MM-DD')
  },

 numberOnlyInputEventHandler(e: Event) {
    const input = e.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');

  },

  formatTextAsCurrency(e:Event){

    const input = e.target as HTMLInputElement;

    input.value = input.value.replace(/[^0-9.]/g, '');
    input.value = input.value.replace(/,/g, '');
    input.value = input.value.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  },

  clearCurrencyFormatting(e: Event) {
    const input = e.target as HTMLInputElement;
    input.value = input.value.replace(/,/g, '');
    input.value = input.value.replace(/\./, '');
  },

  formatNumber(value: number) {
    return new Intl.NumberFormat().format(value);
  }


};


const services = { utils, wordService };

export default services;

