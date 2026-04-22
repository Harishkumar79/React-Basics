import { useState } from "react";

export default function Form() {

    const [formData, setFormData] = useState({
        username: "",
        comment: "",
        remark: 1
    })

    const handleFormSubmit = (event) => {
        console.log('formData', formData);
        event.preventDefault();
        setFormData({
            username: "",
            comment: "",
            remark: 1
        })
    }

    const handleInputChange = (event) => {
        setFormData((currData) => {
            return { ...currData, [event.target.name] : event.target.value}
        })
    }

    return (
        <form onSubmit={handleFormSubmit}>
            <label htmlFor="username">Username: </label>
            <input type="text" placeholder="enter user name" value={formData.username} id="username" name="username" onChange={handleInputChange} />
            <br />
            <br />
            <label htmlFor="comment">Comment: </label>
            <textarea type="text" id="comment" name="comment" value={formData.comment} rows={5} onChange={handleInputChange}></textarea>
            <br />
            <br />
            <label htmlFor="remark">Remark: </label>
            <input type="number" min={1} max={5} id="remark" value={formData.remark} name="remark" onChange={handleInputChange} />
            <br />
            <br />
            <button>Submit</button>
        </form>
    );
}