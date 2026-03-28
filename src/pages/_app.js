import "@/styles/globals.css";
import "leaflet/dist/leaflet.css";
import { useState, useEffect } from "react";
import Layout from "@/components/Layout";

export default function App({ Component, pageProps }) {
  const [compareList, setCompareList] = useState([]);

  // Persist compare list across page navigations
  useEffect(() => {
    const saved = sessionStorage.getItem("wl-compare");
    if (saved) {
      try {
        setCompareList(JSON.parse(saved));
      } catch {}
    }
  }, []);

  useEffect(() => {
    sessionStorage.setItem("wl-compare", JSON.stringify(compareList));
  }, [compareList]);

  const toggleCompare = (venueId) => {
    setCompareList((prev) => {
      if (prev.includes(venueId)) {
        return prev.filter((id) => id !== venueId);
      }
      if (prev.length >= 3) {
        // Max 3 venues for comparison
        return prev;
      }
      return [...prev, venueId];
    });
  };

  const removeFromCompare = (venueId) => {
    setCompareList((prev) => prev.filter((id) => id !== venueId));
  };

  const clearCompare = () => {
    setCompareList([]);
  };

  return (
    <Layout compareList={compareList} onClearCompare={clearCompare}>
      <Component
        {...pageProps}
        compareList={compareList}
        onToggleCompare={toggleCompare}
        onRemoveFromCompare={removeFromCompare}
        onClearCompare={clearCompare}
      />
    </Layout>
  );
}
