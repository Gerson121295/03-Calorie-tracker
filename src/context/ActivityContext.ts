import { createContext, type Dispatch } from "react";
import type { ActivityActions, ActivityState } from "../reducer/activity-reducer";
import type { Activity } from "../types";

//Type para el Context
type ActivityContextProps = {
    state: ActivityState
    dispatch: Dispatch<ActivityActions>
    caloriesConsumed: number
    caloriesBurned: number
    netCalories: number
    categoryName: (category: Activity['category']) => string[]
    isEmptyActivities: boolean
};

//Creacion del Context -Creacion de tener el estado global
//export const ActivityContext = createContext<ActivityContextProps>(null!);
export const ActivityContext = createContext<ActivityContextProps>({} as ActivityContextProps);

