window.onload = function () {
    obtenerInmuebles();
}

async function obtenerInmuebles() {
    try {
        const respuesta = await fetch("http://localhost:3000/listadoInmuebles");
        const datos = await respuesta.json();

        new DataTable('#tablaInmuebles', {
            data: datos,
            columns: [
                { data: 'datosUsuario.nombre' },
                { data: 'datosUsuario.rut' },
                { data: 'tipo' },
                { data: 'direccion' },
                { data: 'ciudad' },
                { data: 'region' },
                { data: 'metrosCuadrados' },
                { data: 'habitaciones' },
                {
                    data: 'valor', render: function (data) {
                        return data ? '$' + Number(data).toLocaleString('es-CL') : '';
                    }
                },
                { data: 'estado' },
                { data: 'uso' }
            ]
        });

        if (!respuesta.ok) {
            throw new Error(respuesta.status);
        }
    } catch (error) {
        console.log('Ha ocurrido el siguiente error: ', error)
    }
};
