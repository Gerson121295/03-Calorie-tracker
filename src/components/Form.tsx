import { useEffect, useState, type ChangeEvent} from "react"
import {v4 as uuidv4 } from 'uuid'
import { categories } from "../data/categories"
import type { Activity } from "../types"
import type { ActivityActions, ActivityState } from "../reducer/activity-reducer"


type FormProps = {
    dispatch: React.Dispatch<ActivityActions>,
    state: ActivityState
}

const initialState : Activity = {
    id: uuidv4(), //uuidv4 genera un id automatico -Instalar: npm i uuid 
    category: 1, //defecto selecciona la categoria 1
    name: '',
    calories: 0
    }

const Form = ({dispatch, state} : FormProps) => {

    const [activity, setActivity] = useState<Activity>(initialState)


    useEffect(() => {
       if(state.activeId){ //si hay un id en state.activeId
        //trae la actividad con el id del state.activeId
        //const selectedActivity = state.activities.filter(stateActivity => stateActivity.id === state.activeId)[0] //filter retorna un objeto por lo tanto sea la de la posicion 0
        //setActivity(selectedActivity) //setea Activity(campos del form) con los valores de la actividad seleccionada
        
        const selectedActivity = state.activities.find(stateActivity => stateActivity.id === state.activeId)
        if (selectedActivity)
        setActivity(selectedActivity) 
    
} 
}, [state.activeId]); //se ejecuta cuando cambia el activeId en el state
 


    //const handleChange = (e: React.ChangeEvent<HTMLSelectElement> | React.ChangeEvent<HTMLInputElement>  ) => {
    const handleChange = (e: ChangeEvent<HTMLSelectElement> | ChangeEvent<HTMLInputElement>  ) => { //se importa  ChangeEvent  de react para evitar escribir: React. antes del  ChangeEvent 
        
        //verifica que el campo en el cual se escribe sea tipo Number
        const isNumberField = ['category', 'calories'].includes(e.target.id)


        setActivity({
            ...activity, //guarda una copia de lo anterior
            //asigna al campo identificado por id(o name) el value escrito por el user
            [e.target.id]: isNumberField ? +e.target.value : e.target.value  
        })
    }

    const isValidActivity = () => {
        const {name, calories} = activity
        //console.log(name.trim() !== '' && calories > 0 )
        return name.trim() !== '' && calories > 0
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault(); //evita que al enviar el form se cargue la pagina
        dispatch({ type: "save-activity", payload: {newActivity: activity }})

        //resetear el form
        setActivity(   //(initialState)
        {
            ...initialState,
            id: uuidv4(), //genera un nuevo id
        }
        )
    }


  return (
    <form
        className="space-y-5 bg-white shadow p-10 rounded-lg"
        //onSubmit={e => {}} //pasar el mouse sobre e permite ver el tipo de elemento y agregarlo a e del handleSubmit
        onSubmit={handleSubmit}
    >
        <div className="grid grid-cols-1 gap-3">
            {/* Agregar category en el htmlFor del label y category en el id del select al precional el label activa el select  */}
            <label htmlFor="category" className="font-bold">Categoria:</label>
            <select 
                id="category" 
                name="category" //opcional si ya se tiene el campo id ya que es un identificador en handleChange
                className="border border-slate-300 p-2 rounded-lg w-full bg-white"
                value={activity.category}
                //onChange={e => } //pasar el mouse sobre e para conocer su tipo de dato a agregar en e del handleChange
                onChange={ handleChange }
            >
                {
                    categories.map(category => (
                        <option
                            key={category.id}
                            value={category.id}
                        >
                            {category.name}
                        </option>
                    ))
                }
            </select>
        </div>

        <div className="grid grid-cols-1 gap-3">
        {/* Agregar activity en el htmlFor del label y activity en el id del select al precional el label activa el select  */}
            <label htmlFor="name" className="font-bold">Actividad:</label>
            <input 
                id="name"
                name="name"
                type="text"
                className="border border-slate-300 p-2 rounded-lg"
                placeholder="Ej. Comida, Jugo de Naranja, Ensalada, Ejercicio, Pesas, Bicicleta"
                value={activity.name}
                //onChange={e => } //pasar el mouse sobre e para conocer su tipo de dato a agregar en e del handleChange
                onChange={ handleChange }
            />
        </div>

        <div className="grid grid-cols-1 gap-3">
        {/* Agregar activity en el htmlFor del label y activity en el id del select al precional el label activa el select  */}
            <label htmlFor="calories" className="font-bold">Calorias:</label>
            <input 
                id="calories"
                name="calories"
                type="number"
                className="border border-slate-300 p-2 rounded-lg"
                placeholder="Calorias. Ej. 500 o 300"
                value={activity.calories}
                onChange={ handleChange }
            />
        </div>

        <input 
            type="submit"
            value={
                activity.category === 1 ? 'Guardar Comida' : 'Guardar Ejercicio'
            }
            className="bg-gray-800 hover:bg-gray-900 w-full p-2 font-bold uppercase text-white
             cursor-pointer disabled:opacity-10"
            disabled={!isValidActivity()}
        />
      
    </form>
  )
}

export default Form
