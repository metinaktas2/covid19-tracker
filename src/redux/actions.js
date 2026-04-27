import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { topoNameToCovidCountryName } from "../utils/topoToCovidCountry";

const DISEASE_COUNTRY = "https://disease.sh/v3/covid-19/countries";

export const getDetails = createAsyncThunk(
  "covid/getDetails",
  async (country) => {
    const covidName = topoNameToCovidCountryName(
      decodeURIComponent(country || "")
    );
    const encoded = encodeURIComponent(covidName);

    const covidRes = await axios.get(`${DISEASE_COUNTRY}/${encoded}`);
    const covidData = covidRes.data;

    if (covidData?.message) {
      throw new Error(covidData.message);
    }

    let countryData = null;
    try {
      const rc = await axios.get(
        `https://restcountries.com/v3.1/name/${encoded}`
      );
      countryData = rc.data[0];
    } catch {
      try {
        const rc2 = await axios.get(
          `https://restcountries.com/v3.1/name/${encodeURIComponent(
            covidData.country
          )}`
        );
        countryData = rc2.data[0];
      } catch {
        countryData = null;
      }
    }

    const day = covidData.updated
      ? new Date(covidData.updated).toISOString().split("T")[0]
      : "-";

    const flagFromCovid =
      covidData.countryInfo?.flag &&
      ({
        png: covidData.countryInfo.flag,
        svg: covidData.countryInfo.flag,
        alt: covidData.country,
      });

    const payload = {
      country: covidData.country || "-",
      continent: covidData.continent || "-",
      day,
      cases: covidData.cases ?? "-",
      deaths: covidData.deaths ?? "-",
      tests: covidData.tests ?? "-",
      population: covidData.population ?? "-",
      flag: countryData?.flags || flagFromCovid,
      capital: countryData?.capital?.[0] || "-",
      currency:
        Object.entries(countryData?.currencies || [])?.[0]?.[1]?.name || "-",
    };

    return payload;
  }
);
