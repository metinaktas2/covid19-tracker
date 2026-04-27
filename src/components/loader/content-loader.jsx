import { LuLoaderCircle } from "react-icons/lu";

const ContentLoader = () => {
  return (
    <div
      data-testid="loader"
      className="flex items-center gap-5 justify-center mt-20"
    >
      <p className="text-xl">Yükleniyor...</p>
      <LuLoaderCircle className="animate-spin text-blue-500 size-8" />
    </div>
  );
};

export default ContentLoader;
