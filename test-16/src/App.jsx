
import { useState } from "react";
import data from "../data/data.json";
import Table from "./Table.jsx";
import Filter from "./Filter.jsx";
import Search from "./search.jsx";
import Dangerous from "./dangerous.jsx";
function findMostDangerous(terrorists) {

  let init = 0
  const candidates = terrorists.filter(
    (t) => t.status === 'Active' && t.attackCount > 0 && t.imageUrl
  )

  if (candidates.length === 0) return null

  console.log(init)
  return candidates.reduce((max, current) =>
    current.attackCount > max.attackCount ? current : max
  )
}

function App() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [terror,getMost] = useState(data)
  const filteredTerrorists = data.filter(t => {
    const matchSearch =
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.attacksCount.toString() === search
    const matchStatus =
      statusFilter === "All" || t.status === statusFilter;

    return matchStatus && matchSearch
  });
  const most = findMostDangerous(terror)
         
       
      

  return (
    <div className="container">
      <h1>Terrorist Database</h1>

      <Search onSearch={setSearch} />
      <Filter onFilter={setStatusFilter} />
       <Dangerous mostDangerous={most}/>
      <Table terrorists={filteredTerrorists} />
    </div>
  );
}

export default App;