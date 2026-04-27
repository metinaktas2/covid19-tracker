import { render, screen } from "@testing-library/react";
import Item from "../pages/home/item";

test("Gönderilen proplar doğru şekilde kullanılır", () => {
  //test edilecek bileşeni renderla
  render(<Item color="text-gray-500" text="Toplam test" value="298M" />);

  //gerekli elementler çağır (icon,span,h2)
  const icon = screen.getByRole("img");
  const span = screen.getByRole("span");
  const h2 = screen.getByRole("heading");

  //color prpopu ile gelen değer icon'un class'ında var mı kontrol et
  expect(icon).toHaveClass("text-gray-500");

  //text propu ile gelen değer span'a yazıldı mı?
  expect(span).toHaveTextContent("Toplam test");

  //value propu ile gelen değer h2'ye yazıldı mı?
  expect(h2).toHaveTextContent("298M");
});
