"use client";

import { useEffect, useState, useMemo, FC, ChangeEvent } from "react";
import { getAdvocates } from "./api-calls/Advocates/getAdvocates";
import { Search } from "./components/Search/Search";
import { AdvocateTable } from "./components/AdvocateTable/AdvocateTable";
import { IAdvocate } from "./interfaces/IAdvocate";

const Home: FC = () => {
  const [advocates, setAdvocates] = useState<IAdvocate[]>([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const loadAdvocates = async () => {
        const result = await getAdvocates();
        setAdvocates(result.data);
    };

    loadAdvocates();
  }, []);

  const filteredAdvocates = useMemo(() => {
    const char = query.toLowerCase();

    return advocates.filter(person =>
      [person.firstName, 
       person.lastName, 
       person.city, 
       person.degree, 
       person.yearsOfExperience.toString(), 
       person.specialties.join(" ")]
        .some(field => field.toLowerCase().includes(char))
    );
  }, [query]);

  const onReset = () => {
    setQuery("");
  };

  return (
    <main style={{ margin: "24px" }}>
      <h1 className="mb-10 text-[40px] font-bold" >Solace Advocates</h1>
      <Search query={query} title='Advocate Search' onChange={(e: ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)} onReset={onReset} />
      <AdvocateTable filteredAdvocates={filteredAdvocates} />
    </main>
  );
}

// Home.getInitialProps = async() => {
//   const response = await fetch("/api/advocates");
//   const data = await response.json();
//   return { data: data }
// }

export default Home;