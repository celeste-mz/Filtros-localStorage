const juegosGlobales = [
    { nombre: "Hollow Knight", rating: 9, precio: 14.99 },
    { nombre: "Mario Kart 64", rating: 8, precio: 9.99 },
    { nombre: "Minecraft", rating: 10, precio: 11.99 },
    { nombre: "Tetris", rating: 7, precio: 7.99 }
];

const ap1 = Vue.createApp({
    data() {
        return {
            titulo: 'Proyecto VUE – Indie Games',
            subtitulo: 'Práctica de Filtros'
        }
    }
});

const ap2 = Vue.createApp({
    data() {
        return {
            juegos: juegosGlobales,
            minimo: 5
        }
    },
    computed: {
        juegosMejorValorados() {
            return this.juegos.filter(j => j.rating > this.minimo);
        }
    }
});

const ap3 = Vue.createApp({
    data() {
        return {
            juegos: juegosGlobales,
            buscar: '',
            seleccionados:[],
            nuevoJuego: {
                    nombre: '',
                    rating: null,
                    precio: null
                }

        }
    },
    computed: {
        juegosEncontrados() {
            return this.juegos.filter(juego =>
                juego.nombre.includes(this.buscar)
            );
        },
        totalCoincidencias() {
            return this.juegosEncontrados.length;
        },
        juegosOrdenados() {
            return [...this.juegos].sort((a, b) => a.precio - b.precio);
        }
    },
    methods: {
        seleccionarJuego(juego){
                this.seleccionados.push(juego);
        }, 
        generarImpresion(){
            localStorage.setItem(
                'juegosSeleccionados',
                JSON.stringify(this.seleccionados)
            );
            window.open('imprimir.html', '_blank');
        },
        agregarJuego() {
            if (
                this.nuevoJuego.nombre &&
                this.nuevoJuego.rating !== null &&
                this.nuevoJuego.precio !== null
            ) {
                this.juegos.push({
                    nombre: this.nuevoJuego.nombre,
                    rating: this.nuevoJuego.rating,
                    precio: this.nuevoJuego.precio
                });

                this.nuevoJuego = {
                    nombre: '',
                    rating: null,
                    precio: null
                };
            }
}
    }
});

const ap4 = Vue.createApp({
    data() {
        return {
            nombre: 'Celeste',
            mensaje: 'Fecha: ' + new Date().toLocaleString()
        }
    }
});
