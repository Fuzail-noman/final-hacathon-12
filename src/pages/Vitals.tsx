import { useState, useEffect } from "react";
import { VitalsTracker } from "@/components/VitalsTracker";

export default function Vitals() {
  const [submittedData, setSubmittedData] = useState<any | null>(null);

  // This function will be called when vitals are submitted
  const handleVitalsSubmit = (data: any) => {
    setSubmittedData(data); // Show vitals
  };

  // ✅ Automatically hide after 5 seconds
  useEffect(() => {
    if (submittedData) {
      const timer = setTimeout(() => {
        setSubmittedData(null);
      }, 5000); // 5 seconds

      return () => clearTimeout(timer);
    }
  }, [submittedData]);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Track Vitals</h1>
        <p className="text-muted-foreground">
          Record your daily health measurements
        </p>
      </div>

      {/* Vitals Tracker */}
      <VitalsTracker onSubmit={handleVitalsSubmit} />

      {/* ✅ Display Submitted Data for 5 Seconds */}
      {submittedData && (
        <div className="bg-green-50 border border-green-200 p-4 rounded-lg shadow-sm transition-opacity duration-300">
          <h2 className="font-semibold text-green-700 mb-2">✅ Vitals Submitted</h2>
          <ul className="text-sm text-green-800 space-y-1">
            {Object.entries(submittedData).map(([key, value]) => (
              <li key={key}>
                <span className="font-medium capitalize">{key}:</span> {value || "N/A"}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
