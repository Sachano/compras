export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
}

export const categories = [
  "Juguetes Eróticos",
  "Lencería",
  "Salud y Bienestar",
  "Accesorios",
  "Masajes y Placer",
] as const;

export const products: Product[] = [
  { id: 1, name: "Vibrador Clásico Silencioso", description: "Vibrador compacto de silicona hipoalergénica con 10 velocidades. Sumergible, recargable por USB y ultra silencioso. Diseño ergonómico para máxima comodidad.", price: 35.00, category: "Juguetes Eróticos" },
  { id: 2, name: "Consolador Realista 8\"", description: "Consolador de silicona con textura realista y ventosa. Base segura, compatible con arnés. Color piel, 20 cm de longitud insertable.", price: 42.00, category: "Juguetes Eróticos" },
  { id: 3, name: "Plug Anal Progresivo", description: "Set de 3 plugs anales de acero inoxidable quirúrgico con base enjoyada. Tamaños: pequeño, mediano y grande. Ideales para principiantes y avanzados.", price: 38.00, category: "Juguetes Eróticos" },
  { id: 4, name: "Vibrador Mariposa", description: "Vibrador con forma de mariposa para estimulación del clítoris. Control remoto inalámbrico, 7 modos de vibración. Cierre de piernas ajustable.", price: 28.00, category: "Juguetes Eróticos" },
  { id: 5, name: "Anillo Vibrador para Pareja", description: "Anillo eréctil con estimulador de clítoris integrado. Silicona suave, 5 modos de vibración. Recargable y lavable.", price: 22.00, category: "Juguetes Eróticos" },
  { id: 6, name: "Bullet Vibrator", description: "Mini vibrador tipo bala de alta potencia. 8 modos de vibración, funcionamiento con pilas LR44. Discreto y portátil.", price: 15.00, category: "Juguetes Eróticos" },
  { id: 7, name: "Varita Mágica Recargable", description: "Varita de masajes con cabezal flexible de silicona. 20 niveles de intensidad, recargable USB. Estimulación profunda y potente.", price: 55.00, category: "Juguetes Eróticos" },
  { id: 8, name: "Masturbador Masculino", description: "Masturbador texturizado con sleeve intercambiable. Carcasa rígida con interior de silicona suave. 10 texturas internas diferentes.", price: 32.00, category: "Juguetes Eróticos" },
  { id: 9, name: "Vibrador Dual Punto G", description: "Vibrador curvo con doble motor para estimulación del punto G y clítoris. Silicona médica, impermeable, 12 modos.", price: 48.00, category: "Juguetes Eróticos" },
  { id: 10, name: "Esposas de Peluche", description: "Esposas forradas en suave peluche con cierre de velcro ajustable. Ideal para juegos de rol. Incluye argolla conectora.", price: 18.00, category: "Accesorios" },
  { id: 11, name: "Venda para los Ojos", description: "Antifaz de seda negra para juegos de sensaciones. Ajustable, suave y cómodo. Bloquea la luz completamente.", price: 12.00, category: "Accesorios" },
  { id: 12, name: "Kit de Masajes con Velas", description: "Vela de masaje aromática de soja natural. Se derrite en aceite tibio. Aroma a vainilla y canela. 150ml.", price: 20.00, category: "Masajes y Placer" },
  { id: 13, name: "Aceite de Masaje Corporal", description: "Aceite de masaje con aroma a frutos rojos. Fórmula no grasosa, hidratante con vitamina E. 200ml.", price: 16.00, category: "Masajes y Placer" },
  { id: 14, name: "Lubricante Base Agua", description: "Lubricante íntimo de larga duración base agua. Sin sabor, hipoalergénico, compatible con preservativos. 250ml.", price: 10.00, category: "Salud y Bienestar" },
  { id: 15, name: "Lubricante con Sabor a Fresa", description: "Lubricante comestible sabor fresa. Base agua, sin azúcar ni parabenos. Fórmula suave y agradable. 150ml.", price: 12.00, category: "Salud y Bienestar" },
  { id: 16, name: "Preservativos Ultra Sensibles", description: "Caja de 12 preservativos de látex ultra finos. Mayor sensibilidad y protección. Con lubricante y punta reservorio.", price: 8.00, category: "Salud y Bienestar" },
  { id: 17, name: "Preservativos con Textura", description: "Caja de 10 preservativos con textura anillada para mayor placer. Látex de alta calidad con lubricante extra.", price: 9.00, category: "Salud y Bienestar" },
  { id: 18, name: "Crema Retardante para Hombres", description: "Crema desensibilizante que ayuda a prolongar la relación. Aplicación tópica, efecto progresivo. 30ml.", price: 14.00, category: "Salud y Bienestar" },
  { id: 19, name: "Estimulante Femenino en Gel", description: "Gel de acción cálida para aumentar la sensibilidad femenina. Aplicación local, efecto inmediato. 50ml.", price: 18.00, category: "Salud y Bienestar" },
  { id: 20, name: "Lubricante de Silicona", description: "Lubricante premium de silicona para uso acuático. Máxima duración, hipoalergénico. 100ml.", price: 15.00, category: "Salud y Bienestar" },
  { id: 21, name: "Conjunto de Lencería Baby Doll", description: "Baby doll de encaje negro con tirantes ajustables. Incluye tanga a juego. Tallas S-M-L. Poliéster y encaje.", price: 30.00, category: "Lencería" },
  { id: 22, name: "Medias de Red", description: "Medias de red hasta el muslo con liga incluida. Diseño clásico en negro. Talla única. Nylon elástico.", price: 12.00, category: "Lencería" },
  { id: 23, name: "Corsé de Cuero Sintético", description: "Corsé ajustable con costuras estilo corsetería. Cierre frontal con broches y lazos traseros. Tallas S-M-L.", price: 45.00, category: "Lencería" },
  { id: 24, name: "Tangas de Encaje (Pack 3)", description: "Pack de 3 tangas de encaje en colores: rojo, negro y blanco. Talla única con elástico cómodo.", price: 20.00, category: "Lencería" },
  { id: 25, name: "Body de Encaje Abierto", description: "Body de encaje transparente con aberturas estratégicas. Cierre en la entrepierna con broches. Tallas S-M-L.", price: 28.00, category: "Lencería" },
  { id: 26, name: "Sujetador Push-Up", description: "Sujetador push-up con aros y relleno desmontable. Encaje floral en borde. Tallas 34-40.", price: 25.00, category: "Lencería" },
  { id: 27, name: "Liguero Clásico", description: "Liguero de encaje con 4 ligas ajustables. Talle ajustable con cierre de ganchos. Color negro.", price: 22.00, category: "Lencería" },
  { id: 28, name: "Vela de Masaje Aromática", description: "Vela de masaje de cera de soja con aroma a lavanda. Se derrite en aceite tibio para masajes. 100ml.", price: 18.00, category: "Masajes y Placer" },
  { id: 29, name: "Arnés Doble para Pareja", description: "Arnés ajustable de nylon para juegos de pareja. Hebillas de metal, 3 posiciones. Incluye anillo intercambiable.", price: 35.00, category: "Accesorios" },
  { id: 30, name: "Juego de Dados Eróticos", description: "2 dados de madera: uno con acciones y otro con partes del cuerpo. 36 combinaciones diferentes. Ideal para romper la rutina.", price: 14.00, category: "Juguetes Eróticos" },
  { id: 31, name: "Masajeador de Mano", description: "Masajeador manual con puntas de silicona para masajes de precisión. Ligero y fácil de usar en cualquier parte del cuerpo.", price: 15.00, category: "Masajes y Placer" },
  { id: 32, name: "Lubricante Sabor Tutti Frutti", description: "Lubricante comestible sabor tutti frutti. Base agua, sin azúcar. 200ml. Ideal para sexo oral.", price: 11.00, category: "Salud y Bienestar" },
];
