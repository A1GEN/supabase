import { supabase } from "./index"

const userService = {
    getUsers: async () => { 
        const { data, error } = await supabase.from("users").select("*")
        if (error) {
            throw error;
        }
        return {data, error}
    }
}
export const {
 getUsers
 } = userService;