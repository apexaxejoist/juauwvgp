import { Crest, Icon } from "@/components/icons";
import { ThresholdLink } from "@/components/threshold-link";

export default function NotFound() {
  return (
    <main className="not-found">
      <Crest size={56} />
      <span className="eyebrow">404 / ПО ТУ СТОРОНУ</span>
      <h1>
        Эта дверь
        <br />
        <em>не существует.</em>
      </h1>
      <p>Некоторые пути не предназначены для тебя.</p>
      <ThresholdLink href="/" className="threshold-button">
        Вернуться к порогу
        <Icon name="back" size={17} />
      </ThresholdLink>
    </main>
  );
}
