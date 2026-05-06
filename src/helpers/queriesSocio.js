const urlSocios = import.meta.env.VITE_SOCIO;

export const listarSociosApi = async()=>{
    try{
        const respuesta = await fetch(urlSocios);
        return respuesta;

    }catch(error){
        console.error(error)
    }
}