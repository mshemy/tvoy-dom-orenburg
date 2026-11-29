export const formatPrice = (price, dealType) => {
  if (!price && price !== 0) return 'По запросу';
  const formatted = new Intl.NumberFormat('ru-RU').format(Number(price));
  return dealType === 'Аренда' ? `${formatted} ₽ / мес.` : `${formatted} ₽`;
};

export const formatPricePerSqm = (price, area, dealType) => {
  if (!price || !area || dealType === 'Аренда') return null;
  const perSqm = Math.round(Number(price) / Number(area));
  return `${new Intl.NumberFormat('ru-RU').format(perSqm)} ₽/м²`;
};

export const getStatusBadge = (status) => {
  switch (status) {
    case 'sold':
      return { label: 'Продано', className: 'status-sold' };
    case 'rented':
      return { label: 'Сдано', className: 'status-rented' };
    case 'active':
    default:
      return { label: 'Активно', className: 'status-active' };
  }
};
