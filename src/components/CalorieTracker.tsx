import CalorieDisplay from "./CalorieDisplay"
import { useActivity } from "../hook/useActivity"

const CalorieTracker = () => {

    //Obtener state y contadores de calorias del Context
    const { 
            caloriesConsumed,
            caloriesBurned,
            netCalories
        } = useActivity();


    //contadores de calorias movidos a useProvider para que sea global el acceso
/*    
    //const caloriesConsumedCalories = useMemo(() => , [activities])
    //useMemo permite memorizar el resultado de la funcion para no tener que recalcularlo cada vez que se renderiza el componente
    //con useMemo solo se recalcula cuando cambia activities
    const caloriesConsumed = useMemo(() => 
        //reduce recorre el array y acumula el total, recibe 2 parametros: total(acumulador), activity(elemento actual del array)
        activities.reduce((total, activity) => 
            //si la categoria es 1 (comida) suma las calorias al total
            activity.category === 1 ? total + activity.calories :  total, 0) //0 es el valor inicial del total
        , [activities]) //dependencia de useMemo

    const caloriesBurned = useMemo(() =>  
        activities.reduce((total, activity) => 
            activity.category === 2 ? total + activity.calories :  total, 0)
        , [activities])

    const netCalories = useMemo(() => 
        caloriesConsumed - caloriesBurned
        , [activities]) //dependencias de useMemo
    //, [caloriesConsumed, caloriesBurned]) //dependencias de useMemo
*/

  return (
    <>
      <h2 className="text-4xl font-black text-white text-center">
        Resumen de calorias
      </h2>
      <div className="flex flex-col items-center md:flex-row md:justify-between gap-5 mt-10">
        <CalorieDisplay 
            calories={caloriesConsumed}
            text="Consumidas"
        />

        <CalorieDisplay
            calories={caloriesBurned}
            text="Ejercicio"
        />

        <CalorieDisplay
            calories={netCalories}
            text="Diferencia"
        />
      </div>
    </>
  )
}

export default CalorieTracker
