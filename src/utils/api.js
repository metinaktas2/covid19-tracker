import axios from "axios";

const totalApi = axios.create({
  baseURL: "https://covid-19-statistics.p.rapidapi.com",
  headers: {
    "x-rapidapi-key": "d4806271femshe514f4e0e9a5dddp1b4a63jsn1e947a603c5a",
    "x-rapidapi-host": "covid-19-statistics.p.rapidapi.com",
  },
});

export { totalApi };
