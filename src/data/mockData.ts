export interface ServiceFeature {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export interface ServiceBanner {
  id: number;
  title: string;
  subtitle: string;
  img: string;
  bgColor: string;
  textColor: string;
}

export const serviceFeatures: ServiceFeature[] = [
  {
    id: 1,
    icon: 'fas fa-car-side',
    title: 'Miễn phí vận chuyển',
    description: 'Miễn phí cho đơn hàng trên $300',
  },
  {
    id: 2,
    icon: 'fas fa-user-shield',
    title: 'Thanh toán bảo mật',
    description: 'Thanh toán bảo mật 100%',
  },
  {
    id: 3,
    icon: 'fas fa-exchange-alt',
    title: '30 ngày đổi trả',
    description: 'Đảm bảo hoàn tiền trong 30 ngày',
  },
  {
    id: 4,
    icon: 'fa fa-phone-alt',
    title: 'Hỗ trợ 24/7',
    description: 'Hỗ trợ nhanh chóng mọi lúc',
  },
];

export const serviceBanners: ServiceBanner[] = [
  {
    id: 1,
    title: 'Táo tươi sạch',
    subtitle: 'Giảm 20%',
    img: 'featur-1.jpg',
    bgColor: 'bg-secondary',
    textColor: 'text-white',
  },
  {
    id: 2,
    title: 'Trái cây ngon',
    subtitle: 'Miễn phí giao hàng',
    img: 'featur-2.jpg',
    bgColor: 'bg-dark',
    textColor: 'text-primary',
  },
  {
    id: 3,
    title: 'Rau củ ngoại nhập',
    subtitle: 'Giảm ngay 30$',
    img: 'featur-3.jpg',
    bgColor: 'bg-primary',
    textColor: 'text-white',
  },
];
