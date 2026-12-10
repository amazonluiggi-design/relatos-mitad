// Textos y horarios de El Dorado: la laguna de oro (hora de Ecuador, UTC-5). reel1 y reel2 son AVANCES.
// Va después de la Isla de la Plata (termina el 1-dic): avances 2 y 3, estreno vie 4-dic, un reel diario 19:30 (5-8) y partes 22:00 (4-7).
const YT = "https://www.youtube.com/@relatos.delamitad";
const TT = "https://www.tiktok.com/@relatosdelamitad";
const FB = "https://www.facebook.com/RelatosDeLaMitad";

export const PUBLICACION = {
  largo: {
    archivo: "out/el-dorado-largo.mp4",
    miniatura: "out/el-dorado-miniatura.jpg",
    titulo: "El Dorado: la laguna de oro",
    texto: `Cubrían a su nuevo rey con polvo de oro y lo llevaban en una balsa al centro de una laguna sagrada, donde arrojaban oro y esmeraldas. Así nació la leyenda de El Dorado… y siglos de intentos por vaciar la laguna de Guatavita.

¿Crees que todavía queda oro en el fondo? SÍ o NO 👇

▶️ YouTube: ${YT}
🎵 TikTok: ${TT}

Imágenes: recreaciones generadas con IA. La ceremonia y los intentos de desagüe están documentados; la ciudad de oro es leyenda.
#eldorado #guatavita #muiscas #tesoro #leyendaslatinoamericanas`,
    cuando: "2026-11-27T19:00:00-05:00",
  },
  reels: [
    { archivo: "out/el-dorado-reel1.mp4", cuando: "2026-11-25T19:30:00-05:00",
      texto: `En los Andes hay una laguna redonda que miles intentaron vaciar… porque en el fondo hay siglos de oro 🌕\n\nLa historia completa este viernes en la página 👆 ¿La conocías? SÍ o NO\n#eldorado #guatavita #tesoro #leyendas #colombia` },
    { archivo: "out/el-dorado-reel2.mp4", cuando: "2026-11-26T19:30:00-05:00",
      texto: `Cubrían a su rey con polvo de oro y lo llevaban al centro de la laguna sagrada ✨ Así nació El Dorado.\n\nEste viernes, la historia completa en la página 👆 ¿Tú lo sabías?\n#eldorado #muiscas #oro #historia #latinoamerica` },
    { archivo: "out/el-dorado-reel3.mp4", cuando: "2026-11-28T19:30:00-05:00",
      texto: `Cavaron un corte gigante en el cráter para sacar el oro de la laguna… y las paredes se vinieron abajo ⛏️\n\nLa historia completa en la página 👆 ¿Tú lo habrías intentado?\n#eldorado #guatavita #tesoro #historia #colombia` },
    { archivo: "out/el-dorado-reel4.mp4", cuando: "2026-11-29T19:30:00-05:00",
      texto: `Por fin vaciaron la laguna de El Dorado… y el lodo del fondo se endureció como cemento 😳\n\nRelato completo en la página 👆 ¿Mala suerte o maldición?\n#eldorado #guatavita #misterio #tesoro #historia` },
    { archivo: "out/el-dorado-reel5.mp4", cuando: "2026-11-30T19:30:00-05:00",
      texto: `En 1969, unos campesinos encontraron en una cueva la prueba de que El Dorado existió 🛶\n\nLa historia completa en la página 👆 ¿La has visto en el Museo del Oro?\n#eldorado #museodeloro #muiscas #arqueologia #colombia` },
    { archivo: "out/el-dorado-reel6.mp4", cuando: "2026-12-01T19:30:00-05:00",
      texto: `Buscaron una ciudad de oro durante siglos… pero El Dorado nunca fue una ciudad 🤔\n\nToda la historia en la página 👆 ¿Tú qué crees?\n#eldorado #leyendas #tesoro #misterio #latinoamerica` },
  ],
  partes: [
    { archivo: "out/el-dorado-parte1.mp4", cuando: "2026-11-27T22:00:00-05:00", yt: "2026-11-27T22:00:00-05:00", texto: `El Dorado · Parte 1 ✨ El hombre cubierto de oro. ¿Conocías el origen de la leyenda?\n\nSígueme para la Parte 2 👆\n#eldorado #muiscas #leyendas #tesoro #parte1` },
    { archivo: "out/el-dorado-parte2.mp4", cuando: "2026-11-28T22:00:00-05:00", yt: "2026-11-28T22:00:00-05:00", texto: `El Dorado · Parte 2 🌕 La fiebre del oro que enloqueció a los conquistadores. ¿Tú la habrías buscado?\n\nSígueme para la Parte 3 👆\n#eldorado #conquista #tesoro #historia #parte2` },
    { archivo: "out/el-dorado-parte3.mp4", cuando: "2026-11-29T22:00:00-05:00", yt: "2026-11-29T22:00:00-05:00", texto: `El Dorado · Parte 3 ⛏️ Los que intentaron vaciar la laguna… y lo que pasó. ¿Mala suerte o maldición?\n\nSígueme para la Parte 4 👆\n#eldorado #guatavita #misterio #tesoro #parte3` },
    { archivo: "out/el-dorado-parte4.mp4", cuando: "2026-11-30T22:00:00-05:00", yt: "2026-11-30T22:00:00-05:00", texto: `El Dorado · Parte 4 (final) 🛶 La prueba de oro que apareció en una cueva.\n\n¿Crees que queda oro en el fondo? Comenta 👇\n#eldorado #museodeloro #muiscas #colombia #final` },
  ],
};

export const YOUTUBE = {
  largo: {
    titulo: "El Dorado: la laguna de oro que nadie pudo vaciar (la historia real de Guatavita)",
    descripcion: (capitulos) => `Los muiscas cubrían a su nuevo cacique con polvo de oro y lo llevaban en una balsa al centro de la laguna sagrada de Guatavita, donde arrojaban oro y esmeraldas. Esa ceremonia dio origen a la leyenda de El Dorado, que llevó a conquistadores y aventureros a intentar vaciar la laguna durante siglos. ¿Qué encontraron? ¿Y qué prueba apareció en 1969?

${capitulos}

🕯️ Nuevo relato cada semana sobre leyendas, misterios y tesoros de Ecuador y Latinoamérica.

Las imágenes son recreaciones generadas con IA. La ceremonia y los intentos de desagüe están documentados; la ciudad de oro es una leyenda.

📘 Facebook: ${FB}
🎵 TikTok: ${TT}

#eldorado #guatavita #muiscas #tesoro #leyendaslatinoamericanas #historia`,
    etiquetas: ["el dorado", "leyenda de el dorado", "laguna de guatavita", "muiscas", "balsa muisca", "museo del oro", "tesoros perdidos", "ciudad de oro", "leyendas latinoamericanas", "historia de colombia", "oro de los andes", "conquistadores"],
  },
  reels: [
    { titulo: "Esta laguna esconde siglos de oro en el fondo 🌕 #tesoro #shorts" },
    { titulo: "Cubrían a su rey con polvo de oro ✨ #historia #shorts" },
    { titulo: "Intentaron vaciar la laguna para sacar el oro ⛏️ #eldorado #shorts" },
    { titulo: "La vaciaron… y el lodo se volvió cemento 😳 #misterio #shorts" },
    { titulo: "Encontraron la prueba de El Dorado en una cueva 🛶 #arqueologia #shorts" },
    { titulo: "El Dorado nunca fue una ciudad 🤔 #leyendas #shorts" },
  ],
};

// reel nuevo 2026-11-27
PUBLICACION.reels.push({"archivo":"out/el-dorado-reel7.mp4","cuando":"2026-11-30T16:00:00-05:00","texto":"Según el cronista Juan Rodríguez Freyle, en la laguna de Guatavita se hacían ofrendas de oro en una ceremonia de los muiscas. ¿Crees que todavía queda oro en el fondo? Cuéntanos en los comentarios. #ElDorado #Guatavita #Leyendas #Ecuador"});
YOUTUBE.reels.push({"titulo":"¿Qué arrojaban al agua de la laguna de Guatavita? #shorts"});

// reel nuevo 2026-11-27
PUBLICACION.reels.push({"archivo":"out/el-dorado-reel8.mp4","cuando":"2026-12-05T12:30:00-05:00","texto":"La laguna de Guatavita, en Colombia, guardó durante siglos la leyenda de El Dorado. ¿Sí o no: todavía queda oro en el fondo? Cuéntamelo en los comentarios. #ElDorado #Guatavita #Leyendas #Tesoros"});
YOUTUBE.reels.push({"titulo":"¿Cuánto oro hay en el fondo de la laguna de Guatavita? #shorts"});

// reel nuevo 2026-11-28
PUBLICACION.reels.push({"archivo":"out/el-dorado-reel9.mp4","cuando":"2026-12-06T12:30:00-05:00","texto":"Dicen que el hombre dorado de la laguna de Guatavita existió. ¿Era un rey o solo una leyenda? Elige en los comentarios: rey o leyenda. #ElDorado #Guatavita #LeyendasEcuador #Tesoros"});
YOUTUBE.reels.push({"titulo":"¿Quién era el hombre dorado de la laguna de Guatavita? #shorts"});

// reel nuevo 2026-11-28
PUBLICACION.reels.push({"archivo":"out/el-dorado-reel10.mp4","cuando":"2026-12-07T12:30:00-05:00","texto":"Según la crónica de Juan Rodríguez Freyle, del siglo XVII, así preparaban al nuevo cacique de Guatavita: resina y polvo de oro. ¿Crees que todavía queda oro en el fondo de la laguna? Responde sí o no. #ElDorado #Leyendas #Tesoros #Historia"});
YOUTUBE.reels.push({"titulo":"¿Qué le untaban al cacique antes de subir a la balsa? #shorts"});

// reel nuevo 2026-11-29
PUBLICACION.reels.push({"archivo":"out/el-dorado-reel11.mp4","cuando":"2026-12-02T16:00:00-05:00","texto":"En 1580 abrieron un corte en el cráter de Guatavita para bajar el agua y buscar oro. Las paredes se vinieron abajo y el proyecto terminó ahí. ¿Crees que todavía queda oro en el fondo? Responde SÍ o NO. #ElDorado #Guatavita #Leyendas #Colombia"});
YOUTUBE.reels.push({"titulo":"El corte que bajó la laguna de El Dorado: ¿qué pasó después? #shorts"});

// reel nuevo 2026-11-30
PUBLICACION.reels.push({"archivo":"out/el-dorado-reel12.mp4","cuando":"2026-12-03T16:00:00-05:00","texto":"Un cronista del siglo XVII describió el ritual de la laguna de Guatavita. ¿Crees que el oro de la ceremonia sigue en el fondo? Cuéntanos en los comentarios. #ElDorado #Leyendas #Tesoros #Ecuador"});
YOUTUBE.reels.push({"titulo":"Según la crónica, lavaban el oro en la laguna: ¿qué era El Dorado? #shorts"});

// reel nuevo 2026-12-06
PUBLICACION.reels.push({"archivo":"out/el-dorado-reel13.mp4","cuando":"2026-12-11T12:30:00-05:00","texto":"Para los muiscas, el oro era un material sagrado, el brillo del sol que se ofrecía a los dioses, no dinero. ¿Te imaginas ese oro en el fondo de la laguna? ¿Lo considerarías un tesoro o una ofrenda? Cuéntame en comentarios. #ElDorado #Muiscas #Guatavita #Leyendas"});
YOUTUBE.reels.push({"titulo":"¿Para qué usaban los muiscas el oro de la laguna Guatavita? #shorts"});

// reel nuevo 2026-12-07
PUBLICACION.reels.push({"archivo":"out/el-dorado-reel14.mp4","cuando":"2026-12-10T22:00:00-05:00","texto":"Según la crónica de Juan Rodríguez Freyle, así se preparaba un nuevo cacique muisca antes de llegar a la laguna de Guatavita. ¿Tú qué crees que llevaban al centro del agua? Escríbelo en los comentarios. #ElDorado #Muiscas #Leyendas"});
YOUTUBE.reels.push({"titulo":"Guatavita: ¿cómo se preparaba el cacique dorado antes de la laguna? #shorts"});

// reel nuevo 2026-12-10
PUBLICACION.reels.push({"archivo":"out/el-dorado-reel15.mp4","cuando":"2026-12-12T12:30:00-05:00","texto":"Intentaron vaciar la laguna de Guatavita con máquinas, y el fondo se volvió lodo. ¿Crees que todavía queda oro ahí? Responde SÍ o NO. #ElDorado #Guatavita #Leyendas #Colombia"});
YOUTUBE.reels.push({"titulo":"La laguna de Guatavita: ¿por qué no pudieron vaciarla? #shorts"});
