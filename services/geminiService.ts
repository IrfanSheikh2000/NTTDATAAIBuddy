
import { GoogleGenAI } from "@google/genai";
import { SYSTEM_PROMPT } from "../constants";

export class BuddyService {
  private ai: GoogleGenAI;
  private chat: any;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    this.chat = this.ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.7,
      },
    });
  }

  async sendMessage(message: string) {
    try {
      const response = await this.chat.sendMessage({ message });
      const text = response.text || "I'm having a little trouble connecting to my brain! Try again in a second.";
      
      const nodes = this.detectNodes(text);
      
      return {
        text,
        nodesTriggered: nodes.length > 0 ? nodes : ['GenerativeAI Node', 'UI Node']
      };
    } catch (error) {
      console.error("Gemini Error:", error);
      return {
        text: "Oops, something went wrong. Let me check the aXet.flows Audit logs...",
        nodesTriggered: ['Audit Node', 'Error Handler']
      };
    }
  }

  async editImage(prompt: string, imageData: string, mimeType: string) {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              inlineData: {
                data: imageData.split(',')[1] || imageData,
                mimeType: mimeType,
              },
            },
            {
              text: `As the aXet.flows New Starter AI Buddy, I am performing an image edit task for a new joiner. Prompt: ${prompt}`,
            },
          ],
        },
      });

      let resultImage = null;
      let resultText = "I've processed that image edit for you using the aXet Image Generation Node! 🎨";

      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          resultImage = {
            data: `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`,
            mimeType: part.inlineData.mimeType,
          };
        } else if (part.text) {
          resultText = part.text;
        }
      }

      return {
        text: resultText,
        image: resultImage,
        nodesTriggered: ['Image Edit Node', 'GenerativeAI Node', 'Audit Node']
      };
    } catch (error) {
      console.error("Image Edit Error:", error);
      return {
        text: "I tried to edit that image but ran into an architectural bottleneck in the Image Node. Please try a different prompt!",
        nodesTriggered: ['Audit Node', 'Error Handler']
      };
    }
  }

  private detectNodes(text: string): string[] {
    const nodes = [];
    if (text.toLowerCase().includes('servicenow') || text.toLowerCase().includes('ticket')) nodes.push('Worker Node (ServiceNow)');
    if (text.toLowerCase().includes('percipio') || text.toLowerCase().includes('training')) nodes.push('Worker Node (Percipio)');
    if (text.toLowerCase().includes('leave') || text.toLowerCase().includes('abroad')) nodes.push('RAG Node (HR Policies)');
    if (text.toLowerCase().includes('audit') || text.toLowerCase().includes('governance')) nodes.push('Audit Node');
    return nodes;
  }
}

export const buddyService = new BuddyService();
