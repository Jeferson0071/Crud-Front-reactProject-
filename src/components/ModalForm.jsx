import { useState, useEffect } from "react";

export default function ModalForm({isOpen, onClose, mode, onSubmit, client}) {
    const [rate, setRate] = useState('');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [job, setJob] = useState('');
    const [status, setStatus] = useState(false);

    useEffect(() => {
        if (client) {
            setName(client.name);
            setEmail(client.email);
            setJob(client.job);
            setRate(client.rate);
            setStatus(client.isactive);
        } else {
            setName('');
            setEmail('');
            setJob('');
            setRate('');
            setStatus(false);
        }
    }, [client]);

    const handleStatusChange = (e) => {
        setStatus(e.target.value === 'Active');
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        const data = {
            name,
            email,
            job,
            rate: rate.toString(),
            isactive: status
        };
        onSubmit(data);
        onClose();
    }
    return (
        <>
            {/* You can open the modal using document.getElementById('ID').showModal() method */}
            
            <dialog id="my_modal_3" className="modal" open={isOpen}>
                <div className="modal-box">
                    <h3 className="font-bold text-lg py-4">{mode === 'edit' ? 'Edit Client' : 'Add Client'}</h3>
                    <form method="dialog" onSubmit={handleSubmit}>
                        {/* if there is a button in form, it will close the modal */}

                        <label className="input input-bordered my-4 flex items-center gap-2">Name
                            <input type="text" className="grow" value={name} onChange={(e) => setName(e.target.value)} />
                        </label>
                        
                         <label className="input input-bordered my-4 flex items-center gap-2">Email
                            <input type="text" className="grow" value={email} onChange={(e) => setEmail(e.target.value)} />
                        </label>
                        
                         <label className="input input-bordered my-4 flex items-center gap-2">Job
                            <input type="text" className="grow" value={job} onChange={(e) => setJob(e.target.value)} />
                        </label>
                        
                        <div className="flex mb-4 justify-between my-4">
                            <label className="input input-bordered  flex items-center gap-2">Rate
                                <input type="number" className="grow" value={rate} onChange={(e) => setRate(e.target.value)} />
                            </label>
                            <select value={status ? 'Active' : 'Inactive'} onChange={handleStatusChange} className="select mt-4 w-40">
                                <option>Inactive</option>
                                <option>Active</option>
                            </select>
                        </div>

                        <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2" onClick={onClose}>✕</button>

                        <button className="btn btn-success">{mode === 'edit' ? 'Save changes' : 'Add Clients'}</button>
                    </form>
                </div>
            </dialog>
        </>
    )
}