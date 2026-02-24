 import { useState } from "react/cjs/react.production";
 
 const seccion = () => {

    const alumnos = [

 { id: 1, nombre: "Ana", nota: 8 },

 { id: 2, nombre: "Bruno", nota: 5 },

 { id: 3, nombre: "Carla", nota: 9 },

 { id: 4, nombre: "Diego", nota: 6 },

 { id: 5, nombre: "Elena", nota: 4 },

];

alumnos.forEach((alumno) => {
  console.log(alumno.nombre)
})


const nombres = alumnos.map((alumno) => alumno.nombre);

const notas = alumnos.filter((alumno) => alumno.nota >= 6);

const buscar = alumnos.find((alumno) => alumno.id === 3);


const d = alumnos.filter((alumno) => alumno.nota < 6);


 }

 function Contador() {
 const [contador, setContador] = useState(0);

 return (
    <div>
    <button onClick={() => setContador(contador +1)}> Sumar </button>

    <button onClick={() => setContador(contador -1)}> Restar </button>

    </div>
   );
}

export default Contador;

function Texto() {
    
    const [Texto, setTexto] = useState("Hola mundo")
}
 
 