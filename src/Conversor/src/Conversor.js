export default {
    name: 'Temperatura',

    data() {
        return {
            formData: this.getInicialData(),   
            formDirty: this.getInicialData()   
        };
    },

    computed: {
        // Para poder permitir numeros con coma o punto 
        numeroCelsius() {
            const v = this.formData.celsius;
            if (v === null || v === '') return NaN;
            const n = Number(String(v).replace(',', '.'));
            return Number.isFinite(n) ? n : NaN;
        },

        // Validacion para cuando ponen letras
        errorTemperatura() {
            let mensaje = '';
            if (this.formData.celsius !== null && this.formData.celsius !== '') {
                if (!Number.isFinite(this.numeroCelsius)) {
                    mensaje = 'Ingrese un número válido (puede usar punto o coma).';
                }
            }
            return {
                mensaje,
                mostrar: mensaje !== '' && this.formDirty.celsius === true,
                ok: mensaje === ''
            };
        },

        // Conversiones reactivas
        fahrenheit() {
            if (!Number.isFinite(this.numeroCelsius)) return null;
            return this.numeroCelsius * 9/5 + 32;
        },
        kelvin() {
            if (!Number.isFinite(this.numeroCelsius)) return null;
            return this.numeroCelsius + 273.15;
        },

        // Ajusto como lo devuelvo
        fahrenheitText() {
            return this.fahrenheit === null ? '—' : this.fahrenheit.toFixed(2) + ' °F';
        },
        kelvinText() {
            return this.kelvin === null ? '—' : this.kelvin.toFixed(2) + ' °K';
        },

        // Colores segun lo que viene en el input de C°
        colorClass() {
            if (!Number.isFinite(this.numeroCelsius)) return '';
            const c = this.numeroCelsius;
            if (c <= 0) return 'temp-blue';
            if (c < 15) return 'temp-magenta';
            return 'temp-red';
        }
    },

    methods: {
        getInicialData() {
            return { celsius: null };
        },
        limpiar() {
            this.formData  = this.getInicialData();
            this.formDirty = this.getInicialData();
        }
    }
};
