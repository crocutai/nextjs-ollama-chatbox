"use server";

import ollama from "ollama";

interface Model {
  name: string;
  value: string;
}

export async function getModels(): Promise<Model[] | { error: string }> {
  try {
    const response = await ollama.list();
    const models = response.models?.map((model) => ({
      name: model.name,
      value: model.name,
    })) || [];
    return models;
  } catch (error) {
    console.error("Get models error:", error);
    return { error: "無法連線至 Ollama，請確認 Ollama 服務是否已啟動" };
  }
}

export async function chat(message: string, model: string) {
  try {
    const response = await ollama.generate({
      model,
      prompt: message,
      stream: false,
    });
    return { response: response.response };
  } catch (error) {
    console.error("Chat error:", error);
    return { error: "Failed to get response from Ollama" };
  }
}
