

import { Project } from "@/types/project";

export const projects: Project[] = [

  {
    id: 1,
    slug: "marmaray",

    title: "Marmaray Projesi",

    year: "2014",

    employer: "OHL",

    location: "İstanbul",

    category: "Betonarme Yapı İşleri",

    folder: "2014-MARMARAY",

    cover: "/images/2014-MARMARAY/1.jpg",

    description:
      "Marmaray kapsamında gerçekleştirilen betonarme ve altyapı uygulamaları başarıyla tamamlanmıştır.",

    gallery: [
      "/images/2014-MARMARAY/1.jpg",
      "/images/2014-MARMARAY/IMG_0131.JPG",
      "/images/2014-MARMARAY/IMG_0135.JPG",
      "/images/2014-MARMARAY/IMG_0137.JPG",
      "/images/2014-MARMARAY/IMG-20130717-00199.jpg",
      "/images/2014-MARMARAY/IMG-20130825-00357.jpg",
      "/images/2014-MARMARAY/IMG-20140426-00109.jpg",
      "/images/2014-MARMARAY/IMG-20140704-00604.jpg",
    ],

    services: [
      "Betonarme",
      "Perde Beton",
      "Kalıp Sistemleri",
      "Altyapı Uygulamaları",
    ],
  },

  {
    id: 2,

    slug: "benesta-acibadem",

    title: "Benesta Acıbadem",

    year: "2024",

    employer: "ESTA Gayrimenkul",

    location: "İstanbul",

    category: "Betonarme Yapı İşleri",

    folder: "benesta acibadem",

    cover: "/images/benesta acibadem/1.jpg",

    description:
      "Benesta Acıbadem projesi kapsamında betonarme yapı imalatları gerçekleştirilmiştir.",

    gallery: [
      "/images/benesta acibadem/1.jpg",
    ],

    services: [
      "Betonarme",
      "Kalıp",
      "Taşıyıcı Sistem",
    ],
  },
];