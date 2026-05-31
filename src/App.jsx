import { useEffect, useState } from "react";

function App() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [prompts, setPrompts] = useState([]);

  // Load prompts on startup
  useEffect(() => {
    chrome.storage.local.get(["prompts"], (result) => {
      if (result.prompts) {
        setPrompts(result.prompts);
      }
    });
  }, []);

  // Save new prompt
  const savePrompt = () => {
    if (!title || !content) return;

    const newPrompt = {
      id: Date.now(),
      title,
      content,
    };

    const updatedPrompts = [...prompts, newPrompt];

    chrome.storage.local.set({ prompts: updatedPrompts }, () => {
      setPrompts(updatedPrompts);
      setTitle("");
      setContent("");
    });
  };

  // Delete prompt
  const deletePrompt = (id) => {
    const filtered = prompts.filter((prompt) => prompt.id !== id);

    chrome.storage.local.set({ prompts: filtered }, () => {
      setPrompts(filtered);
    });
  };

  // Copy prompt
  const copyPrompt = (content) => {
    navigator.clipboard.writeText(content);
  };

  return (
    <div className="w-[380px] h-[600px] overflow-y-auto bg-zinc-950 text-white p-5">
      <h1 className="text-3xl font-bold mb-5 tracking-tight">Prompt Manager</h1>

      <input
        type="text"
        placeholder="Prompt title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full p-3 rounded-xl bg-zinc-800 border border-zinc-700 outline-none focus:border-blue-500 mb-3"
      />

      <textarea
        placeholder="Write your prompt..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full p-2 rounded bg-zinc-800 h-24 mb-3"
      />

      <button
        onClick={savePrompt}
        className="w-full bg-blue-600 hover:bg-blue-700 transition-all p-3 rounded-xl font-medium mb-5"
      >
        Save Prompt
      </button>

      <div className="bg-zinc-800/80 border border-zinc-700 p-4 rounded-2xl shadow-lg">
        {prompts.map((prompt) => (
          <div key={prompt.id} className="bg-zinc-800 p-3 rounded">
            <h2 className="font-semibold">{prompt.title}</h2>

            <p className="text-sm text-zinc-300 mt-2 line-clamp-3">
              {prompt.content}
            </p>

            <div className="flex gap-3 mt-4">
              <button
                onClick={() => copyPrompt(prompt.content)}
                className="bg-green-600 hover:bg-green-700 px-4 py-1 rounded-lg text-sm transition-all"
              >
                Copy
              </button>

              <button
                onClick={() => deletePrompt(prompt.id)}
                className="bg-red-600 hover:bg-red-700 px-4 py-1 rounded-lg text-sm transition-all"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
