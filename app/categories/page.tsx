"use client";
import { useState } from "react";
import { Pencil, Save, Trash } from "lucide-react";
import { Category, useCategories } from "@/lib/hooks/useCategories";


export default function CategoriesPage() {
  const { categories, addCategory, removeCategory, updateCategory } = useCategories();
  const [editing, setEditing] = useState<string | null>(null);
  const [value, setValue] = useState("");

  return (
    <div className="max-w-xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold mb-4">Manage Categories</h1>

      <ul className="space-y-3">
        {categories.map((cat) => (
          <li
            key={cat.id}
            className="flex items-center justify-between bg-white rounded-lg p-3 shadow-sm"
          >
            {editing === cat.id ? (
              <input
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="border rounded p-1 flex-1 mr-2"
                autoFocus
              />
            ) : (
              <span className="font-medium text-black">{cat.name}</span>
            )}

            <div className="flex gap-2">
              {editing === cat.id ? (
                <button
                  onClick={() => {
                    updateCategory(cat.id, value);
                    setEditing(null);
                  }}
                  className="text-green-600 hover:text-green-800"
                >
                  <Save size={18} />
                </button>
              ) : (
                <button
                  onClick={() => {
                    setEditing(cat.id);
                    setValue(cat.name);
                  }}
                  className="text-blue-600 hover:text-blue-800"
                >
                  <Pencil size={18} />
                </button>
              )}

              <button
                onClick={() => removeCategory(cat.id)}
                className="text-red-600 hover:text-red-800"
              >
                <Trash size={18} />
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Add form */}
      <AddCategoryForm onAdd={addCategory} />
    </div>
  );
}

function AddCategoryForm({ onAdd }: { onAdd: (cat: Category) => void }) {
  const [name, setName] = useState("");
  const [type, setType] = useState<"income" | "expense">("expense");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!name.trim()) return;
        onAdd({ id: crypto.randomUUID(), name, type });
        setName("");
      }}
      className="flex gap-2"
    >
      <select
        value={type}
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        onChange={(e) => setType(e.target.value as any)}
        className="border p-2 rounded text-neutral-200"
      >
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>
      <input
        className="border rounded p-2 flex-1"
        placeholder="New category"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button className="bg-indigo-600 text-white px-3 py-2 rounded">Add</button>
    </form>
  );
}

// "use client";

// import { useState } from "react";
// import { Pencil, Save, Trash } from "lucide-react";
// import dynamic from "next/dynamic";
// import { useCategories, Category } from "@/lib/hooks/useCategories";

// // 👇 Lazy-load emoji picker so it only runs on the client
// const EmojiPicker = dynamic(() => import("@emoji-mart/react"), { ssr: false });

// export default function CategoriesPage() {
//   const { categories, addCategory, removeCategory, updateCategory } = useCategories();
//   const [editing, setEditing] = useState<string | null>(null);
//   const [value, setValue] = useState("");

//   return (
//     <div className="max-w-xl mx-auto p-6 space-y-6">
//       <h1 className="text-2xl font-bold mb-4">Manage Categories</h1>

//       {/* List of existing categories */}
//       <ul className="space-y-3">
//         {categories.map((cat) => (
//           <li
//             key={cat.id}
//             className="flex items-center justify-between bg-white rounded-lg p-3 shadow-sm"
//           >
//             {editing === cat.id ? (
//               <input
//                 value={value}
//                 onChange={(e) => setValue(e.target.value)}
//                 className="border rounded p-1 flex-1 mr-2"
//                 autoFocus
//               />
//             ) : (
//               <span className="font-medium text-black">
//                 {cat.emoji ?? "💰"} {cat.name}
//               </span>
//             )}

//             <div className="flex gap-2">
//               {editing === cat.id ? (
//                 <button
//                   onClick={() => {
//                     updateCategory(cat.id, value);
//                     setEditing(null);
//                   }}
//                   className="text-green-600 hover:text-green-800"
//                 >
//                   <Save size={18} />
//                 </button>
//               ) : (
//                 <button
//                   onClick={() => {
//                     setEditing(cat.id);
//                     setValue(cat.name);
//                   }}
//                   className="text-blue-600 hover:text-blue-800"
//                 >
//                   <Pencil size={18} />
//                 </button>
//               )}

//               <button
//                 onClick={() => removeCategory(cat.id)}
//                 className="text-red-600 hover:text-red-800"
//               >
//                 <Trash size={18} />
//               </button>
//             </div>
//           </li>
//         ))}
//       </ul>

//       {/* Add new category */}
//       <AddCategoryForm onAdd={addCategory} />
//     </div>
//   );
// }

// /* ------------------------ AddCategoryForm ------------------------ */
// function AddCategoryForm({ onAdd }: { onAdd: (cat: Category) => void }) {
//   const [name, setName] = useState("");
//   const [type, setType] = useState<"income" | "expense">("expense");
//   const [emoji, setEmoji] = useState("💰");

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!name.trim()) return;
//     onAdd({ id: crypto.randomUUID(), name, type, emoji });
//     setName("");
//   };

//   return (
//     <form onSubmit={handleSubmit} className="space-y-3">
//       <div className="flex gap-2">
//         <select
//           value={type}
//           onChange={(e) => setType(e.target.value as any)}
//           className="border p-2 rounded"
//         >
//           <option value="expense">Expense</option>
//           <option value="income">Income</option>
//         </select>

//         <input
//           className="border rounded p-2 flex-1"
//           placeholder="New category"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//         />
//       </div>

//       <EmojiPicker
//         onEmojiSelect={(e: any) => setEmoji(e.native)}
//         theme="light"
//         previewPosition="none"
//         skinTonePosition="none"
//       />

//       <button
//         type="submit"
//         className="bg-indigo-600 text-white px-3 py-2 rounded w-full"
//       >
//         Add {emoji}
//       </button>
//     </form>
//   );
// }
