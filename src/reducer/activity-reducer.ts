import type { Activity } from "../types"


//Acciones del reducer
export type ActivityActions =    
        {type: 'save-activity', payload: {newActivity : Activity} }
    |   {type: 'set-activeId', payload: {id:Activity['id']} }
    |   {type: 'delete-activity', payload: {id:Activity['id']} }
    |   {type: 'restart-app' }
    

export type ActivityState = {
    activities : Activity[] //el state activities de este reducer sera tipo Activity
    activeId : Activity['id']  //activeId sera del mismo tipo que el id de Activity
}

//Obtenemos las activities del localStorage si hay, si no devuelve un []
const localStorageActivities = () : Activity[] => {
    const activities = localStorage.getItem('activities')
    return activities ? JSON.parse(activities) : [] 
}

export const initialState :ActivityState = {
    activities: localStorageActivities(), 
    activeId : ''
}

export const activityReducer = (  //nombre del reducer: activityReducer 
    state : ActivityState = initialState,
    action : ActivityActions
) => {

    //Ejecutar la accion se puede hacer con un Switch Case o if
    if(action.type === 'save-activity'){
        //console.log(action.payload.newActivity)

        let updatedActivities : Activity[] = []

        if(state.activeId){ //si hay un activeId en el state, significa que se esta editando una actividad existente
            updatedActivities = state.activities.map(activity => 
                activity.id === state.activeId ? action.payload.newActivity : activity)
        }else{
            updatedActivities = [
                ...state.activities,  //esparce una copia de las actividades anteriores
                action.payload.newActivity //agrega la nueva actividad enviada en la accion
            ]
        }

        return{  //muestra el estado actualizado
            ...state, //copia del state
            activities: updatedActivities,
            activeId: '' //reinicia el id luego de guardar o actualizar la actividad
        }
    }

    //Accion para setear activeId
    if(action.type === 'set-activeId'){
        return{
            ...state, //copia del state, las actividades que ya estaban no cambian
            activeId: action.payload.id //setea el activeId con el id enviado en la accion
        }
    }
    if(action.type === 'delete-activity'){
        return{
            ...state,
            activities: state.activities.filter( activity => 
                activity.id !== action.payload.id //filter crea un nuevo arreglo con todos las actividades excepto por la que es igual al id recibido esa no la agrega por lo tanto se elimina
            )
        }
    }

    //Funcion para resetear la app
    if(action.type === 'restart-app'){
        return{
            activities: [],
            activeId: ''
        }
    }


    return state;

}


