// Textos y horarios de publicación de Llanganates (hora de Ecuador, UTC-5).
const YT = "https://www.youtube.com/@relatos.delamitad";
const TT = "https://www.tiktok.com/@relatosdelamitad";
const FB = "https://www.facebook.com/RelatosDeLaMitad";

export const PUBLICACION = {
  largo: {
    archivo: "out/llanganates-largo.mp4",
    miniatura: "out/llanganates-miniatura.jpg",
    titulo: "El tesoro de los Llanganates: el oro maldito de Rumiñahui",
    texto: `Un soldado español pobre se casó con una joven indígena… y su suegro lo llevó a la cueva donde Rumiñahui escondió el oro de Atahualpa. 🏔️✨

Antes de morir, dejó al rey de España el camino exacto. Desde entonces, muchos lo siguieron. Algunos nunca regresaron.

¿Crees que el oro sigue en los Llanganates? Te leo en los comentarios 👇

▶️ YouTube: ${YT}
🎵 TikTok: ${TT}

Imágenes y animaciones: recreaciones generadas con IA. La leyenda tiene varias versiones; contamos las más conocidas.
#llanganates #rumiñahui #tesoroinca #leyendasdeecuador #misterio`,
    cuando: "2026-10-30T19:00:00-05:00",
  },
  reels: [
    { archivo: "out/llanganates-reel1.mp4", cuando: "2026-10-31T19:30:00-05:00",
      texto: `Hay un tesoro inca escondido en una montaña del Ecuador… y nadie lo ha encontrado 🏔️✨\n\nRelato completo en la página 👆\n#llanganates #incas #tesoro #ecuador #misterio` },
    { archivo: "out/llanganates-reel2.mp4", cuando: "2026-11-01T19:30:00-05:00",
      texto: `Un soldado pobre se casó con una indígena… y de un día para otro se volvió millonario 😳 ¿Tú habrías buscado ese oro?\n\nLo que escribió antes de morir, en la página 👆\n#leyendas #ecuador #historia #tesoroinca #misterio` },
    { archivo: "out/llanganates-reel3.mp4", cuando: "2026-11-02T19:30:00-05:00",
      texto: `Un fraile siguió el mapa del tesoro… y una noche desapareció en la niebla 🕯️ ¿Tú habrías seguido el mapa?\n\nLa historia completa en la página 👆\n#leyendas #llanganates #misterio #historiasreales #ecuador` },
    { archivo: "out/llanganates-reel4.mp4", cuando: "2026-11-03T19:30:00-05:00",
      texto: `Dos marineros dijeron que encontraron la cueva de oro… y ninguno volvió por el resto 🌊\n\n¿Verdad o mentira? Relato completo en la página 👆\n#tesoro #misterio #llanganates #leyendas #ecuador` },
  ],
  // Solo TikTok: la historia completa en vertical, por partes.
  partes: [
    { archivo: "out/llanganates-parte1.mp4", cuando: "2026-10-30T21:00:00-05:00", yt: "2026-11-02T22:00:00-05:00", texto: `El tesoro de los Llanganates · Parte 1 🏔️ El oro que Rumiñahui escondió de los conquistadores. ¿Sabías que ese oro sigue escondido?\n\nSígueme para la Parte 2 👆\n#llanganates #rumiñahui #incas #leyendas #parte1` },
    { archivo: "out/llanganates-parte2.mp4", cuando: "2026-10-31T13:00:00-05:00", yt: "2026-11-03T22:00:00-05:00", texto: `El tesoro de los Llanganates · Parte 2 ✨ El soldado Valverde y el mapa que le dejó al rey. ¿Tú habrías seguido ese mapa?\n\nSígueme para la Parte 3 👆\n#llanganates #tesoro #leyendas #ecuador #parte2` },
    { archivo: "out/llanganates-parte3.mp4", cuando: "2026-11-01T13:00:00-05:00", yt: "2026-11-04T22:00:00-05:00", texto: `El tesoro de los Llanganates · Parte 3 🕯️ Los que siguieron el mapa… y desaparecieron. ¿Tú te habrías atrevido a entrar?\n\nSígueme para la Parte 4 👆\n#llanganates #misterio #leyendas #ecuador #parte3` },
    { archivo: "out/llanganates-parte4.mp4", cuando: "2026-11-02T13:00:00-05:00", yt: "2026-11-05T22:00:00-05:00", texto: `El tesoro de los Llanganates · Parte 4 (final) 🌊 La cueva de oro de los marineros ingleses.\n\n¿Existe el tesoro? Comenta 👇\n#llanganates #tesoroinca #leyendas #ecuador #final` },
  ],
};

export const YOUTUBE = {
  largo: {
    titulo: "El tesoro de los Llanganates: el oro maldito de Rumiñahui (la historia completa)",
    descripcion: (capitulos) => `En lo profundo de los Llanganates, según la tradición, está escondido el oro que Rumiñahui le quitó a los conquistadores. Un soldado español lo encontró, se volvió rico y dejó al rey el camino exacto: el Derrotero de Valverde. Desde entonces, frailes, mineros y marineros ingleses lo siguieron… y muchos no volvieron.

${capitulos}

🕯️ Nuevo relato cada semana. El próximo: la Dama Tapada de Guayaquil.

Las imágenes y animaciones son recreaciones generadas con IA. La leyenda tiene varias versiones; aquí contamos las más conocidas.

📘 Facebook: ${FB}
🎵 TikTok: ${TT}

#llanganates #rumiñahui #tesoroinca #leyendasdeecuador #misterio #historiadeecuador`,
    etiquetas: ["llanganates", "tesoro de los llanganates", "derrotero de valverde", "rumiñahui", "oro de atahualpa", "tesoro inca", "leyendas ecuatorianas", "leyendas de ecuador", "misterios de ecuador", "historia de ecuador", "barth blake"],
  },
  reels: [
    { titulo: "Hay un tesoro inca que nadie ha encontrado 🏔️ #leyendas #shorts" },
    { titulo: "Un soldado pobre se casó… y se volvió millonario 😳 #ecuador #shorts" },
    { titulo: "El fraile que desapareció buscando oro 🕯️ #misterio #shorts" },
    { titulo: "Dijeron que encontraron el oro… y murieron 🌊 #tesoro #shorts" },
  ],
};

// ── Ritmo alto (nov 2026): reels cortos de "un dato" a las 12:30 y episodios de 3-5 min a las 20:00 (Facebook con anuncios + YouTube).
PUBLICACION.reels.push(
  { archivo: "out/llanganates-reel5.mp4", cuando: "2026-11-03T12:30:00-05:00", texto: `Antes de morir, le dejó al rey de España el camino exacto al tesoro 📜\n\nLa historia completa en la página 👆 ¿Lo seguirías?\n#llanganates #derrotero #tesoroinca #leyendas #ecuador` },
  { archivo: "out/llanganates-reel6.mp4", cuando: "2026-11-05T12:30:00-05:00", texto: `Un minero hizo el mapa del tesoro de los Llanganates… y murió antes de reclamarlo 🗺️\n\nRelato completo en la página 👆 ¿Maldición o casualidad?\n#llanganates #tesoro #misterio #ecuador #leyendas` },
  { archivo: "out/llanganates-reel7.mp4", cuando: "2026-11-07T12:30:00-05:00", texto: `Dos marineros ingleses dijeron que encontraron una cueva llena de oro inca ✨\n\n¿Verdad o mentira? La historia en la página 👆\n#llanganates #tesoroinca #misterio #historia #leyendas` },
  { archivo: "out/llanganates-reel8.mp4", cuando: "2026-11-09T12:30:00-05:00", texto: `En los Llanganates la niebla cae en minutos… y algunos exploradores nunca volvieron 🌫️\n\nLa historia completa en la página 👆 ¿Irías?\n#llanganates #ecuador #misterio #aventura #leyendas` },
  { archivo: "out/llanganates-reel9.mp4", cuando: "2026-11-01T12:30:00-05:00", texto: `Atahualpa prometió una habitación llena de oro para salvar su vida… y una parte nunca llegó 👑\n\n¿Dónde está ese oro? En la página 👆\n#atahualpa #oroinca #historia #misterio #ecuador` },
);
YOUTUBE.reels.push(
  { titulo: "El mapa del tesoro que le dejó al rey 📜 #tesoro #shorts" },
  { titulo: "Hizo el mapa del tesoro… y murió 🗺️ #misterio #shorts" },
  { titulo: "Encontraron una cueva llena de oro inca ✨ #tesoro #shorts" },
  { titulo: "El parque donde la niebla se traga a la gente 🌫️ #ecuador #shorts" },
  { titulo: "Prometió una habitación llena de oro 👑 #atahualpa #shorts" },
);
PUBLICACION.episodios = [
  { archivo: "out/llanganates-episodio1.mp4", cuando: "2026-11-03T20:00:00-05:00", titulo: "Llanganates · Episodio 1: el oro de Rumiñahui",
    texto: `Llanganates · Episodio 1 🏔️ El oro que Rumiñahui escondió, el soldado Valverde y el mapa que le dejó al rey.\n\nMañana, el Episodio 2: los que siguieron el mapa. ¿Lo seguirías tú? 👇\n#llanganates #rumiñahui #tesoroinca #leyendasdeecuador #misterio` },
  { archivo: "out/llanganates-episodio2.mp4", cuando: "2026-11-04T20:00:00-05:00", titulo: "Llanganates · Episodio 2: los que siguieron el mapa",
    texto: `Llanganates · Episodio 2 🌫️ El fraile que desapareció, el minero del mapa y la cueva de oro de los marineros ingleses.\n\n¿Crees que el oro sigue ahí? Comenta 👇\n#llanganates #tesoroinca #misterio #ecuador #leyendas` },
];
YOUTUBE.episodios = [
  { titulo: "Llanganates | Episodio 1: el oro de Rumiñahui y el derrotero de Valverde" },
  { titulo: "Llanganates | Episodio 2: el fraile, el minero y la cueva de oro" },
];

// Relleno del mismo día (sáb 31-oct): más publicaciones desde hoy.
PUBLICACION.reels.push({"archivo":"out/llanganates-reel10.mp4","cuando":"2026-10-31T16:00:00-05:00","texto":"Su suegro lo llevó a las montañas… y ahí vio más oro del que un soldado pobre podía imaginar ✨\n\nLa historia completa en la página 👆 ¿Tú habrías vuelto por más?\n#llanganates #tesoroinca #valverde #misterio #ecuador"});
YOUTUBE.reels.push({"titulo":"El día que encontró el oro inca ✨ #tesoro #shorts"});

// reel nuevo 2026-11-12
PUBLICACION.reels.push({"archivo":"out/llanganates-reel11.mp4","cuando":"2026-11-16T12:30:00-05:00","texto":"Según la tradición, el oro de Rumiñahui sigue escondido en los Llanganates. Es una leyenda, no un hecho confirmado. ¿Tú qué crees que pasó? #Llanganates #LeyendasEcuador #Tesoros"});
YOUTUBE.reels.push({"titulo":"¿Dónde quedó el oro de Rumiñahui en los Llanganates? #shorts"});

// reel nuevo 2026-11-13
PUBLICACION.reels.push({"archivo":"out/llanganates-reel12.mp4","cuando":"2026-11-17T16:00:00-05:00","texto":"Un minero recorrió los Llanganates, dejó un mapa y su historia sigue sin cerrarse. Según la tradición, cada persona que se acercó al oro corrió la misma suerte. ¿Tú crees que sigue ahí? #Llanganates #TesorosEcuador #Leyendas #MisterioEcuador"});
YOUTUBE.reels.push({"titulo":"El mapa de Guzmán: ¿dónde quedó el oro de los Llanganates? #shorts"});

// reel nuevo 2026-11-13
PUBLICACION.reels.push({"archivo":"out/llanganates-reel13.mp4","cuando":"2026-11-18T12:30:00-05:00","texto":"Según la tradición, el Derrotero de Valverde llevaba al oro de Rumiñahui en los Llanganates. ¿Tú seguirías un mapa así? #Llanganates #Ecuador #Leyendas #Tesoros"});
YOUTUBE.reels.push({"titulo":"¿Por qué varios se perdieron siguiendo el mapa de Valverde? #shorts"});

// reel nuevo 2026-11-14
PUBLICACION.reels.push({"archivo":"out/llanganates-reel14.mp4","cuando":"2026-11-19T12:30:00-05:00","texto":"¿Crees que el oro de los Llanganates sigue escondido? Cuéntanos qué opinas en los comentarios. #Llanganates #LeyendasEcuador #TesorosPerdidos #Ecuador"});
YOUTUBE.reels.push({"titulo":"¿Qué vieron dentro de la cueva de oro del Llanganates? #shorts"});

// reel nuevo 2026-11-14
PUBLICACION.reels.push({"archivo":"out/llanganates-reel15.mp4","cuando":"2026-11-20T12:30:00-05:00","texto":"Un mapa escrito para un rey, con señales que dependen unas de otras. ¿Tú habrías seguido el derrotero de Valverde? Cuéntame en los comentarios. #Llanganates #TesorosDeEcuador #Leyendas"});
YOUTUBE.reels.push({"titulo":"El derrotero de Valverde: ¿una trampa de cerros iguales? #shorts"});

// reel nuevo 2026-11-14
PUBLICACION.reels.push({"archivo":"out/llanganates-reel16.mp4","cuando":"2026-11-17T12:30:00-05:00","texto":"Según las cartas de Blake, que muchos creen una invención. ¿Le crees o es otra leyenda de los Llanganates? Cuéntamelo en los comentarios. #Llanganates #TesorosDeEcuador #Leyendas"});
YOUTUBE.reels.push({"titulo":"¿Miles de piezas de oro en una cueva? Lo que escribió Blake #shorts"});

// reel nuevo 2026-11-15
PUBLICACION.reels.push({"archivo":"out/llanganates-reel17.mp4","cuando":"2026-11-21T10:00:00-05:00","texto":"Según la tradición, el general Rumiñahui se llevó el oro de Atahualpa a la montaña, y nadie lo ha presentado. ¿Crees que sigue ahí? Cuéntanos tu teoría. #Llanganates #LeyendasEcuador #TesoroPerdido"});
YOUTUBE.reels.push({"titulo":"¿Qué hizo Rumiñahui con el oro de Atahualpa? #shorts"});

// reel nuevo 2026-11-15
PUBLICACION.reels.push({"archivo":"out/llanganates-reel18.mp4","cuando":"2026-11-21T12:30:00-05:00","texto":"¿El oro de Rumiñahui existe o es solo leyenda? Las cartas de Blake dicen que sí, pero nadie ha mostrado una pieza. Tú, ¿qué crees? Cuéntanos en los comentarios. #Llanganates #LeyendasEcuador #Tesoros"});
YOUTUBE.reels.push({"titulo":"¿Dónde está el oro de Rumiñahui? Nadie ha mostrado una pieza #shorts"});

// reel nuevo 2026-11-15
PUBLICACION.reels.push({"archivo":"out/llanganates-reel19.mp4","cuando":"2026-11-22T12:30:00-05:00","texto":"Blake escribió que vio miles de estatuas de oro en una cueva de los Llanganates. ¿Le crees o es una invención? Cuéntame en los comentarios. #Llanganates #Ecuador #Tesoros #Leyendas"});
YOUTUBE.reels.push({"titulo":"¿Qué vieron dos marineros dentro de la cueva de oro? #shorts"});

// reel nuevo 2026-11-17
PUBLICACION.reels.push({"archivo":"out/llanganates-reel20.mp4","cuando":"2026-11-18T19:00:00-05:00","texto":"Según la tradición, Rumiñahui escondió el oro de Atahualpa en los Llanganates y nunca dijo dónde. ¿Tú crees que sigue ahí? Cuéntame en los comentarios. #Llanganates #TesorosEcuador #Leyendas"});
YOUTUBE.reels.push({"titulo":"¿Y si Rumiñahui nunca entregó el oro de Atahualpa? #shorts"});

// reel nuevo 2026-11-20
PUBLICACION.reels.push({"archivo":"out/llanganates-reel21.mp4","cuando":"2026-11-28T12:30:00-05:00","texto":"Según la tradición, Rumiñahui nunca entregó el oro de Atahualpa a los españoles. ¿Tú crees que sigue escondido en los Llanganates? Cuéntamelo en los comentarios. #Llanganates #Ecuador #TesorosPerdidos #LeyendasEcuador"});
YOUTUBE.reels.push({"titulo":"¿Y si el oro de Rumiñahui nunca salió de la montaña? #shorts"});

// reel nuevo 2026-11-21
PUBLICACION.reels.push({"archivo":"out/llanganates-reel22.mp4","cuando":"2026-12-01T12:30:00-05:00","texto":"¿Se llevó Rumiñahui el oro de Atahualpa o lo escondió en la montaña? La tradición lo cuenta así, sin pruebas. ¿Tú qué crees? Cuéntamelo en los comentarios. #Llanganates #TesoroEcuador #Leyendas #Rumiñahui"});
YOUTUBE.reels.push({"titulo":"¿Y si Rumiñahui se llevó el oro de Atahualpa? #shorts"});

// reel nuevo 2026-11-21
PUBLICACION.reels.push({"archivo":"out/llanganates-reel23.mp4","cuando":"2026-11-25T22:00:00-05:00","texto":"Según la tradición, un soldado español pobre terminó con más oro del que podía imaginar. ¿Quién le contó dónde estaba? ¿Tú lo sabías? Escríbelo en los comentarios. #Llanganates #OroDeRumiñahui #Leyendas #Ecuador"});
YOUTUBE.reels.push({"titulo":"¿Quién le contó a Valverde dónde estaba el oro? #shorts"});

// reel nuevo 2026-11-22
PUBLICACION.reels.push({"archivo":"out/llanganates-reel24.mp4","cuando":"2026-11-25T08:30:00-05:00","texto":"Atahualpa prometió llenar una habitación de oro para salvar su vida. ¿Y después, qué pasó con ese oro? Según la tradición, un general lo llevó a las montañas de los Llanganates. ¿Tú qué crees? Cuéntamelo en los comentarios: ¿sí o no? #Llanganates #TesorosDeEcuador #Leyendas #Atahualpa"});
YOUTUBE.reels.push({"titulo":"¿Cuánto oro cabía en la habitación de Atahualpa? Llanganates #shorts"});

// reel nuevo 2026-11-24
PUBLICACION.reels.push({"archivo":"out/llanganates-reel25.mp4","cuando":"2026-11-25T16:00:00-05:00","texto":"Según la tradición, un fraile desapareció en los Llanganates buscando el oro de Rumiñahui. ¿Tú qué crees que le pasó? #Llanganates #Leyendas #Ecuador #Misterio"});
YOUTUBE.reels.push({"titulo":"¿Qué se tragó al fraile en la montaña del oro? #shorts"});

// reel nuevo 2026-11-25
PUBLICACION.reels.push({"archivo":"out/llanganates-reel26.mp4","cuando":"2026-12-04T12:30:00-05:00","texto":"Dos marineros británicos dijeron haber hallado una cueva con oro en los Llanganates. ¿Qué pasó con ellos después? Según las cartas de Blake, que muchos consideran una invención. ¿Tú qué crees? #Llanganates #LeyendasEcuador #TesorosPerdidos #Ecuador"});
YOUTUBE.reels.push({"titulo":"¿Qué pasó con Blake después de la cueva de oro? #shorts"});

// reel nuevo 2026-12-02
PUBLICACION.reels.push({"archivo":"out/llanganates-reel27.mp4","cuando":"2026-12-09T12:30:00-05:00","texto":"Según las cartas atribuidas al capitán Blake, el oro de los Llanganates estaba en una cueva. Para muchos son una invención. ¿Crees que son verdad o invención? Responde: verdad o invención. #Llanganates #LeyendasEcuador #TesoroInca"});
YOUTUBE.reels.push({"titulo":"¿Qué le pasó a Chapman en la montaña según las cartas de Blake? #shorts"});
