let datosGuardados = [];
function asignarNinos(){

    let niños = ["Ana","Luis","Carlos","Sofia"];
    let tabla = document.getElementById("tabla");

    tabla.innerHTML = "";

    let puestoCorrecto = 1;

    niños.forEach(n => {

        let puesto = prompt("¿Puesto para " + n + "?");

        let tr = document.createElement("tr");

        let tdNombre = document.createElement("td");
        tdNombre.textContent = n;

        let tdPuesto = document.createElement("td");
        tdPuesto.textContent = puesto;

        let tdEstado = document.createElement("td");

        if(puesto == puestoCorrecto){
            tdEstado.textContent = "Correcto";
        }else{
            tdEstado.textContent = "Error";
        }

        datosGuardados.push({
            nombre: n,
            puesto: puesto,
            estado: tdEstado.textContent
        });

        tr.appendChild(tdNombre);
        tr.appendChild(tdPuesto);
        tr.appendChild(tdEstado);

        tabla.appendChild(tr);

        puestoCorrecto++;
    });
     localStorage.setItem("asignacion", JSON.stringify(datosGuardados))
}
