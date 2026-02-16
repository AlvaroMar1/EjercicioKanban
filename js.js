let btnTarea = document.getElementById("boton");

btnTarea.addEventListener('click', () => {
    let tarea = document.getElementById("tarea").value;

    let p = document.createElement("p");
    p.innerText = tarea;

    let c1 = document.querySelector(".c1");
    c1.appendChild(p);

    let boton2 = document.createElement("button");
    p.appendChild(boton2);
    boton2.innerText = "=>";

    boton2.addEventListener('click', () => {
        let c2 = document.querySelector(".c2");
        c2.appendChild(p);

    let boton3 = document.createElement("button");
    p.appendChild(boton3);
    boton3.innerText = "=>";
    boton2.remove();

    boton3.addEventListener('click', () => {
        let c3 = document.querySelector(".c3");
        c3.appendChild(p);
    })
    
    })
});
