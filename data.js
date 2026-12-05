window.DF_DATA={
nests:[
{time:"03:00",base:"Nastya's Holdout",level:1,count:3,members:"Flaming Zombie / Shieldbearer"},
{time:"08:00",base:"Dogg's Stockade",level:2,count:4,members:"Flaming Zombie / Shieldbearer"},
{time:"13:00",base:"Precinct 13",level:3,count:4,members:"Flaming Zombie / Shieldbearer / Titan / Mother"},
{time:"18:00",base:"Fort Pastor",level:4,count:5,members:"Titan / Mother / Wraith / Giant Spider"},
{time:"23:00",base:"Secronom Bunker",level:5,count:7,members:"Flaming bosses; algunos superjefes limitados a uno"}
],
bosses:[
["Flaming Zombie",1,"Blue / Green / Yellow","1","Flaming","Miniboss rápido."],
["Shieldbearer",1,"Blue / Green / Yellow / Orange / inicio Red","1","Blindado","Ataca zonas expuestas o rompe su escudo."],
["Titan",2,"Green / Yellow / Orange / Red (raro)","1","Normal / Flaming","Prepara control de multitudes."],
["Mother",2,"Green / Yellow / Orange / Red (raro)","1","Normal / Flaming","Puede aparecer en variantes normales o flaming."],
["Wraith",3,"Yellow / Orange / Red / Dark Red (raro)","2","Normal / Flaming","Evita quedar rodeado."],
["Giant Spider",3,"Yellow / Orange / Red / Dark Red (raro)","2","Normal / Flaming","Mantén espacio para maniobrar."],
["Charred Titan",4,"Red / Dark Red / Black (raro)","1","Charred","Amenaza elevada."],
["Flaming Long Arm",5,"Black / White","4","Flaming","Grupo de cuatro objetivos."],
["Flaming Rumbler",5,"Black / White","4","Flaming","Controla la horda antes de concentrar daño."],
["Flaming Flesh Hound",5,"Black / White","4","Flaming","Cuatro objetivos potenciales de botín."],
["Flaming Titan / Wraith / Mother / Giant Spider",5,"Black / White","2 por tipo","Flaming","Variantes de amenaza alta."],
["Irradiated / Mega bosses",6,"South Eastern Zone","3 por tipo según variante","Irradiated / Mega","Zona endgame."],
["Charred Mother / Wraith / Giant Spider",6,"South Eastern Zone","2 por tipo","Charred","Composición de alto riesgo."],
["Alpha Wolfhound",7,"Raven Ridge","2","Alpha","Jefe de Raven Ridge."],
["Alpha Zombear",7,"Raven Ridge","2","Alpha","Jefe de Raven Ridge."],
["Dreadstag",7,"Raven Ridge","2","Alpha","Jefe de Raven Ridge."],
["Devil Hound",8,"Wasteland","1","Especial","Jefe especial diario."],
["Volatile Leaper","Especial","Wasteland","1","Diario","Deja Volatile Hide; ventana aproximada de tres horas."],
["Behemoth","Especial","South Eastern Zone","1","Diario","Deja Behemoth Biomass."],
["Inner City Devil Hound","Especial","Cerca de Secronom Bunker","1","Diario","Puede dejar Devil Heart."]
].map(x=>({name:x[0],threat:x[1],zones:x[2],count:x[3],kind:x[4],notes:x[5]})),
weaponFamilies:[
["Melee","Saqueo silencioso / daño individual","No consume munición; útil para eliminar enemigos con menos ruido."],
["Pistols","Saqueo / daño individual","Revisa capacidad, precisión y recarga."],
["Rifles","Saqueo / precisión","Daño concentrado y eliminación selectiva."],
["Shotguns","Control de multitudes","Knockback a corta distancia; revisa fuerza, precisión y recarga."],
["SMG","Control de multitudes","Cadencia alta; vigila el gasto de munición."],
["Assault Rifles","Equilibrio / control","Daño sostenido y capacidad de controlar enemigos."],
["HMG","Control pesado","Puede exigir 100 de fuerza y precisión elevada."],
["Chainsaws","Control cuerpo a cuerpo","Pueden afectar varios objetivos."],
["Grenade Launchers","Daño de área / control","Considera recarga, munición y efectos."],
["Flamethrowers","Daño especial / área","Daño de fuego; revisa resistencias enemigas."]
].map(x=>({cat:x[0],role:x[1],detail:x[2]})),
armors:[
["Mesh (familia)","Mesh","Variable","Variable","0","+5% velocidad","No requiere fuerza; menos absorción/durabilidad que reactives comparables."],
["Reactive (familia)","Reactive","Variable","Variable","Hasta 100","Mayor protección","Elegir según fuerza disponible y build."],
["Dusk Mesh","Dusk / Dawn","200","60%","0","Malla especial","Ficha comunitaria; confirmar cambios."],
["Dusk Reactive","Dusk / Dawn","300","90%","100","Reactive especial","Ficha comunitaria; confirmar cambios."],
["Corpse Carapace","Especial","400","50%","50","Armadura única","Objeto especial; disponibilidad limitada."],
["Bio Reactive","Reactive","Consultar ficha","Consultar ficha","Consultar ficha","Modelo avanzado","Verificar valores actuales."],
["Nomad Mesh","Mesh","Consultar ficha","Consultar ficha","0","+5% velocidad","Verificar valores actuales."],
["Tatakau Reactive","Reactive","Consultar ficha","Consultar ficha","Consultar ficha","Reactive avanzada","Verificar requisitos actuales."]
].map(x=>({name:x[0],type:x[1],durability:x[2],absorption:x[3],strength:x[4],benefit:x[5],notes:x[6]}))
};