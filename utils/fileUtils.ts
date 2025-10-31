/**
 * Converts a File object to a GoogleGenAI.Part object for use with multi-modal prompting.
 * @param file The File object to convert.
 * @returns A Promise that resolves to the Part object.
 */
export function fileToGenerativePart(file: File) {
  return new Promise<{ inlineData: { data: string; mimeType: string } }>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      if (!result) {
        reject(new Error("File could not be read."));
        return;
      }
      // The result includes the Base64 prefix `data:image/jpeg;base64,`
      // We need to remove it.
      const base64Data = result.split(',')[1];
      if (!base64Data) {
        reject(new Error("Could not extract Base64 data from file."));
        return;
      }
      resolve({
        inlineData: {
          data: base64Data,
          mimeType: file.type,
        },
      });
    };
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
}
