import { useEffect, useState } from "react";

export default function TableList({ refresh, onDelete, handleOpen, search  }) {

        const [clients, setClients] = useState([]);

        const filteredClients = clients.filter(client =>
        client.name.toLowerCase().includes(search.toLowerCase()) ||
        client.job.toLowerCase().includes(search.toLowerCase()) ||
        client.email.toLowerCase().includes(search.toLowerCase())
        );

        const fetchClients = async () => {
    
            fetch('http://localhost:3000/api/clients')
                .then(response => response.json())
                .then(data => setClients(data))
                .catch(error => console.error('Error fetching clients:', error));
            };
                useEffect(() => {
                    fetchClients();
                },[refresh]);

  return (
    <>
      <div className="overflow-x-auto mt-20 px-11">
            <table className="table">
                {/* head */}
                <thead>
                <tr>
                    <th></th>
                    <th>Name</th>
                    <th>Job</th>
                    <th>Email</th>
                    <th>Rate</th>
                    <th>Status</th>
                </tr>
                </thead>
                <tbody>
                {/* row 1 */}

                {filteredClients.map((client) => { 
                     return (
                        <tr key={client.id} className="hover">
                            <th>{client.id}</th>
                            <td>{client.name}</td>
                            <td>{client.job}</td>
                            <td>{client.email}</td>
                            <td>{client.rate}</td>
                            <td>
                                <button className={`btn rounded-full w-20 ${client.isactive ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'}`}>
                                    {client.isactive ? 'Active' : 'Inactive'}
                                </button>
                            </td>
                            <td>
                                <button onClick={() => handleOpen('edit', client)} className="btn btn-secondary">Update</button>
                            </td>
                            <td>
                                <button className="btn btn-error" onClick={() => onDelete(client.id)}>Delete</button>
                            </td>
                        </tr>
                    );
                })}             
                </tbody>
            </table>
        </div>
    </>
  );
}