document.addEventListener('alpine:init', () => {
    Alpine.data('login', () => ({
        rolinformacion: 'oyente',
        mostrarcontra: false,
        COrreoO: '',
        CONtraS: '', //string vacios <-- basti 

        cambiarrol(rol)
        {
            this.rolinformacion = rol;
        },

        altcontra()
        {
            this.mostrarcontra = !this.mostrarcontra;
        },

        textocontra()
        {
            if(this.mostrarcontra)
            {
                return 'Ocultar Contraseña';
            }
            else
            {
                return 'Mostrar Contraseña';
            }
        },

        tipocontra()
        {
            if(this.mostrarcontra)
            {
                return 'text';
            }
            else
            {
                return 'password';
            }
        },

        async iniciaSEsion(){
            try{
                const InICIoSEsi = await fetch("/api/auth/login", {method:"POST", headers: {"Content-Type": "application/json"}, 
                                               body: JSON.stringify( {correo: this.COrreoO, password: this.CONtraS} )}); //auth es abreviacion de authentication
                if(!InICIoSEsi.ok){
                    throw new Error("No fue posible el inicio de sesion");
                }

                const REsulTAr = await InICIoSEsi.json();
                localStorage.setItem("Token", REsulTAr.token);
                return REsulTAr;
            }
            catch(error){
                console.log("Debido a un error en la peticion, no fue posible continuar");
                throw error;
            }
        }

    }));
});