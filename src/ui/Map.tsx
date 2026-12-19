import type { Location } from '../hooks/usePets';
import styles from './Map.module.css';

interface Props {
  value: Location;
  onChange: (location: Location) => void;
}

export function Map({ value, onChange }: Props) {
  function choose(event: React.MouseEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.round(((event.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((event.clientY - rect.top) / rect.height) * 100);
    onChange({ ...value, x, y });
  }

  return (
    <div className={styles.wrapper}>
      <button type="button" className={styles.map} onClick={choose} aria-label="Elegir un punto en el mapa simulado">
        <span className={styles.park} />
        <span className={styles.parkTwo} />
        <span className={styles.streetName}>AV. SANTA FE</span>
        <span className={styles.streetNameTwo}>AV. CÓRDOBA</span>
        <span className={styles.pin} style={{ left: `${value.x}%`, top: `${value.y}%` }}>⌖</span>
      </button>
      <div className={styles.caption}><span>◎</span> {value.label || 'Ubicación seleccionada'} <small>Hacé clic para mover el pin</small></div>
    </div>
  );
}
