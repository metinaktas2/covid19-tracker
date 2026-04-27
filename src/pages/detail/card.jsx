import { formatDetailFieldDisplay } from "../../utils/formatDetailDisplay";

const Card = ({ item }) => {
  const [field, value] = item;
  const display = formatDetailFieldDisplay(field, value);

  return (
    <div className="p-5 border text-black shadow rounded-md">
      <p className="text-sm font-semibold mb-2 capitalize">{field}</p>
      <p className="text-lg tabular-nums">{display}</p>
    </div>
  );
};

export default Card;
