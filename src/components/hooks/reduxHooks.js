import { useDispatch, useSelector } from "react-redux";

export const useAppDispatch = () => useDispatch();
export const useAppSelector = useSelector;

export const useTrainers = () => {
  const dispatch = useAppDispatch();
  const trainers = useAppSelector((state) => state.trainers);

  return {
    trainers: trainers.items,
    loading: trainers.loading,
    error: trainers.error,
    selectedTrainer: trainers.selectedTrainer,
    dispatch,
  };
};

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const auth = useAppSelector((state) => state.auth);

  return {
    user: auth.user,
    isAdmin: auth.isAdmin,
    isAuthenticated: auth.isAuthenticated,
    dispatch,
  };
};

export const useUI = () => {
  const dispatch = useAppDispatch();
  const ui = useAppSelector((state) => state.ui);

  return {
    isLoading: ui.isLoading,
    notification: ui.notification,
    dispatch,
  };
};
