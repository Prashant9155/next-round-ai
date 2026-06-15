"use client";

import { Provider } from "react-redux";
import ReduxHydrator from '@/components/providers/redux-hydrator'

import { store } from "./store";

type ReduxProviderProps = {
  children: React.ReactNode;
};

const ReduxProvider = ({
  children,
}: ReduxProviderProps) => {
  return (
    <Provider store={store}>
       <ReduxHydrator />
      {children}
    </Provider>
  );
};

export default ReduxProvider;