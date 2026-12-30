import type { FunctionComponent, SVGProps } from 'react';
import type { TransactionCategory } from '@/api/types';
import EntertainmentIcon from '@/assets/icons/entertainment.svg?react';
import FoodIcon from '@/assets/icons/food.svg?react';
import HousingIcon from '@/assets/icons/housing.svg?react';
import IncomeIcon from '@/assets/icons/income.svg?react';
import TransferIcon from '@/assets/icons/menu-transactions.svg?react';
import OthersIcon from '@/assets/icons/others.svg?react';
import ShoppingIcon from '@/assets/icons/shopping.svg?react';
import TransportationIcon from '@/assets/icons/transportation.svg?react';

const icons: Record<TransactionCategory, FunctionComponent<SVGProps<SVGSVGElement>>> = {
  Housing: HousingIcon,
  Food: FoodIcon,
  Transportation: TransportationIcon,
  Entertainment: EntertainmentIcon,
  Shopping: ShoppingIcon,
  Others: OthersIcon,
  Income: IncomeIcon,
  Transfer: TransferIcon,
};

interface CategoryIconProps {
  category: TransactionCategory;
}

export const CategoryIcon = ({ category }: CategoryIconProps) => {
  const Icon = icons[category] ?? OthersIcon;
  return <Icon role="img" aria-label={category} />;
};
