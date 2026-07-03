window.onload = function () {
    cargarUsuarios();
}

function validar_formularioInmueble() {
    let selectUsuario = $('#selectUsuario');
    let selectTipo = $('#selectTipo');
    let inputDireccion = $('#inputDireccion');
    let inputCiudad = $('#inputCiudad');
    let inputRegion = $('#inputRegion');
    let inputMetros = $('#inputMetros');
    let inputHabitaciones = $('#inputHabitaciones');
    let inputValor = $('#inputValor');
    let formularioValido = true;

    if (!validarInput(selectUsuario)) formularioValido = false;
    if (!validarInput(selectTipo)) formularioValido = false;
    if (!validarInput(inputDireccion)) formularioValido = false;
    if (!validarInput(inputCiudad)) formularioValido = false;
    if (!validarInput(inputRegion)) formularioValido = false;
    if (!validarInput(inputMetros)) formularioValido = false;
    if (!validarInput(inputHabitaciones)) formularioValido = false;
    if (!validarInput(inputValor)) formularioValido = false;

    if (formularioValido === true) {
        alert('Formulario Válido, enviando datos al servidor...')

        const elementoForm = $('#formularioInmueble')[0];
        const dataForm = new FormData(elementoForm);
        const datos = Object.fromEntries(dataForm.entries());

        const enviarFormulario = async () => {
            try {
                const respuesta = await fetch("http://localhost:3000/guardarInmueble", {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(datos)
                });

                if (respuesta.ok) {
                    window.location.href = './listadoInmuebles.html'
                }
                const data = await respuesta.json();
                console.log('El servidor ha respondido: ', data)
            } catch (error) {
                console.log('Ha ocurrido el siguiente error: ', error)
            }
        }
        enviarFormulario();
    } else {
        alert('Complete todos los campos del formulario.')
    }
}

function validarInput(input) {
    if (input.val() === '') {
        input.addClass('is-invalid');
        return false;
    } else {
        input.removeClass('is-invalid');
        return true;
    }
}

async function cargarUsuarios() {
    try {
        const respuesta = await fetch("http://localhost:3000/listadoUsuarios");
        const datos = await respuesta.json();

        const select = $('#selectUsuario');
        datos.forEach(usuario => {
            const option = $("<option></option>", {
                'text': `${usuario.nombre} - ${usuario.rut}`,
                'value': usuario._id
            });
            select.append(option);
        });

        if (!respuesta.ok) {
            throw new Error(respuesta.status);
        }
    } catch (error) {
        console.log('Ha ocurrido el siguiente error: ', error)
    }
}
