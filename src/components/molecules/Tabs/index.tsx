import clsx from 'clsx';
import styles from './index.module.scss';

interface TabsProps<TValue extends string> {
  label: string;
  values: readonly TValue[];
  selected: TValue;
  onSelect: (value: TValue) => void;
}

export const Tabs = <TValue extends string>({
  label,
  values,
  selected,
  onSelect,
}: TabsProps<TValue>) => (
  <div className={styles.tabs} role="group" aria-label={label}>
    {values.map((value) => (
      <button
        key={value}
        type="button"
        aria-pressed={value === selected}
        className={clsx(styles.tab, value === selected && styles.selected)}
        onClick={() => onSelect(value)}
      >
        {value}
      </button>
    ))}
  </div>
);
