
// import type { FormSchema } from "../utils/types";

// const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

// export default async function Home() {
//   const res = await fetch(`${baseUrl}/api/form-schema`);

//   const schema: FormSchema = await res.json();

//   return (
//     <main className="max-w-7xl mx-auto mt-10">
//       <h1 className="text-2xl font-bold mb-6 flex justify-center">Dynamic Form Builder</h1>
//       {schema ? (
//         <FormBuilderServer schema={schema} />
//       ) : (
//         <p className="text-gray-500 h-full flex justify-center items-center w-full">No Schema Present...</p>
//       )}
//     </main>
//   );
// }

//SSR with cached schema
// import { getCachedSchemaOrFetch } from "@/lib/formCache";
// import FormBuilderServer from "@/components/formbuilder/FormBuilderServer";
// import { getCachedHtml,setCachedHtml } from "@/lib/htmlCache";


// export default async function Home(){
//   const { schema,schemaHash } = await getCachedSchemaOrFetch();

//   let formHtml = await getCachedHtml(schemaHash)

//   if (!formHtml){
//     console.log("No Cached html. Rendering...")
//   }else{
//     console.log("cache found...")
//   }

//   return (
//     <main className="max-w-7xl mx-auto mt-10">
//       <h1 className="text-2xl font-bold mb-6 flex justify-center">Dynamic Form Builder</h1>
//       <FormBuilderServer schema={schema} />
//     </main>
//   )
// }


import { getCachedSchemaOrFetch } from "@/lib/formCache";
import FormBuilderServer from "@/components/formbuilder/FormBuilderServer";
import { getCachedHtml } from "@/lib/htmlCache";

export default async function Home() {
  const { schema, schemaHash } = await getCachedSchemaOrFetch();

  let cachedHtml: string | null = null;
  if (schemaHash) {
    cachedHtml = await getCachedHtml(schemaHash);
  }


  if (cachedHtml) {
    console.log("Using cached form HTML (ignored in JSX for now)");
  } else {
    console.log("No cached HTML found. Will render JSX directly.");
  }

  return (
    <main className="max-w-7xl mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-6 flex justify-center">
        Dynamic Form Builder
      </h1>
      <div>
        {schema ? <FormBuilderServer schema={schema} /> : <div>No Schema found ...</div>}
      </div>
    </main>
  );
}

