
import { useState } from 'react';
import './App.css'
import NavBar from './components/navBar'
import TableList from './components/TableList'
import ModalForm from './components/Modalform'

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add'); 
  const [refresh, setRefresh] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const [search, setSearch] = useState('');

  const handleOpen = (mode, client = null) => {
      console.log("cliente selecionado:", client);
      setIsOpen(true);
      setModalMode(mode);
      setSelectedClient(client);
    }

     const handleSubmit = async (data) => {
      if(modalMode === 'edit') {
        await fetch(`http://localhost:3000/api/clients/${selectedClient.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        })
      } else {
        await fetch('http://localhost:3000/api/clients', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        })
      }
        setIsOpen(false);
        setRefresh(prev => !prev); //
    }

    const handleDelete = async (id) => {
        await fetch(`http://localhost:3000/api/clients/${id}`, {
            method: 'DELETE'
        });
        setRefresh(prev => !prev); //
    };

  return (
    <>
      <NavBar onOpen={() => handleOpen('add')} search={search} setSearch={setSearch}/>
      <TableList 
      refresh={refresh}
      onDelete={handleDelete}
      handleOpen={handleOpen}
      search={search}/>
      <ModalForm 
      isOpen={isOpen} 
      onSubmit={handleSubmit}
      onClose={() => setIsOpen(false)}
      mode={modalMode}
      client={selectedClient}
      />
    </>
  )
}

export default App
