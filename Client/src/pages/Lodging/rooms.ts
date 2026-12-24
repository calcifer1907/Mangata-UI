export interface RoomImage {
  id: number;
  url: string;
  alt: string;
}

export interface Room {
  id: string;
  title: string;
  roomCount: number;
  maxCapacity: number;
  size: string;
  description: string;
  price: string;
  images: RoomImage[];
}

export const rooms: Room[] = [
  {
    id: "101",
    title: "Cabaña 101",
    roomCount: 1,
    maxCapacity: 2,
    size: "90 M²",
    description:
      "Políticas de ingreso: Check In 16:00 - Check Out 13:00",
    price: "$ 892.500 COP",
    images: [
      {
        id: 1,
        url: "/images/Lodging/IMG_7495.webp",
        alt: "Vista principal de la villa",
      },
      {
        id: 2,
        url: "/images/Lodging/IMG_7541.webp",
        alt: "Habitación principal",
      },
      {
        id: 3,
        url: "/images/Lodging/IMG_7472.webp",
        alt: "Baño de lujo",
      },
    ],
  },
  {
    id: "102",
    title: "Cabaña 102",
    roomCount: 2,
    maxCapacity: 3,
    size: "90 M²",
    description:
      "Políticas de ingreso: Check In 16:00 - Check Out 13:00",
    price: "$ 892.500 COP",
    images: [
      {
        id: 1,
        url: "/images/Lodging/IMG_7425.webp",
        alt: "Vista principal de la villa",
      },
      {
        id: 2,
        url: "/images/Lodging/IMG_7385.webp",
        alt: "Habitación principal",
      },
      {
        id: 3,
        url: "/images/Lodging/IMG_7377.webp",
        alt: "Desayuno en la terraza",
      },
      {
        id: 4,
        url: "/images/Lodging/IMG_4320.webp",
        alt: "Desayuno en la terraza",
      },
      {
        id: 5,
        url: "/images/Lodging/IMG_4321.webp",
        alt: "Desayuno en la terraza",
      },
    ],
  },
  {
    id: "103",
    title: "Cabaña 103",
    roomCount: 1,
    maxCapacity: 2,
    size: "90 M²",
    description:
      "Políticas de ingreso: Check In 16:00 - Check Out 13:00",
    price: "$ 892.500 COP",
    images: [
      {
        id: 1,
        url: "/images/Lodging/IMG_4313.webp",
        alt: "Vista principal de la villa",
      },
      {
        id: 2,
        url: "/images/Lodging/IMG_4312.webp",
        alt: "Habitación principal",
      },
      {
        id: 3,
        url: "/images/Lodging/IMG_4317.webp",
        alt: "Baño de lujo",
      },
    ],
  },
  {
    id: "104",
    title: "Cabaña 104",
    roomCount: 2,
    maxCapacity: 4,
    size: "90 M²",
    description:
      "Políticas de ingreso: Check In 16:00 - Check Out 13:00",
    price: "$ 1.106.700 COP",
    images: [
      {
        id: 1,
        url: "/images/Lodging/IMG_401.webp",
        alt: "Vista principal de la villa",
      },
      {
        id: 2,
        url: "/images/Lodging/IMG_402.webp",
        alt: "Vista principal de la villa",
      },
      {
        id: 3,
        url: "/images/Lodging/IMG_403.webp",
        alt: "Vista principal de la villa",
      },
      {
        id: 4,
        url: "/images/Lodging/IMG_404.webp",
        alt: "Vista principal de la villa",
      },
      {
        id: 5,
        url: "/images/Lodging/IMG_405.webp",
        alt: "Vista principal de la villa",
      },
    ],
  },
];
