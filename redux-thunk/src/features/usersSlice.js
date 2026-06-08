import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchUsers = 
    createAsyncThunk(
        "users/fetchUsers", 
        async () => {
            return new Promise((resolve) => {
                setTimeout(() => {
                    resolve([
                        "user1", 
                        "user2", 
                        "user3",
                    ]);
                }, 2000);
            });
        }
    );

const usersSlice = createSlice({
    name: "users", 
    initialState: {
        loading: false, 
        users: []
    }, 

    extraReducers: (builder) => {
        builder
            .addCase(
                fetchUsers.pending, 
                (state) => {
                    state.loading = true
                }
            )

            .addCase(
                fetchUsers.fulfilled, 
                (state, action) => {
                    state.loading = false;
                    state.users = action.payload;
                } 
            )

            .addCase(
                fetchUsers.rejected, 
                (state) => {
                    state.loading = false;
                }
            )
    }
});


export default usersSlice.reducer;