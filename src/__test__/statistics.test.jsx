import { render, screen, waitFor } from "@testing-library/react";
import Statistics from "../pages/home/statistics";
//Mock'lamak istenilen değişkeni import et
import { totalApi } from "../utils/api";
import { mockStatisticsData } from "../utils/constant";

jest.mock("../utils/api", () => ({
  totalApi: { get: jest.fn() },
}));

describe("statistics component testleri", () => {
  // her testin sonudnda mock'ları temizle
  afterEach(() => {
    jest.clearAllMocks();
  });

  test("bileşen render olduğunda loader ekrana gelir", () => {
    //sahte fonksiyon promise döndürsün
    totalApi.get.mockReturnValue(new Promise(() => {}));

    //bileşeni renderla
    render(<Statistics />);

    //ekranda loader var mı kontrol et
    screen.getByTestId("loader");
  });

  test("api'dan hata gelirse ekrana hata mesajı gelir", async () => {
    //sahte fonksiyon hata mesajı döndürsün
    totalApi.get.mockRejectedValue(new Error("404 istatistik alınamadı"));

    //bileşeni renderla
    render(<Statistics />);

    //belirli bir sürenin ardından ekrana hata mesajı geliyor mu kontrol et
    await waitFor(() => {
      screen.getByText("Üzgünüz bir hata oluştu");
    });
  });

  test("api'dan veri gelirse ekrana veriler gelir", async () => {
    //istatistik verisini döndür
    totalApi.get.mockResolvedValue({ data: { data: mockStatisticsData } });

    //bileşeni renderla
    render(<Statistics />);

    //api isteğinin atılmasını bekle
    await waitFor(() => expect(totalApi.get).toHaveBeenCalled());

    //ekrana veriler geldi mi
    screen.getByText("Toplam vaka");
    screen.getByText("Aktif vaka");
    screen.getByText("Toplam vefat");
  });
});
