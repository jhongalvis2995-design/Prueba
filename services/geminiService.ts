
import { GoogleGenAI } from "@google/genai";
import { InspectionRecord, SECURITY_ITEMS, SecurityItemState } from "../types";

export const generateSummary = async (record: InspectionRecord): Promise<string> => {
  // Always initialize GoogleGenAI inside the service call to ensure fresh configuration
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Extract and format enabled security systems with explicit type casting to resolve unknown type issues
  const systems = Object.entries(record.securitySystems)
    .filter(([_, value]) => (value as SecurityItemState).enabled)
    .map(([key, value]) => {
      const state = value as SecurityItemState;
      const label = SECURITY_ITEMS.find(item => item.id === key)?.label;
      return `${label} (${state.quantity} unidades)`;
    })
    .join(", ");

  const prompt = `
    Como experto en seguridad física y electrónica, analiza el siguiente registro de inspección para el sector salud:
    Contrato: ${record.contract}
    Sede: ${record.sede}
    Área: ${record.area} (${record.floor})
    Sistemas instalados/requeridos y sus cantidades: ${systems || "Ninguno registrado"}
    
    Por favor genera un resumen profesional y técnico de 3 líneas que analice la cobertura de seguridad en esta área específica basándote en las cantidades reportadas.
  `;

  try {
    // Generate content using gemini-3-flash-preview for summarization task
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    // Access the .text property directly as per @google/genai guidelines
    return response.text || "No se pudo generar el resumen.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error al procesar el resumen con IA.";
  }
};
