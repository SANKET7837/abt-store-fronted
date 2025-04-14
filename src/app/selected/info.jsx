// import { useState } from "react";

// export const Info = ({ value }) => {
//   const [selectedColor, setSelectedColor] = useState<string | null>(null);
//     const [selectedSize, setSelectedSize] = useState<string | null>(null);
//   return (
//     <>
//                     <Info value="value" onClick={() => setSelectedColor("Value")} />

//       <div className="mr-2 inline min-w-5 rounded-2xl border bg-[#F5F5F5] p-3 font-semobld text-foreground hover:border-blue-600 dark:border-neutral-700">
//         {value}
//       </div>
//     </>
//   );
// };

// import { useState } from "react";

export const Info = ({ value, onClick }) => {
  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: <explanation>
    <div
      onClick={onClick}
      className="mr-2 inline w-[20%] min-w-5 cursor-pointer rounded-2xl border bg-neutral-100 px-2 py-1 text-center text-foreground hover:border-blue-600 md:w-[12%] lg:w-[13%] dark:border-neutral-700"
    >
      {value}
    </div>
  );
};
