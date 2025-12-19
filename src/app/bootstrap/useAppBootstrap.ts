import { useEffect, useState } from "react";

import { useAppDispatch, useAppSelector } from "@/app/store/hooks";

import { restoreSession } from "@/features/auth";
import { fetchCart } from "@/features/cart/model";
import { selectSessionLoaded } from "@/features/auth/model/auth.selectors";

export function useAppBootstrap() {
  const dispatch = useAppDispatch();
  const sessionLoaded = useAppSelector(selectSessionLoaded);

  const [bootstrapDone, setBootstrapDone] = useState(false);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        await dispatch(restoreSession()).unwrap();
        await dispatch(fetchCart()).unwrap();
      } finally {
        if (!cancelled) {
          setBootstrapDone(true);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [dispatch]);

  return {
    ready: sessionLoaded && bootstrapDone,
  };
}
