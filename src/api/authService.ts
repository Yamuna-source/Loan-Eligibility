import axios from 'axios';

const api_url="http://localhost:3001";

export const login = async(email:string, password:string)=>{
    try{
        const response=await axios.get(`${api_url}/users`,{
            params:{email, password},
        });

        if(response.data.length>0){
            return response.data[0];
        }
        else{
            throw new Error("Invalid credentails");
        }
    } catch(error){
        throw error;
    }
}