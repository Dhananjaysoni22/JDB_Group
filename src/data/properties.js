export const propertiesData = [
  {
    id: 'apna-bunglow',
    name: 'Apna Bunglow',
    category: 'Villa',
    status: 'Villa · Sold Out',
    location: 'Jaipur, Rajasthan',
    image:
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=900&q=85',
    desc: 'Exclusive gated enclave of independent luxury villas in Jaipur. Positioned and 100% sold out through JDB Group’s strategic advisory mandate.',
  },
  {
    id: 'defined-world-city',
    name: 'DefineD World City',
    category: 'Plot',
    status: 'Plot · Sold Out',
    location: 'Jaipur, Rajasthan',
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=85',
    desc: 'Master-planned JDA-approved plotted township in Jaipur’s high-growth corridor, achieving full phase-wise inventory absorption.',
  },
  {
    id: 'krishna-kunj',
    name: 'Krishna Kunj',
    category: 'Plot',
    status: 'Plot · Sold Out',
    location: 'Jaipur, Rajasthan',
    image:
      'https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=900&q=85',
    desc: 'Well-connected residential plotted development delivering transparent documentation and rapid buyer subscription.',
  },
  {
    id: 'sb-heights-2',
    name: 'SB Heights – II',
    category: 'Apartment',
    status: 'Apartment · Sold Out',
    location: 'Jaipur, Rajasthan',
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=85',
    desc: 'Contemporary multi-storey urban apartments engineered for natural light, connectivity, and family living—100% sold out.',
  },
  {
    id: 'bhavya-residency',
    name: 'Bhavya Residency',
    category: 'Apartment',
    status: 'Apartment · Sold Out',
    location: 'Jaipur, Rajasthan',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85',
    desc: 'Refined residential apartment community in Jaipur positioned for enduring quality and strong end-user trust.',
  },
  {
    id: 'shiv-pearl-3',
    name: 'Shiv Pearl-III',
    category: 'Plot',
    status: 'Plot · Sold Out',
    location: 'Jaipur, Rajasthan',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=85',
    desc: 'High-appreciation plotted development in Jaipur, completely subscribed by investors and families.',
  },
  {
    id: 'kdms-skywalk',
    name: 'KDMS Skywalk',
    category: 'Apartment',
    status: 'Apartment · Featured',
    location: 'Jaipur, Rajasthan',
    image:
      'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=900&q=85',
    desc: 'Landmark sky-living residential & lifestyle destination in Jaipur advised by JDB Group.',
  },
  {
    id: 'apna-aashiyana',
    name: 'Apna Aashiyana',
    category: 'Villa',
    status: 'Villa · Featured',
    location: 'Jaipur, Rajasthan',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85',
    desc: 'Thoughtfully designed family residences combining serene neighborhood planning with accessible luxury.',
  },

];

export const propertyCategoryMeta = [
  { key: 'all', label: 'All' },
  { key: 'Villa', label: 'Villas' },
  { key: 'Plot', label: 'Plots' },
  { key: 'Apartment', label: 'Apartments' },
];

export function getPropertyCategories(items = propertiesData) {
  return propertyCategoryMeta.map((cat) => {
    const count =
      cat.key === 'all'
        ? items.length
        : items.filter((item) => item.category === cat.key).length;

    return {
      ...cat,
      count,
      label: `${cat.label} (${count})`,
    };
  });
}

export function getPropertyStats(items = propertiesData) {
  const soldOutCount = items.filter((item) =>
    item.status.toLowerCase().includes('sold out')
  ).length;
  const villaCount = items.filter((item) => item.category === 'Villa').length;
  const plotCount = items.filter((item) => item.category === 'Plot').length;
  const apartmentCount = items.filter(
    (item) => item.category === 'Apartment'
  ).length;

  return {
    total: items.length,
    soldOutCount,
    villaCount,
    plotCount,
    apartmentCount,
  };
}
