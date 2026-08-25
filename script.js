async function liquidacion() {

    //Declaración de variables
    let nombre, apellido, dni, antiguedad, sueldoBasico, hsExtras, ausenciasInjust, totalHsExtras, totalDescAusencia, sueldoBrutoProvisonal, retJubilacion, retObraSocial, sueldoNeto
    let resultadonombre, resultadoapellido, resultadodni, resultadoantiguedad, resultadosueldoBasico, resultadohsExtras, resultadoausenciasInjust

    //Declaración de constantes
    const VALOR_HORA_EXTRA = 1500
    const DESCUENTO_DIA = 3200
    const JUBILACION = 0.11
    const OBRA_SOCIAL = 0.03



    //Alerta de bienvenida 
    await Swal.fire({
        theme: "dark",
        title: "LIQUIDACIÓN DE SUELDOS",
        text: "Bienvenido, usuario. Este programa le permitirá liquidar los sueldos de sus empleados",
        icon: "info"
    })




    //Ingreso de datos por parte del usuario
    resultadonombre = await Swal.fire({
        theme: "dark",
        title: "Nombre del empleado",
        text: "ingrese el nombre o los nombres del empleado",
        input: "text",
        inputPlaceholder: "Escribir...",
        confirmButtonText: "Ingresar",
        allowOutsideClick: false,
        allowEscapeKey: false
    })

    nombre = resultadonombre.value

   //Instancia de validacion de datos
    while (!nombre) {
         //Ingreso de datos por parte del usuario
    resultadonombre = await Swal.fire({
        theme: "dark",
        title: "Nombre del empleado",
        text: "ingrese el nombre o los nombres del empleado",
        input: "text",
        inputPlaceholder: "Escribir...",
        confirmButtonText: "Ingresar",
        allowOutsideClick: false,
        allowEscapeKey: false
    })

    nombre = resultadonombre.value

    }


    resultadoapellido = await Swal.fire({
        theme: "dark",
        title: "Apellido del empleado",
        text: "ingrese el apellido o los apellidos del empleado",
        input: "text",
        inputPlaceholder: "Escribir...",
        confirmButtonText: "Ingresar",
        allowOutsideClick: false,
        allowEscapeKey: false
    })

    apellido = resultadoapellido.value

//Instancia de validacion de datos
    while (!apellido) {
        resultadoapellido = await Swal.fire({
        theme: "dark",
        title: "Apellido del empleado",
        text: "ingrese el apellido o los apellidos del empleado",
        input: "text",
        inputPlaceholder: "Escribir...",
        confirmButtonText: "Ingresar",
        allowOutsideClick: false,
        allowEscapeKey: false
    })

    apellido = resultadoapellido.value

    }


     
    resultadodni = await Swal.fire({
        theme: "dark",
        title: "DNI del empleado",
        text: "ingrese el dni del empleado",
        input: "text",
        inputPlaceholder: "Escribir...",
        confirmButtonText: "Ingresar",
        allowOutsideClick: false,
        allowEscapeKey: false
    })

    dni = resultadodni.value

    //Instancia de validacion de datos
    while (!dni) {
        resultadodni = await Swal.fire({
        theme: "dark",
        title: "DNI del empleado",
        text: "ingrese el dni del empleado",
        input: "text",
        inputPlaceholder: "Escribir...",
        confirmButtonText: "Ingresar",
        allowOutsideClick: false,
        allowEscapeKey: false
    })

    dni = resultadodni.value
    } 
  
    resultadoantiguedad = await Swal.fire({
        theme: "dark",
        title: "Antiguedad del empleado",
        text: "ingrese la antiguedad del empleado (expresada en años)",
        input: "number",
        inputPlaceholder: "Escribir...",
        confirmButtonText: "Ingresar",
        allowOutsideClick: false,
        allowEscapeKey: false
    })

    antiguedad = Number(resultadoantiguedad.value)



      //Instancia de validacion de datos
    while (isNaN(antiguedad) || antiguedad < 0) {

        await Swal.fire ({
            title: "Error",
            text:"Debe ingresar un valor el cual sea 0 o mayor a 0",
            icon: "error",
            theme: "dark"
        })

        resultadoantiguedad = await Swal.fire({
        theme: "dark",
        title: "Antiguedad del empleado",
        text: "ingrese la antiguedad del empleado (expresada en años)",
        input: "number",
        inputPlaceholder: "Escribir...",
        confirmButtonText: "Ingresar",
        allowOutsideClick: false,
        allowEscapeKey: false
    })

    antiguedad = Number(resultadoantiguedad.value)
    }



    resultadosueldoBasico = await Swal.fire({
        theme: "dark",
        title: "Sueldo básico del empleado",
        text: "ingrese el sueldo básico del empleado",
        input: "number",
        inputPlaceholder: "Escribir...",
        confirmButtonText: "Ingresar",
        allowOutsideClick: false,
        allowEscapeKey: false
    })

    sueldoBasico = Number(resultadosueldoBasico.value)

     //Instancia de validacion de datos
     while (isNaN(sueldoBasico)|| sueldoBasico < 0) {

        await Swal.fire ({
            title: "Error",
            text:"Debe ingresar un valor el cual sea 0 o mayor a 0",
            icon: "error",
            theme: "dark"
        })

        resultadosueldoBasico = await Swal.fire({
        theme: "dark",
        title: "Sueldo básico del empleado",
        text: "ingrese el sueldo básico del empleado",
        input: "number",
        inputPlaceholder: "Escribir...",
        confirmButtonText: "Ingresar",
        allowOutsideClick: false,
        allowEscapeKey: false
    })

    sueldoBasico = Number(resultadosueldoBasico.value)

      
    }


    resultadohsExtras = await Swal.fire({
        theme: "dark",
        title: "Horas extras del emleado",
        text: "ingrese las horas extra trabajadas por el empleado",
        input: "number",
        inputPlaceholder: "Escribir...",
        confirmButtonText: "Ingresar",
        allowOutsideClick: false,
        allowEscapeKey: false
    })


    hsExtras = Number(resultadohsExtras.value)
     
     
     //Instancia de validacion de datos
     while (isNaN(hsExtras) || hsExtras < 0) {

        await Swal.fire ({
            title: "Error",
            text:"Debe ingresar un valor el cual sea 0 o mayor a 0",
            icon: "error",
            theme: "dark"
        })

       resultadohsExtras = await Swal.fire({
        theme: "dark",
        title: "Horas extras del emleado",
        text: "ingrese las horas extra trabajadas por el empleado",
        input: "number",
        inputPlaceholder: "Escribir...",
        confirmButtonText: "Ingresar",
        allowOutsideClick: false,
        allowEscapeKey: false
    })


    hsExtras = Number(resultadohsExtras.value)
    
    }

    resultadoausenciasInjust = await Swal.fire({
        theme: "dark",
        title: "Ausencias injustificadas del empleado",
        text: "ingrese las ausencias injustificadas que el empleado tuvo en el mes",
        input: "number",
        inputPlaceholder: "Escribir...",
        confirmButtonText: "Ingresar",
        allowOutsideClick: false,
        allowEscapeKey: false
    })


     
     //Instancia de validacion de datos
      while (isNaN(ausenciasInjust) || ausenciasInjust < 0) {

        await Swal.fire ({
            title: "Error",
            text:"Debe ingresar un valor el cual sea 0 o mayor a 0",
            icon: "error",
            theme: "dark"
        })

    resultadoausenciasInjust = await Swal.fire({
        theme: "dark",
        title: "Ausencias injustificadas del empleado",
        text: "ingrese las ausencias injustificadas que el empleado tuvo en el mes",
        input: "number",
        inputPlaceholder: "Escribir...",
        confirmButtonText: "Ingresar",
        allowOutsideClick: false,
        allowEscapeKey: false
    })

    ausenciasInjust = Number(resultadoausenciasInjust.value)


    }
    //TERMINA EL INGRESO DE DATOS

    //Cálculos necesarios 
    totalHsExtras = hsExtras * VALOR_HORA_EXTRA

    totalDescAusencia = ausenciasInjust * DESCUENTO_DIA

    sueldoBrutoProvisonal = (sueldoBasico + totalHsExtras) - totalDescAusencia

    retJubilacion = sueldoBrutoProvisonal * JUBILACION
    retObraSocial = sueldoBrutoProvisonal * OBRA_SOCIAL

    sueldoNeto = sueldoBrutoProvisonal - retJubilacion - retObraSocial


    if (ausenciasInjust == 0) {
        let bono
        bono = sueldoBasico * 0.15
        sueldoNeto = sueldoNeto + bono
    } else if (ausenciasInjust > 3) {
        let descuento
        descuento = sueldoBasico * 0.05
        sueldoNeto = sueldoNeto - descuento
        await Swal.fire({
            theme: "dark",
            title: "ALERTA",
            text: "El empleado ha superado las 3 ausencias en el mes. Se le aplicará un descuento del 5%",
            icon: "warning"
        })

    }

 //Salida del programa por DOM
  document.getElementById("recibo").innerHTML =
        "<h1>Empleado: " + nombre + " " + apellido + "</h1>" +
        "<h2>DNI: " + dni + "</h2>"   +
        "<h2>Ausencias Injustificadas: " + ausenciasInjust + "</h2>" +
        "<h2>Descuento por días faltados: $" + totalDescAusencia + "</h2>" +
        "<h2>Sueldo Neto Final a cobrar: $" + sueldoNeto + "</h2>";

}




