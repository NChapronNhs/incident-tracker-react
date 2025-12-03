export async function streamTextFromResponse(
  response: Response,
  onChunk: (chunk: string) => void,
) {
  if (!response.body) {
    throw new Error("Response has no body");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder("utf-8");

  try {
    let done = false;
    while (!done) {
      const { value, done: streamDone } = await reader.read();
      done = streamDone;
      if (value) {
        // decode this chunk
        const text = decoder.decode(value, { stream: !done });
        onChunk(text);
      }
    }
  } finally {
    reader.releaseLock();
  }
}
