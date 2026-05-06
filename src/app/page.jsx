import { Footer } from "@/components/layout/footer/Footer";
import { Navbar } from "@/components/layout/navbar/Navbar";
import { supabase } from "@/lib/supabaseClient";
export default async function Home() {
  
  const {data,error}=await supabase.from('products').select('*');

  console.log(data);

  return (
    <main>
      <div>
        <Navbar/>
        <p>
          This is home page.
        </p>
        <Footer/>
      </div>
    </main>
  );
}
