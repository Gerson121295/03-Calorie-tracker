import { useEffect, useMemo} from "react"
import Form from "./components/Form"
import ActivityList from "./components/ActivityList"
import CalorieTracker from "./components/CalorieTracker"
import { useActivity } from "./hook/useActivity"

function App() {

  //const [state, dispatch] = useReducer(activityReducer, initialState ) //F1 obtiene el state y dispatch del reducer
  const {state, dispatch} = useActivity(); //F2: obtiene el state y dispatch del Context

  //Almacenar activities en el LocalStorage
  useEffect(() => {
    localStorage.setItem('activities', JSON.stringify(state.activities))
  }, [state.activities])

  const canRestartApp = useMemo(() =>  //= () => useMemo(() =>  //F2
    state.activities.length > 0, [state.activities])

  return (
    <>
      <header className="bg-lime-600 py-3">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-center text-lg font-bold text-white uppercase">
            Contador de Calorias
          </h1>

          <button
            className="bg-gray-800 hover:bg-gray-900 p-2 font-bold uppercase text-white cursor-pointer
            rounded-lg text-sm disabled:opacity-10"
            disabled={!canRestartApp}   //disabled={!canRestartApp()}   //F2
            onClick={ () => dispatch({type:'restart-app'}) }
          >
            Reiniciar App
          </button>
        </div>
      </header>

      <section className="bg-line-500 py-20 px-5">
        <div className="max-w-4xl mx-auto">
          <Form />
        </div>
      </section>

      <section className="bg-gray-800 py-10">
        <div className="max-w-4xl mx-auto">
          <CalorieTracker />
        </div>

      </section>

      <section className="p-10 mx-auto max-w-4xl">
        <ActivityList />
      </section>

    </>
  )
}

export default App
