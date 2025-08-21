import {createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface UserState{
    email:string;
    password:string;
    loading:boolean;
    error:string|null;
}

const initialState:UserState={
    email:'',
    password:'',
    loading:false,
    error:null,
};

export const loginUser=createAsyncThunk(
    'user/loginUser',
    async(userData:{email:string; password:string})=>{
        const response=await new Promise<{email:string, password:string}>((resolve)=>
            setTimeout(()=>resolve({email:userData.email, password:userData.password}), 1000)
        );
        return response;

    }
)

const userSlice =  createSlice({
    name:'user',
    initialState,
     reducers:{
        logout(state){
            state.email='';
            state.password='';
            state.error=null;
        },
     },
     extraReducers:(builder)=>{
        builder
         .addCase(loginUser.pending,(state)=>{
            state.loading=false;
            state.error=null;
         })
         .addCase(loginUser.fulfilled,(state, action: PayloadAction<{email:string; password:string}>)=>{
            state.loading=false;
            state.email=action.payload.email;
            state.password=action.payload.password;
         })

         .addCase(loginUser.rejected,(state,action)=>{
            state.loading=false;
            state.error='Login failed';
         })
     }
    
})
export default userSlice.reducer;

