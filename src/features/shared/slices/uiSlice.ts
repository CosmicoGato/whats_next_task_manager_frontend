import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '@/config/store/store';

interface UiState {
    sidebarOpen: boolean;
}

const initialState: UiState = {
    sidebarOpen: false,
};

const uiSlice = createSlice({
    name: 'ui',
    initialState,
    reducers: {
        setSidebarOpen: (state, action: PayloadAction<boolean>) => {
            state.sidebarOpen = action.payload;
        },
        toggleSidebar: (state) => {
            state.sidebarOpen = !state.sidebarOpen;
        },
    },
});

export const { setSidebarOpen, toggleSidebar } = uiSlice.actions;
export const uiReducer = uiSlice.reducer;

export const selectSidebarOpen = (state: RootState) => state.ui.sidebarOpen;
