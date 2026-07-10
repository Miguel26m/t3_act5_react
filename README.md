# Actividad 5: Intruducción a React

### TECNOLÓGICO NACIONAL DE MÉXICO/
### INTITUTO TECNOLÓGICO DE OAXACA

#### Estudiante: Macuixtle Gaytán Miguel Angel
#### Materia: Programación Web
#### Docente: Martinez Nieto Adelina
#### Unidad: 3
#### Actividad 2: Libreria Utileria .js
#### Fecha: 10/07/2026

---

## Descripción del proyecto
Este proyecto es una mini aplicación desarrollada para empezar a aprender **React**, utilizando **Vite** como entorno de desarrollo rápido y empaquetador. 

La aplicación consiste en una **Lista de tareas**, cuenta con un `imput` para agregar las tareas y  un boton de agregar para que se haga `push` en la lista.


---

## Cuestionario Técnico

### a) ¿Qué diferencia hay entre props y state en React?
`Props` Son como datos o mensajes que un componente padre le pasa a un hijo. El hijo solo puede leerlos, no cambiarlos.

`State` Es información propia de cada componente. A diferencia de las props, el estado sí puede cambiar. Cuando cambia, React vuelve a dibujar ese componente en pantalla para mostrar la nueva información.

### b) ¿Por qué es importante usar una key al renderizar una lista de elementos?
La propiedad key es un identificador único para cada elemento de una lista. Gracias a ella, React sabe cuál elemento corresponde a cuál y puede actualizar la interfaz de manera más rápida y sin errores.

### c) Explica con tus propias palabras qué hace la función useState y da un ejemplo de dónde la usaste en tu mini aplicación.
`useState` es una función especial de React que permite guardar un valor dentro de un componente y actualizarlo después. Al usarla, obtienes dos cosas: la variable con el valor actual y una función que lo cambia de forma segura.

En la aplicación se usó useState en App.jsx para:

* Guardar la lista de tareas (tareas) y poder agregar nuevas.

* Capturar lo que el usuario escribe en el campo de texto `(nuevaTarea)`. Al presionar el botón de agregar, se llama a `setTareas([...tareas, tareaNueva]),` creando una nueva lista con la tarea añadida sin modificar directamente la original.

---

## Enlaces del Proyecto

**d) Repositorio de GitHub:** [https://github.com/TU_USUARIO/t3_act5_react](https://github.com/Miguel26m/t3_act5_react)

**e) Despliegue en GitHub Pages:** [https://TU_USUARIO.github.io/t3_act5_react/](https://miguel26m.github.io/t3_act5_react/)

