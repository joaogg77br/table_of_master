import { PrimeReactProvider } from "primereact/api"
import { DataTable } from "primereact/datatable"
import { FilterMatchMode, FilterOperator } from 'primereact/api';
import { Column } from "primereact/column"
import { TabView, TabPanel } from "primereact/tabview";
import axios from "axios"
import { useEffect, useRef, useState } from "react"
import { Button } from "primereact/button";
import { Toast } from "primereact/toast";

type condition = {
  nome: string,
  action: string
}

type music = {
  color?: "danger" | "info" | "warning" | "secondary" | "contrast" | "success",
  command: string,
  nome: string
}

function App() {
  const [condition, setCondition] = useState<condition[]>()
  const [music, setMusic] = useState<music[]>()
  const toast = useRef(null);

  const show = () => {
    toast?.current.show({ severity: "success", summary: "Success", detail: "Message content", life: 3000 })
  }

  useEffect(() => {
    async function getConditions() {
      axios.get("../public/conditions.json")
        .then((e) => {
          console.log(e.data);
          setCondition(e.data);
        })

      axios.get("../public/musics.json")
        .then(music => {
          console.log(music.data)
          setMusic(music.data)
        })
    }
    getConditions();
  }, [])

  const [filters, setFilters] = useState({
    nome: { value: null, matchMode: FilterMatchMode.STARTS_WITH },
    action: { value: null, matchMode: FilterMatchMode.STARTS_WITH },
  })

  return (
    <>
      <div className="p-4">
        <Toast ref={toast} />
        <header className="flex items-center gap-2 font-semibold p-2 text-2xl ">
          <img className="h-20" src="../public/tormenta_sem_fundo.png" />
          TABLE OF MASTER
        </header>
        <TabView >
          <TabPanel header="Condições">
            <DataTable
              stripedRows
              value={condition}
              globalFilterFields={['nome', 'action']}
              filters={filters}
              filterDisplay="row"
              tableStyle={{ minWidth: '50rem' }} >
              <Column filter filterPlaceholder="Nome de uma condição"
                className="bg-black" field="nome" header="Nome" />
              <Column field="action" header="Ação" />
            </DataTable >
          </TabPanel>

          <TabPanel header="Musics" className="flex gap-4">
            {
              music?.map((music: music) => {
                return <Button label={music.nome} severity={music.color} key={music.nome} onClick={() => {
                  show();
                  navigator.clipboard.writeText(music.command)
                }} />
              })
            }
          </TabPanel>
        </TabView>
      </div >
    </>
  )
}

export default App
