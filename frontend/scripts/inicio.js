window.onload = function () {
    obtenerUsuarios();
}

async function obtenerUsuarios() {
    try {
        const respuesta = await fetch("http://localhost:3000/listadoUsuarios");
        const datos = await respuesta.json();

        new DataTable('#tablaUsuarios', {
            data: datos,
            columns: [
                { data: 'nombre' },
                { data: 'rut' },
                { data: 'correo' },
                { data: 'telefono' },
                {
                    data: 'fechaNacimiento', render: function (data) {
                        return data ? new Date(data).toLocaleDateString('es-CL') : '';
                    }
                },
                { data: 'gentilicio.nombre' },
                {
                    data: 'genero', render: function (data) {
                        return data === 'M' ? 'Masculino' : data === 'F' ? 'Femenino' : 'Otro';
                    }
                },
                {
                    data: 'fechaRegistro', render: function (data) {
                        return data ? new Date(data).toLocaleString('es-CL') : '';
                    }
                },
                {
                    data: 'activo', render: function (data) {
                        return data ? 'Sí' : 'No';
                    }
                }
            ]
        });

        if (!respuesta.ok) {
            throw new Error(respuesta.status);
        }
    } catch (error) {
        console.log('Ha ocurrido el siguiente error: ', error)
    }
};
