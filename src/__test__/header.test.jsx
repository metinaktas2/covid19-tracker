import { render, screen } from "@testing-library/react";
import configureStore from "redux-mock-store";
import { thunk } from "redux-thunk";
import Header from "../pages/detail/header";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { mockDetailData } from "../utils/constant";

//sahte store kurulumu
const createMockStore = configureStore([thunk]);

it("store yüklenme dururmundayken ekrana loader gelir", () => {
  //bu teste özel loading durumunda sahte bir store oluştur
  const mockStore = createMockStore({
    isLoading: true,
    error: null,
    data: null,
  });

  //component render
  render(
    <Provider store={mockStore}>
      <BrowserRouter>
        <Header />
      </BrowserRouter>
    </Provider>
  );

  //ekrana loader geliyor mu?
  screen.getByTestId("loader");
});

it("store'a veri geldiğinde ekrana ülke ismi ve bayrağı gelir", () => {
  //bu teste özel verilere sahip sahte store
  const mockStore = createMockStore({
    isLoading: false,
    error: null,
    data: mockDetailData,
  });

  //component render
  render(
    <Provider store={mockStore}>
      <BrowserRouter>
        <Header />
      </BrowserRouter>
    </Provider>
  );

  //loader ekranda olmadığına emin ol
  const loader = screen.queryByTestId("loader");
  expect(loader).toBeNull();

  //ülke ismi ekranda mı?
  screen.getByRole("heading", { name: "India" });

  //ülke bayrağı ekranda mı?
  const img = screen.getByAltText(mockDetailData.flag.alt);

  //ülke bayrağının kaynağı (src) doğru mu?
  expect(img).toHaveAttribute("src", mockDetailData.flag.png);
});
