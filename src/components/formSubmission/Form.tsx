import React, { useState } from 'react'
const Form = () => {

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        country: ""
    })


    const handleSubmit = (e) => {
        e.preventDefault();
        // use api to call for this
        console.log(form.email, form.password)
    }

    function handleChange(e) {
        const { name, value } = e.target
        setForm(prev => ({
            ...prev,
            [name]: value
        }))
    }
    return (
        <form onSubmit={handleSubmit}>
            <input value={form.email} onChange={(e) => handleChange(e)} />
            <input value={form.password} onChange={(e) => handleChange(e)} />
            <button type='submit'>Login</button>
            <select
                value={form.country}
                onChange={e => setForm(prev => ({
                    ...prev,
                    [country]: e.target.value
                }))}
            >
                <option value="">Select</option>
                <option value="india">India</option>
                <option value="usa">USA</option>
            </select>
        </form>
    )
}

export default Form