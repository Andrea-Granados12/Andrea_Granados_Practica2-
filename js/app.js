
const KEY = "juniorh_registros";

function crear3Registros(){
  const datos = [
    {cancion:"Fin de Semana"},
    {cancion:"Atrapado en un Sueño"},
    {cancion:"Mente Positiva"}
  ];
  localStorage.setItem(KEY, JSON.stringify(datos));
}

document.addEventListener("DOMContentLoaded", crear3Registros);
