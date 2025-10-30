let operacion = Number(prompt(
    'Digite el número del ejercicio que deseas realizar:\n' +
    '1. Números naturales\n' +
    '2. Promedio Estudiante\n' +
    '3. Número Entero\n' +
    '4. Tabla de multiplicar\n' +
    '5. Tabla de multiplicar inversa\n' +
    '6. Ciclos con intervalos\n' +
    '7. Ciclos con intervalos inversa\n' +
    '8. Ciclos con caracteres especiales\n' +
    '9. Ciclos invertidos con caracteres especiales\n'+
    '10. Registro de compra por cliente\n' +
    '11. Registro de promedio de estudiante\n' +
    '12. Creacion de la tabla\n' +
    '13. Números naturales\n' +
    '14. Números naturales\n' 
    ));

if (operacion < 1 || operacion > 14) {
    document.write("Operación no válida. Por favor, ingrese un número entre 1 y 14.");
} else {
    document.write("Operación seleccionada: " + operacion + "<br><br>");
}

switch (operacion) {

    case 1:

        /* 1.	Hacer un programa que calcule la suma de los N  números naturales, dónde N es el número límite ingresado.*/
        // Datos de Entrada

        let n = Number(prompt("Ingrese un número límite:"));
        let suma = 0;


        for (let i = 1; i <= n; i++) {
            document.write(suma + "<br>");
            suma += n;
        }
        document.write("La suma de los " + n + " primeros números naturales es: " + suma);

        break;

    case 2:
        /* 2.	Hacer un programa que pida el nombre de un estudiante y N notas, 
        calcular el promedio de las notas y determinar si el estudiante aprueba o reprueba; (Aprueba con un promedio de 3). */
        let nombre = prompt("Ingrese el nombre del estudiante:");
        let cantidadNotas = Number(prompt("Ingrese la cantidad de notas:"));
        let sumaNotas = 0;

        for (let i = 1; i <= cantidadNotas; i++) {
            let nota = Number(prompt("Ingrese la nota " + i + ":"));
            sumaNotas += nota;

        }

        //calculos.
        let promedio = sumaNotas / cantidadNotas;

        //salida de datos.
        document.write("El promedio de " + nombre + " es: " + promedio.toFixed(2) + "<br>");

        if (promedio >= 3) {
            document.write("El estudiante " + nombre + " ha aprobado.");
        } else {
            document.write("El estudiante " + nombre + " ha reprobado.");
        }
        break;

    case 3:/*3.	Ingrese varios números enteros, muestre la cantidad de números ingresados y 
    la suma de los mismos. Realice esta acción hasta que el usuario ingrese la palabra FIN.*/

        // // Inicializamos variables para contar y sumar
        // let cantidad = Number(prompt("Ingrese la cantidad de números que desea sumar:"));
        // let numero = Number(prompt("Ingrese un número entero (o escriba 'FIN' para terminar):"));

        // let sumaNum = 0;

        // for (let i = 1; i <= cantidad; i++) {
        //     sumaNum += numero;
        //     numero = Number(prompt("Ingrese Otro número entero (o escriba 'FIN' para terminar):"));
        // }   
        // document.write( " Los números ingresados son: " + numero+ "<br>");
        // document.write("La suma de los números ingresados es: " + sumaNum + "<br>" 
        //     + "La cantidad de números ingresados es: " + cantidad+ "<br>");

        //         break;

        //     }
        let cantidad = Number(prompt("Ingrese la cantidad de números que desea sumar:"));
        let numero = Number(prompt("Ingrese un número entero (o escriba 'FIN' para terminar):"));
        let sumaNum = 0;

        while (numero !== "FIN") {
            sumaNum += numero;
            cantidad;
            numero = prompt("Ingrese Otro número entero (o escriba 'FIN' para terminar):");
            if (numero !== "FIN") {
                numero = Number(numero);
            }


        }

        document.write("La suma de los números ingresados es: " + sumaNum + "<br>"
            + "La cantidad de números ingresados es: " + cantidad + "<br>");

        break;



    case 4:/*4.	realice una tabla de multiplicar con cualquier número ingresado hasta el 30.*/

        let num = Number(prompt("Ingrese un número para ver su tabla de multiplicar hasta el 30:"));
        document.write("Tabla de multiplicar del " + num + ":<br>");
        for (let i = 1; i <= 30; i++) {
            let resultado = num * i;
            document.write(num + " x " + i + " = " + resultado + "<br>");
        }
        break;

    case 5: /*5. 5.	Cree la tabla de multiplicar de cualquier número ingresado de manera descendente.*/
        let numeroTabla = Number(prompt("Ingrese un número para ver su tabla de multiplicar de manera descendente:"));
        document.write("Tabla de multiplicar del " + numeroTabla + " de manera descendente:<br>");

        for (let i = 30; i >= 1; i--) {
            let resultado = numeroTabla * i;
            document.write(numeroTabla + " x " + i + " = " + resultado + "<br>");
        }
        break;

    case 6: /*6.	Cree un ciclo que cuente del 1 al 30 en intervalos el número ingresado.*/
        let intervalo = Number(prompt("Ingrese un número para contar del 1 al 30 en intervalos de ese número:"));
        document.write("Contando del 1 al 30 en intervalos de " + intervalo + ":<br>");

        for (let i = 1; i <= 30; i += intervalo) {
            document.write(i + "<br>");
        }
        break;

    case 7: /*7.	Cree un ciclo que cuente del 1 al 30 en intervalos el número ingresado, de manera regresiva.*/
        let intervaloRegresivo = Number(prompt("Ingrese un número para contar del 30 al 1 en intervalos de ese número:"));
        document.write("Contando del 30 al 1 en intervalos de " + intervaloRegresivo + ":<br>");

        for (let i = 30; i >= 1; i -= intervaloRegresivo) {
            document.write(i + "<br>");
        }
        break;

    case 8: /*8.	Digite un número (altura) y a partir de él cree una escalera de asteriscos o el carácter que desee; con esa altura.
        Deberá quedar así, si ponemos una altura de 5.*/

        let altura = Number(prompt("Ingrese la altura de la escalera de asteriscos:"));
        document.write("Escalera de asteriscos de altura " + altura + ":<br>");

        for (let i = 1; i <= altura; i++) {
            let fila = "";
            for (let j = 1; j <= i; j++) {
                fila += "*";
            }
            document.write(fila + "<br>");
        }
        break;

    case 9: /*9.	Digite un número (altura) y a partir de él cree una escalera invertida de asteriscos o 
        el carácter que desee; con esa altura. Deberá quedar así, si ponemos una altura de 5.*/

        let alturaInversa = Number(prompt("Ingrese la altura de la escalera invertida de asteriscos:"));
        document.write("Escalera invertida de asteriscos de altura " + alturaInversa + ":<br>");

        for (let i = alturaInversa; i >= 1; i--) {
            let fila = "";
            for (let j = 1; j <= i; j++) {
                fila += "*";
            }
            document.write(fila + "<br>");
        }
        break;

    case 10: /*Cree un programa que permite registrar el número de compras que se venden cada día. 
        pedir al usuario cuantos productos va a comprar y registrar el precio unitario, calcular el valor total de cada compra y 
        al finalizar el día calcular cuántas facturas se hicieron y el total general.


        Cliente #1
        No. Productos: 3
        valor  p1 : 4,500
        valor p2: 2,000
        valor p3: 3,500
        total compra: 10.000
        Cliente #2
        No. Productos: 2
        valor  p1 : 1,500
        valor p2: 2,000
        total compra: 3.500
        Total Ventas del dia: 2
        Total General del dia: 13.500
        */

        let totalGeneral = 0;
        let totalFacturas = 0;
        let continuar = true;
        while (continuar) {
            totalFacturas++;
            let numProductos = Number(prompt("Ingrese la cantidad de productos que va a comprar el cliente #" + totalFacturas + ":"));
            let totalCompra = 0;
            for (let i = 1; i <= numProductos; i++) {
                let precioUnitario = Number(prompt("Ingrese el precio del producto " + i + ":"));
                totalCompra += precioUnitario;
            }
            document.write("Total compra del cliente #" + totalFacturas + ": " + totalCompra + "<br>");
            totalGeneral += totalCompra;
            let respuesta = prompt("¿Hay otro cliente? (si/no):").toLowerCase();
            if (respuesta !== "si") {
                continuar = false;
            }
        }
        document.write("Total Ventas del día: " + totalFacturas + "<br>");
        document.write("Total General del día: " + totalGeneral + "<br>");
        break;

    case 11: /*11.	 Cree un programa que calcule el promedio de 3 notas para 3 alumnos, el programa debe mostrar lo siguiente:
Nombre Alumno #1 Jossy tello
Materia: Matemáticas
Nota 1 : 4,5
Nota 2: 4
Nota 3: 3,5
Promedio: 4
Nombre Alumno #2 Angela Robledo
Materia: Física
Nota 1 : 4,5
Nota 2: 2,5
Nota 3: 5
Promedio: 4,2
Nombre Alumno #3 Carlos Perez
Materia: Química
Nota 1 : 3,5
Nota 2: 4
Nota 3: 4,5
Promedio: 4
*/
        let totalAlumnos = 3;
        let totalNotas = 3;
        for (let i = 1; i <= totalAlumnos; i++) {
            let nombreAlumno = prompt("Ingrese el nombre del Alumno #" + i + ":");
            let materia = prompt("Ingrese la materia del Alumno #" + i + ":");
            let sumaNotas = 0;

            for (let j = 1; j <= totalNotas; j++) {
                let nota = Number(prompt("Ingrese la nota " + j + " del Alumno #" + i + ":"));
                sumaNotas += nota;
            }
            let promedio = sumaNotas / totalNotas;
            document.write("Nombre Alumno #" + i + ": " + nombreAlumno + "<br>");
            document.write("Materia: " + materia + "<br>");
            document.write("Promedio: " + promedio.toFixed(2) + "<br><br>");
        }
        break;

    case 12: /*Cree tabla de números del 1 al 15 mínimo en HTML. la salida se debe ver así:*/
        // document.write("<table border='1'>");
        // document.write("<tr><th>Número</th><th>Cuadrado</th><th>Cubo</th></tr>");
        // for (let i = 1; i <= 15; i++) {
        //    // document.write("<tr><td>" + i + "</td><td>" + (i * i) + "</td><td>" + (i * i * i) + "</td></tr>");

        //     for (let j = 1; j <= 5; j++) { 
        //         document.write( )
        // } }
        // document.write("</table>");

        let totalNumeros = Number(prompt('Digite la cantidad total de números (mínimo 15):'));
    let columnasPorFila = Number(prompt('Digite cuántas columnas desea por fila:'));

    // Validación mínima
    /*if (totalNumeros < 15 || columnasPorFila < 1) {
        alert('⚠️ La cantidad mínima de números es 15 y columnas debe ser mayor a 0.');
        break;
    }*/

    let salidaTabla = '';
    let contador = 1;

    for (let fila = 1; contador <= totalNumeros; fila++) {
        for (let col = 1; col <= columnasPorFila && contador <= totalNumeros; col++) {
            salidaTabla += contador + '\t';
            contador++;
        }
        salidaTabla += '\n';
    }
    document.write('<pre>' + salidaTabla + '</pre>');
    
    
    break;

    



    case 13: /*Cree un programa que pida la edad a 10 estudiantes y 
        determine cuántos son menores de edad y cuales son mayores de edad.*/

        let totalEstudiantes = 10;
        let menoresEdad = 0;
        let mayoresEdad = 0;

        for (let i = 1; i <= totalEstudiantes; i++) {
            let edad = Number(prompt("Ingrese la edad del estudiante #" + i + ":"));
            if (edad < 18) {
                menoresEdad++;
            } else {
                mayoresEdad++;
            }
        }
        document.write("Cantidad de estudiantes menores de edad: " + menoresEdad + "<br>");
        document.write("Cantidad de estudiantes mayores de edad: " + mayoresEdad + "<br>");
        break;

    case 14: /*14.	Utiliza la función Math.ramdon() para generar un número aleatorio y 
        compararlo con el que el usuario digite. tienes 3 intentos para acertar. */

        let numeroAleatorio = Math.floor(Math.random() * 10) + 1; // Número aleatorio entre 1 y 10
        let intentos = 3;
        let acertado = false;

        for (let i = 1; i <= intentos; i++) {
            let intentoUsuario = Number(prompt("Intento " + i + ": Adivina el número (entre 1 y 10):"));
            if (intentoUsuario === numeroAleatorio) {
                document.write("¡Felicidades! Has adivinado el número " + numeroAleatorio + " en el intento " + i + ".<br>");
                acertado = true;
                break;
            }
            else if (intentoUsuario < numeroAleatorio) {
                alert("EL NUMERO ES MAYOR QUE : " + intentoUsuario);
            }
            else {
                alert(" EL NUMERO ES MENOR QUE :  " + intentoUsuario);
            }
        }

        if (!acertado) {
            document.write("Lo siento, no has adivinado el número. El número correcto era " + numeroAleatorio + ".<br>");
        }
        break;

}
document.write("<br><br><br>");

document.write("<br><br><strong>¡Gracias por usar el programa!</strong>");
document.write("<br><br><em>Desarrollado por Mauricio Pava.</em>");
document.write("<br><em> ¡See You Soon!.</em>");
