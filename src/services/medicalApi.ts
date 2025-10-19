// ✅ Medical Data API Integration
// Configure your medical data API endpoint and credentials

const MEDICAL_API_BASE_URL: string =
  import.meta.env.VITE_MEDICAL_API_URL || "https://api.example-medical.com";
const MEDICAL_API_KEY: string = import.meta.env.VITE_MEDICAL_API_KEY || "";

export interface HealthRecord {
  id: string;
  date: string;
  type: "lab_result" | "vitals" | "prescription" | "report";
  data: Record<string, any>;
}

export interface VitalSigns {
  bloodPressure?: string;
  heartRate?: number;
  temperature?: number;
  oxygenSaturation?: number;
  weight?: number;
}

export const medicalApi = {
  // ✅ Fetch patient health records
  async getHealthRecords(patientId: string): Promise<HealthRecord[]> {
    try {
      const response = await fetch(`${MEDICAL_API_BASE_URL}/records/${patientId}`, {
        headers: {
          Authorization: `Bearer ${MEDICAL_API_KEY}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        const message = await response.text();
        throw new Error(`Failed to fetch health records: ${message}`);
      }

      const data = (await response.json()) as HealthRecord[];
      return data;
    } catch (error) {
      console.error("❌ Medical API Error (getHealthRecords):", error);
      throw error;
    }
  },

  // ✅ Submit vital signs
  async submitVitals(patientId: string, vitals: VitalSigns): Promise<{ success: boolean }> {
    try {
      const response = await fetch(`${MEDICAL_API_BASE_URL}/vitals/${patientId}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${MEDICAL_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(vitals),
      });

      if (!response.ok) {
        const message = await response.text();
        throw new Error(`Failed to submit vitals: ${message}`);
      }

      return { success: true };
    } catch (error) {
      console.error("❌ Medical API Error (submitVitals):", error);
      throw error;
    }
  },

  // ✅ Upload medical document
  async uploadDocument(patientId: string, file: File): Promise<string> {
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("patientId", patientId);

      const response = await fetch(`${MEDICAL_API_BASE_URL}/documents`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${MEDICAL_API_KEY}`,
        },
        body: formData,
      });

      if (!response.ok) {
        const message = await response.text();
        throw new Error(`Failed to upload document: ${message}`);
      }

      const data = await response.json();
      if (!data?.documentId) {
        throw new Error("Invalid response from document upload");
      }

      return data.documentId as string;
    } catch (error) {
      console.error("❌ Medical API Error (uploadDocument):", error);
      throw error;
    }
  },
};
