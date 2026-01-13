import { useMemo } from "react"
import type { Activity } from "../types"
import { categories } from "../data/categories"
import { PencilSquareIcon, XCircleIcon } from "@heroicons/react/16/solid"
import type { ActivityActions } from "../reducer/activity-reducer"


type ActivityListProps = {
  activities:Activity[],
  dispatch: React.Dispatch<ActivityActions>
  //dispatch?: React.ActionDispatch<[action: ActivityActions]>
}

const ActivityList = ({activities, dispatch} : ActivityListProps) => {
  
  //useMemo memoriza el resultado de una funcion para no tener que volver a calcularlo en cada renderizado
  const categoryName = useMemo(() => //categoryName se ejecuta solo cuando activities cambia
  (category: Activity['category'] ) => //funcion que recibe el id de la categoria y devuelve el nombre
    categories.map(cat => cat.id === category ? cat.name : '') //recorre categories y busca y si esta trae el nombre de la categoria del id que recibe
  , [activities] //dependencia de useMemo
  )

  //valida si ya hay actividades
  //const isEmptyActivities = useMemo(() => VALIDACION , [activities])
  const isEmptyActivities = useMemo(() => activities.length === 0, [activities])
  
  return (
    <>
      <h2 className="text-4xl font-bold text-slate-600 text-center">
        Comida y Actividades
      </h2>

     { 
      //activities.length === 0 ? <p className="text-center">No hay actividades aún... </p>
      isEmptyActivities ? <p className="text-center my-5">No hay actividades aún... </p>
     :
      activities.map( activity => (
        <div
          key={activity.id }
          className="px-5 py-10 bg-white mt-5 flex justify-between shadow"
        >
          <div className="space-y-2 relative">
            <p className={`absolute -top-8 px-10 py-2 text-white uppercase font-bold 
              ${activity.category === 1 ? 'bg-lime-500' : 'bg-orange-500'}`}
            >
              {
                categoryName(activity.category)
              }
              </p>
            <p className="text-2xl font-bold pt-5">{activity.name}</p>
            <p className="font-black text-4xl text-line-500">
              {activity.calories} {''}
              <span>Calorias</span>
            </p>
          </div>
          <div className="flex gap-5 items-center">
            <button
              onClick={() => dispatch({
                type: 'set-activeId', 
                payload: {id: activity.id} })
            }
            >
                <PencilSquareIcon
                  className="h-8 w-8 text-gray-800 cursor-pointer"
                />
            </button>

             <button
              onClick={() => dispatch({
                type: 'delete-activity', 
                payload: {id: activity.id} })
            }
            >
                <XCircleIcon
                  className="h-8 w-8 text-red-500 cursor-pointer"
                />
            </button>


          </div>
        </div>
      ))
     }
    </>
  )
}

export default ActivityList
