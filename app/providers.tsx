"use client";

import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "@/app/store/store";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";

const queryClient = new QueryClient();

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      {/*redux store full app available*/}
      <PersistGate loading={null} persistor={persistor}>
        {/*redux persist token save*/}
        <QueryClientProvider client={queryClient}>
          {/*react query api data manage*/}
          {children}
          <Toaster />
        </QueryClientProvider>
      </PersistGate>
    </Provider>
  );
}
