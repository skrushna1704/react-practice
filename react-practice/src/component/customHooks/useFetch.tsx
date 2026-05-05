import React, { useCallback, useEffect, useState } from "react";

const useFetch = ({ url }: { url: string }) => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const fetchData = useCallback((url: string) => {
    fetch(url)
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch((error) => setError(error))
      .finally(() => setLoading(false));
  },[url]);

  useEffect(() => {
    fetchData(url);
  }, []);

  return { data, loading, error };
};

export default useFetch;
