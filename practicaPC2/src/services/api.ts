import axios from 'axios';

// crear instancia centralizada 
const api = axios.create ({
    baseURL: import.meta.env.VITE_API_URL || '',
    timeout: 7000,
    headers: {'Content-Type':'application/json',},
});
api.interceptors.response.use (
    (response) => response,
    (error) => {
        // el servidor respondió pero con un error de codigo (401,403,...)
        if (error.response) {
            if (error.response===401)
                console.error("Autenticacion fallida, api key invalida")
            else if (error.response===403)
                console.error("not found")
            else if (error.code==='ECONNABORTED')
                // ocurre cuando escribes timeout:5000, el tiempo de espera supero el limite
                console.error('Tiempo de espera agotado')
            else 
                console.error('error de red, backend apagado, puerto equivocad, url incorrecta')
        }
        // luego de imprimir los console.error, Axios registra el error y lo vuelve a lanzar
        // para que el try-catch lo capture y hago lo q tenga que hacer
        return Promise.reject(error);
    }
)

export default api;