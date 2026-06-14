import { configureStore } from "@reduxjs/toolkit";
import itemsSlice from "./itemsSlice";
import currentlyFetching from "./fetchStatusSlice";
import bagSlice from "./bagSlice";

const myntraStore = configureStore({
  reducer: {
    items: itemsSlice.reducer,
    fetchStatus: currentlyFetching.reducer,
    bag: bagSlice.reducer,
  },
});

export default myntraStore;
