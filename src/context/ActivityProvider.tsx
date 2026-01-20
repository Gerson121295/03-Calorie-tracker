
import { useMemo, useReducer } from "react";
import { ActivityContext } from "./ActivityContext";
import { activityReducer, initialState } from "../reducer/activity-reducer";
import { categories } from "../data/categories";
import type { Activity } from "../types";

//Types
type ActivityProviderProps = {
    children: React.ReactNode;
};

//Provider - Donde vienen los datos y funciones
export const ActivityProvider = ({ children }: ActivityProviderProps) => {

    //Obtener el estado y el dispatch del reducer para pasarselo al Context y pueda estar disponible globalmente
    const [state, dispatch] = useReducer(activityReducer, initialState);


    //Funciones para CalorieTracker
    //contadores de calorias  
    //const caloriesConsumedCalories = useMemo(() => , [activities])
    //useMemo permite memorizar el resultado de la funcion para no tener que recalcularlo cada vez que se renderiza el componente
    //con useMemo solo se recalcula cuando cambia activities
    const caloriesConsumed = useMemo(() => 
        //reduce recorre el array y acumula el total, recibe 2 parametros: total(acumulador), activity(elemento actual del array)
        state.activities.reduce((total, activity) => 
            //si la categoria es 1 (comida) suma las calorias al total
            activity.category === 1 ? total + activity.calories :  total, 0) //0 es el valor inicial del total
        , [state.activities]) //dependencia de useMemo

    const caloriesBurned = useMemo(() =>  
        state.activities.reduce((total, activity) => 
            activity.category === 2 ? total + activity.calories :  total, 0)
        , [state.activities])

    const netCalories = useMemo(() => 
        caloriesConsumed - caloriesBurned
        , [state.activities]) //dependencias de useMemo
    //, [caloriesConsumed, caloriesBurned]) //dependencias de useMemo


    //Funciones para ActivityList
     //useMemo memoriza el resultado de una funcion para no tener que volver a calcularlo en cada renderizado
    const categoryName = useMemo(() => //categoryName se ejecuta solo cuando activities cambia
    (category: Activity['category'] ) => //funcion que recibe el id de la categoria y devuelve el nombre
        categories.map(cat => cat.id === category ? cat.name : '') //recorre categories y busca y si esta trae el nombre de la categoria del id que recibe
    , [state.activities] //dependencia de useMemo
    )

    //valida si ya hay actividades
    //const isEmptyActivities = useMemo(() => VALIDACION , [activities])
    const isEmptyActivities = useMemo(() => state.activities.length === 0, [state.activities])


    return (
        //Conexion de Context y Provider
        <ActivityContext.Provider 
        value={{
            //propiedades y funciones que se van a compartir a traves del Context
            //...state,
            state,
            dispatch,
            caloriesConsumed,
            caloriesBurned,
            netCalories,

            categoryName,
            isEmptyActivities
            }}
        >
            {children}
        </ActivityContext.Provider>
    )
}
